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

func TestParallelFetchServerIgnoresRange(t *testing.T) {
	layer, desc := newRangeTestLayer(t)
	srv := newRangeTestServer(t, serveIgnoringRange(layer))
	job, cancel := newRangeTestJob(t, desc)

	got, err := fetchRangeTestLayer(t, srv, desc, job, cancel)
	if err != nil {
		t.Fatalf("unexpected fetch error: %v", err)
	}
	if !bytes.Equal(got, layer) {
		t.Fatal("the file the downloader wrote does not equal the layer")
	}
}

func TestParallelFetchServerAnswers206(t *testing.T) {
	layer, desc := newRangeTestLayer(t)
	srv := newRangeTestServer(t, serveRanges(layer))
	job, cancel := newRangeTestJob(t, desc)

	got, err := fetchRangeTestLayer(t, srv, desc, job, cancel)
	if err != nil {
		t.Fatalf("unexpected fetch error: %v", err)
	}
	if !bytes.Equal(got, layer) {
		t.Fatal("the file the downloader wrote does not equal the layer")
	}
	for _, r := range srv.requests() {
		if r.method == http.MethodGet && r.rng == "" {
			t.Fatal("unexpected GET without a Range header")
		}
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

func TestGetContentWithRangeWrongContentRange(t *testing.T) {
	srv := newRangeTestServer(t, func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Range", "bytes 10-19/100")
		w.Header().Set("Content-Length", "10")
		w.WriteHeader(http.StatusPartialContent)
		w.Write(make([]byte, 10))
	})
	tr := &closeTrackingTransport{}
	_, err := GetContentWithRange(context.Background(), srv.URL, tr, 0, 9)
	if err == nil {
		t.Fatal("expected an error for a Content-Range that is not the requested range")
	}
	for _, want := range []string{"bytes=0-9", "bytes 10-19/100"} {
		if !strings.Contains(err.Error(), want) {
			t.Fatalf("error %q does not name %q", err, want)
		}
	}
	if !tr.closed.Load() {
		t.Fatal("response body was not closed")
	}
}

func TestGetContentWithRangeWrongContentLength(t *testing.T) {
	srv := newRangeTestServer(t, func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Range", "bytes 0-9/100")
		w.Header().Set("Content-Length", "5")
		w.WriteHeader(http.StatusPartialContent)
		w.Write(make([]byte, 5))
	})
	tr := &closeTrackingTransport{}
	_, err := GetContentWithRange(context.Background(), srv.URL, tr, 0, 9)
	if err == nil {
		t.Fatal("expected an error for a Content-Length that is not the requested length")
	}
	for _, want := range []string{"bytes=0-9", "5"} {
		if !strings.Contains(err.Error(), want) {
			t.Fatalf("error %q does not name %q", err, want)
		}
	}
	if !tr.closed.Load() {
		t.Fatal("response body was not closed")
	}
}

