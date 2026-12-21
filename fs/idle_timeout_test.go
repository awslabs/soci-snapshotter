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
	"sync"
	"sync/atomic"
	"testing"
	"time"

	socihttp "github.com/awslabs/soci-snapshotter/internal/http"
	"github.com/awslabs/soci-snapshotter/util/testutil"
	"github.com/containerd/containerd/v2/pkg/reference"
	rhttp "github.com/hashicorp/go-retryablehttp"
	"github.com/opencontainers/go-digest"
	ocispec "github.com/opencontainers/image-spec/specs-go/v1"
	"oras.land/oras-go/v2/content/memory"
)

const (
	idleTestChunkSize = 1000
	idleTestLayerSize = 4 * idleTestChunkSize
	// idleTestTimeout is long enough that a healthy reply does not time out on a busy host.
	idleTestTimeout = time.Second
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
	client := &http.Client{Transport: &idleTimeoutTransport{base: http.DefaultTransport, idle: idleTestTimeout}}
	return fetchIdleTestLayerWithClient(t, srv, client, desc, chunkSize)
}

// fetchIdleTestLayerWithClient is fetchIdleTestLayer with the given HTTP client.
func fetchIdleTestLayerWithClient(t *testing.T, srv *httptest.Server, client *http.Client, desc ocispec.Descriptor, chunkSize int64) ([]byte, error) {
	t.Helper()
	refspec, err := reference.Parse(strings.TrimPrefix(srv.URL, "http://") + "/repo:tag")
	if err != nil {
		t.Fatal(err)
	}
	blobStore, err := newRemoteBlobStore(refspec, client, true)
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

// TestReplyWithoutBytesResumes stops sending bytes partway through one reply. The read must
// time out, and the downloader must request the missing bytes.
func TestReplyWithoutBytesResumes(t *testing.T) {
	for _, tc := range []struct {
		name string
		// chunkSize 0 downloads the layer in one request.
		chunkSize int64
		stop      func(r *http.Request) bool
	}{
		{"chunk request", idleTestChunkSize, func(r *http.Request) bool { return r.Header.Get("Range") == "bytes=1000-1999" }},
		{"layer downloaded in one request", 0, func(r *http.Request) bool { return r.Header.Get("Range") == "" }},
	} {
		t.Run(tc.name, func(t *testing.T) {
			layer, desc := newIdleTestLayer(t)
			srv := serverThatStops(t, layer, tc.stop)

			start := time.Now()
			got, err := fetchIdleTestLayer(t, srv, desc, tc.chunkSize)
			if err != nil {
				t.Fatalf("download failed: %v", err)
			}
			if !bytes.Equal(got, layer) {
				t.Fatal("downloaded layer differs from the layer")
			}
			if elapsed := time.Since(start); elapsed > 5*time.Second {
				t.Fatalf("the download took %s", elapsed)
			}
		})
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

// TestTimerFiredAfterReadReturnedHasNoEffect fires the timer of a read after the read
// has returned and before the timer is stopped. The request must not be cancelled.
func TestTimerFiredAfterReadReturnedHasNoEffect(t *testing.T) {
	body := &chunkReader{chunks: [][]byte{[]byte("ab")}}
	timers := newFakeTimers()
	r := newIdleTimeoutReader(body, func() { t.Error("the request was cancelled") }, idleTestTimeout)
	r.afterFunc = timers.afterFunc

	if _, err := r.Read(make([]byte, 10)); err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	// The callback of a time.Timer can run after its read returned, if Stop came too
	// late. The fake timer runs it here, after the read.
	(<-timers.armed).f()
	if _, err := r.Read(make([]byte, 10)); err != io.EOF {
		t.Fatalf("expected io.EOF, got %v", err)
	}
}

// TestTimedOutReadKeepsItsOwnError fires the timer of a blocked read whose body fails
// with another error. The error must match both errIdleTimeout and the body's error.
func TestTimedOutReadKeepsItsOwnError(t *testing.T) {
	errReset := errors.New("connection reset")
	body := &blockingReader{cancelled: make(chan struct{})}
	timers := newFakeTimers()
	r := newIdleTimeoutReader(&errAfterCancel{body, errReset}, func() { close(body.cancelled) }, idleTestTimeout)
	r.afterFunc = timers.afterFunc

	errCh := make(chan error, 1)
	go func() {
		_, err := r.Read(make([]byte, 10))
		errCh <- err
	}()
	(<-timers.armed).f()
	err := <-errCh
	if !errors.Is(err, errIdleTimeout) || !errors.Is(err, errReset) {
		t.Fatalf("expected an error matching %v and %v, got %v", errIdleTimeout, errReset, err)
	}
}

// errAfterCancel is a body whose read blocks until the request is cancelled, and then
// fails with err.
type errAfterCancel struct {
	*blockingReader
	err error
}

func (r *errAfterCancel) Read(p []byte) (int, error) {
	r.blockingReader.Read(p)
	return 0, r.err
}

// noAuthHandler authorizes nothing.
type noAuthHandler struct{}

func (noAuthHandler) HandleChallenge(context.Context, *http.Response) error { return nil }
func (noAuthHandler) AuthorizeRequest(_ context.Context, r *http.Request) (*http.Request, error) {
	return r, nil
}

// newIsolatedTestClient returns the client that isolatedClient makes from a retrying client
// whose transport has the given response header timeout.
func newIsolatedTestClient(t *testing.T, headerTimeout time.Duration) *http.Client {
	t.Helper()
	retryClient := rhttp.NewClient()
	retryClient.Logger = nil
	retryClient.RetryMax = 3
	retryClient.RetryWaitMin = time.Millisecond
	retryClient.RetryWaitMax = 2 * time.Second
	retryClient.HTTPClient.Transport.(*http.Transport).ResponseHeaderTimeout = headerTimeout
	authClient, err := socihttp.NewAuthClient(noAuthHandler{}, socihttp.WithRetryableClient(retryClient))
	if err != nil {
		t.Fatal(err)
	}
	return isolatedClientWithIdleTimeout(&http.Client{Transport: authClient}, idleTestTimeout)
}

// TestIsolatedClientKeepsResponseHeaderTimeout sends no response headers for the first
// attempt of every request. The attempt must time out after the response header timeout,
// and the retry must download the layer.
func TestIsolatedClientKeepsResponseHeaderTimeout(t *testing.T) {
	layer, desc := newIdleTestLayer(t)
	var mu sync.Mutex
	seen := map[string]bool{}
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		key := r.Method + " " + r.Header.Get("Range")
		mu.Lock()
		first := !seen[key]
		seen[key] = true
		mu.Unlock()
		if first {
			<-r.Context().Done()
			return
		}
		w.Header().Set("Accept-Ranges", "bytes")
		http.ServeContent(w, r, "", time.Time{}, bytes.NewReader(layer))
	}))
	t.Cleanup(srv.Close)

	got, err := fetchIdleTestLayerWithClient(t, srv, newIsolatedTestClient(t, 100*time.Millisecond), desc, idleTestChunkSize)
	if err != nil {
		t.Fatalf("download failed: %v", err)
	}
	if !bytes.Equal(got, layer) {
		t.Fatal("downloaded layer differs from the layer")
	}
}

