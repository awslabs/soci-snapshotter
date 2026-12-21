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
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"github.com/awslabs/soci-snapshotter/config"
	"github.com/awslabs/soci-snapshotter/util/testutil"
	"github.com/containerd/containerd/v2/pkg/reference"
	"github.com/opencontainers/go-digest"
	ocispec "github.com/opencontainers/image-spec/specs-go/v1"
	"oras.land/oras-go/v2/content/memory"
)

const (
	rangeTestChunkSize = 1000
	rangeTestNumChunks = 4
	rangeTestLayerSize = rangeTestChunkSize * rangeTestNumChunks
)

type recordedRequest struct {
	method string
	rng    string
}

// rangeTestServer is a blob server whose behavior is set by a handler.
// It records the method and Range header of every request.
type rangeTestServer struct {
	*httptest.Server
	mu   sync.Mutex
	reqs []recordedRequest
}

func newRangeTestServer(t *testing.T, h http.HandlerFunc) *rangeTestServer {
	t.Helper()
	s := &rangeTestServer{}
	s.Server = httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		s.mu.Lock()
		s.reqs = append(s.reqs, recordedRequest{r.Method, r.Header.Get("Range")})
		s.mu.Unlock()
		h(w, r)
	}))
	t.Cleanup(s.Close)
	return s
}

func (s *rangeTestServer) requests() []recordedRequest {
	s.mu.Lock()
	defer s.mu.Unlock()
	return append([]recordedRequest(nil), s.reqs...)
}

func (s *rangeTestServer) host() string {
	return strings.TrimPrefix(s.URL, "http://")
}

func chunkRange(i int) string {
	return fmt.Sprintf("bytes=%d-%d", i*rangeTestChunkSize, (i+1)*rangeTestChunkSize-1)
}

// isProbe reports whether the request is the one-time probe of the parallel downloader.
func isProbe(r *http.Request) bool {
	return r.Header.Get("Range") == "bytes=0-1"
}

// serveIgnoringRange answers every GET with a 200 and the whole layer, as a
// server that does not support ranges does.
func serveIgnoringRange(layer []byte) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Accept-Ranges", "bytes")
		w.Header().Set("Content-Length", strconv.Itoa(len(layer)))
		w.WriteHeader(http.StatusOK)
		if r.Method != http.MethodHead {
			w.Write(layer)
		}
	}
}

// serveRanges answers ranged GETs with a correct 206.
func serveRanges(layer []byte) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		http.ServeContent(w, r, "", time.Time{}, bytes.NewReader(layer))
	}
}

func newRangeTestLayer(t *testing.T) ([]byte, ocispec.Descriptor) {
	t.Helper()
	layer := testutil.NewTestRand(t).RandomByteData(rangeTestLayerSize)
	return layer, ocispec.Descriptor{Digest: digest.FromBytes(layer), Size: int64(len(layer))}
}

// fetchRangeTestLayer downloads the layer from srv with the parallel fetcher,
// and returns the bytes of the file the fetcher wrote.
func fetchRangeTestLayer(t *testing.T, srv *rangeTestServer, desc ocispec.Descriptor, job *layerUnpackJob, cancel context.CancelCauseFunc) ([]byte, error) {
	t.Helper()
	refspec, err := reference.Parse(srv.host() + "/repo:tag")
	if err != nil {
		t.Fatalf("cannot parse ref: %v", err)
	}
	blobStore, err := newRemoteBlobStore(refspec, http.DefaultClient, true)
	if err != nil {
		t.Fatalf("cannot create blob store: %v", err)
	}
	fetcher, err := newParallelArtifactFetcher(refspec, &fakeLocalStore{Store: memory.New()}, blobStore,
		job, rangeTestChunkSize, newAsyncVerifier(desc.Digest.Verifier()))
	if err != nil {
		t.Fatalf("cannot create fetcher: %v", err)
	}
	ctx := context.Background()
	rc, _, err := fetcher.Fetch(ctx, desc)
	if err != nil {
		return nil, err
	}
	defer rc.Close()
	got, err := io.ReadAll(rc)
	if err != nil {
		t.Fatalf("cannot read the written file: %v", err)
	}
	return got, nil
}