func TestParallelFetchWrongContentRangeFailsLayer(t *testing.T) {
	layer, desc := newRangeTestLayer(t)
	srv := newRangeTestServer(t, func(w http.ResponseWriter, r *http.Request) {
		if isProbe(r) || r.Header.Get("Range") != chunkRange(1) {
			serveRanges(layer)(w, r)
			return
		}
		w.Header().Set("Content-Range", "bytes 0-999/4000")
		w.Header().Set("Content-Length", strconv.Itoa(rangeTestChunkSize))
		w.WriteHeader(http.StatusPartialContent)
		w.Write(layer[:rangeTestChunkSize])
	})
	job, cancel := newRangeTestJob(t, desc)

	_, err := fetchRangeTestLayer(t, srv, desc, job, cancel)
	if err == nil {
		t.Fatal("expected the layer download to fail")
	}
	if !strings.Contains(err.Error(), chunkRange(1)) {
		t.Fatalf("error %q does not name the requested range", err)
	}
	for _, r := range srv.requests() {
		if r.method == http.MethodGet && r.rng == "" {
			t.Fatal("the downloader fell back to a plain GET")
		}
	}
	n := 0
	for _, r := range srv.requests() {
		if r.rng == chunkRange(1) {
			n++
		}
	}
	if n != 1 {
		t.Fatalf("expected the bad chunk to be requested once, got %d requests", n)
	}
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

func TestParallelFetchProbe200UsesOnePlainGET(t *testing.T) {
	layer, desc := newRangeTestLayer(t)
	// The server advertises ranges and still ignores them.
	srv := newRangeTestServer(t, serveIgnoringRange(layer))
	job, cancel := newRangeTestJob(t, desc)

	if _, err := fetchRangeTestLayer(t, srv, desc, job, cancel); err != nil {
		t.Fatalf("unexpected fetch error: %v", err)
	}
	var probes, plain, other int
	for _, r := range srv.requests() {
		switch {
		case r.method != http.MethodGet:
		case r.rng == "bytes=0-1":
			probes++
		case r.rng == "":
			plain++
		default:
			other++
		}
	}
	if probes != 1 || plain != 1 || other != 0 {
		t.Fatalf("expected 1 probe, 1 plain GET and no other ranged GET, got %d, %d and %d: %v", probes, plain, other, srv.requests())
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

func TestParallelFetch206WithoutContentRangeFailsLayer(t *testing.T) {
	layer, desc := newRangeTestLayer(t)
	srv := newRangeTestServer(t, func(w http.ResponseWriter, r *http.Request) {
		if isProbe(r) {
			serveRanges(layer)(w, r)
			return
		}
		w.Header().Set("Content-Length", strconv.Itoa(rangeTestChunkSize))
		w.WriteHeader(http.StatusPartialContent)
		w.Write(layer[:rangeTestChunkSize])
	})
	job, cancel := newRangeTestJob(t, desc)

	if _, err := fetchRangeTestLayer(t, srv, desc, job, cancel); err == nil {
		t.Fatal("expected the layer download to fail")
	}
	for _, r := range srv.requests() {
		if r.method == http.MethodGet && r.rng == "" {
			t.Fatal("the downloader fell back to a plain GET")
		}
	}
}

// newLimitedRangeTestJob is newRangeTestJob with at most two chunk downloads
// at a time, so that chunks are still waiting for a download slot when the
// first chunks fail.
func newLimitedRangeTestJob(t *testing.T, desc ocispec.Descriptor) (*layerUnpackJob, context.CancelCauseFunc) {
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
			MaxConcurrentDownloads:         2,
			MaxConcurrentDownloadsPerImage: 2,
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

func TestParallelFetchChunk200WithLimitedConcurrency(t *testing.T) {
	layer, desc := newRangeTestLayer(t)
	srv := newRangeTestServer(t, func(w http.ResponseWriter, r *http.Request) {
		if isProbe(r) {
			serveRanges(layer)(w, r)
			return
		}
		serveIgnoringRange(layer)(w, r)
	})
	job, cancel := newLimitedRangeTestJob(t, desc)

	got, err := fetchRangeTestLayer(t, srv, desc, job, cancel)
	if err != nil {
		t.Fatalf("unexpected fetch error: %v", err)
	}
	if !bytes.Equal(got, layer) {
		t.Fatal("the file the downloader wrote does not equal the layer")
	}
	plain := 0
	for _, r := range srv.requests() {
		if r.method == http.MethodGet && r.rng == "" {
			plain++
		}
	}
	if plain != 1 {
		t.Fatalf("expected one plain GET, got %d", plain)
	}
}

func TestParallelFetchLayerSizeNotMultipleOfChunkSize(t *testing.T) {
	for _, name := range []string{"ranges", "ignores ranges"} {
		t.Run(name, func(t *testing.T) {
			layer := testutil.NewTestRand(t).RandomByteData(3*rangeTestChunkSize + 500)
			desc := ocispec.Descriptor{Digest: digest.FromBytes(layer), Size: int64(len(layer))}
			h := serveRanges(layer)
			if name == "ignores ranges" {
				h = func(w http.ResponseWriter, r *http.Request) {
					if isProbe(r) {
						serveRanges(layer)(w, r)
						return
					}
					serveIgnoringRange(layer)(w, r)
				}
			}
			srv := newRangeTestServer(t, h)
			job, cancel := newRangeTestJob(t, desc)

			got, err := fetchRangeTestLayer(t, srv, desc, job, cancel)
			if err != nil {
				t.Fatalf("unexpected fetch error: %v", err)
			}
			if !bytes.Equal(got, layer) {
				t.Fatal("the file the downloader wrote does not equal the layer")
			}
		})
	}
}
