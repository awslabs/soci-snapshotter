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

package soci

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"io"
	"testing"

	"github.com/awslabs/soci-snapshotter/cache"
	spanmanager "github.com/awslabs/soci-snapshotter/fs/span-manager"
	"github.com/awslabs/soci-snapshotter/util/testutil"
	"github.com/awslabs/soci-snapshotter/ztoc"
	"github.com/awslabs/soci-snapshotter/ztoc/compression"
	"github.com/containerd/containerd/v2/core/content"
	"github.com/containerd/containerd/v2/core/images"
	"github.com/containerd/containerd/v2/plugins/content/local"
	"github.com/google/go-cmp/cmp"
	"github.com/opencontainers/go-digest"
	ocispec "github.com/opencontainers/image-spec/specs-go/v1"
)

func TestGetExistingZtocForLayer(t *testing.T) {
	const (
		layerDigest1 = "sha256:1236aec48c0a74635a5f3dc666628c1673afaa21ed6e1270a9a44de66e811111"
		ztocDigest1  = "sha256:10d6aec48c0a74635a5f3dc555528c1673afaa21ed6e1270a9a44de66e8ffa55"
		layerDigest2 = "sha256:bbbbbbb48c0a74635a5f3dc666628c1673afaa21ed6e1270a9a44de66e811111"
		spanSize     = 10
		size         = 10
	)

	cs := newFakeContentStore()
	blobStore := NewOrasMemoryStore()
	artifactsDb, err := newTestableDb()
	if err != nil {
		t.Fatalf("can't create a test db")
	}
	err = artifactsDb.WriteArtifactEntry(&ArtifactEntry{
		Digest:         ztocDigest1,
		OriginalDigest: layerDigest1,
		Type:           ArtifactEntryTypeLayer,
		Size:           size,
		SpanSize:       spanSize,
		Location:       layerDigest1,
		MediaType:      SociLayerMediaType,
	})
	if err != nil {
		t.Fatalf("can't write an entry to the db")
	}

	testCases := []struct {
		name               string
		layerDesc          ocispec.Descriptor
		existingZtoc       *ocispec.Descriptor
		forceRecreateZtocs bool
	}{
		{
			name: "Should return an existing ztoc if a corresponding entry exists in the artifacts db",
			layerDesc: ocispec.Descriptor{
				Digest: digest.Digest(layerDigest1),
				Size:   size,
			},
			existingZtoc: &ocispec.Descriptor{
				Digest: ztocDigest1,
				Size:   size,
			},
		},
		{
			name: "Should not return an existing ztoc if a corresponding entry does not exist in the artifacts db",
			layerDesc: ocispec.Descriptor{
				Digest: digest.Digest(layerDigest2),
				Size:   100,
			},
			existingZtoc: nil,
		},
		{
			name:               "Should skip existing ztoc check if forceRecreateZtocs flag is set",
			forceRecreateZtocs: true,
			layerDesc: ocispec.Descriptor{
				Digest: digest.Digest(layerDigest2),
				Size:   size,
			},
			existingZtoc: nil,
		},
	}
	for _, tc := range testCases {
		t.Run(tc.name, func(t *testing.T) {
			builder, err := NewIndexBuilder(
				cs,
				blobStore,
				WithArtifactsDb(artifactsDb),
				WithSpanSize(spanSize),
				WithForceRecreateZtocs(tc.forceRecreateZtocs),
			)
			if err != nil {
				t.Fatalf("cannot create index builer: %v", err)
			}

			existingZtoc := builder.getExistingZtocForLayer(tc.layerDesc)
			if existingZtoc == nil && tc.existingZtoc == nil {
				return
			}
			if existingZtoc == nil || tc.existingZtoc == nil {
				t.Fatalf(
					"mismatch between expected and returned ztoc descriptor. expected: %v, returned: %v",
					tc.existingZtoc,
					existingZtoc,
				)
			}
			if existingZtoc.Digest != tc.existingZtoc.Digest {
				t.Fatalf(
					"mismatch between expected and returned ztoc descriptor digest. expected: %v, returned: %v",
					tc.existingZtoc.Digest,
					existingZtoc.Digest,
				)
			}
			if existingZtoc.Size != tc.existingZtoc.Size {
				t.Fatalf(
					"mismatch between expected and returned ztoc descriptor size. expected: %v, returned: %v",
					tc.existingZtoc.Size,
					existingZtoc.Size,
				)
			}
		})
	}
}

