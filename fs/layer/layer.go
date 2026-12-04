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

/*
   Copyright The containerd Authors.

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

/*
   Copyright 2019 The Go Authors. All rights reserved.
   Use of this source code is governed by a BSD-style
   license that can be found in the NOTICE.md file.
*/

package layer

import (
	"bytes"
	"context"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"runtime"
	"strconv"
	"sync"
	"time"

	"github.com/awslabs/soci-snapshotter/cache"
	"github.com/awslabs/soci-snapshotter/config"

	backgroundfetcher "github.com/awslabs/soci-snapshotter/fs/backgroundfetcher"
	commonmetrics "github.com/awslabs/soci-snapshotter/fs/metrics/common"
	"github.com/awslabs/soci-snapshotter/fs/reader"
	"github.com/awslabs/soci-snapshotter/fs/remote"

	spanmanager "github.com/awslabs/soci-snapshotter/fs/span-manager"
	"github.com/awslabs/soci-snapshotter/idtools"
	"github.com/awslabs/soci-snapshotter/metadata"
	"github.com/awslabs/soci-snapshotter/soci"
	"github.com/awslabs/soci-snapshotter/util/lrucache"
	"github.com/awslabs/soci-snapshotter/util/namedmutex"
	"github.com/awslabs/soci-snapshotter/ztoc"
	"github.com/awslabs/soci-snapshotter/ztoc/compression"
	"github.com/containerd/containerd/v2/core/remotes/docker"
	"github.com/containerd/containerd/v2/pkg/reference"
	"github.com/containerd/log"
	fusefs "github.com/hanwen/go-fuse/v2/fs"
	digest "github.com/opencontainers/go-digest"
	ocispec "github.com/opencontainers/image-spec/specs-go/v1"
	"github.com/sirupsen/logrus"
	"golang.org/x/sync/semaphore"
	"oras.land/oras-go/v2/content"
)

const (
	defaultResolveResultEntry = 30
	defaultMaxLRUCacheEntry   = 10
	defaultMaxCacheFds        = 10
	memoryCacheType           = "memory"
)

// Layer represents a layer.
type Layer interface {
	// Info returns the information of this layer.
	Info() Info

	// RootNode returns the root node of this layer.
	RootNode(baseInode uint32, idMapper idtools.IDMap) (fusefs.InodeEmbedder, error)

	// Check checks if the layer is still connectable.
	Check() error

	// Refresh refreshes the layer connection.
	Refresh(ctx context.Context, hosts []docker.RegistryHost, refspec reference.Spec, desc ocispec.Descriptor) error

	// Refspec returns the image reference the layer's connection was resolved from.
	Refspec() reference.Spec

	// ReadAt reads this layer.
	ReadAt([]byte, int64, ...remote.Option) (int, error)

	// DisableXAttrs determines whether this layer should have xattrs disabled
	DisableXAttrs() bool

	// Done releases the reference to this layer. The resources related to this layer will be
	// discarded sooner or later. Queries after calling this function won't be serviced.
	Done()

	// GetCacheRefKey returns the reference key for the cache used by the layer
	GetCacheRefKey() string
}

// Info is the current status of a layer.
type Info struct {
	Digest      digest.Digest
	Size        int64     // layer size in bytes
	FetchedSize int64     // layer fetched size in bytes
	ReadTime    time.Time // last time the layer was read
}

// Resolver resolves the layer location and provieds the handler of that layer.
type Resolver struct {
	rootDir           string
	resolver          *remote.Resolver
	layerCache        *lrucache.Cache
	layerCacheMu      sync.Mutex
	blobCache         *lrucache.Cache
	blobCacheMu       sync.Mutex
	resolveLock       *namedmutex.NamedMutex
	config            config.FSConfig
	metadataStore     metadata.Store
	artifactStore     content.Storage
	overlayOpaqueType OverlayOpaqueType
	bgFetcher         *backgroundfetcher.BackgroundFetcher
	prefetchSemaphore *semaphore.Weighted
}

