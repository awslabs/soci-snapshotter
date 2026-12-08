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
	gofs "io/fs"
	"net/http"
	"os"
	"path/filepath"
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

// TestRetryAfterLayerFailsWhenSiblingFinished fails the third layer after the
// first layer was pulled and the second layer finished unpacking. The second
// layer has no goroutine left to remove its job. A retry must start from fresh jobs.
func TestRetryAfterLayerFailsWhenSiblingFinished(t *testing.T) {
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
	close(failLayer2)
	p.fs.premounts.Wait()

	p.setFault(2, nil)
	if err := p.mount(ctx, 2); err != nil {
		t.Fatalf("retry of layer 2 failed: %v", err)
	}
	p.fs.premounts.Wait()
	if images, layerJobs := p.jobCount(); images != 0 || layerJobs != 0 {
		t.Fatalf("expected no image record or layer job to remain, found %d image records and %d layer jobs", images, layerJobs)
	}
}

// TestRetryAfterFirstLayerFails fails layer 0 before any other layer finished
// unpacking. Every layer job removes itself, so a retry starts from fresh jobs.
func TestRetryAfterFirstLayerFails(t *testing.T) {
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
	p.fs.premounts.Wait()
	close(hold)

	p.setFault(0, nil)
	p.setFault(1, nil)
	p.setFault(2, nil)
	for layer := range 3 {
		if err := p.mount(ctx, layer); err != nil {
			t.Fatalf("retry of layer %d failed: %v", layer, err)
		}
	}
	p.fs.premounts.Wait()
	if images, layerJobs := p.jobCount(); images != 0 || layerJobs != 0 {
		t.Fatalf("expected no image record or layer job to remain, found %d image records and %d layer jobs", images, layerJobs)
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

// TestFailedRebaseRemovesFinishedSiblings pulls the second layer into a mountpoint that
// is not empty, after every layer finished unpacking. The rebase fails, and the job of
// the third layer, which nothing else would claim or remove, must be removed as well.
func TestFailedRebaseRemovesFinishedSiblings(t *testing.T) {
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
	desc := p.layers[1]
	err := p.fs.mountParallel(ctx, desc, p.imageDigest, mountpoint, func() error {
		t.Fatal("unexpected preload: layer 1 has a job")
		return nil
	})
	if !errors.Is(err, gofs.ErrExist) {
		t.Fatalf("expected the rebase into a mountpoint that is not empty to fail, got %v", err)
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

// failPreloadOf does what premount does when the download of job's layer fails, except
// that it leaves the removal of job to CancelPreload.
func (p *pullFixture) failPreloadOf(job *layerUnpackJob) {
	job.Cancel(errInjected)
	p.fs.inProgressImageUnpacks.CancelPreload(job.imageDigest, job.preloadID, errInjected)
}

// TestJobCancelledBetweenCheckAndClaim fails layer 2 after the pull of layer 1 has found
// the job of layer 1 and before it claims it. The failure of layer 2 cancels the whole
// preload, including the job of layer 1. The pull fails once. The next pulls of layers 1 and 2 must start
// new jobs and succeed, and no job may be left behind.
func TestJobCancelledBetweenCheckAndClaim(t *testing.T) {
	p := newPullFixture(t, 3)
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	if err := p.mount(ctx, 0); err != nil {
		t.Fatalf("pull of layer 0 failed: %v", err)
	}
	p.fs.premounts.Wait()

	layer1 := p.layers[1].Digest.String()
	setHook(t, &testHookBeforeClaim, func(_, layer string) {
		if layer == layer1 {
			testHookBeforeClaim = nil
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
	p := newPullFixture(t, 3)
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	// Layer 1 waits until layers 0 and 2 have finished, so that the cancellation
	// affects only layer 1.
	othersDone := make(chan struct{})
	var finished atomic.Int32
	layer1 := p.layers[1].Digest.String()
	setHook(t, &testHookAfterPremount, func(job *layerUnpackJob) {
		if job.layerDigest != layer1 && finished.Add(1) == 2 {
			close(othersDone)
		}
	})
	setHook(t, &testHookBeforePremountResult, func(job *layerUnpackJob, err error) {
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
	twoDone := make(chan struct{})
	var finished atomic.Int32
	setHook(t, &testHookAfterPremount, func(*layerUnpackJob) {
		if finished.Add(1) == 2 {
			close(twoDone)
		}
	})
	p := newPullFixtureWithStorage(t, 3, func(s LayerUnpackJobStorage) LayerUnpackJobStorage {
		return &failingStorage{LayerUnpackJobStorage: s, failAt: 3, release: twoDone}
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
	setHook(t, &testHookAfterPremount, func(job *layerUnpackJob) {
		if job.layerDigest == dgst {
			once.Do(func() { close(done) })
		}
	})
	return done
}