func TestSkipBuildingZtoc(t *testing.T) {
	testcases := []struct {
		name        string
		desc        ocispec.Descriptor
		buildConfig builderConfig
		skip        bool
	}{
		{
			name: "skip, size<minLayerSize",
			desc: ocispec.Descriptor{
				MediaType: SociLayerMediaType,
				Digest:    parseDigest("sha256:88a7002d88ed7b174259637a08a2ef9b7f4f2a314dfb51fa1a4a6a1d7e05dd01"),
				Size:      5223,
			},
			buildConfig: builderConfig{
				minLayerSize: 65535,
			},
			skip: true,
		},
		{
			name: "do not skip, size=minLayerSize",
			desc: ocispec.Descriptor{
				MediaType: SociLayerMediaType,
				Digest:    parseDigest("sha256:88a7002d88ed7b174259637a08a2ef9b7f4f2a314dfb51fa1a4a6a1d7e05dd01"),
				Size:      65535,
			},
			buildConfig: builderConfig{
				minLayerSize: 65535,
			},
			skip: false,
		},
		{
			name: "do not skip, size>minLayerSize",
			desc: ocispec.Descriptor{
				MediaType: SociLayerMediaType,
				Digest:    parseDigest("sha256:88a7002d88ed7b174259637a08a2ef9b7f4f2a314dfb51fa1a4a6a1d7e05dd01"),
				Size:      5000,
			},
			buildConfig: builderConfig{
				minLayerSize: 500,
			},
			skip: false,
		},
		{
			name: "skip, empty layer",
			desc: ocispec.Descriptor{
				MediaType: ocispec.MediaTypeImageLayerGzip,
				Digest:    digest.FromString(""),
			},
			skip: true,
		},
	}

	for _, tc := range testcases {
		t.Run(tc.name, func(t *testing.T) {
			if skip, _ := skipBuildingZtoc(tc.desc, &tc.buildConfig); skip != tc.skip {
				t.Fatalf("%v: the value returned does not equal actual value %v", tc.name, tc.skip)
			}
		})
	}
}

func TestBuildSociIndexNotLayer(t *testing.T) {
	testcases := []struct {
		name      string
		mediaType string
		err       error
	}{
		{
			name:      "empty media type",
			mediaType: "",
			err:       errNotLayerType,
		},
		{
			name:      "soci index manifest",
			mediaType: ocispec.MediaTypeImageManifest,
			err:       errNotLayerType,
		},
		{
			name:      "soci layer",
			mediaType: SociLayerMediaType,
			err:       errNotLayerType,
		},
		{
			name:      "index manifest",
			mediaType: "application/vnd.oci.image.manifest.v1+json",
			err:       errNotLayerType,
		},
		{
			name:      "layer as tar",
			mediaType: "application/vnd.oci.image.layer.v1.tar",
		},
		{
			name:      "docker",
			mediaType: images.MediaTypeDockerSchema2Layer,
		},
		{
			name:      "layer as tar+gzip",
			mediaType: "application/vnd.oci.image.layer.v1.tar+gzip",
		},
		{
			name:      "layer as tar+zstd",
			mediaType: "application/vnd.oci.image.layer.v1.tar+zstd",
		},
		{
			name:      "layer prefix",
			mediaType: "application/vnd.oci.image.layer.",
		},
	}

	spanSize := int64(65535)
	cs := newFakeContentStore()
	blobStore := NewOrasMemoryStore()

	artifactsDb, err := newTestableDb()
	if err != nil {
		t.Fatalf("can't create a test db")
	}
	builder, err := NewIndexBuilder(cs, blobStore, WithArtifactsDb(artifactsDb), WithSpanSize(spanSize), WithMinLayerSize(0))

	if err != nil {
		t.Fatalf("cannot create index builer: %v", err)
	}
	for _, tc := range testcases {
		t.Run(tc.name, func(t *testing.T) {
			ctx, cancel := context.WithCancel(context.Background())
			defer cancel()
			desc := ocispec.Descriptor{
				MediaType: tc.mediaType,
				Digest:    "layerdigest",
			}
			_, _, err := builder.buildSociLayer(ctx, desc)
			if tc.err != nil {
				if !errors.Is(err, tc.err) {
					t.Fatalf("%v: should error out as not a layer", tc.name)
				}
			} else {
				if errors.Is(err, errNotLayerType) {
					t.Fatalf("%v: should not error out for any of the layer types", tc.name)
				}
			}
		})
	}
}