// NewResolver returns a new layer resolver.
func NewResolver(root string, cfg config.FSConfig, resolveHandlers map[string]remote.Handler,
	metadataStore metadata.Store, artifactStore content.Storage, overlayOpaqueType OverlayOpaqueType, bgFetcher *backgroundfetcher.BackgroundFetcher) (*Resolver, error) {
	resolveResultEntry := cfg.ResolveResultEntry
	if resolveResultEntry == 0 {
		resolveResultEntry = defaultResolveResultEntry
	}

	// layerCache caches resolved layers for future use. This is useful in a use-case where
	// the filesystem resolves and caches all layers in an image (not only queried one) in parallel,
	// before they are actually queried.
	layerCache := lrucache.New(resolveResultEntry)
	layerCache.OnEvicted = func(key string, value interface{}) {
		if err := value.(*layer).close(); err != nil {
			logrus.WithField("key", key).WithError(err).Warnf("failed to clean up layer")
			return
		}
		logrus.WithField("key", key).Debugf("cleaned up layer")
	}

	// blobCache caches resolved blobs for future use.
	blobCache := lrucache.New(resolveResultEntry)
	blobCache.OnEvicted = func(key string, value interface{}) {
		if err := value.(remote.Blob).Close(); err != nil {
			logrus.WithField("key", key).WithError(err).Warnf("failed to clean up blob")
			return
		}
		logrus.WithField("key", key).Debugf("cleaned up blob")
	}

	if err := os.MkdirAll(root, 0700); err != nil {
		return nil, err
	}
	removeStaleSpanCaches(filepath.Join(root, spanCacheDirName))

	var prefetchSem *semaphore.Weighted
	if cfg.PrefetchConfig.Enable && cfg.PrefetchConfig.MaxConcurrency > 0 {
		prefetchSem = semaphore.NewWeighted(cfg.PrefetchConfig.MaxConcurrency)
	}

	return &Resolver{
		rootDir:           root,
		resolver:          remote.NewResolver(cfg.BlobConfig, resolveHandlers),
		layerCache:        layerCache,
		blobCache:         blobCache,
		config:            cfg,
		resolveLock:       new(namedmutex.NamedMutex),
		metadataStore:     metadataStore,
		artifactStore:     artifactStore,
		overlayOpaqueType: overlayOpaqueType,
		bgFetcher:         bgFetcher,
		prefetchSemaphore: prefetchSem,
	}, nil
}

func newCache(root string, cacheType string, cfg config.FSConfig) (cache.BlobCache, error) {
	if cacheType == memoryCacheType {
		return cache.NewMemoryCache(), nil
	}

	dcc := cfg.DirectoryCacheConfig
	maxDataEntry := dcc.MaxLRUCacheEntry
	if maxDataEntry == 0 {
		maxDataEntry = defaultMaxLRUCacheEntry
	}
	maxFdEntry := dcc.MaxCacheFds
	if maxFdEntry == 0 {
		maxFdEntry = defaultMaxCacheFds
	}

	bufPool := &sync.Pool{
		New: func() interface{} {
			return new(bytes.Buffer)
		},
	}
	dCache, fCache := lrucache.New(maxDataEntry), lrucache.New(maxFdEntry)
	dCache.OnEvicted = func(key string, value interface{}) {
		value.(*bytes.Buffer).Reset()
		bufPool.Put(value)
	}
	fCache.OnEvicted = func(key string, value interface{}) {
		value.(*os.File).Close()
	}
	// create a cache on an unique directory
	if err := os.MkdirAll(root, 0700); err != nil {
		return nil, err
	}
	cachePath, err := os.MkdirTemp(root, "")
	if err != nil {
		return nil, fmt.Errorf("failed to initialize directory cache: %w", err)
	}
	return cache.NewDirectoryCache(
		cachePath,
		cache.DirectoryCacheConfig{
			SyncAdd:   dcc.SyncAdd,
			DataCache: dCache,
			FdCache:   fCache,
			BufPool:   bufPool,
			Direct:    dcc.Direct,
		},
	)
}

// spanCacheDirName is the directory under the resolver root that holds one
// temporary directory per resolved layer for its span cache.
const spanCacheDirName = "spancache"

