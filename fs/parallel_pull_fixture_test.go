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
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"

	"github.com/awslabs/soci-snapshotter/config"
	"github.com/awslabs/soci-snapshotter/util/testutil"
	"github.com/containerd/containerd/v2/pkg/reference"
	"github.com/opencontainers/go-digest"
	ocispec "github.com/opencontainers/image-spec/specs-go/v1"
	"oras.land/oras-go/v2/content/memory"
)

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
	var storage LayerUnpackJobStorage = diskStorage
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
		return p.fs.premountLayers(ctx, "test", desc, p.imageDigest, p.refspec, p.manifest, p.diffIDs, p.sources)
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