// TestBuildSociLayerCompression checks that the ztoc of a layer follows the
// layer's bytes when its media type names another compression, and that the
// layer's files can be read back through that ztoc.
func TestBuildSociLayerCompression(t *testing.T) {
	const (
		ociTar     = ocispec.MediaTypeImageLayer
		ociGzip    = ocispec.MediaTypeImageLayerGzip
		ociZstd    = ocispec.MediaTypeImageLayerZstd
		dockerTar  = images.MediaTypeDockerSchema2Layer
		dockerGzip = images.MediaTypeDockerSchema2LayerGzip

		fileName = "file"
	)
	// large enough for several spans
	fileContents := testutil.NewTestRand(t).RandomByteData(200000)
	ents := []testutil.TarEntry{testutil.File(fileName, string(fileContents))}
	readAll := func(r io.Reader) []byte {
		b, err := io.ReadAll(r)
		if err != nil {
			t.Fatalf("cannot create layer: %v", err)
		}
		return b
	}
	tarLayer := readAll(testutil.BuildTar(ents))
	gzipLayer := readAll(testutil.BuildTarGz(ents, 6))
	zstdLayer := readAll(testutil.BuildTarZstd(ents, 3))

	testcases := []struct {
		name      string
		mediaType string
		layer     []byte
		// algorithm is the compression recorded in the ztoc.
		// It is empty if the layer's format is not supported.
		algorithm string
	}{
		{"oci tar", ociTar, tarLayer, compression.Uncompressed},
		{"oci gzip", ociGzip, gzipLayer, compression.Gzip},
		{"oci zstd", ociZstd, zstdLayer, ""},
		{"docker tar", dockerTar, tarLayer, compression.Uncompressed},
		{"docker gzip", dockerGzip, gzipLayer, compression.Gzip},
		{"oci gzip with tar bytes", ociGzip, tarLayer, compression.Uncompressed},
		{"docker gzip with tar bytes", dockerGzip, tarLayer, compression.Uncompressed},
		{"oci tar with gzip bytes", ociTar, gzipLayer, compression.Gzip},
		{"docker tar with gzip bytes", dockerTar, gzipLayer, compression.Gzip},
		{"oci gzip with zstd bytes", ociGzip, zstdLayer, ""},
		{"oci tar with zstd bytes", ociTar, zstdLayer, ""},
		{"docker tar with zstd bytes", dockerTar, zstdLayer, ""},
	}

	for _, tc := range testcases {
		t.Run(tc.name, func(t *testing.T) {
			ctx := context.Background()
			cs, desc := newLayerContentStore(t, tc.mediaType, tc.layer)
			builder := newLayerIndexBuilder(t, cs)

			ztocDesc, toc, err := builder.buildSociLayer(ctx, desc)
			if tc.algorithm == "" {
				if !errors.Is(err, errUnsupportedLayerFormat) {
					t.Fatalf("expected error %v, got %v", errUnsupportedLayerFormat, err)
				}
				return
			}
			if err != nil {
				t.Fatalf("cannot build ztoc: %v", err)
			}
			if toc.CompressionAlgorithm != tc.algorithm {
				t.Fatalf("expected compression %q, got %q", tc.algorithm, toc.CompressionAlgorithm)
			}
			if mt := ztocDesc.Annotations[IndexAnnotationImageLayerMediaType]; mt != tc.mediaType {
				t.Fatalf("expected layer media type annotation %q, got %q", tc.mediaType, mt)
			}

			layer := io.NewSectionReader(bytes.NewReader(tc.layer), 0, desc.Size)
			m, err := spanmanager.New(toc, layer, cache.NewMemoryCache(), 0, desc.Digest)
			if err != nil {
				t.Fatalf("cannot create span manager: %v", err)
			}
			defer m.Close()
			file := toc.FileMetadata[0]
			r, err := m.GetContents(file.UncompressedOffset, file.UncompressedOffset+file.UncompressedSize)
			if err != nil {
				t.Fatalf("cannot read %s: %v", file.Name, err)
			}
			defer r.Close()
			got, err := io.ReadAll(r)
			if err != nil {
				t.Fatalf("cannot read %s: %v", file.Name, err)
			}
			if !bytes.Equal(got, fileContents) {
				t.Fatalf("contents of %s read through the ztoc differ from the original", file.Name)
			}
		})
	}
}

