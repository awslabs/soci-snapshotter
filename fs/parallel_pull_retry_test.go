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
	"context"
	"errors"
	"fmt"
	"io"
	gofs "io/fs"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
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

// downloadsOf returns the number of GETs of the layer's blob, without the
// authorization request.
func (p *pullFixture) downloadsOf(layer int) int {
	p.mu.Lock()
	defer p.mu.Unlock()
	return p.downloads[p.layers[layer].Digest.String()]
}

// TestFailedLayerDoesNotCancelLaterLayers fails the middle of three layers, as a pull
// that falls back to the container runtime for that layer does, and then prepares the
// last layer. The last layer must use the job of the first preload, and each layer
// other than the failed one must be downloaded once.
func TestFailedLayerDoesNotCancelLaterLayers(t *testing.T) {
	t.Parallel()
	p := newPullFixture(t, 3)
	layer2Done := p.finished(t, 2)
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	// Layer 1 fails after layer 2 has finished, so that a cancel of the other layers
	// would find layer 2's job and remove it.
	p.failLayerAfter(1, 0, layer2Done)

	if err := p.mount(ctx, 0); err != nil {
		t.Fatalf("pull of layer 0 failed: %v", err)
	}
	if err := p.mount(ctx, 1); err == nil {
		t.Fatal("expected the pull of layer 1 to fail")
	}
	if !p.fs.inProgressImageUnpacks.HasActiveJob(p.imageDigest, p.layers[2].Digest.String()) {
		t.Fatal("expected layer 2 to keep its job after layer 1 failed")
	}
	if err := p.mount(ctx, 2); err != nil {
		t.Fatalf("pull of layer 2 failed: %v", err)
	}
	p.fs.premounts.Wait()
	for _, layer := range []int{0, 2} {
		if n := p.downloadsOf(layer); n != 1 {
			t.Errorf("expected layer %d to be downloaded once, got %d downloads", layer, n)
		}
	}
	if images, layerJobs := p.jobCount(); images != 0 || layerJobs != 0 {
		t.Fatalf("expected no image record or layer job to remain, found %d image records and %d layer jobs", images, layerJobs)
	}
}

// TestRetryAfterFirstLayerFails fails layer 0 while layers 1 and 2 are still
// downloading. A retry of layer 0 must add a job only for layer 0, and layers 1 and 2
// must use the jobs of the first preload.
func TestRetryAfterFirstLayerFails(t *testing.T) {
	t.Parallel()
	p := newPullFixture(t, 3)
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	// Hold layers 1 and 2 back so that neither finishes before layer 0 fails.
	hold := make(chan struct{})
	for _, layer := range []int{1, 2} {
		p.setFault(layer, func(w http.ResponseWriter, r *http.Request) bool {
			select {
			case <-hold:
			case <-p.stop:
			case <-r.Context().Done():
			}
			return false
		})
	}
	p.failLayerAfter(0, 1, closedChan())

	if err := p.mount(ctx, 0); err == nil {
		t.Fatal("expected the pull of layer 0 to fail")
	}
	close(hold)

	p.setFault(0, nil)
	for layer := range 3 {
		if err := p.mount(ctx, layer); err != nil {
			t.Fatalf("retry of layer %d failed: %v", layer, err)
		}
	}
	p.fs.premounts.Wait()
	for _, layer := range []int{1, 2} {
		if n := p.downloadsOf(layer); n != 1 {
			t.Errorf("expected layer %d to be downloaded once, got %d downloads", layer, n)
		}
	}
	if images, layerJobs := p.jobCount(); images != 0 || layerJobs != 0 {
		t.Fatalf("expected no image record or layer job to remain, found %d image records and %d layer jobs", images, layerJobs)
	}
}