func newRangeTestJob(t *testing.T, desc ocispec.Descriptor) (*layerUnpackJob, context.CancelCauseFunc) {
	t.Helper()
	ctx, cancel := context.WithCancelCause(context.Background())
	t.Cleanup(func() { cancel(nil) })
	return newTestLayerJob(ctx, t, cancel, desc), cancel
}

func waitFor(t *testing.T, what string, cond func() bool) {
	t.Helper()
	deadline := time.Now().Add(10 * time.Second)
	for !cond() {
		if time.Now().After(deadline) {
			t.Fatalf("timed out waiting for %s", what)
		}
		time.Sleep(5 * time.Millisecond)
	}
}

// closeTrackingTransport records whether the response body was closed.
type closeTrackingTransport struct {
	closed atomic.Bool
}

type rangeCloseTrackingBody struct {
	io.ReadCloser
	closed *atomic.Bool
}

func (b rangeCloseTrackingBody) Close() error {
	b.closed.Store(true)
	return b.ReadCloser.Close()
}

func (c *closeTrackingTransport) RoundTrip(req *http.Request) (*http.Response, error) {
	resp, err := http.DefaultTransport.RoundTrip(req)
	if err == nil {
		resp.Body = rangeCloseTrackingBody{resp.Body, &c.closed}
	}
	return resp, err
}

func TestParallelFetchChunk200CancelsInFlightChunks(t *testing.T) {
	layer, desc := newRangeTestLayer(t)
	var arrived atomic.Int32
	var cancelled atomic.Int32
	srv := newRangeTestServer(t, func(w http.ResponseWriter, r *http.Request) {
		rng := r.Header.Get("Range")
		if rng == "" || isProbe(r) {
			serveRanges(layer)(w, r)
			return
		}
		arrived.Add(1)
		if rng == chunkRange(0) {
			// Answer the first chunk once every chunk request is in flight.
			for arrived.Load() < rangeTestNumChunks {
				select {
				case <-r.Context().Done():
					return
				case <-time.After(time.Millisecond):
				}
			}
			serveIgnoringRange(layer)(w, r)
			return
		}
		select {
		case <-r.Context().Done():
			cancelled.Add(1)
		case <-time.After(5 * time.Second):
		}
	})
	job, cancel := newRangeTestJob(t, desc)

	got, err := fetchRangeTestLayer(t, srv, desc, job, cancel)
	if err != nil {
		t.Fatalf("unexpected fetch error: %v", err)
	}
	if !bytes.Equal(got, layer) {
		t.Fatal("the file the downloader wrote does not equal the layer")
	}
	waitFor(t, "the other chunk requests to be cancelled", func() bool {
		return cancelled.Load() == rangeTestNumChunks-1
	})
}

