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
	"io"
	"net/http"
	"net/http/httptest"
	"strconv"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"github.com/awslabs/soci-snapshotter/util/testutil"
	"github.com/containerd/containerd/v2/pkg/reference"
	"github.com/opencontainers/go-digest"
	ocispec "github.com/opencontainers/image-spec/specs-go/v1"
	"oras.land/oras-go/v2/content/memory"
)

const (
	idleTestChunkSize = 1000
	idleTestLayerSize = 4 * idleTestChunkSize
	idleTestTimeout   = 200 * time.Millisecond
)

// serverThatStops serves a layer. For the request that stop selects, it sends the
// headers and half of the body, and then sends nothing more until the test ends.
func serverThatStops(t *testing.T, layer []byte, stop func(r *http.Request) bool) *httptest.Server {
	t.Helper()
	release := make(chan struct{})
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method == http.MethodGet && stop(r) {
			body := layer
			if rng := r.Header.Get("Range"); rng != "" {
				var lower, upper int
				if _, err := sscanRange(rng, &lower, &upper); err != nil {
					http.Error(w, err.Error(), http.StatusBadRequest)
					return
				}
				body = layer[lower : upper+1]
				w.Header().Set("Content-Range", "bytes "+strconv.Itoa(lower)+"-"+strconv.Itoa(upper)+"/"+strconv.Itoa(len(layer)))
				w.Header().Set("Content-Length", strconv.Itoa(len(body)))
				w.Header().Set("Accept-Ranges", "bytes")
				w.WriteHeader(http.StatusPartialContent)
			} else {
				w.Header().Set("Content-Length", strconv.Itoa(len(body)))
				w.WriteHeader(http.StatusOK)
			}
			w.Write(body[:len(body)/2])
			w.(http.Flusher).Flush()
			select {
			case <-release:
			case <-r.Context().Done():
			}
			return
		}
		w.Header().Set("Accept-Ranges", "bytes")
		http.ServeContent(w, r, "", time.Time{}, bytes.NewReader(layer))
	}))
	t.Cleanup(func() {
		close(release)
		srv.Close()
	})
	return srv
}

func sscanRange(h string, lower, upper *int) (int, error) {
	spec, ok := strings.CutPrefix(h, "bytes=")
	if !ok {
		return 0, errors.New("bad range")
	}
	a, b, ok := strings.Cut(spec, "-")
	if !ok {
		return 0, errors.New("bad range")
	}
	var err error
	if *lower, err = strconv.Atoi(a); err != nil {
		return 0, err
	}
	if *upper, err = strconv.Atoi(b); err != nil {
		return 0, err
	}
	return 2, nil
}

// fetchIdleTestLayer downloads the layer from srv with the parallel fetcher, with the
// idle timeout set to idleTestTimeout.
func fetchIdleTestLayer(t *testing.T, srv *httptest.Server, desc ocispec.Descriptor, chunkSize int64) ([]byte, error) {
	t.Helper()
	refspec, err := reference.Parse(strings.TrimPrefix(srv.URL, "http://") + "/repo:tag")
	if err != nil {
		t.Fatal(err)
	}
	blobStore, err := newRemoteBlobStore(refspec, http.DefaultClient, true)
	if err != nil {
		t.Fatal(err)
	}
	ctx, cancel := context.WithCancelCause(context.Background())
	t.Cleanup(func() { cancel(nil) })
	job := newTestLayerJob(ctx, t, cancel, desc)
	fetcher, err := newParallelArtifactFetcher(refspec, &fakeLocalStore{Store: memory.New()}, blobStore,
		job, chunkSize, newAsyncVerifier(desc.Digest.Verifier()))
	if err != nil {
		t.Fatal(err)
	}
	fetcher.idleReadTimeout = idleTestTimeout

	// A download whose reply stops sending bytes, and that never times out, blocks this
	// test until its deadline.
	fetchCtx, cancelFetch := context.WithTimeout(context.Background(), 20*time.Second)
	defer cancelFetch()
	rc, _, err := fetcher.Fetch(fetchCtx, desc)
	if err != nil {
		return nil, err
	}
	defer rc.Close()
	return io.ReadAll(rc)
}

func newIdleTestLayer(t *testing.T) ([]byte, ocispec.Descriptor) {
	t.Helper()
	layer := testutil.NewTestRand(t).RandomByteData(idleTestLayerSize)
	return layer, ocispec.Descriptor{Digest: digest.FromBytes(layer), Size: int64(len(layer))}
}

// TestChunkReplyWithoutBytesResumes stops sending bytes partway through the reply to one
// chunk request. The read must time out, and the downloader must request the missing bytes.
func TestChunkReplyWithoutBytesResumes(t *testing.T) {
	layer, desc := newIdleTestLayer(t)
	srv := serverThatStops(t, layer, func(r *http.Request) bool {
		return r.Header.Get("Range") == "bytes=1000-1999"
	})

	start := time.Now()
	got, err := fetchIdleTestLayer(t, srv, desc, idleTestChunkSize)
	if err != nil {
		t.Fatalf("download failed: %v", err)
	}
	if !bytes.Equal(got, layer) {
		t.Fatal("downloaded layer differs from the layer")
	}
	if elapsed := time.Since(start); elapsed > 5*time.Second {
		t.Fatalf("the download took %s", elapsed)
	}
}