// TestFailedRebaseKeepsLaterLayers fails the rebase of the second of three layers into a
// mountpoint that is not empty, after every layer finished unpacking. The third layer
// must keep its job, and its pull must use that job.
func TestFailedRebaseKeepsLaterLayers(t *testing.T) {
	t.Parallel()
	p := newPullFixture(t, 3)
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	if err := p.mount(ctx, 0); err != nil {
		t.Fatalf("pull of layer 0 failed: %v", err)
	}
	p.fs.premounts.Wait()

	mountpoint := filepath.Join(p.mountRoot, "not-empty", "fs")
	if err := os.MkdirAll(mountpoint, 0700); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(mountpoint, "file"), []byte("x"), 0600); err != nil {
		t.Fatal(err)
	}
	err := p.fs.mountParallel(ctx, p.layers[1], p.imageDigest, mountpoint, func() error {
		t.Fatal("unexpected preload: layer 1 has a job")
		return nil
	})
	if !errors.Is(err, gofs.ErrExist) {
		t.Fatalf("expected the rebase into a mountpoint that is not empty to fail, got %v", err)
	}
	if err := p.mount(ctx, 2); err != nil {
		t.Fatalf("pull of layer 2 failed: %v", err)
	}
	if n := p.downloadsOf(2); n != 1 {
		t.Errorf("expected layer 2 to be downloaded once, got %d downloads", n)
	}
	if images, layerJobs := p.jobCount(); images != 0 || layerJobs != 0 {
		t.Fatalf("expected no image record or layer job to remain, found %d image records and %d layer jobs", images, layerJobs)
	}
}

// TestRetryFromClaimedLayerKeepsLaterJobs pulls layer 0 and then pulls the image again
// from layer 0, as containerd does when it stops a pull after Prepare of layer 0 and
// retries it. The retry must not add a second job for the later layers, which would never
// be claimed, and each later layer must be downloaded once.
func TestRetryFromClaimedLayerKeepsLaterJobs(t *testing.T) {
	t.Parallel()
	p := newPullFixture(t, 3)
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	if err := p.mount(ctx, 0); err != nil {
		t.Fatalf("pull of layer 0 failed: %v", err)
	}
	for layer := range 3 {
		if err := p.mount(ctx, layer); err != nil {
			t.Fatalf("retry of layer %d failed: %v", layer, err)
		}
	}
	p.fs.premounts.Wait()
	for _, layer := range []int{1, 2} {
		if n := p.downloadsOf(layer); n != 1 {
			t.Errorf("expected layer %d to be downloaded once, got %d downloads", layer, n)
		}
	}
	if images, layerJobs := p.jobCount(); images != 0 || layerJobs != 0 {
		t.Fatalf("expected no image record or layer job to remain, found %d image records and %d layer jobs", images, layerJobs)
	}
}

// TestCancelledPullCancelsLaterLayers cancels the pull while Prepare of layer 1 waits for
// its job. No Prepare call will claim the job of layer 2, so it must be cancelled and
// removed.
func TestCancelledPullCancelsLaterLayers(t *testing.T) {
	t.Parallel()
	p := newPullFixture(t, 3)
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	// Hold the downloads of layers 1 and 2 until their request is cancelled.
	for _, layer := range []int{1, 2} {
		p.setFault(layer, func(w http.ResponseWriter, r *http.Request) bool {
			select {
			case <-p.stop:
			case <-r.Context().Done():
			}
			return true
		})
	}
	if err := p.mount(ctx, 0); err != nil {
		t.Fatalf("pull of layer 0 failed: %v", err)
	}

	pullCtx, cancelPull := context.WithCancel(ctx)
	layer1 := p.layers[1].Digest.String()
	setHook(t, &p.fs.hooks.beforeClaim, func(_, layer string) {
		if layer == layer1 {
			cancelPull()
		}
	})
	if err := p.mount(pullCtx, 1); !errors.Is(err, context.Canceled) {
		t.Fatalf("expected the cancelled pull of layer 1 to fail with %v, got %v", context.Canceled, err)
	}
	p.fs.premounts.Wait()
	if images, layerJobs := p.jobCount(); images != 0 || layerJobs != 0 {
		t.Fatalf("expected no image record or layer job to remain, found %d image records and %d layer jobs", images, layerJobs)
	}
}