func TestParallelFetchChunk200DiscardsPartialFile(t *testing.T) {
	layer, desc := newRangeTestLayer(t)
	job, cancel := newRangeTestJob(t, desc)
	ingestPath := job.GetIngestLocation()

	var plainGets atomic.Int32
	var staleBytes atomic.Bool
	var noSecondChunk atomic.Bool
	srv := newRangeTestServer(t, func(w http.ResponseWriter, r *http.Request) {
		rng := r.Header.Get("Range")
		switch {
		case rng == "":
			plainGets.Add(1)
			// Every byte the ranged chunks wrote must be gone by now.
			f, err := os.ReadFile(ingestPath)
			if err != nil || !bytes.Equal(f, make([]byte, len(layer))) {
				staleBytes.Store(true)
			}
			serveIgnoringRange(layer)(w, r)
		case isProbe(r) || rng != chunkRange(0):
			serveRanges(layer)(w, r)
		default:
			// Answer the first chunk with a 200 after another chunk is on disk.
			second := rangeTestChunkSize
			onDisk := func() bool {
				f, err := os.ReadFile(ingestPath)
				return err == nil && len(f) >= 2*second && bytes.Equal(f[second:2*second], layer[second:2*second])
			}
			deadline := time.Now().Add(10 * time.Second)
			for !onDisk() {
				if time.Now().After(deadline) {
					// Without the second chunk on disk the test checks nothing.
					noSecondChunk.Store(true)
					break
				}
				time.Sleep(5 * time.Millisecond)
			}
			serveIgnoringRange(layer)(w, r)
		}
	})

	got, err := fetchRangeTestLayer(t, srv, desc, job, cancel)
	if err != nil {
		t.Fatalf("unexpected fetch error: %v", err)
	}
	if noSecondChunk.Load() {
		t.Fatal("the second chunk was not written to disk before the first chunk was answered")
	}
	if plainGets.Load() != 1 {
		t.Fatalf("expected one plain GET, got %d", plainGets.Load())
	}
	if staleBytes.Load() {
		t.Fatal("the file still held bytes of the failed ranged download when the plain GET started")
	}
	if !bytes.Equal(got, layer) {
		t.Fatal("the file the downloader wrote does not equal the layer")
	}
}

func TestParseContentRange(t *testing.T) {
	tests := []struct {
		name        string
		header      string
		first, last int64
		ok          bool
	}{
		{"known total", "bytes 0-9/100", 0, 9, true},
		{"unknown total", "bytes 0-9/*", 0, 9, true},
		{"total just above last", "bytes 0-9/10", 0, 9, true},
		{"upper-case unit", "Bytes 0-9/100", 0, 9, true},
		{"total is not a number", "bytes 0-9/abc", 0, 0, false},
		{"total equals last", "bytes 0-9/9", 0, 0, false},
		{"total of zero", "bytes 0-0/0", 0, 0, false},
		{"trailing space", "bytes 0-9/100 ", 0, 0, false},
		{"plus sign", "bytes +0-9/100", 0, 0, false},
		{"first after last", "bytes 9-0/100", 0, 0, false},
		{"other unit", "items 0-9/100", 0, 0, false},
		{"no unit", "0-9/100", 0, 0, false},
		{"empty", "", 0, 0, false},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			first, last, ok := parseContentRange(tc.header)
			if ok != tc.ok || first != tc.first || last != tc.last {
				t.Fatalf("parseContentRange(%q) = %d, %d, %v, want %d, %d, %v", tc.header, first, last, ok, tc.first, tc.last, tc.ok)
			}
		})
	}
}

func TestCheckRangeResponseTruncatesContentRange(t *testing.T) {
	resp := &http.Response{
		Header:        http.Header{"Content-Range": []string{"bytes " + strings.Repeat("9", 5000)}},
		ContentLength: 10,
	}
	err := checkRangeResponse(resp, 0, 9)
	if err == nil {
		t.Fatal("expected an error")
	}
	if len(err.Error()) > 300 {
		t.Fatalf("the error repeats %d bytes of the server's header", len(err.Error()))
	}
}

// newLimitedRangeTestJob is newRangeTestJob with at most two chunk downloads
// at a time, so that chunks are still waiting for a download slot when the
// first chunks fail.
func newLimitedRangeTestJob(t *testing.T, desc ocispec.Descriptor) (*layerUnpackJob, context.CancelCauseFunc) {
	t.Helper()
	return newRangeTestJobWithLimits(t, desc, 2, 2)
}