// removeStaleSpanCaches removes every span cache directory left under dir.
// Each resolved layer gets a fresh temporary directory there and removes it
// when the layer is closed, so at startup nothing under dir belongs to a
// live layer: whatever is left was orphaned by a previous process that did
// not shut down cleanly, and would otherwise sit on disk until the root is
// wiped by hand.
func removeStaleSpanCaches(dir string) {
	entries, err := os.ReadDir(dir)
	if err != nil {
		if !os.IsNotExist(err) {
			logrus.WithField("dir", dir).WithError(err).Warn("failed to list stale span caches")
		}
		return
	}
	var removed int
	var size int64
	for _, e := range entries {
		path := filepath.Join(dir, e.Name())
		filepath.Walk(path, func(_ string, info os.FileInfo, err error) error {
			if err == nil && !info.IsDir() {
				size += info.Size()
			}
			return nil
		})
		if err := os.RemoveAll(path); err != nil {
			logrus.WithField("path", path).WithError(err).Warn("failed to remove stale span cache")
			continue
		}
		removed++
	}
	if removed > 0 {
		logrus.WithFields(logrus.Fields{"dir": dir, "count": removed, "bytes": size}).Info("removed stale span caches")
	}
}

func (r *Resolver) Evict(name string) {
	r.layerCacheMu.Lock()
	r.layerCache.Remove(name)
	r.layerCacheMu.Unlock()
}