// TestRetryWaitsDoNotCountTowardIdleTimeout answers the first two attempts of each request
// with 429 and Retry-After, so that the retrying client waits longer than the idle timeout
// before the request succeeds. The download must succeed.
func TestRetryWaitsDoNotCountTowardIdleTimeout(t *testing.T) {
	layer, desc := newIdleTestLayer(t)
	var mu sync.Mutex
	attempts := map[string]int{}
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		key := r.Method + " " + r.Header.Get("Range")
		mu.Lock()
		attempts[key]++
		n := attempts[key]
		mu.Unlock()
		if n <= 2 {
			w.Header().Set("Retry-After", "1")
			w.WriteHeader(http.StatusTooManyRequests)
			return
		}
		w.Header().Set("Accept-Ranges", "bytes")
		http.ServeContent(w, r, "", time.Time{}, bytes.NewReader(layer))
	}))
	t.Cleanup(srv.Close)

	got, err := fetchIdleTestLayerWithClient(t, srv, newIsolatedTestClient(t, time.Second), desc, 0)
	if err != nil {
		t.Fatalf("download failed: %v", err)
	}
	if !bytes.Equal(got, layer) {
		t.Fatal("downloaded layer differs from the layer")
	}
}

// TestFirstRangedReplyWithoutBytesDoesNotBlock answers the first ranged request of a layer
// with the headers of a 206 and then sends nothing. The read of that reply must time out,
// and the download must go on.
func TestFirstRangedReplyWithoutBytesDoesNotBlock(t *testing.T) {
	layer, desc := newIdleTestLayer(t)
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method == http.MethodGet && r.Header.Get("Range") == "bytes=0-1" {
			w.Header().Set("Accept-Ranges", "bytes")
			w.Header().Set("Content-Range", "bytes 0-1/"+strconv.Itoa(len(layer)))
			w.Header().Set("Content-Length", "2")
			w.WriteHeader(http.StatusPartialContent)
			w.(http.Flusher).Flush()
			<-r.Context().Done()
			return
		}
		w.Header().Set("Accept-Ranges", "bytes")
		http.ServeContent(w, r, "", time.Time{}, bytes.NewReader(layer))
	}))
	t.Cleanup(srv.Close)

	got, err := fetchIdleTestLayer(t, srv, desc, idleTestChunkSize)
	if err != nil {
		t.Fatalf("download failed: %v", err)
	}
	if !bytes.Equal(got, layer) {
		t.Fatal("downloaded layer differs from the layer")
	}
}