// TestSingleReplyWithoutBytesResumes stops sending bytes partway through the reply for a
// layer that is downloaded in one request.
func TestSingleReplyWithoutBytesResumes(t *testing.T) {
	layer, desc := newIdleTestLayer(t)
	srv := serverThatStops(t, layer, func(r *http.Request) bool {
		return r.Header.Get("Range") == ""
	})

	start := time.Now()
	got, err := fetchIdleTestLayer(t, srv, desc, 0) // 0 downloads the layer in one request
	if err != nil {
		t.Fatalf("download failed: %v", err)
	}
	if !bytes.Equal(got, layer) {
		t.Fatal("downloaded layer differs from the layer")
	}
	if elapsed := time.Since(start); elapsed > 5*time.Second {
		t.Fatalf("the download took %s", elapsed)
	}
}

// fakeTimer is a timer that a test fires itself.
type fakeTimer struct {
	d       time.Duration
	f       func()
	stopped atomic.Bool
}

func (t *fakeTimer) Stop() bool { return !t.stopped.Swap(true) }

// fakeTimers records the timers that an idleTimeoutReader starts.
type fakeTimers struct {
	armed chan *fakeTimer
}

func newFakeTimers() *fakeTimers {
	return &fakeTimers{armed: make(chan *fakeTimer, 100)}
}

func (ft *fakeTimers) afterFunc(d time.Duration, f func()) stopper {
	t := &fakeTimer{d: d, f: f}
	ft.armed <- t
	return t
}

// chunkReader returns one chunk per Read, then io.EOF.
type chunkReader struct {
	chunks [][]byte
}

func (r *chunkReader) Read(p []byte) (int, error) {
	if len(r.chunks) == 0 {
		return 0, io.EOF
	}
	n := copy(p, r.chunks[0])
	r.chunks = r.chunks[1:]
	return n, nil
}

func (r *chunkReader) Close() error { return nil }

// TestIdleTimeoutAppliesToEachRead checks that every read starts its own timer for the
// idle timeout and stops it when the read returns. So a reply that keeps sending bytes
// never times out, however long it takes in total.
func TestIdleTimeoutAppliesToEachRead(t *testing.T) {
	body := &chunkReader{chunks: [][]byte{[]byte("ab"), []byte("cd"), []byte("ef")}}
	timers := newFakeTimers()
	r := newIdleTimeoutReader(body, func() { t.Error("the request was cancelled") }, idleTestTimeout)
	r.afterFunc = timers.afterFunc

	got, err := io.ReadAll(r)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if string(got) != "abcdef" {
		t.Fatalf("got %q, want %q", got, "abcdef")
	}
	close(timers.armed)
	n := 0
	for timer := range timers.armed {
		n++
		if timer.d != idleTestTimeout {
			t.Errorf("timer %d: duration %s, want %s", n, timer.d, idleTestTimeout)
		}
		if !timer.stopped.Load() {
			t.Errorf("timer %d was not stopped when its read returned", n)
		}
	}
	// Three reads with data and one that returns io.EOF.
	if n != 4 {
		t.Fatalf("expected 4 timers, one per read, got %d", n)
	}
}

// blockingReader blocks every Read until its request is cancelled.
type blockingReader struct {
	cancelled chan struct{}
}

func (r *blockingReader) Read([]byte) (int, error) {
	<-r.cancelled
	return 0, context.Canceled
}

func (r *blockingReader) Close() error { return nil }

// TestIdleTimeoutFiresOnBlockedRead fires the timer of a read that is blocked. The
// request must be cancelled and the read must fail with errIdleTimeout.
func TestIdleTimeoutFiresOnBlockedRead(t *testing.T) {
	body := &blockingReader{cancelled: make(chan struct{})}
	timers := newFakeTimers()
	r := newIdleTimeoutReader(body, func() { close(body.cancelled) }, idleTestTimeout)
	r.afterFunc = timers.afterFunc

	errCh := make(chan error, 1)
	go func() {
		_, err := r.Read(make([]byte, 10))
		errCh <- err
	}()
	timer := <-timers.armed
	timer.f()
	if err := <-errCh; !errors.Is(err, errIdleTimeout) {
		t.Fatalf("expected %v, got %v", errIdleTimeout, err)
	}
}

// TestCancelledReadWithoutTimeoutKeepsItsError checks that a read that fails for
// another reason keeps its error when the timer did not fire.
func TestCancelledReadWithoutTimeoutKeepsItsError(t *testing.T) {
	body := &blockingReader{cancelled: make(chan struct{})}
	close(body.cancelled)
	timers := newFakeTimers()
	r := newIdleTimeoutReader(body, func() {}, idleTestTimeout)
	r.afterFunc = timers.afterFunc

	if _, err := r.Read(make([]byte, 10)); !errors.Is(err, context.Canceled) || errors.Is(err, errIdleTimeout) {
		t.Fatalf("expected %v, got %v", context.Canceled, err)
	}
}