// TestBuildSociLayerShortLayer checks that a layer shorter than the header used
// to detect its compression fails as a broken tar, not while reading the header.
func TestBuildSociLayerShortLayer(t *testing.T) {
	cs, desc := newLayerContentStore(t, ocispec.MediaTypeImageLayerGzip, []byte("short"))
	builder := newLayerIndexBuilder(t, cs)
	if _, _, err := builder.buildSociLayer(context.Background(), desc); !errors.Is(err, io.ErrUnexpectedEOF) {
		t.Fatalf("expected error %v, got %v", io.ErrUnexpectedEOF, err)
	}
}

// TestBuildSociLayerHeaderReadError checks that an error while reading the
// layer's first bytes is returned, even if a later read would succeed.
func TestBuildSociLayerHeaderReadError(t *testing.T) {
	cs, desc := newLayerContentStore(t, ocispec.MediaTypeImageLayer, make([]byte, 1024))
	errRead := errors.New("read error")
	builder := newLayerIndexBuilder(t, &failFirstReadStore{Store: cs, err: errRead})
	if _, _, err := builder.buildSociLayer(context.Background(), desc); !errors.Is(err, errRead) {
		t.Fatalf("expected error %v, got %v", errRead, err)
	}
}

// TestBuildSociLayerExistingZtoc checks that an existing ztoc is reused without
// reading the layer, which may no longer be in the content store.
func TestBuildSociLayerExistingZtoc(t *testing.T) {
	ctx := context.Background()
	cs, desc := newLayerContentStore(t, ocispec.MediaTypeImageLayerGzip, make([]byte, 1024))
	builder := newLayerIndexBuilder(t, cs)
	built, _, err := builder.buildSociLayer(ctx, desc)
	if err != nil {
		t.Fatalf("cannot build ztoc: %v", err)
	}
	if err := cs.Delete(ctx, desc.Digest); err != nil {
		t.Fatalf("cannot delete layer: %v", err)
	}
	existing, _, err := builder.buildSociLayer(ctx, desc)
	if err != nil {
		t.Fatalf("cannot reuse ztoc: %v", err)
	}
	if existing.Digest != built.Digest {
		t.Fatalf("expected ztoc %s, got %s", built.Digest, existing.Digest)
	}
}

// failFirstReadStore is a content store whose readers fail their first read.
type failFirstReadStore struct {
	content.Store
	err error
}

func (s *failFirstReadStore) ReaderAt(ctx context.Context, desc ocispec.Descriptor) (content.ReaderAt, error) {
	ra, err := s.Store.ReaderAt(ctx, desc)
	if err != nil {
		return nil, err
	}
	return &failFirstReaderAt{ReaderAt: ra, err: s.err}, nil
}

type failFirstReaderAt struct {
	content.ReaderAt
	err error
}

func (r *failFirstReaderAt) ReadAt(p []byte, off int64) (int, error) {
	if err := r.err; err != nil {
		r.err = nil
		return 0, err
	}
	return r.ReaderAt.ReadAt(p, off)
}

// newLayerIndexBuilder returns an index builder that reads layers from cs and
// builds a ztoc for layers of any size.
func newLayerIndexBuilder(t *testing.T, cs content.Store) *IndexBuilder {
	t.Helper()
	artifactsDb, err := newTestableDb()
	if err != nil {
		t.Fatalf("can't create a test db: %v", err)
	}
	builder, err := NewIndexBuilder(cs, NewOrasMemoryStore(), WithArtifactsDb(artifactsDb), WithSpanSize(65536), WithMinLayerSize(0))
	if err != nil {
		t.Fatalf("cannot create index builder: %v", err)
	}
	return builder
}