// TestTimerOfPreviousReadDoesNotCancelNextRead fires the timer of a read after the next
// read has started. The request must not be cancelled.
func TestTimerOfPreviousReadDoesNotCancelNextRead(t *testing.T) {
	body := &chunkReader{chunks: [][]byte{[]byte("ab"), []byte("cd")}}
	timers := newFakeTimers()
	r := newIdleTimeoutReader(body, func() { t.Error("the request was cancelled") }, idleTestTimeout)
	first := true
	r.afterFunc = func(d time.Duration, f func()) stopper {
		timer := timers.afterFunc(d, f)
		if first {
			first = false
			return timer
		}
		// The second read starts its timer. The timer of the first read fires now.
		(<-timers.armed).f()
		return timer
	}
	if _, err := r.Read(make([]byte, 2)); err != nil {
		t.Fatal(err)
	}
	if _, err := r.Read(make([]byte, 2)); err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
}

// countingTransport counts CloseIdleConnections calls and the requests it serves.
type countingTransport struct {
	http.RoundTripper
	closeIdle atomic.Int32
}

func (c *countingTransport) CloseIdleConnections() { c.closeIdle.Add(1) }

func TestIdleTimeoutTransportForwardsCloseIdleConnections(t *testing.T) {
	base := &countingTransport{RoundTripper: http.DefaultTransport}
	client := &http.Client{Transport: &idleTimeoutTransport{base: base, idle: idleTestTimeout}}
	client.CloseIdleConnections()
	if n := base.closeIdle.Load(); n != 1 {
		t.Fatalf("expected 1 CloseIdleConnections call on the base transport, got %d", n)
	}
}

// TestIsolatedClientWithoutAuthClientHasIdleTimeout gives isolatedClient a client that
// is not an auth client, as containerd's built-in plugin does, and a server that stops
// sending bytes. The read must fail with errIdleTimeout.
func TestIsolatedClientWithoutAuthClientHasIdleTimeout(t *testing.T) {
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Length", "10")
		w.Write([]byte("ab"))
		w.(http.Flusher).Flush()
		<-r.Context().Done()
	}))
	t.Cleanup(srv.Close)
	client := isolatedClientWithIdleTimeout(&http.Client{}, idleTestTimeout)
	resp, err := client.Get(srv.URL)
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()
	if _, err := io.ReadAll(resp.Body); !errors.Is(err, errIdleTimeout) {
		t.Fatalf("expected %v, got %v", errIdleTimeout, err)
	}
}