// TestRetryReusesJobsOfAbandonedPull fails layer 1, after which containerd falls back for
// that layer and then stops the pull before Prepare of layer 2. A retry of the pull from
// layer 1 must use the job of layer 2 from the first pull.
func TestRetryReusesJobsOfAbandonedPull(t *testing.T) {
	t.Parallel()
	p := newPullFixture(t, 3)
	layer2Done := p.finished(t, 2)
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	p.failLayerAfter(1, 0, closedChan())
	if err := p.mount(ctx, 0); err != nil {
		t.Fatalf("pull of layer 0 failed: %v", err)
	}
	if err := p.mount(ctx, 1); err == nil {
		t.Fatal("expected the pull of layer 1 to fail")
	}
	<-layer2Done

	p.setFault(1, nil)
	for _, layer := range []int{1, 2} {
		if err := p.mount(ctx, layer); err != nil {
			t.Fatalf("retry of layer %d failed: %v", layer, err)
		}
	}
	p.fs.premounts.Wait()
	if n := p.downloadsOf(2); n != 1 {
		t.Errorf("expected layer 2 to be downloaded once, got %d downloads", n)
	}
	if images, layerJobs := p.jobCount(); images != 0 || layerJobs != 0 {
		t.Fatalf("expected no image record or layer job to remain, found %d image records and %d layer jobs", images, layerJobs)
	}
}

// TestConcurrentPullsShareJobsOfLaterLayers runs two pulls of one image whose Prepare
// calls for layer 1 both find the job of layer 1 before either claims it. Each job can be
// claimed once, so one of the two finds no job, and Prepare falls back to the container
// runtime for it. Layer 1 is downloaded once.
func TestConcurrentPullsShareJobsOfLaterLayers(t *testing.T) {
	t.Parallel()
	p := newPullFixture(t, 3)
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	if err := p.mount(ctx, 0); err != nil {
		t.Fatalf("pull of layer 0 failed: %v", err)
	}
	layer1 := p.layers[1].Digest.String()
	var otherErr error
	setHook(t, &p.fs.hooks.beforeClaim, func(_, layer string) {
		if layer == layer1 {
			// The other pull checks and claims the job of layer 1 between this
			// pull's check and its claim.
			p.fs.hooks.beforeClaim = nil
			otherErr = p.mount(ctx, 1)
		}
	})
	err := p.mount(ctx, 1)
	if otherErr != nil {
		t.Fatalf("pull of layer 1 that claimed the job first failed: %v", otherErr)
	}
	if !errors.Is(err, ErrLayerHasNoJobs) && !errors.Is(err, ErrImageUnpackJobNotFound) {
		t.Fatalf("expected the other pull of layer 1 to find no job, got %v", err)
	}
	if err := p.mount(ctx, 2); err != nil {
		t.Fatalf("pull of layer 2 failed: %v", err)
	}
	p.fs.premounts.Wait()
	if n := p.downloadsOf(1); n != 1 {
		t.Errorf("expected layer 1 to be downloaded once, got %d downloads", n)
	}
}

func closedChan() <-chan struct{} {
	ch := make(chan struct{})
	close(ch)
	return ch
}

// TestNoJobsRemainAfterSuccessfulPull checks that a pull that succeeds leaves
// neither an image record nor a layer job behind, and that the jobs of layers
// that have not been claimed yet stay in place between the calls for each layer.
func TestNoJobsRemainAfterSuccessfulPull(t *testing.T) {
	t.Parallel()
	p := newPullFixture(t, 3)
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	for layer := range 3 {
		if err := p.mount(ctx, layer); err != nil {
			t.Fatalf("pull of layer %d failed: %v", layer, err)
		}
		p.fs.premounts.Wait()
		images, layerJobs := p.jobCount()
		wantJobs := 2 - layer
		if layerJobs != wantJobs || (wantJobs > 0 && images != 1) || (wantJobs == 0 && images != 0) {
			t.Fatalf("after layer %d: expected %d layer jobs, found %d image records and %d layer jobs", layer, wantJobs, images, layerJobs)
		}
	}
}