// newRangeTestJobWithLimits returns a job whose downloads are limited to global at a time
// in total and to perImage at a time for the image.
func newRangeTestJobWithLimits(t *testing.T, desc ocispec.Descriptor, global, perImage int64) (*layerUnpackJob, context.CancelCauseFunc) {
	t.Helper()
	ctx, cancel := context.WithCancelCause(context.Background())
	t.Cleanup(func() { cancel(nil) })
	storage, err := newLayerUnpackDiskStorage(t.TempDir())
	if err != nil {
		t.Fatalf("cannot create layer unpack storage: %v", err)
	}
	jobs, err := newUnpackJobs(ctx, &config.Parallel{
		Enable: true,
		ParallelConfig: config.ParallelConfig{
			DiscardUnpackedLayers:          true,
			MaxConcurrentDownloads:         global,
			MaxConcurrentDownloadsPerImage: perImage,
		},
	}, storage)
	if err != nil {
		t.Fatalf("cannot create unpack jobs: %v", err)
	}
	job, err := jobs.AddLayerJob(desc.Digest.String(), desc.Digest.String(), cancel)
	if err != nil {
		t.Fatalf("cannot add layer job: %v", err)
	}
	return job, cancel
}

// plainGETs counts the GET requests without a Range header.
func plainGETs(reqs []recordedRequest) int {
	n := 0
	for _, r := range reqs {
		if r.method == http.MethodGet && r.rng == "" {
			n++
		}
	}
	return n
}

// answerChunk returns a handler that answers the probe and every chunk except chunk i
// with a correct 206, and chunk i with answer.
func answerChunk(layer []byte, i int, answer http.HandlerFunc) func([]byte) http.HandlerFunc {
	return func([]byte) http.HandlerFunc {
		return func(w http.ResponseWriter, r *http.Request) {
			if isProbe(r) || r.Header.Get("Range") != chunkRange(i) {
				serveRanges(layer)(w, r)
				return
			}
			answer(w, r)
		}
	}
}