// newLayerContentStore returns a content store that holds layer, and the
// descriptor of the layer with the given media type.
func newLayerContentStore(t *testing.T, mediaType string, layer []byte) (content.Store, ocispec.Descriptor) {
	t.Helper()
	cs, err := local.NewStore(t.TempDir())
	if err != nil {
		t.Fatalf("cannot create content store: %v", err)
	}
	desc := ocispec.Descriptor{
		MediaType: mediaType,
		Digest:    digest.FromBytes(layer),
		Size:      int64(len(layer)),
	}
	if err := content.WriteBlob(context.Background(), cs, "layer", bytes.NewReader(layer), desc); err != nil {
		t.Fatalf("cannot write layer: %v", err)
	}
	return cs, desc
}

func TestBuildSociIndexWithLimits(t *testing.T) {
	testcases := []struct {
		name          string
		layerSize     int64
		minLayerSize  int64
		ztocGenerated bool
	}{
		{
			name:          "skip building ztoc: layer size 500 bytes, minimal layer size 32kB",
			layerSize:     500,
			minLayerSize:  32000,
			ztocGenerated: false,
		},
		{
			name:          "skip building ztoc: layer size 20kB, minimal layer size 32kB",
			layerSize:     20000,
			minLayerSize:  32000,
			ztocGenerated: false,
		},
		{
			name:          "build ztoc: layer size 500 bytes, minimal layer size 500 bytes",
			layerSize:     500,
			minLayerSize:  500,
			ztocGenerated: true,
		},
		{
			name:          "build ztoc: layer size 20kB, minimal layer size 500 bytes",
			layerSize:     20000,
			minLayerSize:  500,
			ztocGenerated: true,
		},
	}

	for _, tc := range testcases {
		t.Run(tc.name, func(t *testing.T) {
			ctx, cancel := context.WithCancel(context.Background())
			defer cancel()
			cs := newFakeContentStore()
			desc := ocispec.Descriptor{
				MediaType: "application/vnd.oci.image.layer.",
				Size:      tc.layerSize,
			}
			spanSize := int64(65535)
			blobStore := NewOrasMemoryStore()
			artifactsDb, err := newTestableDb()
			if err != nil {
				t.Fatalf("can't create a test db")
			}
			builder, _ := NewIndexBuilder(cs, blobStore, WithArtifactsDb(artifactsDb), WithSpanSize(spanSize), WithMinLayerSize(tc.minLayerSize))
			ztoc, _, err := builder.buildSociLayer(ctx, desc)
			if tc.ztocGenerated {
				// we check only for build skip, which is indicated as nil value for ztoc and nil value for error
				if ztoc == nil && err == nil {
					t.Fatalf("%v: ztoc should've been generated; error=%v", tc.name, err)
				}
			} else {
				if ztoc != nil {
					t.Fatalf("%v: ztoc should've skipped", tc.name)
				}
			}
		})
	}
}

func TestDisableXattrs(t *testing.T) {
	testcases := []struct {
		name                string
		metadata            []ztoc.FileMetadata
		shouldDisableXattrs bool
	}{
		{
			name: "ztoc with xattrs should not have xattrs disabled",
			metadata: []ztoc.FileMetadata{
				{
					Name: "Xattrs",
					PAXHeaders: map[string]string{
						"SCHILY.xattr.user.any": "true",
					},
				},
			},
			shouldDisableXattrs: false,
		},
		{
			name: "ztoc with opaque dirs should not have xattrs disabled",
			metadata: []ztoc.FileMetadata{
				{
					Name: "dir/",
				},
				{
					Name: "dir/" + whiteoutOpaqueDir,
				},
			},
			shouldDisableXattrs: false,
		},
		{
			name: "ztoc with no xattrs or opaque dirs should have xattrs disabled",
			metadata: []ztoc.FileMetadata{
				{
					Name: "dir/",
				},
				{
					Name: "dir/file",
				},
			},
			shouldDisableXattrs: true,
		},
	}
	for _, tc := range testcases {
		t.Run(tc.name, func(t *testing.T) {
			desc := ocispec.Descriptor{
				MediaType:   "application/vnd.oci.image.layer.",
				Size:        1,
				Annotations: make(map[string]string, 1),
			}
			ztoc := ztoc.Ztoc{
				TOC: ztoc.TOC{
					FileMetadata: tc.metadata,
				},
			}

			cs := newFakeContentStore()
			blobStore := NewOrasMemoryStore()
			artifactsDb, err := newTestableDb()
			if err != nil {
				t.Fatalf("can't create a test db")
			}
			builder, _ := NewIndexBuilder(cs, blobStore, WithArtifactsDb(artifactsDb), WithOptimizations([]Optimization{XAttrOptimization}))
			builder.maybeAddDisableXattrAnnotation(&desc, &ztoc)
			disableXAttrs := desc.Annotations[IndexAnnotationDisableXAttrs] == disableXAttrsTrue
			if disableXAttrs != tc.shouldDisableXattrs {
				t.Fatalf("expected xattrs to be disabled = %v, actual = %v", tc.shouldDisableXattrs, disableXAttrs)
			}
		})
	}
}