// TestRetryWhileAnotherLayerIsClaimed fails the download of the third layer while the
// job of the second layer is claimed by a pull that is still running. The claimed job
// keeps the image record in memory. A retry of the third layer must still add new jobs.
func TestRetryWhileAnotherLayerIsClaimed(t *testing.T) {
	t.Parallel()
	p := newPullFixture(t, 3)
	layer1Done := p.finished(t, 1)
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	failLayer2 := make(chan struct{})
	p.failLayerAfter(2, 0, failLayer2)

	if err := p.mount(ctx, 0); err != nil {
		t.Fatalf("pull of layer 0 failed: %v", err)
	}
	<-layer1Done
	jobs := p.fs.inProgressImageUnpacks
	claimed, err := jobs.Claim(p.imageDigest, p.layers[1].Digest.String())
	if err != nil {
		t.Fatalf("cannot claim the job of layer 1: %v", err)
	}
	close(failLayer2)
	p.fs.premounts.Wait()
	if !jobs.ImageExists(p.imageDigest) {
		t.Fatal("expected the claimed job to keep the image record in memory")
	}

	p.setFault(2, nil)
	if err := p.mount(ctx, 2); err != nil {
		t.Fatalf("retry of layer 2 failed: %v", err)
	}
	p.fs.premounts.Wait()
	if err := jobs.Remove(claimed); err != nil {
		t.Fatalf("cannot remove the claimed job: %v", err)
	}
	if images, layerJobs := p.jobCount(); images != 0 || layerJobs != 0 {
		t.Fatalf("expected no image record or layer job to remain, found %d image records and %d layer jobs", images, layerJobs)
	}
}

var errInjected = errors.New("injected failure")

// setHook sets a test hook for the duration of the test.
func setHook[T any](t *testing.T, hook *T, fn T) {
	t.Helper()
	*hook = fn
	t.Cleanup(func() {
		var zero T
		*hook = zero
	})
}

// layerJob returns the job of the layer, or nil if it has none.
func (p *pullFixture) layerJob(layer int) *layerUnpackJob {
	jobs := p.fs.inProgressImageUnpacks
	jobs.mu.Lock()
	defer jobs.mu.Unlock()
	img, ok := jobs.images[p.imageDigest]
	if !ok {
		return nil
	}
	for _, job := range img.layers[p.layers[layer].Digest.String()] {
		return job
	}
	return nil
}

// failPreloadOf cancels job and the other jobs of its preload, as premountLayers does
// when adding a job fails.
func (p *pullFixture) failPreloadOf(job *layerUnpackJob) {
	job.Cancel(errInjected)
	p.fs.inProgressImageUnpacks.CancelPreload(job.imageDigest, job.preloadID, errInjected)
}

// TestJobCancelledBetweenCheckAndClaim fails layer 2 after the pull of layer 1 has found
// the job of layer 1 and before it claims it. The test then cancels the whole preload, as
// premountLayers does when adding a job fails, including the job of layer 1. The pull fails once. The next pulls of layers 1 and 2 must start
// new jobs and succeed, and no job may be left behind.
func TestJobCancelledBetweenCheckAndClaim(t *testing.T) {
	t.Parallel()
	p := newPullFixture(t, 3)
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	if err := p.mount(ctx, 0); err != nil {
		t.Fatalf("pull of layer 0 failed: %v", err)
	}
	p.fs.premounts.Wait()

	layer1 := p.layers[1].Digest.String()
	setHook(t, &p.fs.hooks.beforeClaim, func(_, layer string) {
		if layer == layer1 {
			p.fs.hooks.beforeClaim = nil
			p.failPreloadOf(p.layerJob(2))
		}
	})
	if err := p.mount(ctx, 1); !errors.Is(err, ErrLayerHasNoJobs) && !errors.Is(err, ErrImageUnpackJobNotFound) {
		t.Fatalf("expected the pull whose job was cancelled before the claim to fail with no job, got %v", err)
	}

	for _, layer := range []int{1, 2} {
		if err := p.mount(ctx, layer); err != nil {
			t.Fatalf("pull of layer %d after the failure failed: %v", layer, err)
		}
	}
	p.fs.premounts.Wait()
	if images, layerJobs := p.jobCount(); images != 0 || layerJobs != 0 {
		t.Fatalf("expected no image record or layer job to remain, found %d image records and %d layer jobs", images, layerJobs)
	}
}

