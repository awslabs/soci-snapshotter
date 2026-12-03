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

package integration

import (
	"archive/tar"
	"bytes"
	"compress/gzip"
	"encoding/json"
	"strconv"
	"strings"
	"sync"
	"testing"

	"github.com/awslabs/soci-snapshotter/config"
	commonmetrics "github.com/awslabs/soci-snapshotter/fs/metrics/common"
	shell "github.com/awslabs/soci-snapshotter/util/dockershell"
	"github.com/awslabs/soci-snapshotter/util/testutil"
	"github.com/containerd/platforms"
	"github.com/opencontainers/go-digest"
	"github.com/opencontainers/image-spec/specs-go"
	ocispec "github.com/opencontainers/image-spec/specs-go/v1"
)

// fallbackTestLayer is one layer of an image pushed by pushFallbackTestImage.
type fallbackTestLayer struct {
	file    string // name of the one file in the layer
	content string
	// compress gzips the layer. The media type is always gzip, so a layer with
	// compress false is mislabelled.
	compress bool
}

// TestParallelPullFallsBackToContainerRuntime pulls an image whose middle layer fails
// parallel pull, and checks that the snapshotter hands that layer to containerd,
// pulls the other layers in parallel, and unpacks all of them.
//
// The middle layer is an uncompressed tar whose media type says gzip. With igzip
// configured as the gzip decompress stream, parallel pull fails on it with "invalid gzip
// header". containerd detects the compression from the bytes and unpacks it.
func TestParallelPullFallsBackToContainerRuntime(t *testing.T) {
	regConfig := newRegistryConfig()
	sh, done := newShellWithRegistry(t, regConfig)
	defer done()

	opts := []snapshotterConfigOpt{withContainerdContentStore(), withParallelPullMode(), withTCPMetrics,
		func(cfg *config.Config) {
			cfg.PullModes.Parallel.DecompressStreams = map[string]config.DecompressStream{
				"gzip": {Path: "/usr/local/bin/igzip", Args: []string{"-d", "-c"}},
			}
		},
	}
	var logMu sync.Mutex
	var sociLog []string
	rebootContainerd(t, sh, getContainerdConfigToml(t, false), getSnapshotterConfigToml(t, opts...), func(line string) {
		if strings.Contains(line, "warn") || strings.Contains(line, "error") || strings.Contains(line, "preparing snapshot") {
			logMu.Lock()
			sociLog = append(sociLog, line)
			logMu.Unlock()
		}
	})
	defer func() {
		if t.Failed() {
			logMu.Lock()
			defer logMu.Unlock()
			for _, l := range sociLog {
				t.Log(l)
			}
		}
	}()

	layers := []fallbackTestLayer{
		{file: "first", content: "first layer, gzip\n", compress: true},
		{file: "middle", content: "middle layer, not compressed but labelled gzip\n", compress: false},
		{file: "last", content: "last layer, gzip\n", compress: true},
	}
	img := regConfig.mirror("parallel-pull-fallback:latest")
	descs := pushFallbackTestImage(t, sh, img.ref, img.plainHTTP, layers)
	middle := descs[1].Digest.String()

	fallbacks, middleFallbacks := 0, 0
	for attempt := 1; attempt <= 2; attempt++ {
		t.Run("pull "+strconv.Itoa(attempt), func(t *testing.T) {
			logMu.Lock()
			sociLog = append(sociLog, "=== pull "+strconv.Itoa(attempt))
			logMu.Unlock()
			sh.X(append(imagePullCmd, img.ref)...)

			for _, l := range layers {
				got := string(sh.O("sh", "-c", "cat /var/lib/soci-snapshotter-grpc/snapshotter/snapshots/*/fs/"+l.file))
				if got != l.content {
					t.Fatalf("file %s: got %q, want %q", l.file, got, l.content)
				}
			}

			metrics := string(sh.O("curl", tcpMetricsAddress+metricsPath))
			// The middle layer always falls back. A layer whose unpack was still running
			// when the middle layer failed is cancelled and falls back as well, so up to
			// all layers can fall back.
			total := sumMetric(metrics, commonmetrics.ParallelPullFallbackCount)
			if got := total - fallbacks; got < 1 || got > len(layers) {
				t.Fatalf("%s: got %d fallbacks in this pull, want 1 to %d", commonmetrics.ParallelPullFallbackCount, got, len(layers))
			}
			fallbacks = total
			// The middle layer is one of them.
			middleTotal := sumLayerMetric(metrics, commonmetrics.ParallelPullFallbackCount, middle)
			if middleTotal != middleFallbacks+1 {
				t.Fatalf("%s for the middle layer: got %d fallbacks in this pull, want 1", commonmetrics.ParallelPullFallbackCount, middleTotal-middleFallbacks)
			}
			middleFallbacks = middleTotal
			checkLocalMountFailureMetrics(t, metrics, 0)

			// Remove the image. containerd removes its snapshots, so the next pull starts again.
			sh.X("nerdctl", "rmi", img.ref)
			// containerd removes the snapshots in the background. Wait for them to go.
			sh.X("sh", "-c", "for i in $(seq 100); do [ $(ctr snapshots --snapshotter soci ls | grep -v -e ^KEY -e ^connectiontest- | wc -l) -eq 0 ] && exit 0; sleep 0.1; done; ctr snapshots --snapshotter soci ls; exit 1")
		})
	}
}