func TestNewIndex(t *testing.T) {
	testcases := []struct {
		name        string
		blobs       []ocispec.Descriptor
		subject     ocispec.Descriptor
		annotations map[string]string
	}{
		{
			name: "successfully build OCI ref type manifest",
			blobs: []ocispec.Descriptor{
				{
					Size:   4,
					Digest: digest.FromBytes([]byte("test")),
				},
			},
			subject: ocispec.Descriptor{
				Size:   4,
				Digest: digest.FromBytes([]byte("test")),
			},
			annotations: map[string]string{
				"foo": "bar",
			},
		},
	}

	for _, tc := range testcases {
		t.Run(tc.name, func(t *testing.T) {
			index := NewIndex(V1, tc.blobs, &tc.subject, tc.annotations)

			if diff := cmp.Diff(index.Blobs, tc.blobs); diff != "" {
				t.Fatalf("unexpected blobs; diff = %v", diff)
			}

			if index.ArtifactType != SociIndexArtifactType {
				t.Fatalf("unexpected artifact type; expected = %s, got = %s", SociIndexArtifactType, index.ArtifactType)
			}

			if index.MediaType != ocispec.MediaTypeImageManifest {
				t.Fatalf("unexpected media type; expected = %v, got = %v", ocispec.MediaTypeImageManifest, index.MediaType)
			}

			if diff := cmp.Diff(index.Subject, &tc.subject); diff != "" {
				t.Fatalf("the subject field is not equal; diff = %v", diff)
			}
		})
	}
}

func TestDecodeIndex(t *testing.T) {
	testcases := []struct {
		name        string
		blobs       []ocispec.Descriptor
		subject     ocispec.Descriptor
		annotations map[string]string
	}{
		{
			name: "successfully build OCI ref type manifest",
			blobs: []ocispec.Descriptor{
				{
					Size:   4,
					Digest: digest.FromBytes([]byte("test")),
				},
			},
			subject: ocispec.Descriptor{
				Size:   4,
				Digest: digest.FromBytes([]byte("test")),
			},
			annotations: map[string]string{
				"foo": "bar",
			},
		},
	}

	for _, tc := range testcases {
		t.Run(tc.name, func(t *testing.T) {
			index := NewIndex(V1, tc.blobs, &tc.subject, tc.annotations)
			jsonBytes, err := MarshalIndex(index)
			if err != nil {
				t.Fatalf("cannot convert index to json byte data: %v", err)
			}
			var index2 Index
			err = DecodeIndex(bytes.NewReader(jsonBytes), &index2)
			if err != nil {
				t.Fatal(err)
			}
			if diff := cmp.Diff(index, &index2); diff != "" {
				t.Fatalf("unexpected index after deserialzing from byte data; diff = %v", diff)
			}
		})
	}
}