// TestParallelFetch downloads a layer from servers that answer the requests in
// different ways, and checks the result and the requests the downloader sent.
func TestParallelFetch(t *testing.T) {
	type testCase struct {
		name string
		// size is the layer size. 0 means rangeTestLayerSize.
		size int
		// limited allows at most two chunk downloads at a time.
		limited bool
		// handler returns the server's handler for the layer.
		handler func(layer []byte) http.HandlerFunc
		// wantErr is part of the error the download must fail with. Empty means
		// the download must succeed and write the layer.
		wantErr       string
		wantPlainGETs int
		// check makes further checks of the requests.
		check func(t *testing.T, reqs []recordedRequest)
	}
	chunkAnswers200 := func(layer []byte) http.HandlerFunc {
		return func(w http.ResponseWriter, r *http.Request) {
			if isProbe(r) {
				serveRanges(layer)(w, r)
				return
			}
			serveIgnoringRange(layer)(w, r)
		}
	}
	tests := []testCase{
		{
			name:    "server answers 206",
			handler: serveRanges,
			check: func(t *testing.T, reqs []recordedRequest) {
				if n := len(reqs); n != 1+rangeTestNumChunks {
					t.Errorf("expected the probe and %d chunk requests, got %d requests: %v", rangeTestNumChunks, n, reqs)
				}
			},
		},
		{
			// The server advertises ranges and still ignores them. The reply to the
			// probe is the whole layer, and the downloader writes it.
			name:    "server ignores Range",
			handler: serveIgnoringRange,
			check: func(t *testing.T, reqs []recordedRequest) {
				if len(reqs) != 1 || !strings.HasPrefix(reqs[0].rng, "bytes=0-1") {
					t.Errorf("expected only the probe, got %v", reqs)
				}
			},
		},
		{
			// The probe gets a 206, and the chunk requests get a 200.
			name:          "chunks answered with 200",
			handler:       chunkAnswers200,
			wantPlainGETs: 1,
		},
		{
			name:          "chunks answered with 200, limited concurrency",
			limited:       true,
			handler:       chunkAnswers200,
			wantPlainGETs: 1,
		},
		{
			name:    "layer size not a multiple of the chunk size",
			size:    3*rangeTestChunkSize + 500,
			handler: serveRanges,
		},
		{
			name:          "layer size not a multiple of the chunk size, chunks answered with 200",
			size:          3*rangeTestChunkSize + 500,
			handler:       chunkAnswers200,
			wantPlainGETs: 1,
		},
	}
	// Cases whose handler needs the layer to build the wrong reply.
	wrongReplies := []struct {
		name    string
		wantErr string
		answer  func(layer []byte) http.HandlerFunc
		check   func(t *testing.T, reqs []recordedRequest)
	}{
		{
			name:    "chunk answered with the wrong Content-Range",
			wantErr: chunkRange(1),
			answer: func(layer []byte) http.HandlerFunc {
				return func(w http.ResponseWriter, r *http.Request) {
					w.Header().Set("Content-Range", "bytes 0-999/4000")
					w.Header().Set("Content-Length", strconv.Itoa(rangeTestChunkSize))
					w.WriteHeader(http.StatusPartialContent)
					w.Write(layer[:rangeTestChunkSize])
				}
			},
			check: func(t *testing.T, reqs []recordedRequest) {
				n := 0
				for _, r := range reqs {
					if r.rng == chunkRange(1) {
						n++
					}
				}
				if n != 1 {
					t.Errorf("expected the bad chunk to be requested once, got %d requests", n)
				}
			},
		},
		{
			name:    "chunk answered with a 206 without Content-Range",
			wantErr: "Content-Range",
			answer: func(layer []byte) http.HandlerFunc {
				return func(w http.ResponseWriter, r *http.Request) {
					w.Header().Set("Content-Length", strconv.Itoa(rangeTestChunkSize))
					w.WriteHeader(http.StatusPartialContent)
					w.Write(layer[:rangeTestChunkSize])
				}
			},
		},
	}
	for _, wr := range wrongReplies {
		tests = append(tests, testCase{
			name:    wr.name,
			wantErr: wr.wantErr,
			check:   wr.check,
			handler: func(layer []byte) http.HandlerFunc {
				return answerChunk(layer, 1, wr.answer(layer))(layer)
			},
		})
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			size := tc.size
			if size == 0 {
				size = rangeTestLayerSize
			}
			layer := testutil.NewTestRand(t).RandomByteData(int64(size))
			desc := ocispec.Descriptor{Digest: digest.FromBytes(layer), Size: int64(len(layer))}
			srv := newRangeTestServer(t, tc.handler(layer))
			var job *layerUnpackJob
			var cancel context.CancelCauseFunc
			if tc.limited {
				job, cancel = newLimitedRangeTestJob(t, desc)
			} else {
				job, cancel = newRangeTestJob(t, desc)
			}

			got, err := fetchRangeTestLayer(t, srv, desc, job, cancel)
			if tc.wantErr != "" {
				if err == nil || !strings.Contains(err.Error(), tc.wantErr) {
					t.Fatalf("expected an error that contains %q, got %v", tc.wantErr, err)
				}
			} else {
				if err != nil {
					t.Fatalf("unexpected fetch error: %v", err)
				}
				if !bytes.Equal(got, layer) {
					t.Fatal("the file the downloader wrote does not equal the layer")
				}
			}
			reqs := srv.requests()
			if n := plainGETs(reqs); n != tc.wantPlainGETs {
				t.Errorf("expected %d plain GETs, got %d: %v", tc.wantPlainGETs, n, reqs)
			}
			if tc.check != nil {
				tc.check(t, reqs)
			}
		})
	}
}