// Resolve resolves a layer based on the passed layer blob information.
// prefetchDesc is optional - if provided, it will be used for prefetching spans
func (r *Resolver) Resolve(ctx context.Context, hosts []docker.RegistryHost, refspec reference.Spec, desc, sociDesc ocispec.Descriptor, opCounter *FuseOperationCounter, disableVerification bool, prefetchDesc *ocispec.Descriptor, metadataOpts ...metadata.Option) (_ Layer, retErr error) {
	name := refspec.String() + "/" + desc.Digest.String()

	// Wait if resolving this layer is already running. The result
	// can hopefully get from the LRU cache.
	r.resolveLock.Lock(name)
	defer r.resolveLock.Unlock(name)

	ctx = log.WithLogger(ctx, log.G(ctx).WithField("src", name))

	// First, try to retrieve this layer from the underlying LRU cache.
	r.layerCacheMu.Lock()
	c, done, ok := r.layerCache.Get(name)
	r.layerCacheMu.Unlock()
	if ok {
		if l := c.(*layer); l.Check() == nil {
			log.G(ctx).Debugf("hit layer cache %q", name)
			// A cache hit means this layer was resolved earlier (typically by
			// pre-resolution) and is still cached. Tracking the hit/miss ratio
			// shows whether pre-resolution is landing or whether resolved
			// layers are being evicted before use (resolve_result_entry too
			// small for the concurrent working set).
			commonmetrics.IncOperationCount(commonmetrics.ResolveCacheHit, desc.Digest)
			return &layerRef{l, done}, nil
		}
		// Cached layer is invalid
		done()
		r.layerCacheMu.Lock()
		r.layerCache.Remove(name)
		r.layerCacheMu.Unlock()
	}

	commonmetrics.IncOperationCount(commonmetrics.ResolveCacheMiss, desc.Digest)
	log.G(ctx).Debugf("resolving")

	spanCache, err := newCache(filepath.Join(r.rootDir, spanCacheDirName), r.config.FSCacheType, r.config)
	if err != nil {
		return nil, fmt.Errorf("failed to create span manager cache: %w", err)
	}
	defer func() {
		if retErr != nil {
			spanCache.Close()
		}
	}()

	// Fetch and unmarshal the zTOC before resolving the blob. The zTOC carries
	// the compressed layer size (CompressedArchiveSize), which we use to
	// populate desc.Size below. This lets the blob resolver skip the extra
	// synchronous registry round-trip it would otherwise make to discover the
	// layer size (getLayerSize) when the size is absent from the descriptor.
	ztocReader, err := r.artifactStore.Fetch(ctx, sociDesc)
	if err != nil {
		return nil, err
	}
	defer ztocReader.Close()
	// Check if the ztoc exists (will be passed from fs)
	// If it exists, we decide if we want to lazily load layer, or
	// download/decompress the entire layer
	// If we decide to download/decompress the entire layer, getZtoc will not return the ztoc
	ztocUnmarshalStart := time.Now()
	ztoc, err := ztoc.Unmarshal(ztocReader)
	commonmetrics.MeasureLatencyInMilliseconds(commonmetrics.ZtocUnmarshal, desc.Digest, ztocUnmarshalStart)

	if err != nil {
		// for now error out and let container runtime handle the layer download
		return nil, fmt.Errorf("cannot get ztoc; download and unpack this layer in container runtime for now: %w", err)
	}

	if ztoc == nil {
		// 1. download and unpack the layer
		// 2. return the reference to the layer
		// for now just error out, so container runtime takes care of this
		return nil, fmt.Errorf("download and unpack this layer in container runtime for now")
	}

	// log ztoc info
	log.G(ctx).WithFields(logrus.Fields{
		"layer_sha":      desc.Digest,
		"files_in_layer": len(ztoc.FileMetadata),
	}).Debugf("[Resolver.Resolve] downloaded layer ZTOC")

	// If the descriptor is missing its size (e.g. the soci.size label was not
	// propagated by the pull client), fall back to the compressed layer size
	// recorded in the zTOC instead of forcing the blob resolver to fetch it
	// from the registry.
	if desc.Size == 0 && ztoc.CompressedArchiveSize > 0 {
		desc.Size = int64(ztoc.CompressedArchiveSize)
	}

	// Resolve the blob.
	blobR, err := r.resolveBlob(ctx, hosts, refspec, desc)
	if err != nil {
		return nil, fmt.Errorf("failed to resolve the blob: %w", err)
	}
	defer func() {
		if retErr != nil {
			blobR.done()
		}
	}()
	// continue with resolving the layer presuming we handle ZTOC
	// ztoc will belong to a layer

	// Get a reader for the layer files
	// Each file's read operation is a prioritized task and all background tasks
	// will be stopped during the execution so this can avoid being disturbed for
	// NW traffic by background tasks.
	sr := io.NewSectionReader(readerAtFunc(func(p []byte, offset int64) (n int, err error) {
		return blobR.ReadAt(p, offset)
	}), 0, blobR.Size())
	// define telemetry hooks to measure latency metrics for the metadata store
	telemetry := metadata.Telemetry{
		InitMetadataStoreLatency: func(start time.Time) {
			commonmetrics.MeasureLatencyInMilliseconds(commonmetrics.InitMetadataStore, desc.Digest, start)
		},
	}
	meta, err := r.metadataStore(sr, ztoc.TOC, append(metadataOpts, metadata.WithTelemetry(&telemetry))...)
	if err != nil {
		return nil, err
	}
	ztoc.TOC.FileMetadata = nil
	log.G(ctx).Debugf("[Resolver.Resolve]Initialized metadata store for layer sha=%v", desc.Digest)

	spanManager, err := spanmanager.New(ztoc, sr, spanCache, r.config.BlobConfig.MaxSpanVerificationRetries, desc.Digest, cache.Direct())
	if err != nil {
		return nil, fmt.Errorf("error creating span manager: %w", err)
	}
	var bgLayerResolver backgroundfetcher.Resolver
	if r.bgFetcher != nil {
		bgLayerResolver = backgroundfetcher.NewSequentialResolver(desc.Digest, spanManager)
		r.bgFetcher.Add(bgLayerResolver)
	}

	if err := r.executePrefetch(ctx, spanManager, prefetchDesc); err != nil {
		log.G(ctx).WithError(err).Warn("Failed to execute prefetch, continuing without prefetch")
	}

	vr, err := reader.NewReader(meta, desc.Digest, spanManager, disableVerification)
	if err != nil {
		return nil, fmt.Errorf("failed to read layer: %w", err)
	}
	disableXAttrs := getDisableXAttrAnnotation(sociDesc)
	// Combine layer information together and cache it.
	l := newLayer(r, desc, name, blobR, vr, bgLayerResolver, opCounter, disableXAttrs)
	r.layerCacheMu.Lock()
	cachedL, done2, added := r.layerCache.Add(name, l)
	r.layerCacheMu.Unlock()
	if !added {
		l.close() // layer already exists in the cache. discard this.
	}

	log.G(ctx).Debugf("resolved layer")
	return &layerRef{cachedL.(*layer), done2}, nil
}