// TestJobCancelledWhileFinishingRemovesItself cancels the preload while the goroutine of
// layer 1 is between its last check of the context and sending its result. CancelPreload
// sees a job that has not finished and leaves its removal to the goroutine, which must
// then remove it.
func TestJobCancelledWhileFinishingRemovesItself(t *testing.T) {
	t.Parallel()
	p := newPullFixture(t, 3)
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	// Layer 1 waits until layers 0 and 2 have finished, so that the cancellation
	// affects only layer 1.
	othersDone := make(chan struct{})
	var finished atomic.Int32
	layer1 := p.layers[1].Digest.String()
	setHook(t, &p.fs.hooks.afterPremount, func(job *layerUnpackJob) {
		if job.layerDigest != layer1 && finished.Add(1) == 2 {
			close(othersDone)
		}
	})
	setHook(t, &p.fs.hooks.beforePremountResult, func(job *layerUnpackJob, err error) {
		if job.layerDigest == layer1 && err == nil {
			<-othersDone
			p.fs.inProgressImageUnpacks.CancelPreload(job.imageDigest, job.preloadID, errInjected)
		}
	})

	if err := p.mount(ctx, 0); err != nil {
		t.Fatalf("pull of layer 0 failed: %v", err)
	}
	p.fs.premounts.Wait()
	if images, layerJobs := p.jobCount(); images != 0 || layerJobs != 0 {
		t.Fatalf("expected no image record or layer job to remain, found %d image records and %d layer jobs", images, layerJobs)
	}
}

// failingStorage fails the creation of job number failAt (counting from 1), once
// release is closed. AddLayerJob calls Create with the job store's lock held, so
// release must be closed by something that does not need the lock.
type failingStorage struct {
	LayerUnpackJobStorage
	failAt  int64
	release <-chan struct{}
	created atomic.Int64
}

func (s *failingStorage) Create() (string, error) {
	if s.created.Add(1) == s.failAt {
		<-s.release
		return "", errInjected
	}
	return s.LayerUnpackJobStorage.Create()
}

// TestPreloadThatFailsPartwayLeavesNoJobs fails a preload when it adds the job of the
// third layer, after the first two layers have finished unpacking. Their jobs must be
// removed.
func TestPreloadThatFailsPartwayLeavesNoJobs(t *testing.T) {
	t.Parallel()
	twoDone := make(chan struct{})
	var finished atomic.Int32
	p := newPullFixtureWithStorage(t, 3, func(s LayerUnpackJobStorage) LayerUnpackJobStorage {
		return &failingStorage{LayerUnpackJobStorage: s, failAt: 3, release: twoDone}
	})
	setHook(t, &p.fs.hooks.afterPremount, func(*layerUnpackJob) {
		if finished.Add(1) == 2 {
			close(twoDone)
		}
	})
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	if err := p.mount(ctx, 0); !errors.Is(err, errInjected) {
		t.Fatalf("expected the pull to fail when a job cannot be created, got %v", err)
	}
	p.fs.premounts.Wait()
	if images, layerJobs := p.jobCount(); images != 0 || layerJobs != 0 {
		t.Fatalf("expected no image record or layer job to remain, found %d image records and %d layer jobs", images, layerJobs)
	}
}