func TestBuildPrefetchLayer(t *testing.T) {
	testcases := []struct {
		name                 string
		prefetchPaths        []string
		expectedPrefetchDesc int
	}{
		{
			name:                 "successfully build prefetch layer with valid paths",
			prefetchPaths:        []string{"test/file1.txt", "test/file2.txt"},
			expectedPrefetchDesc: 0, // Will depend on whether files are found in ztoc
		},
		{
			name:                 "successfully build prefetch layer with valid absolute paths",
			prefetchPaths:        []string{"/test/file1.txt", "/test/file2.txt"},
			expectedPrefetchDesc: 0, // Will depend on whether files are found in ztoc
		},
		{
			name:                 "no prefetch layer when prefetchPaths is empty",
			prefetchPaths:        []string{},
			expectedPrefetchDesc: 0,
		},
		{
			name:                 "no prefetch layer when prefetchPaths is nil",
			prefetchPaths:        nil,
			expectedPrefetchDesc: 0,
		},
	}

	for _, tc := range testcases {
		t.Run(tc.name, func(t *testing.T) {
			ctx := context.Background()
			cs := newFakeContentStore()
			blobStore := NewOrasMemoryStore()
			artifactsDb, err := newTestableDb()
			if err != nil {
				t.Fatalf("can't create a test db")
			}

			builder, err := NewIndexBuilder(
				cs,
				blobStore,
				WithArtifactsDb(artifactsDb),
				WithPrefetchPaths(tc.prefetchPaths),
			)
			if err != nil {
				t.Fatalf("cannot create index builder: %v", err)
			}

			builtZtocs := []*ztocWithLayer{}
			layers := []ocispec.Descriptor{}

			prefetchDescs, err := builder.buildPrefetchLayer(ctx, builtZtocs, layers)
			if err != nil {
				t.Fatal(err)
			}

			if len(prefetchDescs) != tc.expectedPrefetchDesc {
				t.Fatalf("expected %d prefetch descriptors, got %d", tc.expectedPrefetchDesc, len(prefetchDescs))
			}
		})
	}
}

func TestStorePrefetchLayer(t *testing.T) {
	testcases := []struct {
		name          string
		layerDigest   string
		prefetchSpans []PrefetchSpan
		expectError   bool
		expectNil     bool
	}{
		{
			name:        "successfully store prefetch layer with valid spans",
			layerDigest: "sha256:1236aec48c0a74635a5f3dc666628c1673afaa21ed6e1270a9a44de66e811111",
			prefetchSpans: []PrefetchSpan{
				{StartSpan: 0, EndSpan: 10},
				{StartSpan: 20, EndSpan: 30},
			},
			expectError: false,
			expectNil:   false,
		},
		{
			name:          "return nil when prefetchSpans is empty",
			layerDigest:   "sha256:1236aec48c0a74635a5f3dc666628c1673afaa21ed6e1270a9a44de66e811111",
			prefetchSpans: []PrefetchSpan{},
			expectError:   false,
			expectNil:     true,
		},
		{
			name:        "successfully merge overlapping spans",
			layerDigest: "sha256:1236aec48c0a74635a5f3dc666628c1673afaa21ed6e1270a9a44de66e811111",
			prefetchSpans: []PrefetchSpan{
				{StartSpan: 0, EndSpan: 10},
				{StartSpan: 5, EndSpan: 15},
				{StartSpan: 20, EndSpan: 30},
			},
			expectError: false,
			expectNil:   false,
		},
	}

	for _, tc := range testcases {
		t.Run(tc.name, func(t *testing.T) {
			ctx := context.Background()
			cs := newFakeContentStore()
			blobStore := NewOrasMemoryStore()
			artifactsDb, err := newTestableDb()
			if err != nil {
				t.Fatalf("can't create a test db")
			}

			builder, err := NewIndexBuilder(
				cs,
				blobStore,
				WithArtifactsDb(artifactsDb),
			)
			if err != nil {
				t.Fatalf("cannot create index builder: %v", err)
			}

			desc, err := builder.storePrefetchLayer(ctx, tc.layerDigest, tc.prefetchSpans)

			if tc.expectError && err == nil {
				t.Fatalf("expected error but got nil")
			}

			if !tc.expectError && err != nil {
				t.Fatalf("unexpected error: %v", err)
			}

			if tc.expectNil && desc != nil {
				t.Fatalf("expected nil descriptor but got %v", desc)
			}

			if !tc.expectNil && !tc.expectError && desc == nil {
				t.Fatalf("expected non-nil descriptor but got nil")
			}

			if desc != nil {
				if desc.MediaType != SociPrefetchMediaType {
					t.Fatalf("expected MediaType %s, got %s", SociPrefetchMediaType, desc.MediaType)
				}

				if desc.Annotations == nil {
					t.Fatalf("expected non-nil annotations")
				}

				if desc.Annotations[IndexAnnotationImageLayerDigest] != tc.layerDigest {
					t.Fatalf("expected layer digest annotation %s, got %s",
						tc.layerDigest, desc.Annotations[IndexAnnotationImageLayerDigest])
				}
			}
		})
	}
}