// resolveBlob resolves a blob based on the passed layer blob information.
func (r *Resolver) resolveBlob(ctx context.Context, hosts []docker.RegistryHost, refspec reference.Spec, desc ocispec.Descriptor) (_ *blobRef, retErr error) {
	name := refspec.String() + "/" + desc.Digest.String()

	// Try to retrieve the blob from the underlying LRU cache.
	r.blobCacheMu.Lock()
	c, done, ok := r.blobCache.Get(name)
	r.blobCacheMu.Unlock()
	if ok {
		if blob := c.(remote.Blob); blob.Check() == nil {
			return &blobRef{blob, done}, nil
		}
		// invalid blob. discard this.
		done()
		r.blobCacheMu.Lock()
		r.blobCache.Remove(name)
		r.blobCacheMu.Unlock()
	}

	// Resolve the blob and cache the result.
	b, err := r.resolver.Resolve(ctx, hosts, refspec, desc)
	if err != nil {
		return nil, fmt.Errorf("failed to resolve the source: %w", err)
	}
	r.blobCacheMu.Lock()
	cachedB, done, added := r.blobCache.Add(name, b)
	r.blobCacheMu.Unlock()
	if !added {
		b.Close() // blob already exists in the cache. discard this.
	}
	return &blobRef{cachedB.(remote.Blob), done}, nil
}

func newLayer(
	resolver *Resolver,
	desc ocispec.Descriptor,
	cacheRefKey string,
	blob *blobRef,
	r reader.Reader,
	bgResolver backgroundfetcher.Resolver,
	opCounter *FuseOperationCounter,
	disableXAttrs bool,
) *layer {
	return &layer{
		resolver:             resolver,
		desc:                 desc,
		cacheRefKey:          cacheRefKey,
		blob:                 blob,
		r:                    r,
		bgResolver:           bgResolver,
		fuseOperationCounter: opCounter,
		disableXAttrs:        disableXAttrs,
	}
}

type layer struct {
	resolver    *Resolver
	desc        ocispec.Descriptor
	cacheRefKey string
	blob        *blobRef

	bgResolver backgroundfetcher.Resolver

	r reader.Reader

	fuseOperationCounter *FuseOperationCounter
	disableXAttrs        bool

	closed   bool
	closedMu sync.Mutex
}

func (l *layer) GetCacheRefKey() string {
	return l.cacheRefKey
}

func (l *layer) Info() Info {
	return Info{
		Digest:      l.desc.Digest,
		Size:        l.blob.Size(),
		FetchedSize: l.blob.FetchedSize(),
		ReadTime:    l.r.LastOnDemandReadTime(),
	}
}

func (l *layer) Check() error {
	if l.isClosed() {
		return fmt.Errorf("layer is already closed")
	}
	return l.blob.Check()
}

func (l *layer) Refresh(ctx context.Context, hosts []docker.RegistryHost, refspec reference.Spec, desc ocispec.Descriptor) error {
	if l.isClosed() {
		return fmt.Errorf("layer is already closed")
	}
	return l.blob.Refresh(ctx, hosts, refspec, desc)
}

func (l *layer) Refspec() reference.Spec {
	return l.blob.Refspec()
}

func (l *layerRef) Done() {
	l.done()
}

func (l *layer) RootNode(baseInode uint32, idMapper idtools.IDMap) (fusefs.InodeEmbedder, error) {
	if l.isClosed() {
		return nil, fmt.Errorf("layer is already closed")
	}
	return newNode(l, baseInode, idMapper)
}

func (l *layer) ReadAt(p []byte, offset int64, opts ...remote.Option) (int, error) {
	return l.blob.ReadAt(p, offset, opts...)
}

func (l *layer) DisableXAttrs() bool {
	return l.disableXAttrs
}