// sumMetric adds up the values of the samples of the operation count metric for operation.
func sumMetric(metrics, operation string) int {
	sum := 0
	for _, line := range strings.Split(metrics, "\n") {
		if strings.HasPrefix(line, "#") || !strings.Contains(line, `"`+operation+`"`) {
			continue
		}
		fields := strings.Fields(line)
		if n, err := strconv.ParseFloat(fields[len(fields)-1], 64); err == nil {
			sum += int(n)
		}
	}
	return sum
}

// sumLayerMetric adds up the values of the samples of the operation count metric for
// operation and layer.
func sumLayerMetric(metrics, operation, layer string) int {
	sum := 0
	for _, line := range strings.Split(metrics, "\n") {
		if strings.HasPrefix(line, "#") || !strings.Contains(line, `"`+operation+`"`) || !strings.Contains(line, `"`+layer+`"`) {
			continue
		}
		fields := strings.Fields(line)
		if n, err := strconv.ParseFloat(fields[len(fields)-1], 64); err == nil {
			sum += int(n)
		}
	}
	return sum
}

// pushFallbackTestImage pushes to ref an image with the given layers, all with the gzip
// media type, and returns the descriptors of the layers.
func pushFallbackTestImage(t *testing.T, sh *shell.Shell, ref string, plainHTTP bool, layers []fallbackTestLayer) []ocispec.Descriptor {
	t.Helper()

	var blobs [][]byte
	var diffIDs []digest.Digest
	var descs []ocispec.Descriptor
	for _, l := range layers {
		var tarBuf bytes.Buffer
		tw := tar.NewWriter(&tarBuf)
		if err := tw.WriteHeader(&tar.Header{Name: l.file, Mode: 0644, Size: int64(len(l.content)), Typeflag: tar.TypeReg}); err != nil {
			t.Fatal(err)
		}
		if _, err := tw.Write([]byte(l.content)); err != nil {
			t.Fatal(err)
		}
		if err := tw.Close(); err != nil {
			t.Fatal(err)
		}
		blob := tarBuf.Bytes()
		if l.compress {
			var gz bytes.Buffer
			zw := gzip.NewWriter(&gz)
			if _, err := zw.Write(blob); err != nil {
				t.Fatal(err)
			}
			if err := zw.Close(); err != nil {
				t.Fatal(err)
			}
			blob = gz.Bytes()
		}
		blobs = append(blobs, blob)
		diffIDs = append(diffIDs, digest.FromBytes(tarBuf.Bytes()))
		descs = append(descs, ocispec.Descriptor{
			MediaType: ocispec.MediaTypeImageLayerGzip,
			Digest:    digest.FromBytes(blob),
			Size:      int64(len(blob)),
		})
	}

	platform := platforms.DefaultSpec()
	configBytes, err := json.Marshal(ocispec.Image{
		Platform: ocispec.Platform{Architecture: platform.Architecture, OS: platform.OS},
		RootFS:   ocispec.RootFS{Type: "layers", DiffIDs: diffIDs},
	})
	if err != nil {
		t.Fatal(err)
	}
	manifestBytes, err := json.Marshal(ocispec.Manifest{
		Versioned: specs.Versioned{SchemaVersion: 2},
		MediaType: ocispec.MediaTypeImageManifest,
		Config: ocispec.Descriptor{
			MediaType: ocispec.MediaTypeImageConfig,
			Digest:    digest.FromBytes(configBytes),
			Size:      int64(len(configBytes)),
		},
		Layers: descs,
	})
	if err != nil {
		t.Fatal(err)
	}
	manifestDesc := ocispec.Descriptor{
		MediaType: ocispec.MediaTypeImageManifest,
		Digest:    digest.FromBytes(manifestBytes),
		Size:      int64(len(manifestBytes)),
	}
	indexBytes, err := json.Marshal(ocispec.Index{
		Versioned: specs.Versioned{SchemaVersion: 2},
		Manifests: []ocispec.Descriptor{manifestDesc},
	})
	if err != nil {
		t.Fatal(err)
	}

	files := map[string][]byte{
		"oci-layout": []byte(`{"imageLayoutVersion":"1.0.0"}`),
		"index.json": indexBytes,
		"blobs/sha256/" + digest.FromBytes(configBytes).Encoded(): configBytes,
		"blobs/sha256/" + manifestDesc.Digest.Encoded():           manifestBytes,
	}
	for _, b := range blobs {
		files["blobs/sha256/"+digest.FromBytes(b).Encoded()] = b
	}
	var archive bytes.Buffer
	aw := tar.NewWriter(&archive)
	for name, data := range files {
		if err := aw.WriteHeader(&tar.Header{Name: name, Mode: 0644, Size: int64(len(data)), Typeflag: tar.TypeReg}); err != nil {
			t.Fatal(err)
		}
		if _, err := aw.Write(data); err != nil {
			t.Fatal(err)
		}
	}
	if err := aw.Close(); err != nil {
		t.Fatal(err)
	}

	const archivePath = "/tmp/parallel-pull-fallback.tar"
	if err := testutil.WriteFileContents(sh, archivePath, archive.Bytes(), 0600); err != nil {
		t.Fatalf("cannot write the image archive: %v", err)
	}
	sh.X("ctr", "images", "import", "--no-unpack", "--index-name", ref, archivePath)
	pushCmd := []string{"nerdctl", "push", "-q"}
	if plainHTTP {
		pushCmd = append(pushCmd, "--insecure-registry")
	}
	sh.X(append(pushCmd, ref)...)
	// Remove the local copy so that the pull below fetches the image from the registry.
	sh.X("ctr", "images", "rm", ref)
	return descs
}
