/*
   Copyright The Soci Snapshotter Authors.

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/

package fs

import (
	"bytes"
	"context"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"slices"
	"strconv"
	"strings"
	"sync"
	"syscall"
	"testing"
	"time"

	"github.com/containerd/containerd/v2/pkg/reference"
	"github.com/opencontainers/go-digest"
	ocispec "github.com/opencontainers/image-spec/specs-go/v1"
	"oras.land/oras-go/v2/content/memory"
)

// cutReply answers a ranged GET with the headers of a correct 206 and the first n bytes
// of the range, and then closes the connection. With reset, the connection is reset
// instead. A request without Range gets the headers of a 200 with the whole layer.
func cutReply(layer []byte, n int, reset bool) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		first, last := 0, len(layer)-1
		status := "200 OK"
		var extra string
		if rng := r.Header.Get("Range"); rng != "" {
			if _, err := fmt.Sscanf(rng, "bytes=%d-%d", &first, &last); err != nil {
				http.Error(w, "bad range", http.StatusBadRequest)
				return
			}
			status = "206 Partial Content"
			extra = fmt.Sprintf("Content-Range: bytes %d-%d/%d\r\n", first, last, len(layer))
		}
		conn, buf, err := w.(http.Hijacker).Hijack()
		if err != nil {
			panic(err)
		}
		fmt.Fprintf(buf, "HTTP/1.1 %s\r\nAccept-Ranges: bytes\r\n%sContent-Length: %d\r\n\r\n", status, extra, last-first+1)
		buf.Write(layer[first : first+n])
		buf.Flush()
		if reset {
			conn.(*net.TCPConn).SetLinger(0)
		}
		conn.Close()
	}
}

// stalledReply answers a ranged GET with the headers of a correct 206 and the first n bytes
// of the range, and then sends nothing more until the client gives up on the request.
func stalledReply(layer []byte, n int) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var first, last int
		if rng := r.Header.Get("Range"); rng == "" {
			first, last = 0, len(layer)-1
			w.WriteHeader(http.StatusOK)
		} else {
			if _, err := fmt.Sscanf(rng, "bytes=%d-%d", &first, &last); err != nil {
				http.Error(w, "bad range", http.StatusBadRequest)
				return
			}
			w.Header().Set("Accept-Ranges", "bytes")
			w.Header().Set("Content-Range", fmt.Sprintf("bytes %d-%d/%d", first, last, len(layer)))
			w.Header().Set("Content-Length", strconv.Itoa(last-first+1))
			w.WriteHeader(http.StatusPartialContent)
		}
		w.Write(layer[first : first+n])
		w.(http.Flusher).Flush()
		<-r.Context().Done()
	}
}

// shortReply answers a ranged GET with a correct 206 without Content-Length, whose body
// ends cleanly after the first n bytes of the range.
func shortReply(layer []byte, n int) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var first, last int
		if _, err := fmt.Sscanf(r.Header.Get("Range"), "bytes=%d-%d", &first, &last); err != nil {
			http.Error(w, "bad range", http.StatusBadRequest)
			return
		}
		w.Header().Set("Accept-Ranges", "bytes")
		w.Header().Set("Content-Range", fmt.Sprintf("bytes %d-%d/%d", first, last, len(layer)))
		w.WriteHeader(http.StatusPartialContent)
		// Flushing before the body makes the server use chunked encoding, so the
		// reply has no Content-Length.
		w.(http.Flusher).Flush()
		w.Write(layer[first : first+n])
	}
}

// answerRequests answers the k-th request with Range rng (counting from 0) with
// answers[k], and every other request with a correct reply.
func answerRequests(layer []byte, rng string, answers ...http.HandlerFunc) http.HandlerFunc {
	var mu sync.Mutex
	k := 0
	return func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("Range") == rng {
			mu.Lock()
			i := k
			k++
			mu.Unlock()
			if i < len(answers) {
				answers[i](w, r)
				return
			}
		}
		serveRanges(layer)(w, r)
	}
}

// fetchWithResume downloads the layer from srv with the parallel fetcher, and returns the
// bytes of the file the fetcher wrote and the attempt number of every resume wait.
func fetchWithResume(t *testing.T, srv *rangeTestServer, desc ocispec.Descriptor) ([]byte, []int, error) {
	t.Helper()
	job, _ := newRangeTestJob(t, desc)
	refspec, err := reference.Parse(srv.host() + "/repo:tag")
	if err != nil {
		t.Fatalf("cannot parse ref: %v", err)
	}
	// A reply that stops sending bytes times out after resumeTestIdleTimeout.
	client := &http.Client{Transport: &idleTimeoutTransport{base: http.DefaultTransport, idle: resumeTestIdleTimeout}}
	blobStore, err := newRemoteBlobStore(refspec, client, true)
	if err != nil {
		t.Fatalf("cannot create blob store: %v", err)
	}
	fetcher, err := newParallelArtifactFetcher(refspec, &fakeLocalStore{Store: memory.New()}, blobStore,
		job, rangeTestChunkSize, newAsyncVerifier(desc.Digest.Verifier()))
	if err != nil {
		t.Fatalf("cannot create fetcher: %v", err)
	}
	var mu sync.Mutex
	var waits []int
	fetcher.resumeWait = func(ctx context.Context, attempt int) error {
		mu.Lock()
		defer mu.Unlock()
		waits = append(waits, attempt)
		return ctx.Err()
	}
	rc, _, err := fetcher.Fetch(context.Background(), desc)
	if err != nil {
		return nil, waits, err
	}
	defer rc.Close()
	got, err := io.ReadAll(rc)
	if err != nil {
		t.Fatalf("cannot read the written file: %v", err)
	}
	return got, waits, nil
}

// resumeTestIdleTimeout is the idle timeout of the fetcher in TestParallelFetchResumes. It
// is long enough that a healthy reply does not time out on a busy host.
const resumeTestIdleTimeout = time.Second

// rangeRequests returns the Range headers of the requests, in order, without the probe.
func rangeRequests(reqs []recordedRequest) []string {
	var out []string
	for _, r := range reqs {
		if r.rng != "bytes=0-1" {
			out = append(out, r.rng)
		}
	}
	return out
}

func TestParallelFetchResumes(t *testing.T) {
	layer, desc := newRangeTestLayer(t)
	small := layer[:rangeTestChunkSize]
	smallDesc := ocispec.Descriptor{Digest: digest.FromBytes(small), Size: int64(len(small))}
	chunk1 := chunkRange(1) // bytes=1000-1999

	tests := []struct {
		name    string
		layer   []byte
		desc    ocispec.Descriptor
		handler http.HandlerFunc
		// wantRanges are the Range headers the downloader sends for the faulty chunk or
		// the layer downloaded in one request, in order.
		wantRanges []string
		wantWaits  []int
		// wantErr is part of the error. Empty means the download succeeds.
		wantErr string
	}{
		{
			name:       "chunk reply closed early",
			layer:      layer,
			desc:       desc,
			handler:    answerRequests(layer, chunk1, cutReply(layer, 500, false)),
			wantRanges: []string{chunk1, "bytes=1500-1999"},
			wantWaits:  nil,
		},
		{
			name:       "chunk connection reset",
			layer:      layer,
			desc:       desc,
			handler:    answerRequests(layer, chunk1, cutReply(layer, 500, true)),
			wantRanges: []string{chunk1, "bytes=1500-1999"},
			wantWaits:  nil,
		},
		{
			name:       "chunk reply ends early without an error",
			layer:      layer,
			desc:       desc,
			handler:    answerRequests(layer, chunk1, shortReply(layer, 500)),
			wantRanges: []string{chunk1, "bytes=1500-1999"},
			wantWaits:  nil,
		},
		{
			name:       "chunk reply stops sending bytes",
			layer:      layer,
			desc:       desc,
			handler:    answerRequests(layer, chunk1, stalledReply(layer, 500)),
			wantRanges: []string{chunk1, "bytes=1500-1999"},
			wantWaits:  nil,
		},
		{
			name:  "resume reply stops sending bytes before it sends any",
			layer: layer,
			desc:  desc,
			handler: func() http.HandlerFunc {
				first := answerRequests(layer, chunk1, cutReply(layer, 500, false))
				resume := answerRequests(layer, "bytes=1500-1999", stalledReply(layer, 0))
				return func(w http.ResponseWriter, r *http.Request) {
					if r.Header.Get("Range") == "bytes=1500-1999" {
						resume(w, r)
						return
					}
					first(w, r)
				}
			}(),
			wantRanges: []string{chunk1, "bytes=1500-1999", "bytes=1500-1999"},
			wantWaits:  []int{1},
		},
		{
			name:  "chunk fails after 10 resume requests",
			layer: layer,
			desc:  desc,
			handler: func(w http.ResponseWriter, r *http.Request) {
				// Every reply for chunk 1 is cut off after 10 bytes.
				if rng := r.Header.Get("Range"); strings.HasPrefix(rng, "bytes=1") && strings.HasSuffix(rng, "-1999") {
					cutReply(layer, 10, false)(w, r)
					return
				}
				serveRanges(layer)(w, r)
			},
			wantRanges: func() []string {
				ranges := []string{chunk1}
				for i := 1; i <= 10; i++ {
					ranges = append(ranges, fmt.Sprintf("bytes=%d-1999", 1000+10*i))
				}
				return ranges
			}(),
			wantErr: "after 10 resume requests",
		},
		{
			name:  "chunk resumes several times",
			layer: layer,
			desc:  desc,
			handler: func() http.HandlerFunc {
				first := answerRequests(layer, chunk1, cutReply(layer, 100, false))
				second := answerRequests(layer, "bytes=1100-1999", cutReply(layer, 100, false))
				third := answerRequests(layer, "bytes=1200-1999", cutReply(layer, 100, false))
				return func(w http.ResponseWriter, r *http.Request) {
					switch r.Header.Get("Range") {
					case "bytes=1100-1999":
						second(w, r)
					case "bytes=1200-1999":
						third(w, r)
					default:
						first(w, r)
					}
				}
			}(),
			wantRanges: []string{chunk1, "bytes=1100-1999", "bytes=1200-1999", "bytes=1300-1999"},
			// Each reply delivered bytes, so no resume waits.
			wantWaits: nil,
		},
		{
			name:  "chunk fails after four replies in a row without bytes",
			layer: layer,
			desc:  desc,
			handler: func() http.HandlerFunc {
				first := answerRequests(layer, chunk1, cutReply(layer, 500, false))
				resume := cutReply(layer, 0, false)
				return func(w http.ResponseWriter, r *http.Request) {
					if r.Header.Get("Range") == "bytes=1500-1999" {
						resume(w, r)
						return
					}
					first(w, r)
				}
			}(),
			wantRanges: []string{chunk1, "bytes=1500-1999", "bytes=1500-1999", "bytes=1500-1999", "bytes=1500-1999"},
			// The first reply delivered bytes, so the first resume is sent at once.
			wantWaits: []int{1, 2, 3},
			wantErr:   "after 4 replies in a row that delivered no bytes",
		},
		{
			name:  "resume reply for the wrong range fails the chunk",
			layer: layer,
			desc:  desc,
			handler: func() http.HandlerFunc {
				first := answerRequests(layer, chunk1, cutReply(layer, 500, false))
				return func(w http.ResponseWriter, r *http.Request) {
					if r.Header.Get("Range") == "bytes=1500-1999" {
						// Answer with the whole chunk instead of the missing bytes.
						r.Header.Set("Range", chunk1)
						serveRanges(layer)(w, r)
						return
					}
					first(w, r)
				}
			}(),
			wantRanges: []string{chunk1, "bytes=1500-1999"},
			wantWaits:  nil,
			wantErr:    `received Content-Range "bytes 1000-1999/4000", requested bytes 1500-1999`,
		},
		{
			name:  "resume answered with 200 downloads the layer in one request",
			layer: layer,
			desc:  desc,
			handler: func() http.HandlerFunc {
				first := answerRequests(layer, chunk1, cutReply(layer, 500, false))
				return func(w http.ResponseWriter, r *http.Request) {
					if r.Header.Get("Range") == "bytes=1500-1999" {
						serveIgnoringRange(layer)(w, r)
						return
					}
					first(w, r)
				}
			}(),
			wantRanges: []string{chunk1, "bytes=1500-1999", ""},
			wantWaits:  nil,
		},
		{
			name:       "layer downloaded in one request closed early",
			layer:      small,
			desc:       smallDesc,
			handler:    answerRequests(small, "", cutReply(small, 500, false)),
			wantRanges: []string{"", "bytes=500-999"},
			wantWaits:  nil,
		},
		{
			name:       "layer downloaded in one request stops sending bytes",
			layer:      small,
			desc:       smallDesc,
			handler:    answerRequests(small, "", stalledReply(small, 500)),
			wantRanges: []string{"", "bytes=500-999"},
			wantWaits:  nil,
		},
		{
			name:  "resume reply for a layer downloaded in one request stops sending bytes",
			layer: small,
			desc:  smallDesc,
			handler: func() http.HandlerFunc {
				first := answerRequests(small, "", cutReply(small, 500, false))
				resume := answerRequests(small, "bytes=500-999", stalledReply(small, 0))
				return func(w http.ResponseWriter, r *http.Request) {
					if r.Header.Get("Range") == "bytes=500-999" {
						resume(w, r)
						return
					}
					first(w, r)
				}
			}(),
			wantRanges: []string{"", "bytes=500-999", "bytes=500-999"},
			wantWaits:  []int{1},
		},
		{
			name:       "layer downloaded in one request reset",
			layer:      small,
			desc:       smallDesc,
			handler:    answerRequests(small, "", cutReply(small, 500, true)),
			wantRanges: []string{"", "bytes=500-999"},
			wantWaits:  nil,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			srv := newRangeTestServer(t, tc.handler)
			got, waits, err := fetchWithResume(t, srv, tc.desc)
			if tc.wantErr == "" {
				if err != nil {
					t.Fatalf("download failed: %v", err)
				}
				if !bytes.Equal(got, tc.layer) {
					t.Fatal("downloaded layer differs from the layer")
				}
			} else if err == nil || !strings.Contains(err.Error(), tc.wantErr) {
				t.Fatalf("got error %v, want an error with %q", err, tc.wantErr)
			}
			// The requests for the other chunks are sent at most once each, in any
			// order. After a failure they may not be sent at all.
			var others []string
			if tc.desc.Size > rangeTestChunkSize {
				others = []string{chunkRange(0), chunkRange(2), chunkRange(3)}
			}
			var ranges []string
			for _, r := range rangeRequests(srv.requests()) {
				if i := slices.Index(others, r); i >= 0 {
					others = slices.Delete(others, i, i+1)
					continue
				}
				ranges = append(ranges, r)
			}
			if !slices.Equal(ranges, tc.wantRanges) {
				t.Errorf("got requests %q, want %q, besides the other chunks", ranges, tc.wantRanges)
			}
			if !slices.Equal(waits, tc.wantWaits) {
				t.Errorf("got waits %v, want %v", waits, tc.wantWaits)
			}
		})
	}
}

// failingReply is a reply whose body has bytes and then fails with err.
type failingReply struct {
	data *bytes.Reader
	err  error
}

func (r *failingReply) Read(p []byte) (int, error) {
	if r.data.Len() > 0 {
		return r.data.Read(p)
	}
	return 0, r.err
}

func (r *failingReply) Close() error { return nil }

// TestWriteRangeWithResumeStops checks the cases in which writeRangeWithResume
// does not send a resume request.
func TestWriteRangeWithResumeStops(t *testing.T) {
	desc := ocispec.Descriptor{Digest: digest.FromString("layer"), Size: 100}
	tests := []struct {
		name string
		// readOnly opens the temp file read-only, so that writing it fails.
		readOnly bool
		cancel   bool
		// cancelInWait cancels the pull while writeRangeWithResume waits to resume.
		cancelInWait bool
		// replyBytes is the number of bytes the reply has before readErr.
		replyBytes int
		readErr    error
		wantErr    error
	}{
		{name: "write error", readOnly: true, replyBytes: 1 << 20, readErr: io.ErrUnexpectedEOF, wantErr: syscall.EBADF},
		{name: "other read error", replyBytes: 50, readErr: errors.New("other"), wantErr: nil},
		{name: "cancelled pull", cancel: true, replyBytes: 50, readErr: io.ErrUnexpectedEOF, wantErr: io.ErrUnexpectedEOF},
		{name: "pull cancelled while waiting to resume", cancelInWait: true, replyBytes: 0, readErr: io.ErrUnexpectedEOF, wantErr: context.Canceled},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			path := filepath.Join(t.TempDir(), "layer")
			if err := os.WriteFile(path, nil, 0600); err != nil {
				t.Fatal(err)
			}
			flag := os.O_RDWR
			if tc.readOnly {
				flag = os.O_RDONLY
			}
			file, err := os.OpenFile(path, flag, 0)
			if err != nil {
				t.Fatal(err)
			}
			defer file.Close()
			ctx, cancel := context.WithCancel(context.Background())
			defer cancel()
			if tc.cancel {
				cancel()
			}
			f := &parallelArtifactFetcher{resumeWait: func(ctx context.Context, _ int) error {
				if tc.cancelInWait {
					cancel()
				}
				return ctx.Err()
			}}
			fetches := 0
			reply := &failingReply{data: bytes.NewReader(make([]byte, tc.replyBytes)), err: tc.readErr}
			upper := int64(99)
			if tc.replyBytes > 100 {
				upper = int64(tc.replyBytes)
			}
			err = f.writeRangeWithResume(ctx, desc, file, reply, 0, upper,
				func(context.Context, int64, int64) (io.ReadCloser, error) {
					fetches++
					return nil, errors.New("unexpected resume request")
				})
			if err == nil {
				t.Fatal("got no error")
			}
			if tc.wantErr != nil && !errors.Is(err, tc.wantErr) {
				t.Errorf("got error %v, want %v", err, tc.wantErr)
			}
			if !tc.readOnly && !tc.cancelInWait && !errors.Is(err, tc.readErr) {
				t.Errorf("got error %v, want %v", err, tc.readErr)
			}
			if fetches != 0 {
				t.Errorf("got %d resume requests, want 0", fetches)
			}
			if tc.readOnly && reply.data.Len() == 0 {
				t.Error("the rest of the reply was read after the write error")
			}
			if !tc.readOnly && !tc.cancelInWait && !strings.Contains(err.Error(), fmt.Sprintf("at offset %d:", tc.replyBytes)) {
				t.Errorf("got error %v, want the offset of the failed read, %d", err, tc.replyBytes)
			}
		})
	}
}

func TestResumeBackoff(t *testing.T) {
	for attempt, want := range map[int]time.Duration{1: time.Second, 2: 2 * time.Second, 3: 4 * time.Second} {
		if got := resumeBackoff(attempt); got != want {
			t.Errorf("resumeBackoff(%d) = %v, want %v", attempt, got, want)
		}
	}
}

// TestWaitContextStopsWhenCancelled cancels the pull during a wait of an hour. If the wait
// did not stop, the test would time out.
func TestWaitContextStopsWhenCancelled(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	go cancel()
	if err := waitContext(ctx, time.Hour); !errors.Is(err, context.Canceled) {
		t.Fatalf("got %v, want %v", err, context.Canceled)
	}
}

// closeRecorder is a response body that records how many times Close was called.
type closeRecorder struct {
	io.Reader
	closed int
}

func (c *closeRecorder) Close() error {
	c.closed++
	return nil
}

// fixedBodyStore is a remote store whose Fetch returns body.
type fixedBodyStore struct {
	resolverStorage
	body io.ReadCloser
}

func (s *fixedBodyStore) Fetch(context.Context, ocispec.Descriptor) (io.ReadCloser, error) {
	return s.body, nil
}

// TestOneRequestFetchWriteClosesBody downloads a layer in one request from a store that
// cannot send ranged requests. oneRequestFetchWrite fetches the response body, so it must
// close it, whether the download succeeds or fails.
func TestOneRequestFetchWriteClosesBody(t *testing.T) {
	layer := "layer bytes"
	desc := ocispec.Descriptor{Digest: digest.FromString(layer), Size: int64(len(layer))}
	tests := []struct {
		name string
		body io.Reader
		// closeFile closes the temp file first, so that writing to it fails.
		closeFile bool
		wantErr   bool
	}{
		{name: "success", body: strings.NewReader(layer)},
		{name: "read error", body: &failingReply{data: bytes.NewReader(nil), err: errors.New("connection reset")}, wantErr: true},
		{name: "write error", body: strings.NewReader(layer), closeFile: true, wantErr: true},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			body := &closeRecorder{Reader: tc.body}
			job, _ := newRangeTestJob(t, desc)
			refspec, err := reference.Parse("example.com/repo:tag")
			if err != nil {
				t.Fatal(err)
			}
			store := &fixedBodyStore{resolverStorage: newFakeRemoteStore(nil), body: body}
			fetcher, err := newParallelArtifactFetcher(refspec, &fakeLocalStore{Store: memory.New()}, store,
				job, 0, newAsyncVerifier(desc.Digest.Verifier()))
			if err != nil {
				t.Fatal(err)
			}
			file, err := os.Create(filepath.Join(t.TempDir(), "layer"))
			if err != nil {
				t.Fatal(err)
			}
			if tc.closeFile {
				file.Close()
			} else {
				defer file.Close()
			}
			err = fetcher.oneRequestFetchWrite(context.Background(), desc, file)
			if (err != nil) != tc.wantErr {
				t.Fatalf("oneRequestFetchWrite() error = %v, wantErr %v", err, tc.wantErr)
			}
			if body.closed != 1 {
				t.Fatalf("body closed %d times, want 1", body.closed)
			}
		})
	}
}

// TestWriteRangeWithResumeClosesOnlyResumeBodies cuts off the first response body and
// resumes. writeRangeWithResume must close the body of its resume request, and must leave
// the first body, which the caller fetched, to the caller.
func TestWriteRangeWithResumeClosesOnlyResumeBodies(t *testing.T) {
	data := make([]byte, 100)
	first := &closeRecorder{Reader: &failingReply{data: bytes.NewReader(data[:40]), err: io.ErrUnexpectedEOF}}
	resume := &closeRecorder{Reader: bytes.NewReader(data[40:])}
	file, err := os.Create(filepath.Join(t.TempDir(), "layer"))
	if err != nil {
		t.Fatal(err)
	}
	defer file.Close()
	f := &parallelArtifactFetcher{resumeWait: func(context.Context, int) error { return nil }}
	desc := ocispec.Descriptor{Digest: digest.FromBytes(data), Size: int64(len(data))}
	err = f.writeRangeWithResume(context.Background(), desc, file, first, 0, 99,
		func(context.Context, int64, int64) (io.ReadCloser, error) { return resume, nil })
	if err != nil {
		t.Fatalf("download failed: %v", err)
	}
	if first.closed != 0 {
		t.Errorf("first body closed %d times, want 0", first.closed)
	}
	if resume.closed != 1 {
		t.Errorf("resume body closed %d times, want 1", resume.closed)
	}
}