func TestNormalizePrefetchSpans(t *testing.T) {
	testcases := []struct {
		name     string
		input    []PrefetchSpan
		expected []PrefetchSpan
	}{
		{
			name:     "empty spans return nil",
			input:    []PrefetchSpan{},
			expected: nil,
		},
		{
			name: "single span unchanged",
			input: []PrefetchSpan{
				{StartSpan: 0, EndSpan: 10},
			},
			expected: []PrefetchSpan{
				{StartSpan: 0, EndSpan: 10},
			},
		},
		{
			name: "merge overlapping spans",
			input: []PrefetchSpan{
				{StartSpan: 0, EndSpan: 10},
				{StartSpan: 5, EndSpan: 15},
			},
			expected: []PrefetchSpan{
				{StartSpan: 0, EndSpan: 15},
			},
		},
		{
			name: "merge adjacent spans",
			input: []PrefetchSpan{
				{StartSpan: 0, EndSpan: 10},
				{StartSpan: 11, EndSpan: 20},
			},
			expected: []PrefetchSpan{
				{StartSpan: 0, EndSpan: 20},
			},
		},
		{
			name: "keep separate non-overlapping spans",
			input: []PrefetchSpan{
				{StartSpan: 0, EndSpan: 10},
				{StartSpan: 20, EndSpan: 30},
			},
			expected: []PrefetchSpan{
				{StartSpan: 0, EndSpan: 10},
				{StartSpan: 20, EndSpan: 30},
			},
		},
		{
			name: "sort and merge multiple spans",
			input: []PrefetchSpan{
				{StartSpan: 20, EndSpan: 30},
				{StartSpan: 0, EndSpan: 10},
				{StartSpan: 5, EndSpan: 25},
			},
			expected: []PrefetchSpan{
				{StartSpan: 0, EndSpan: 30},
			},
		},
	}

	for _, tc := range testcases {
		t.Run(tc.name, func(t *testing.T) {
			result := normalizePrefetchSpans(tc.input)

			if diff := cmp.Diff(tc.expected, result); diff != "" {
				t.Fatalf("unexpected normalized spans; diff = %v", diff)
			}
		})
	}
}

func TestMarshalIndex(t *testing.T) {
	blobs := []ocispec.Descriptor{
		{
			Size:   4,
			Digest: digest.FromBytes([]byte("test")),
		},
	}

	subject := ocispec.Descriptor{
		Size:   4,
		Digest: digest.FromBytes([]byte("test")),
	}

	annotations := map[string]string{
		"foo": "bar",
	}

	testcases := []struct {
		name  string
		index *Index
		ty    interface{}
	}{
		{
			name:  "successfully roundtrip a v1 SOCI index",
			index: NewIndex(V1, blobs, &subject, annotations),
			ty:    ocispec.Manifest{},
		},
		{
			name:  "successfully roundtrip a v2 SOCI index",
			index: NewIndex(V2, blobs, nil, annotations),
			ty:    ocispec.Manifest{},
		},
	}

	for _, tc := range testcases {
		t.Run(tc.name, func(t *testing.T) {
			b, err := MarshalIndex(tc.index)
			if err != nil {
				t.Fatalf("could not marshal index: %v", err)
			}
			err = json.Unmarshal(b, &tc.ty)
			if err != nil {
				t.Fatalf("could not unmarshal index as underlying type: %v", err)
			}
			var unmarshalled Index
			err = UnmarshalIndex(b, &unmarshalled)
			if err != nil {
				t.Fatalf("could not unmarshal index as index: %v", err)
			}
			diff := cmp.Diff(tc.index, &unmarshalled)
			if diff != "" {
				t.Fatalf("deserialized index does not match original index: %s", diff)
			}
		})
	}
}