// finished returns a channel that is closed when the premount goroutine of the layer
// has finished.
func (p *pullFixture) finished(t *testing.T, layer int) <-chan struct{} {
	t.Helper()
	done := make(chan struct{})
	var once sync.Once
	dgst := p.layers[layer].Digest.String()
	setHook(t, &p.fs.hooks.afterPremount, func(job *layerUnpackJob) {
		if job.layerDigest == dgst {
			once.Do(func() { close(done) })
		}
	})
	return done
}

// pullFixture is an image served by a local registry that tests can make fail.
// The pull goes through the same mountParallel, premountLayers, premount and
// rebase code that MountParallel uses. Only the lookups that need a containerd
// client (image manifest, diff IDs) are replaced by values held in the fixture.
type pullFixture struct {
	t           *testing.T
	fs          *filesystem
	srv         *httptest.Server
	imageDigest string
	refspec     reference.Spec
	layers      []ocispec.Descriptor
	blobs       map[string][]byte
	diffIDs     map[string]digest.Digest
	manifest    *ocispec.Manifest
	sources     []*orasBlobStore
	mountRoot   string

	// stop releases every handler that waits on a test event when the test ends.
	stop chan struct{}

	mu     sync.Mutex
	faults map[string]func(w http.ResponseWriter, r *http.Request) bool
	// downloads counts the GETs of each blob, without the authorization request.
	downloads map[string]int
}

func newPullFixture(t *testing.T, numLayers int) *pullFixture {
	t.Helper()
	return newPullFixtureWithStorage(t, numLayers, nil)
}

// newPullFixtureWithStorage is newPullFixture with the job storage wrapped by wrap.
func newPullFixtureWithStorage(t *testing.T, numLayers int, wrap func(LayerUnpackJobStorage) LayerUnpackJobStorage) *pullFixture {
	t.Helper()

	p := &pullFixture{
		t:           t,
		imageDigest: digest.FromString("test image manifest").String(),
		blobs:       map[string][]byte{},
		diffIDs:     map[string]digest.Digest{},
		faults:      map[string]func(http.ResponseWriter, *http.Request) bool{},
		downloads:   map[string]int{},
		mountRoot:   t.TempDir(),
		stop:        make(chan struct{}),
	}

	uid, gid := os.Getuid(), os.Getgid()
	manifest := &ocispec.Manifest{}
	for i := range numLayers {
		tarball, err := io.ReadAll(testutil.BuildTar([]testutil.TarEntry{
			testutil.File(fmt.Sprintf("layer%d.txt", i), strings.Repeat(fmt.Sprintf("layer %d ", i), 100),
				testutil.WithFileOwner(uid, gid)),
		}))
		if err != nil {
			t.Fatalf("failed to build layer %d: %v", i, err)
		}
		desc := ocispec.Descriptor{
			MediaType: ocispec.MediaTypeImageLayer,
			Digest:    digest.FromBytes(tarball),
			Size:      int64(len(tarball)),
		}
		p.layers = append(p.layers, desc)
		p.blobs[desc.Digest.String()] = tarball
		p.diffIDs[desc.Digest.String()] = desc.Digest
		manifest.Layers = append(manifest.Layers, desc)
	}
	p.manifest = manifest

	p.srv = httptest.NewServer(http.HandlerFunc(p.serve))
	t.Cleanup(p.srv.Close)
	t.Cleanup(func() { close(p.stop) })

	host := strings.TrimPrefix(p.srv.URL, "http://")
	p.refspec = reference.Spec{Locator: host + "/team/app", Object: "latest"}
	source, err := newRemoteBlobStore(p.refspec, p.srv.Client(), true)
	if err != nil {
		t.Fatalf("failed to create blob store: %v", err)
	}
	p.sources = []*orasBlobStore{source}

	ctx, cancel := context.WithCancel(context.Background())
	t.Cleanup(cancel)
	diskStorage, err := newLayerUnpackDiskStorage(t.TempDir())
	if err != nil {
		t.Fatalf("failed to create unpack storage: %v", err)
	}
	pull := &config.Parallel{
		Enable: true,
		ParallelConfig: config.ParallelConfig{
			MaxConcurrentDownloadsPerImage: config.Unbounded,
			DiscardUnpackedLayers:          true,
		},
	}
	storage := diskStorage
	if wrap != nil {
		storage = wrap(diskStorage)
	}
	jobs, err := newUnpackJobs(ctx, pull, storage)
	if err != nil {
		t.Fatalf("failed to create unpack jobs: %v", err)
	}
	p.fs = &filesystem{
		pullModes:              config.PullModes{Parallel: *pull},
		inProgressImageUnpacks: jobs,
		contentStore:           &fakeLocalStore{Store: memory.New()},
	}
	return p
}