func (l *layer) close() error {
	l.closedMu.Lock()
	defer l.closedMu.Unlock()
	if l.closed {
		return nil
	}
	l.closed = true
	if l.bgResolver != nil {
		l.bgResolver.Close()
	}
	defer l.blob.done() // Close reader first, then close the blob
	return l.r.Close()
}

func (l *layer) isClosed() bool {
	l.closedMu.Lock()
	closed := l.closed
	l.closedMu.Unlock()
	return closed
}

func getDisableXAttrAnnotation(desc ocispec.Descriptor) bool {
	stringVal, present := desc.Annotations[soci.IndexAnnotationDisableXAttrs]
	if !present {
		return false
	}
	val, err := strconv.ParseBool(stringVal)
	if err != nil {
		return false
	}

	return val
}

// blobRef is a reference to the blob in the cache. Calling `done` decreases the reference counter
// of this blob in the underlying cache. When nobody refers to the blob in the cache, resources bound
// to this blob will be discarded.
type blobRef struct {
	remote.Blob
	done func()
}

// layerRef is a reference to the layer in the cache. Calling `Done` or `done` decreases the
// reference counter of this blob in the underlying cache. When nobody refers to the layer in the
// cache, resources bound to this layer will be discarded.
type layerRef struct {
	*layer
	done func()
}

type readerAtFunc func([]byte, int64) (int, error)

func (f readerAtFunc) ReadAt(p []byte, offset int64) (int, error) { return f(p, offset) }

func (r *Resolver) executePrefetch(ctx context.Context, spanManager *spanmanager.SpanManager, prefetchDesc *ocispec.Descriptor) error {
	if prefetchDesc == nil {
		return nil
	}

	if !r.config.PrefetchConfig.Enable {
		log.G(ctx).Debug("Prefetch is disabled in config, skipping prefetch")
		return nil
	}

	prefetchArtifact, err := r.loadPrefetchArtifact(ctx, prefetchDesc)
	if err != nil {
		if errors.Is(err, soci.ErrEmptyPrefetchArtifact) {
			log.G(ctx).Debug("Prefetch artifact is empty, skipping prefetch")
			return nil
		}
		return fmt.Errorf("failed to load prefetch artifact: %w", err)
	}

	var spansToFetch []compression.SpanID
	for _, prefetchSpan := range prefetchArtifact.PrefetchSpans {
		for spanID := prefetchSpan.StartSpan; spanID <= prefetchSpan.EndSpan; spanID++ {
			spansToFetch = append(spansToFetch, spanID)
		}
	}

	if len(spansToFetch) == 0 {
		return nil
	}

	if r.prefetchSemaphore != nil {
		if err := r.prefetchSemaphore.Acquire(ctx, 1); err != nil {
			return err
		}
		defer r.prefetchSemaphore.Release(1)
	}

	spanChan := make(chan compression.SpanID, len(spansToFetch))
	numWorkers := runtime.GOMAXPROCS(0)
	if numWorkers > len(spansToFetch) {
		numWorkers = len(spansToFetch)
	}

	var wg sync.WaitGroup

	for i := 0; i < numWorkers; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for spanID := range spanChan {
				spanManager.ResolveSpan(spanID)
			}
		}()
	}

	for _, spanID := range spansToFetch {
		spanChan <- spanID
	}
	close(spanChan)

	wg.Wait()
	return nil
}

func (r *Resolver) loadPrefetchArtifact(ctx context.Context, prefetchDesc *ocispec.Descriptor) (*soci.PrefetchArtifact, error) {
	log.G(ctx).Infof("Loading prefetch artifact %s", prefetchDesc.Digest)

	reader, err := r.artifactStore.Fetch(ctx, *prefetchDesc)
	if err != nil {
		return nil, fmt.Errorf("failed to fetch prefetch artifact %s: %w", prefetchDesc.Digest, err)
	}
	defer reader.Close()

	artifact, err := soci.UnmarshalPrefetchArtifact(reader)
	if err != nil {
		return nil, fmt.Errorf("failed to unmarshal prefetch artifact: %w", err)
	}

	log.G(ctx).Infof("Successfully loaded prefetch artifact with %d span ranges", len(artifact.PrefetchSpans))
	return artifact, nil
}
