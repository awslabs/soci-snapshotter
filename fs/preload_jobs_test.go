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
	"testing"
)

const (
	preloadTestImage  = "sha256:1111111111111111111111111111111111111111111111111111111111111111"
	preloadTestLayer0 = "sha256:2222222222222222222222222222222222222222222222222222222222222222"
	preloadTestLayer1 = "sha256:3333333333333333333333333333333333333333333333333333333333333333"
	preloadTestLayer2 = "sha256:4444444444444444444444444444444444444444444444444444444444444444"
)

func newPreloadTestJobs(t *testing.T) *unpackJobs {
	t.Helper()
	ctx, cancel := context.WithCancel(context.Background())
	t.Cleanup(cancel)
	jobs, err := newUnpackJobs(ctx, newEnableParallelPullConfig(), newVirtualDisk())
	if err != nil {
		t.Fatal(err)
	}
	return jobs
}

// testPreload is the shared context of the jobs of one preload, as premountLayers creates it.
type testPreload struct {
	id     uint64
	ctx    context.Context
	cancel context.CancelCauseFunc
}

func newTestPreload(t *testing.T, jobs *unpackJobs) *testPreload {
	t.Helper()
	ctx, cancel := context.WithCancelCause(context.Background())
	t.Cleanup(func() { cancel(context.Canceled) })
	return &testPreload{id: jobs.NewPreloadID(), ctx: ctx, cancel: cancel}
}

// addPreloadTestJob adds a job for layer to preload. If finished is true, the job's
// goroutine is treated as done: its result is in errCh.
func addPreloadTestJob(t *testing.T, jobs *unpackJobs, layer string, preload *testPreload, finished bool) *layerUnpackJob {
	t.Helper()
	job, err := jobs.AddLayerJob(preloadTestImage, layer, preload.cancel, withPreloadID(preload.id))
	if err != nil {
		t.Fatal(err)
	}
	if finished {
		job.finished.Store(true)
		job.errCh <- nil
		close(job.errCh)
	}
	return job
}

func countLayerJobs(jobs *unpackJobs) int {
	jobs.mu.Lock()
	defer jobs.mu.Unlock()
	n := 0
	for _, image := range jobs.images {
		for _, layerJobs := range image.layers {
			n += len(layerJobs)
		}
	}
	return n
}

// TestCancelPreloadRemovesUnclaimedJobsOfThePreload checks that CancelPreload marks the
// unclaimed jobs of one preload cancelled and removes the ones that finished. It leaves
// running jobs in place for their goroutine to remove, does not change claimed jobs, and
// does not touch the jobs of other preloads of the same image.
func TestCancelPreloadRemovesUnclaimedJobsOfThePreload(t *testing.T) {
	t.Parallel()
	jobs := newPreloadTestJobs(t)
	failed := newTestPreload(t, jobs)
	other := newTestPreload(t, jobs)

	finished := addPreloadTestJob(t, jobs, preloadTestLayer1, failed, true)
	running := addPreloadTestJob(t, jobs, preloadTestLayer0, failed, false)
	claimed := addPreloadTestJob(t, jobs, preloadTestLayer2, failed, false)
	if !claimed.Claim() {
		t.Fatal("cannot claim job")
	}
	otherJob := addPreloadTestJob(t, jobs, preloadTestLayer1, other, true)

	cause := errors.New("download failed")
	jobs.CancelPreload(preloadTestImage, failed.id, cause)

	for name, job := range map[string]*layerUnpackJob{"finished": finished, "running": running} {
		if got := job.status.Load(); got != LayerUnpackJobCancelled {
			t.Errorf("%s unclaimed job of the failed preload: status %v, want cancelled", name, got)
		}
	}
	// The jobs of a preload share one context, so the claimed job's download is
	// cancelled too, but its status stays claimed and it stays in place.
	if !errors.Is(context.Cause(failed.ctx), cause) {
		t.Errorf("context of the failed preload: cause %v, want %v", context.Cause(failed.ctx), cause)
	}
	if got := claimed.status.Load(); got != LayerUnpackJobClaimed {
		t.Errorf("claimed job: status %v, want claimed", got)
	}
	if got := otherJob.status.Load(); got != LayerUnpackJobInProgress || other.ctx.Err() != nil {
		t.Errorf("job of another preload: status %v, context %v, want in progress and not cancelled", got, other.ctx.Err())
	}
	// Only the finished job is gone. The running job removes itself when its goroutine
	// returns, which is simulated here.
	if n := countLayerJobs(jobs); n != 3 {
		t.Errorf("expected 3 layer jobs, found %d", n)
	}
	if err := jobs.Remove(running); err != nil {
		t.Errorf("removal of the running job by its goroutine: %v", err)
	}
	if err := jobs.Remove(finished); err == nil {
		t.Error("expected the finished job to be removed already")
	}
}

// TestCancelPreloadIgnoresJobsWithoutPreload checks that jobs added without a preload
// ID are never cancelled by CancelPreload.
func TestCancelPreloadIgnoresJobsWithoutPreload(t *testing.T) {
	t.Parallel()
	jobs := newPreloadTestJobs(t)
	ctx, cancel := context.WithCancelCause(context.Background())
	defer cancel(context.Canceled)
	job, err := jobs.AddLayerJob(preloadTestImage, preloadTestLayer0, cancel)
	if err != nil {
		t.Fatal(err)
	}

	jobs.CancelPreload(preloadTestImage, 0, errors.New("download failed"))

	if got := job.status.Load(); got != LayerUnpackJobInProgress || ctx.Err() != nil {
		t.Fatalf("job without a preload ID was cancelled: status %v, context %v", got, ctx.Err())
	}
}

// TestHasActiveJob checks that a layer whose only job is cancelled counts as having no
// active job, so that a pull adds new jobs for it.
func TestHasActiveJob(t *testing.T) {
	t.Parallel()
	jobs := newPreloadTestJobs(t)
	if jobs.HasActiveJob(preloadTestImage, preloadTestLayer0) {
		t.Fatal("image without jobs has an active job")
	}

	job := addPreloadTestJob(t, jobs, preloadTestLayer0, newTestPreload(t, jobs), false)
	if !jobs.HasActiveJob(preloadTestImage, preloadTestLayer0) {
		t.Fatal("layer with an unclaimed job has no active job")
	}
	if jobs.HasActiveJob(preloadTestImage, preloadTestLayer1) {
		t.Fatal("layer without a job has an active job")
	}

	if !job.Claim() {
		t.Fatal("cannot claim job")
	}
	if !jobs.HasActiveJob(preloadTestImage, preloadTestLayer0) {
		t.Fatal("layer with a claimed job has no active job")
	}

	job.Cancel(errors.New("download failed"))
	if jobs.HasActiveJob(preloadTestImage, preloadTestLayer0) {
		t.Fatal("layer whose only job is cancelled has an active job")
	}
}

// TestCancelPreloadRemovesFinishedJobThatWasCancelledAlready checks that a finished job
// of the preload that is already marked cancelled is removed as well, and not left until
// the expiry of layer jobs.
func TestCancelPreloadRemovesFinishedJobThatWasCancelledAlready(t *testing.T) {
	t.Parallel()
	jobs := newPreloadTestJobs(t)
	preload := newTestPreload(t, jobs)
	job := addPreloadTestJob(t, jobs, preloadTestLayer0, preload, true)
	job.Cancel(errors.New("download failed"))

	jobs.CancelPreload(preloadTestImage, preload.id, errors.New("download failed"))

	if n := countLayerJobs(jobs); n != 0 {
		t.Fatalf("expected no layer jobs, found %d", n)
	}
}