func (p *pullFixture) serve(w http.ResponseWriter, r *http.Request) {
	dgst := r.URL.Path[strings.LastIndex(r.URL.Path, "/")+1:]
	p.mu.Lock()
	fault := p.faults[dgst]
	if r.Method == http.MethodGet && r.Header.Get("Range") != "bytes=0-1" {
		p.downloads[dgst]++
	}
	p.mu.Unlock()
	if fault != nil && fault(w, r) {
		return
	}
	blob, ok := p.blobs[dgst]
	if !ok {
		http.NotFound(w, r)
		return
	}
	w.Header().Set("Docker-Content-Digest", dgst)
	w.Header().Set("Content-Length", fmt.Sprint(len(blob)))
	if r.Method == http.MethodHead {
		return
	}
	w.Write(blob)
}

// setFault sets the handler that runs before a layer is served. A handler that
// returns true has written the response. A nil handler heals the layer.
func (p *pullFixture) setFault(layer int, fault func(w http.ResponseWriter, r *http.Request) bool) {
	p.mu.Lock()
	defer p.mu.Unlock()
	key := p.layers[layer].Digest.String()
	if fault == nil {
		delete(p.faults, key)
		return
	}
	p.faults[key] = fault
}

// failLayerAfter serves the first skip requests for the layer normally. Later
// requests wait for release and then fail with a 500. This is how tests order a
// failure after other events. A pull that starts at a layer sends one
// authorization request for it before it starts any job, so skip is 1 for that layer.
func (p *pullFixture) failLayerAfter(layer, skip int, release <-chan struct{}) {
	var mu sync.Mutex
	seen := 0
	p.setFault(layer, func(w http.ResponseWriter, r *http.Request) bool {
		mu.Lock()
		seen++
		serve := seen <= skip
		mu.Unlock()
		if serve {
			return false
		}
		select {
		case <-release:
		case <-p.stop:
		case <-r.Context().Done():
		}
		http.Error(w, "injected failure", http.StatusInternalServerError)
		return true
	})
}

// mount runs the same code path as MountParallel for the layer.
func (p *pullFixture) mount(ctx context.Context, layer int) error {
	desc := p.layers[layer]
	mountpoint := filepath.Join(p.mountRoot, fmt.Sprintf("%d-%s", layer, generateUniqueString(6)), "fs")
	return p.fs.mountParallel(ctx, desc, p.imageDigest, mountpoint, func() error {
		return p.fs.premountLayers(ctx, premountRequest{
			namespace:   "test",
			desc:        desc,
			imageDigest: p.imageDigest,
			refspec:     p.refspec,
			manifest:    p.manifest,
			diffIDMap:   p.diffIDs,
			sources:     p.sources,
		})
	})
}

// jobCount returns the number of layer jobs and image records in memory.
func (p *pullFixture) jobCount() (images, layerJobs int) {
	jobs := p.fs.inProgressImageUnpacks
	jobs.mu.Lock()
	defer jobs.mu.Unlock()
	for _, img := range jobs.images {
		for _, l := range img.layers {
			layerJobs += len(l)
		}
	}
	return len(jobs.images), layerJobs
}
