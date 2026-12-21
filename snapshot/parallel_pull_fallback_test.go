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

package snapshot

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"testing"

	"github.com/containerd/containerd/v2/core/mount"
	"github.com/containerd/containerd/v2/core/snapshots"
	"github.com/containerd/containerd/v2/pkg/namespaces"
)

var errParallelPullFailed = errors.New("parallel pull failed")

// failingParallelFs fails every parallel pull after writing a file into the mountpoint,
// as a pull that fails partway could.
type failingParallelFs struct {
	dummyFs
	cancel context.CancelFunc // if set, called before the pull fails
	// removeMountpoint removes the mountpoint before the pull fails, as a failed rename
	// in rebase does.
	removeMountpoint bool
}

func (fs *failingParallelFs) MountParallel(ctx context.Context, mountpoint string, labels map[string]string, mounts []mount.Mount) error {
	if fs.removeMountpoint {
		if err := os.RemoveAll(mountpoint); err != nil {
			return err
		}
		return errParallelPullFailed
	}
	if err := os.WriteFile(filepath.Join(mountpoint, "partial"), []byte("x"), 0600); err != nil {
		return err
	}
	if fs.cancel != nil {
		fs.cancel()
	}
	return errParallelPullFailed
}

func newFailingParallelSnapshotter(t *testing.T, fs FileSystem) (context.Context, snapshots.Snapshotter) {
	t.Helper()
	ctx := namespaces.WithNamespace(context.Background(), namespaces.Default)
	sn, err := NewSnapshotter(ctx, t.TempDir(), fs, ParallelPullUnpack)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { sn.Close() })
	return ctx, sn
}

func TestFailedParallelPullDefersToContainerRuntime(t *testing.T) {
	ctx, sn := newFailingParallelSnapshotter(t, &failingParallelFs{})

	labels := map[string]string{targetSnapshotLabel: "target"}
	mounts, err := sn.Prepare(ctx, "key", "", snapshots.WithLabels(labels))
	if err != nil {
		t.Fatalf("expected the layer to be handed to the container runtime, got error %v", err)
	}
	if len(mounts) == 0 {
		t.Fatal("expected mounts for the container runtime to unpack the layer into")
	}

	// The container runtime unpacks into an empty directory.
	upper := upperDirFromMounts(t, mounts)
	entries, err := os.ReadDir(upper)
	if err != nil {
		t.Fatal(err)
	}
	if len(entries) != 0 {
		t.Fatalf("expected an empty snapshot directory, found %d entries", len(entries))
	}
}

func TestFailedParallelPullThatRemovedTheDirectoryDefersToContainerRuntime(t *testing.T) {
	ctx, sn := newFailingParallelSnapshotter(t, &failingParallelFs{removeMountpoint: true})

	labels := map[string]string{targetSnapshotLabel: "target"}
	mounts, err := sn.Prepare(ctx, "key", "", snapshots.WithLabels(labels))
	if err != nil {
		t.Fatalf("expected the layer to be handed to the container runtime, got error %v", err)
	}
	entries, err := os.ReadDir(upperDirFromMounts(t, mounts))
	if err != nil {
		t.Fatalf("expected the snapshot directory to exist again: %v", err)
	}
	if len(entries) != 0 {
		t.Fatalf("expected an empty snapshot directory, found %d entries", len(entries))
	}
}

func TestCancelledParallelPullReturnsError(t *testing.T) {
	fs := &failingParallelFs{}
	ctx, sn := newFailingParallelSnapshotter(t, fs)
	ctx, cancel := context.WithCancel(ctx)
	defer cancel()
	fs.cancel = cancel

	labels := map[string]string{targetSnapshotLabel: "target"}
	_, err := sn.Prepare(ctx, "key", "", snapshots.WithLabels(labels))
	if !errors.Is(err, errParallelPullFailed) {
		t.Fatalf("expected the parallel pull error for a cancelled pull, got %v", err)
	}
}

// upperDirFromMounts returns the directory the container runtime unpacks a layer into.
// A snapshot without a parent has a bind mount of that directory.
func upperDirFromMounts(t *testing.T, mounts []mount.Mount) string {
	t.Helper()
	if len(mounts) != 1 || mounts[0].Type != "bind" {
		t.Fatalf("expected one bind mount, got %+v", mounts)
	}
	return mounts[0].Source
}