// TestGetContentWithRangeRejectsMismatched206 answers a ranged GET with a 206 that
// does not match the request. The reply must be rejected with an error that names
// the requested range and what the server sent, and its body must be closed.
func TestGetContentWithRangeRejectsMismatched206(t *testing.T) {
	tests := []struct {
		name          string
		contentRange  string
		contentLength int
		wantInError   []string
	}{
		{"wrong Content-Range", "bytes 10-19/100", 10, []string{"bytes=0-9", "bytes 10-19/100"}},
		{"wrong Content-Length", "bytes 0-9/100", 5, []string{"bytes=0-9", "5"}},
		{"Content-Length of zero", "bytes 0-9/100", 0, []string{"bytes=0-9", "Content-Length 0"}},
		{"total size of zero", "bytes 0-9/0", 10, []string{"bytes=0-9", "bytes 0-9/0"}},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			srv := newRangeTestServer(t, func(w http.ResponseWriter, r *http.Request) {
				w.Header().Set("Content-Range", tc.contentRange)
				w.Header().Set("Content-Length", strconv.Itoa(tc.contentLength))
				w.WriteHeader(http.StatusPartialContent)
				w.Write(make([]byte, tc.contentLength))
			})
			tr := &closeTrackingTransport{}
			_, err := GetContentWithRange(context.Background(), srv.URL, tr, 0, 9)
			if err == nil {
				t.Fatal("expected an error")
			}
			for _, want := range tc.wantInError {
				if !strings.Contains(err.Error(), want) {
					t.Errorf("error %q does not name %q", err, want)
				}
			}
			if !tr.closed.Load() {
				t.Error("response body was not closed")
			}
		})
	}
}

// TestParallelFetchHoldsSlotForEveryRequest allows one download at a time and checks, in
// the server, that the downloader holds that download slot during every request. A server
// that ignores Range answers the first request with the whole layer, so that reply must not
// wait for a slot.
func TestParallelFetchHoldsSlotForEveryRequest(t *testing.T) {
	layer, desc := newRangeTestLayer(t)
	job, cancel := newRangeTestJobWithLimits(t, desc, 1, 1)
	var withoutSlot atomic.Int32
	srv := newRangeTestServer(t, func(w http.ResponseWriter, r *http.Request) {
		// The only slot is free when TryAcquire succeeds.
		if job.concurrentDownloadsLimiter.smp.TryAcquire(1) {
			job.concurrentDownloadsLimiter.smp.Release(1)
			withoutSlot.Add(1)
		}
		serveIgnoringRange(layer)(w, r)
	})
	got, err := fetchRangeTestLayer(t, srv, desc, job, cancel)
	if err != nil {
		t.Fatalf("download failed: %v", err)
	}
	if !bytes.Equal(got, layer) {
		t.Fatal("downloaded layer differs from the layer")
	}
	if n := withoutSlot.Load(); n != 0 {
		t.Fatalf("%d of %d requests were sent without a download slot", n, len(srv.requests()))
	}
}

// TestAcquireDownloadReleasesImageSlotWhenCancelled cancels AcquireDownload while it waits
// for a global slot, after it took a slot of the image. The image slot must be released.
func TestAcquireDownloadReleasesImageSlotWhenCancelled(t *testing.T) {
	_, desc := newRangeTestLayer(t)
	job, _ := newRangeTestJobWithLimits(t, desc, 2, 2)
	// Hold both global slots, as downloads of other images do.
	if err := job.globalConcurrentDownloadsLimiter.Acquire(context.Background(), 2); err != nil {
		t.Fatal(err)
	}
	defer job.globalConcurrentDownloadsLimiter.Release(2)

	ctx, cancelAcquire := context.WithCancel(context.Background())
	done := make(chan error, 1)
	go func() { done <- job.AcquireDownload(ctx, 1) }()
	// Wait until AcquireDownload holds one of the two image slots.
	waitFor(t, "an image slot to be taken", func() bool {
		if job.concurrentDownloadsLimiter.smp.TryAcquire(2) {
			job.concurrentDownloadsLimiter.smp.Release(2)
			return false
		}
		return true
	})
	cancelAcquire()
	if err := <-done; err == nil {
		t.Fatal("expected AcquireDownload to fail when cancelled")
	}
	if !job.concurrentDownloadsLimiter.smp.TryAcquire(2) {
		t.Fatal("the image slot taken by the cancelled AcquireDownload was not released")
	}
	job.concurrentDownloadsLimiter.smp.Release(2)
}
