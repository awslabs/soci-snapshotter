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

//
// Implementation of FileSystem of SOCI snapshotter
//

package fs

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	gofs "io/fs"
	golog "log"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"sync"
	"syscall"
	"time"

	"github.com/awslabs/soci-snapshotter/config"
	bf "github.com/awslabs/soci-snapshotter/fs/backgroundfetcher"
	"github.com/awslabs/soci-snapshotter/fs/layer"
	commonmetrics "github.com/awslabs/soci-snapshotter/fs/metrics/common"
	layermetrics "github.com/awslabs/soci-snapshotter/fs/metrics/layer"
	"github.com/awslabs/soci-snapshotter/fs/remote"
	"github.com/awslabs/soci-snapshotter/fs/source"
	"github.com/awslabs/soci-snapshotter/idtools"
	"github.com/awslabs/soci-snapshotter/internal/archive/compression"
	socihttp "github.com/awslabs/soci-snapshotter/internal/http"
	"github.com/awslabs/soci-snapshotter/metadata"
	"github.com/awslabs/soci-snapshotter/service/resolver"
	"github.com/awslabs/soci-snapshotter/snapshot"
	"github.com/awslabs/soci-snapshotter/soci"
	"github.com/awslabs/soci-snapshotter/soci/store"
	"github.com/containerd/containerd/v2/core/content"
	"github.com/containerd/containerd/v2/core/images"
	"github.com/containerd/containerd/v2/core/mount"
	"github.com/containerd/containerd/v2/core/remotes/docker"
	"github.com/containerd/containerd/v2/pkg/namespaces"
	"github.com/containerd/containerd/v2/pkg/reference"
	ctdsnapshotters "github.com/containerd/containerd/v2/pkg/snapshotters"
	"github.com/containerd/errdefs"
	"github.com/containerd/log"
	metrics "github.com/docker/go-metrics"
	fusefs "github.com/hanwen/go-fuse/v2/fs"
	"github.com/hanwen/go-fuse/v2/fuse"
	"github.com/opencontainers/go-digest"
	ocispec "github.com/opencontainers/image-spec/specs-go/v1"
	"github.com/sirupsen/logrus"
	"golang.org/x/sync/semaphore"
	orasremote "oras.land/oras-go/v2/registry/remote"
)

var (
	defaultIndexSelectionPolicy = SelectFirstPolicy
	fusermountBin               = "fusermount"
	preresolverQueueBufferSize  = 1024 // arbitrarily chosen buffer size

	ErrAllLazyPullModesDisabled = errors.New("all lazy pull modes are disabled")
)

// Preresolver will resolve a number of layers in parallel,
// up to the amount specified by MaxConcurrency.
type preresolver struct {
	queue chan func(context.Context) string
	cache *sync.Map
	smp   *semaphore.Weighted
}

func newPreresolver(maxConcurrency int64) *preresolver {
	pr := &preresolver{}
	pr.queue = make(chan func(context.Context) string, preresolverQueueBufferSize)
	pr.cache = &sync.Map{}
	if maxConcurrency > 0 {
		pr.smp = semaphore.NewWeighted(maxConcurrency)
	}
	return pr
}

func (pr *preresolver) Start(ctx context.Context) error {
	go func() {
		for {
			select {
			case <-ctx.Done():
				log.G(ctx).Info("exiting preresolver")
				return
			default:
				resolveFn := <-pr.queue
				// If concurrency limits are disabled,
				// we don't need to wait for a semaphore
				if pr.smp != nil {
					pr.smp.Acquire(ctx, 1)
				}

				go func() {
					digest := resolveFn(ctx)
					pr.cache.Delete(digest)
					if pr.smp != nil {
						pr.smp.Release(1)
					}
				}()
			}
		}
	}()

	return nil
}

func (pr *preresolver) Enqueue(imgNameAndDigest string, fn func(context.Context) string) {
	if _, ok := pr.cache.Load(imgNameAndDigest); !ok {
		select {
		case pr.queue <- fn:
			pr.cache.Store(imgNameAndDigest, struct{}{})
		default:
			// The work queue is full: drop this pre-resolve. The layer will
			// still be resolved on its own Mount, just serially rather than
			// ahead of time. Count drops so this bound is observable (e.g.
			// when many images are mounted at once and the shared queue
			// saturates). Keyed with an empty layer digest since this is a
			// daemon-wide queue.
			commonmetrics.IncOperationCount(commonmetrics.PreresolveQueueDrop, digest.Digest(""))
			return
		}
	}

}

type Option func(*options)

type options struct {
	getSources        source.GetSources
	resolveHandlers   map[string]remote.Handler
	metadataStore     metadata.Store
	overlayOpaqueType layer.OverlayOpaqueType
	maxConcurrency    int64
	pullModes         config.PullModes
	resolverConfig    config.ResolverConfig
}

func WithGetSources(s source.GetSources) Option {
	return func(opts *options) {
		opts.getSources = s
	}
}

func WithResolveHandler(name string, handler remote.Handler) Option {
	return func(opts *options) {
		if opts.resolveHandlers == nil {
			opts.resolveHandlers = make(map[string]remote.Handler)
		}
		opts.resolveHandlers[name] = handler
	}
}

func WithMetadataStore(metadataStore metadata.Store) Option {
	return func(opts *options) {
		opts.metadataStore = metadataStore
	}
}

func WithOverlayOpaqueType(overlayOpaqueType layer.OverlayOpaqueType) Option {
	return func(opts *options) {
		opts.overlayOpaqueType = overlayOpaqueType
	}
}

func WithMaxConcurrency(maxConcurrency int64) Option {
	return func(opts *options) {
		opts.maxConcurrency = maxConcurrency
	}
}

func WithPullModes(pullModes config.PullModes) Option {
	return func(opts *options) {
		opts.pullModes = pullModes
	}
}

// WithResolverConfig passes the registry resolver config to the filesystem so
// the SOCI index/zTOC fetch path can honor per-host settings (e.g. insecure
// mirrors for plain HTTP registries).
func WithResolverConfig(resolverConfig config.ResolverConfig) Option {
	return func(opts *options) {
		opts.resolverConfig = resolverConfig
	}
}

func NewFilesystem(ctx context.Context, root string, cfg config.FSConfig, opts ...Option) (_ snapshot.FileSystem, err error) {
	var fsOpts options
	for _, o := range opts {
		o(&fsOpts)
	}

	var (
		mountTimeout                = time.Duration(cfg.MountTimeoutSec) * time.Second
		fuseMetricsEmitWaitDuration = time.Duration(cfg.FuseMetricsEmitWaitDurationSec) * time.Second
		attrTimeout                 = time.Duration(cfg.FuseConfig.AttrTimeout) * time.Second
		entryTimeout                = time.Duration(cfg.FuseConfig.EntryTimeout) * time.Second
		negativeTimeout             = time.Duration(cfg.FuseConfig.NegativeTimeout) * time.Second
		bgFetchPeriod               = time.Duration(cfg.BackgroundFetchConfig.FetchPeriodMsec) * time.Millisecond
		bgSilencePeriod             = time.Duration(cfg.BackgroundFetchConfig.SilencePeriodMsec) * time.Millisecond
		bgEmitMetricPeriod          = time.Duration(cfg.BackgroundFetchConfig.EmitMetricPeriodSec) * time.Second
		bgMaxQueueSize              = cfg.BackgroundFetchConfig.MaxQueueSize
		bgDropPolicy                = cfg.BackgroundFetchConfig.DropPolicy
	)

	metadataStore := fsOpts.metadataStore

	getSources := fsOpts.getSources
	if getSources == nil {
		getSources = source.FromDefaultLabels(func(imgRefSpec reference.Spec) (hosts []docker.RegistryHost, _ error) {
			return docker.ConfigureDefaultRegistries(docker.WithPlainHTTP(docker.MatchLocalhost))(imgRefSpec.Hostname())
		})
	}

	pullModes := fsOpts.pullModes
	// disable_lazy_loading should only work for containerd content store, unless we skip content store ingestion entirely
	if pullModes.Parallel.Enable &&
		cfg.ContentStoreConfig.Type != config.ContainerdContentStoreType &&
		!pullModes.Parallel.DiscardUnpackedLayers {
		return nil, errors.New("parallel_pull_unpack mode requires containerd content store (type=\"containerd\" under [content_store] or discard_unpacked_layers = true)")
	}
	if pullModes.Parallel.ExperimentalParallelPullAsFallback &&
		cfg.ContentStoreConfig.Type != config.ContainerdContentStoreType &&
		!pullModes.Parallel.DiscardUnpackedLayers {
		return nil, errors.New("experimental_parallel_pull_as_fallback requires containerd content store (type=\"containerd\" under [content_store] or discard_unpacked_layers = true)")
	}
	client := store.NewContainerdClient(cfg.ContentStoreConfig.ContainerdAddress)

	store, err := store.NewContentStore(
		store.WithType(cfg.ContentStoreConfig.Type),
		store.WithContainerdAddress(cfg.ContentStoreConfig.ContainerdAddress),
		store.WithClient(client),
		store.WithSnapshotterRoot(filepath.Dir(root)),
	)
	if err != nil {
		return nil, fmt.Errorf("cannot create content store: %w", err)
	}

	var bgFetcher *bf.BackgroundFetcher

	if !cfg.BackgroundFetchConfig.Disable {
		log.G(ctx).WithFields(logrus.Fields{
			"fetchPeriod":      bgFetchPeriod,
			"silencePeriod":    bgSilencePeriod,
			"maxQueueSize":     bgMaxQueueSize,
			"dropPolicy":       bgDropPolicy,
			"emitMetricPeriod": bgEmitMetricPeriod,
		}).Info("constructing background fetcher")

		bgFetcher, err = bf.NewBackgroundFetcher(bf.WithFetchPeriod(bgFetchPeriod),
			bf.WithSilencePeriod(bgSilencePeriod),
			bf.WithMaxQueueSize(bgMaxQueueSize),
			bf.WithDropPolicy(bgDropPolicy),
			bf.WithEmitMetricPeriod(bgEmitMetricPeriod))

		if err != nil {
			return nil, fmt.Errorf("cannot create background fetcher: %w", err)
		}
		go bgFetcher.Run(ctx)
	} else {
		log.G(ctx).Info("background fetch is disabled")
	}

	r, err := layer.NewResolver(root, cfg, fsOpts.resolveHandlers, metadataStore, store, fsOpts.overlayOpaqueType, bgFetcher)
	if err != nil {
		return nil, fmt.Errorf("failed to setup resolver: %w", err)
	}

	pr := newPreresolver(fsOpts.maxConcurrency)
	pr.Start(ctx)

	var ns *metrics.Namespace
	if !cfg.NoPrometheus {
		ns = metrics.NewNamespace("soci", "fs", nil)
		commonmetrics.Register() // Register common metrics. This will happen only once.
	}
	c := layermetrics.NewLayerMetrics(ns)
	if ns != nil {
		metrics.Register(ns) // Register layer metrics.
	}

	go commonmetrics.ListenForFuseFailure(ctx)

	storage, err := newLayerUnpackDiskStorage(filepath.Dir(root))
	if err != nil {
		return nil, fmt.Errorf("error creating unpack directory on disk: %w", err)
	}

	unpackJobs, err := createParallelPullStructs(ctx, storage, &pullModes.Parallel)
	if err != nil {
		return nil, err
	}

	return &filesystem{
		// it's generally considered bad practice to store a context in a struct,
		// however `filesystem` has it's own lifecycle as well as a per-request lifecycle.
		// Some operations (e.g. remote calls) exist within a per-request lifecycle and use
		// the context passed to the specific function, but some operations (e.g. fuse operation counts)
		// are tied to the lifecycle of the filesystem itself. In order to avoid leaking goroutines,
		// we store the snapshotter's lifecycle in the struct itself so that we can tie new goroutines
		// to it later.
		ctx:                         ctx,
		resolver:                    r,
		getSources:                  getSources,
		debug:                       cfg.Debug,
		layer:                       make(map[string]layer.Layer),
		disableVerification:         cfg.DisableVerification,
		metricsController:           c,
		attrTimeout:                 attrTimeout,
		entryTimeout:                entryTimeout,
		negativeTimeout:             negativeTimeout,
		contentStore:                store,
		bgFetcher:                   bgFetcher,
		mountTimeout:                mountTimeout,
		fuseMetricsEmitWaitDuration: fuseMetricsEmitWaitDuration,
		pr:                          pr,
		pullModes:                   pullModes,
		resolverConfig:              fsOpts.resolverConfig,
		containerd:                  client,
		inProgressImageUnpacks:      unpackJobs,
	}, nil
}

func createParallelPullStructs(ctx context.Context, storage LayerUnpackJobStorage, parallelConfig *config.Parallel) (*unpackJobs, error) {
	if !parallelConfig.Enable && !parallelConfig.ExperimentalParallelPullAsFallback {
		return nil, nil
	}

	if err := compression.InitializeDecompressStreams(parallelConfig.DecompressStreams); err != nil {
		return nil, fmt.Errorf("error initializing decompress streams: %w", err)
	}

	unpackJobs, err := newUnpackJobs(ctx, parallelConfig, storage)
	if err != nil {
		return nil, fmt.Errorf("error creating unpack jobs: %w", err)
	}
	return unpackJobs, nil
}

type sociContext struct {
	cachedErr            error
	bgFetchPauseOnce     sync.Once
	fetchOnce            sync.Once
	sociIndex            *soci.Index
	imageLayerToSociDesc map[string]ocispec.Descriptor
	fuseOperationCounter *layer.FuseOperationCounter
}

func (c *sociContext) Init(ctx context.Context, fs *filesystem, imageRef, indexDigest, imageManifestDigest string, client *http.Client) error {
	c.fetchOnce.Do(func() {
		index, err := fs.fetchSociIndex(ctx, imageRef, indexDigest, imageManifestDigest, client)
		if err != nil {
			c.cachedErr = err
			return
		}
		c.sociIndex = index
		c.populateImageLayerToSociMapping(index)

		// Create the FUSE operation counter.
		// Metrics are emitted after a wait time of fuseOpEmitWaitDuration.
		c.fuseOperationCounter = layer.NewFuseOperationCounter(digest.Digest(imageManifestDigest), fs.fuseMetricsEmitWaitDuration)
		go c.fuseOperationCounter.Run(fs.ctx)
	})
	return c.cachedErr
}

func (c *sociContext) populateImageLayerToSociMapping(sociIndex *soci.Index) {
	c.imageLayerToSociDesc = make(map[string]ocispec.Descriptor, len(sociIndex.Blobs))
	for _, desc := range sociIndex.Blobs {
		ociDigest := desc.Annotations[soci.IndexAnnotationImageLayerDigest]
		if desc.MediaType == soci.SociLayerMediaType {
			c.imageLayerToSociDesc[ociDigest] = desc
		}
	}
}

func (c *sociContext) findPrefetchArtifact(layerDigest string) *ocispec.Descriptor {
	if c.sociIndex == nil {
		return nil
	}

	for _, desc := range c.sociIndex.Blobs {
		if desc.MediaType == soci.SociPrefetchMediaType {
			if ociDigest, ok := desc.Annotations[soci.IndexAnnotationImageLayerDigest]; ok && ociDigest == layerDigest {
				return &desc
			}
		}
	}
	return nil
}

type filesystem struct {
	ctx                         context.Context
	resolver                    *layer.Resolver
	debug                       bool
	layer                       map[string]layer.Layer
	layerMu                     sync.Mutex
	disableVerification         bool
	getSources                  source.GetSources
	metricsController           *layermetrics.Controller
	attrTimeout                 time.Duration
	entryTimeout                time.Duration
	negativeTimeout             time.Duration
	sociContexts                sync.Map
	contentStore                store.Store
	bgFetcher                   *bf.BackgroundFetcher
	mountTimeout                time.Duration
	fuseMetricsEmitWaitDuration time.Duration
	pr                          *preresolver
	pullModes                   config.PullModes
	resolverConfig              config.ResolverConfig
	containerd                  *store.ContainerdClient
	inProgressImageUnpacks      *unpackJobs
	// premounts tracks the goroutines started by premountLayers.
	premounts sync.WaitGroup
	// hooks are nil outside tests.
	hooks preloadHooks
}

// isInsecureHost reports whether the given registry host is configured as an
// insecure (plain HTTP) mirror in the resolver config.
func (fs *filesystem) isInsecureHost(host string) bool {
	hostConfig, ok := fs.resolverConfig.Host[host]
	if !ok {
		return false
	}
	for _, mirror := range hostConfig.Mirrors {
		if mirror.Insecure {
			return true
		}
	}
	return false
}

func (fs *filesystem) MountParallel(ctx context.Context, mountpoint string, labels map[string]string, mounts []mount.Mount) error {
	if !fs.pullModes.Parallel.Enable && !fs.pullModes.Parallel.ExperimentalParallelPullAsFallback {
		return ErrParallelPullIsDisabled
	}

	imageRef, ok := labels[ctdsnapshotters.TargetRefLabel]
	if !ok {
		return fmt.Errorf("unable to get image ref from labels")
	}
	// Get source information of this layer.
	src, err := fs.getSources(labels)
	if err != nil {
		return err
	} else if len(src) == 0 {
		return fmt.Errorf("blob info not found for any labels in %s", fmt.Sprint(labels))
	}
	// download the target layer
	s := src[0]
	if len(s.Hosts) == 0 {
		return fmt.Errorf("no registry hosts found for layer %s", s.Target.Digest)
	}
	refspec, err := reference.Parse(imageRef)
	if err != nil {
		return fmt.Errorf("cannot parse image ref (%s): %w", imageRef, err)
	}
	desc := s.Target
	imageDigest, ok := labels[ctdsnapshotters.TargetManifestDigestLabel]
	if !ok {
		return errors.New("layer has no image manifest attached")
	}
	return fs.mountParallel(ctx, desc, imageDigest, mountpoint, func() error {
		return fs.preloadAllLayers(ctx, desc, imageDigest, refspec, s.Hosts)
	})
}

// mountParallel starts premounting the layer described by desc and the layers after it
// with preload if the layer has no job that can still finish, and then rebases the job of
// the layer onto mountpoint.
func (fs *filesystem) mountParallel(ctx context.Context, desc ocispec.Descriptor, imageDigest, mountpoint string, preload func() error) error {
	// If lazy-loading is disabled and this layer has no job that can still finish, start
	// premounting this layer and the ones after it. A layer whose job was cancelled because
	// an earlier pull of the image failed gets new jobs, so that a retry can succeed.
	//
	// The check and the claim are not atomic. If another pull's job is cancelled in
	// between, this pull fails once, and the next pull of the layer adds new jobs.
	if !fs.inProgressImageUnpacks.HasActiveJob(imageDigest, desc.Digest.String()) {
		if err := preload(); err != nil {
			return fmt.Errorf("failed to preload layers for image manifest digest %s: %w", imageDigest, err)
		}
	}
	if fs.hooks.beforeClaim != nil {
		fs.hooks.beforeClaim(imageDigest, desc.Digest.String())
	}

	err := fs.rebase(ctx, desc.Digest, imageDigest, mountpoint)
	if err != nil {
		return fmt.Errorf("failed to rebase layer %s: %w", desc.Digest, err)
	}
	return nil
}

func (fs *filesystem) preloadAllLayers(ctx context.Context, desc ocispec.Descriptor, imageDigest string, refspec reference.Spec, hosts []docker.RegistryHost) error {
	manifest, err := fs.getImageManifest(ctx, imageDigest)
	if err != nil {
		return fmt.Errorf("cannot get image manifest: %w", err)
	}
	diffIDMap, err := fs.getDiffIDMap(ctx, manifest)
	if err != nil {
		return fmt.Errorf("error getting uncompressed shasums for image %s: %w", desc.Digest, err)
	}

	ns, ok := namespaces.Namespace(ctx)
	if !ok {
		return errors.New("namespace not attached to context")
	}
	sources, err := fs.newBlobSources(ctx, refspec, hosts)
	if err != nil {
		return err
	}
	return fs.premountLayers(ctx, premountRequest{
		namespace:   ns,
		desc:        desc,
		imageDigest: imageDigest,
		refspec:     refspec,
		manifest:    manifest,
		diffIDMap:   diffIDMap,
		sources:     sources,
	})
}

// premountRequest describes the layers that premountLayers adds jobs for.
type premountRequest struct {
	namespace   string
	desc        ocispec.Descriptor
	imageDigest string
	refspec     reference.Spec
	manifest    *ocispec.Manifest
	diffIDMap   map[string]digest.Digest
	sources     []*orasBlobStore
}

// premountLayers adds a job for every layer of manifest from desc onwards and starts
// a goroutine that fetches and unpacks each of them.
func (fs *filesystem) premountLayers(ctx context.Context, req premountRequest) error {
	// Authorize against the image registry up front; mirrors are tried per layer.
	remoteStore := req.sources[len(req.sources)-1]

	preloadID := fs.inProgressImageUnpacks.NewPreloadID()
	premountCtx := namespaces.WithNamespace(context.Background(), req.namespace)
	premountCtx = socihttp.WithCustomHeaders(premountCtx, socihttp.CustomHeaders(ctx))

	premountAll := func() error {
		// We only want to premount all layers that don't exist yet.
		// Since layer order is deterministic, we can safely assume that
		// every layer after this needs to be premounted as well.
		startPremounting := false
		for _, l := range req.manifest.Layers {
			if images.IsLayerType(l.MediaType) {
				if l.Digest.String() == req.desc.Digest.String() {
					startPremounting = true

					// We don't have to preauthorize if we only do one request at a time
					if fs.inProgressImageUnpacks.imagePullCfg.MaxConcurrentDownloadsPerImage != 1 {
						_, whole, err := remoteStore.doInitialFetch(ctx, constructRef(req.refspec, req.desc))
						if whole != nil {
							// This request only authorizes. Each layer downloads itself.
							socihttp.Drain(whole)
						}
						if err != nil {
							return fmt.Errorf("error doing initial client fetch: %w", err)
						}
					}
				}
				if startPremounting {
					// A later layer that still has an active job keeps that job, for example
					// when containerd retries a pull that it stopped after this layer's job
					// was added. Claim takes the first job of a layer, so a second job would
					// never be claimed.
					if l.Digest.String() != req.desc.Digest.String() && fs.inProgressImageUnpacks.HasActiveJob(req.imageDigest, l.Digest.String()) {
						continue
					}
					// Each layer has its own context, so that a failure of one layer cancels
					// only that layer. With the fallback to the container runtime, the pull
					// goes on and the later Prepare calls claim the other layers.
					layerCtx, layerCancel := context.WithCancelCause(premountCtx)
					layerJob, err := fs.inProgressImageUnpacks.AddLayerJob(req.imageDigest, l.Digest.String(), layerCancel, withPreloadID(preloadID))
					if err != nil {
						layerCancel(err)
						return fmt.Errorf("error adding layer job: %w", err)
					}
					fs.premounts.Add(1)
					go func() {
						defer fs.premounts.Done()
						fs.premount(layerCtx, l, req.sources, req.diffIDMap, layerJob)
					}()
				}
			}
		}
		return nil
	}

	if err := premountAll(); err != nil {
		// Cancel the jobs that this call added, and remove the ones whose goroutine has
		// finished.
		fs.inProgressImageUnpacks.CancelPreload(req.imageDigest, preloadID, err)
		return err
	}
	return nil
}

// newBlobSources returns one blob store per registry host, in the order they
// should be tried. hosts are the resolver's hosts for refspec: configured
// mirrors first, then the registry of refspec itself.
func (fs *filesystem) newBlobSources(ctx context.Context, refspec reference.Spec, hosts []docker.RegistryHost) ([]*orasBlobStore, error) {
	if len(hosts) == 0 {
		return nil, errors.New("no registry hosts")
	}
	var sources []*orasBlobStore
	origin := hosts[len(hosts)-1]
	// The image registry keeps its own scheme, unless it is configured as an
	// insecure mirror of itself (the usual way to use a plain HTTP registry).
	// Other insecure mirrors must not make the image registry plain HTTP.
	originPlainHTTP := origin.Scheme == "http"
	repo := strings.TrimPrefix(refspec.Locator, refspec.Hostname()+"/")
	for _, h := range hosts[:len(hosts)-1] {
		if h.Path != "" && h.Path != "/v2" {
			log.G(ctx).WithFields(log.Fields{"mirror": h.Host, "path": h.Path}).Warn("mirrors with a custom path are not supported for layer downloads, skipping")
			continue
		}
		if h.Host == origin.Host && h.Scheme == "http" {
			originPlainHTTP = true
		}
		mirrorRefspec := reference.Spec{Locator: h.Host + "/" + repo, Object: refspec.Object}
		client := isolatedClient(h.Client)
		if h.Host != origin.Host {
			client = withNamespaceParam(client, h.Host, refspec.Hostname())
		}
		store, err := newRemoteBlobStore(mirrorRefspec, client, h.Scheme == "http")
		if err != nil {
			return nil, fmt.Errorf("cannot create remote store for mirror %s: %w", h.Host, err)
		}
		sources = append(sources, store)
	}
	store, err := newRemoteBlobStore(refspec, isolatedClient(origin.Client), originPlainHTTP)
	if err != nil {
		return nil, fmt.Errorf("cannot create remote store: %w", err)
	}
	return append(sources, store), nil
}

// withNamespaceParam returns a client that adds the ns=<registry> query
// parameter to requests sent to mirrorHost, as containerd does for mirrors,
// so the mirror can tell which registry the image belongs to.
func withNamespaceParam(client *http.Client, mirrorHost, registry string) *http.Client {
	rt := client.Transport
	if rt == nil {
		rt = http.DefaultTransport
	}
	c := *client
	c.Transport = &namespaceTransport{rt: rt, host: mirrorHost, ns: registry}
	return &c
}

type namespaceTransport struct {
	rt   http.RoundTripper
	host string
	ns   string
}

func (t *namespaceTransport) RoundTrip(req *http.Request) (*http.Response, error) {
	if req.URL.Host != t.host {
		return t.rt.RoundTrip(req)
	}
	req = req.Clone(req.Context())
	q := req.URL.Query()
	q.Set("ns", t.ns)
	req.URL.RawQuery = q.Encode()
	return t.rt.RoundTrip(req)
}

// isolatedClient returns the client that parallel pull downloads layers with. If client
// uses our internal [socihttp.AuthClient], it is cloned, so that this image pull request
// has an isolated client reference. Every response body of the returned client fails a
// read in which no bytes arrive for defaultIdleReadTimeout.
func isolatedClient(client *http.Client) *http.Client {
	return isolatedClientWithIdleTimeout(client, defaultIdleReadTimeout)
}

// isolatedClientWithIdleTimeout is isolatedClient with the given idle timeout for reads of
// response bodies.
func isolatedClientWithIdleTimeout(client *http.Client, idle time.Duration) *http.Client {
	authClient, ok := client.Transport.(*socihttp.AuthClient)
	if !ok {
		c := *client
		base := c.Transport
		if base == nil {
			base = http.DefaultTransport
		}
		c.Transport = &idleTimeoutTransport{base: base, idle: idle}
		return &c
	}
	retryClient := resolver.CloneRetryableClient(authClient.Client())
	// CloneRetryableClient gives the clone a new transport without the configured dial and
	// response header timeouts. Keep them, so that an attempt to a registry that does not
	// answer times out and the retrying client retries it. The configured timeout of the
	// whole request is not kept, because it would also limit how long the download of a
	// large layer can take. Instead, idleTimeoutTransport bounds the time between bytes of
	// each response body.
	base := retryClient.HTTPClient.Transport
	if t, ok := authClient.Client().HTTPClient.Transport.(*http.Transport); ok {
		base = t.Clone()
	}
	retryClient.HTTPClient.Transport = &idleTimeoutTransport{base: base, idle: idle}
	// The clone will have a cleaned cache
	newAuthClient := authClient.CloneWithNewClient(retryClient)
	// It's worth noting we don't ever directly clear the cache after this.
	// This client is used to create the remoteStore, which falls
	// out of scope after all layers are finished premounting,
	// which should trigger Go's garbage collector, so it should
	// be safe to never clear the cache and let Go handle it.
	newAuthClient.CacheRedirects(true)
	return &http.Client{
		Transport: newAuthClient,
	}
}

// selectBlobSource returns the sources to download the layer from, in order:
// the first mirror that has the layer, followed by the remaining sources as
// fallbacks, ending with the registry of the image (the last source).
func selectBlobSource(ctx context.Context, sources []*orasBlobStore, desc ocispec.Descriptor) []*orasBlobStore {
	for i, s := range sources[:len(sources)-1] {
		ok, err := s.hasBlob(ctx, constructRef(s.refspec, desc))
		if ok {
			return sources[i:]
		}
		log.G(ctx).WithError(err).WithFields(log.Fields{"digest": desc.Digest, "mirror": s.refspec.Hostname()}).Debug("layer not available from mirror")
	}
	return sources[len(sources)-1:]
}

func (fs *filesystem) premount(ctx context.Context, desc ocispec.Descriptor, sources []*orasBlobStore, diffIDMap map[string]digest.Digest, layerJob *layerUnpackJob) error {
	var err error
	defer func() {
		// If there is a context error (usually context cancelled),
		// rebase will not get called for this layer,
		// so we need to make sure to remove this job.
		if cErr := ctx.Err(); cErr != nil {
			err = cErr
		}
		if err != nil {
			// Only this layer's job is cancelled. Prepare falls back to the container
			// runtime for this layer, and the later Prepare calls of the pull claim the
			// jobs of the other layers.
			layerJob.Cancel(err)
			fs.inProgressImageUnpacks.Remove(layerJob)
		}
		if fs.hooks.beforePremountResult != nil {
			fs.hooks.beforePremountResult(layerJob, err)
		}
		// finished tells CancelPreload that nothing else will remove this job.
		layerJob.finished.Store(true)
		layerJob.errCh <- err
		close(layerJob.errCh)
		// CancelPreload removes only jobs that have finished. If it cancelled this job
		// while it was finishing, the job is removed here.
		if err == nil && layerJob.status.Load() == LayerUnpackJobCancelled {
			fs.inProgressImageUnpacks.Remove(layerJob)
		}
		if fs.hooks.afterPremount != nil {
			fs.hooks.afterPremount(layerJob)
		}
	}()

	uncompressedDigest, ok := diffIDMap[desc.Digest.String()]
	if !ok {
		return fmt.Errorf("digest %s not found in image manifest", desc.Digest.String())
	}

	var decompressStream compression.DecompressStream
	if ds, ok := compression.GetDecompressStream(desc.MediaType); ok {
		decompressStream = ds
	}

	// If we discard unpacked layers, we must verify layer integrity ourselves.
	var compressedVerifier *asyncVerifier
	if fs.pullModes.Parallel.DiscardUnpackedLayers {
		compressedVerifier = newAsyncVerifier(desc.Digest.Verifier())
	}

	archive := NewLayerArchive(compressedVerifier, newAsyncVerifier(uncompressedDigest.Verifier()), decompressStream, layerJob.bufferPool)
	chunkSize := fs.pullModes.Parallel.ConcurrentDownloadChunkSize
	selected := selectBlobSource(ctx, sources, desc)
	fetcher, err := newParallelArtifactFetcher(selected[0].refspec, fs.contentStore, selected[0], layerJob, chunkSize, compressedVerifier)
	if err != nil {
		log.G(ctx).WithError(err).Error("cannot create fetcher")
		return err
	}
	fetcher.fallbacks = selected[1:]

	unpacker := NewParallelLayerUnpacker(fetcher, archive, layerJob, fs.pullModes.Parallel.DiscardUnpackedLayers)
	fsPath := layerJob.GetUnpackUpperPath()
	err = unpacker.Unpack(ctx, desc, fsPath, []mount.Mount{})
	if err != nil {
		log.G(ctx).WithError(err).WithField("digest", desc.Digest).Error("cannot unpack layer")
	}
	return err
}

// preloadHooks are functions that tests set on a filesystem to run another pull's action
// at the points where parallel pulls of one image interleave. They are nil outside tests.
type preloadHooks struct {
	// beforeClaim runs in mountParallel between the check for an active job and the
	// claim of the layer's job.
	beforeClaim func(imageDigest, layerDigest string)
	// beforePremountResult runs in premount after the last check for a cancelled
	// context and before the result is sent.
	beforePremountResult func(job *layerUnpackJob, err error)
	// afterPremount runs when a premount goroutine has finished.
	afterPremount func(job *layerUnpackJob)
}

// rebase claims the job of the layer and moves its unpacked files to mountpoint. The
// error is a named result so that the deferred cleanup sees every error that is returned.
func (fs *filesystem) rebase(ctx context.Context, dgst digest.Digest, imageDigest, mountpoint string) (err error) {
	layerJob, err := fs.inProgressImageUnpacks.Claim(imageDigest, dgst.String())
	if err != nil {
		return fmt.Errorf("error attempting to claim job to rebase: %w", err)
	}

	defer func() {
		if err != nil && ctx.Err() != nil {
			// The pull was cancelled, so no Prepare call will claim the jobs of the later
			// layers. Cancel them and remove the ones that finished.
			fs.inProgressImageUnpacks.CancelPreload(layerJob.imageDigest, layerJob.preloadID, err)
		}
		if err != nil {
			layerJob.Cancel(err)
		}
		fs.inProgressImageUnpacks.Remove(layerJob)
	}()

	log.G(ctx).WithField("digest", dgst).Debug("claimed layer")

	select {
	case <-ctx.Done():
		err = ctx.Err()
		return err
	case err = <-layerJob.errCh:
		if err != nil {
			return err
		}
	}

	if layerJob.status.Load() == LayerUnpackJobCancelled {
		return errors.New("layer unpack job cancelled")
	}

	tempDir := layerJob.GetUnpackUpperPath()
	if _, err = os.Stat(tempDir); err != nil {
		return fmt.Errorf("error statting temporary unpack directory %s: %w", tempDir, err)
	}

	var file os.FileInfo
	if file, err = os.Stat(mountpoint); err == nil {
		if file.IsDir() {
			// Make sure directory is empty
			f, err := os.Open(mountpoint)
			if err != nil {
				return fmt.Errorf("error opening up preexisting mountpoint %s: %w", mountpoint, err)
			}

			_, err = f.Readdirnames(1)
			if !errors.Is(err, io.EOF) {
				// If mountpoint is not empty, refuse to rebase to location
				f.Close()
				if err == nil {
					err = gofs.ErrExist
				}
				return err
			}
			f.Close()
		}
		os.RemoveAll(mountpoint)
	} else if !os.IsNotExist(err) {
		return fmt.Errorf("error statting mountpoint %s: %w", mountpoint, err)
	}

	if err = os.MkdirAll(filepath.Dir(mountpoint), 0700); err != nil {
		return fmt.Errorf("error creating mountpoint %s on disk: %w", mountpoint, err)
	}

	if err = os.Rename(tempDir, mountpoint); err != nil {
		return fmt.Errorf("error moving temp unpack dir %s to mountpoint %s: %w", tempDir, mountpoint, err)
	}

	return nil
}

func (fs *filesystem) getDiffIDMap(ctx context.Context, imageManifest *ocispec.Manifest) (map[string]digest.Digest, error) {
	client, err := fs.containerd.Client()
	if err != nil {
		return nil, err
	}

	buf, err := content.ReadBlob(ctx, client.ContentStore(), imageManifest.Config)
	if err != nil {
		return nil, err
	}

	imgConfig := ocispec.Image{}
	err = json.Unmarshal(buf, &imgConfig)
	if err != nil {
		return nil, fmt.Errorf("error unmarshalling image config JSON: %w", err)
	}

	uncompressedShas := imgConfig.RootFS.DiffIDs
	compressedShas := imageManifest.Layers
	if len(uncompressedShas) != len(compressedShas) {
		return nil, fmt.Errorf("mismatch between manifest layers and diff IDs")
	}

	diffIDMap := map[string]digest.Digest{}
	for i := range len(uncompressedShas) {
		diffIDMap[compressedShas[i].Digest.String()] = uncompressedShas[i]
	}

	return diffIDMap, nil
}

func (fs *filesystem) getImageManifest(ctx context.Context, dgst string) (*ocispec.Manifest, error) {
	client, err := fs.containerd.Client()
	if err != nil {
		return nil, err
	}

	manifestDigest, _ := digest.Parse(dgst)
	manifestDesc := ocispec.Descriptor{
		Digest: manifestDigest,
	}
	buf, err := content.ReadBlob(ctx, client.ContentStore(), manifestDesc)
	if err != nil {
		return nil, err
	}

	var manifest ocispec.Manifest
	if err := json.Unmarshal(buf, &manifest); err != nil {
		return nil, err
	}

	return &manifest, nil
}

// CleanImage stops all parallel operations for the specific image.
// Generally this will be called when removing a snapshot for an image.
func (fs *filesystem) CleanImage(ctx context.Context, imgDigest string) error {
	if !fs.pullModes.Parallel.Enable && !fs.pullModes.Parallel.ExperimentalParallelPullAsFallback {
		return nil
	}

	err := fs.inProgressImageUnpacks.CleanImage(imgDigest)
	if !errors.Is(err, ErrImageUnpackJobNotFound) && err != nil {
		return fmt.Errorf("error removing image: %w", err)
	}
	return nil
}

func (fs *filesystem) MountLocal(ctx context.Context, mountpoint string, labels map[string]string, mounts []mount.Mount) error {
	imageRef, ok := labels[ctdsnapshotters.TargetRefLabel]
	if !ok {
		return fmt.Errorf("unable to get image ref from labels")
	}
	// Get source information of this layer.
	src, err := fs.getSources(labels)
	if err != nil {
		return err
	} else if len(src) == 0 {
		return fmt.Errorf("blob info not found for any labels in %s", fmt.Sprint(labels))
	}
	// download the target layer
	s := src[0]
	refspec, err := reference.Parse(imageRef)
	if err != nil {
		return fmt.Errorf("cannot parse image ref (%s): %w", imageRef, err)
	}
	sources, err := fs.newBlobSources(ctx, refspec, s.Hosts)
	if err != nil {
		return err
	}
	remoteStore := selectBlobSource(ctx, sources, s.Target)[0]
	fetcher, err := newArtifactFetcher(remoteStore.refspec, fs.contentStore, remoteStore)
	if err != nil {
		return fmt.Errorf("cannot create fetcher: %w", err)
	}

	desc := s.Target

	// If the descriptor size is zero, the artifact fetcher will resolve it.
	// However, it never returns this resolved descriptor.
	// Since the unpacker is also in charge of storing the content and the
	// ORAS store requires an expected size, we need to resolve here.
	if desc.Size == 0 {
		// In remoteStore.Reference, Registry and Target should be correct.
		// However, we need Reference to point to the current layer.
		blobRef := remoteStore.Reference
		blobRef.Reference = s.Target.Digest.String()
		desc, err = remoteStore.Resolve(ctx, blobRef.String())
		if err != nil {
			return fmt.Errorf("cannot resolve size of layer (%s): %w", blobRef.String(), err)
		}
	}

	imageDigest, ok := labels[ctdsnapshotters.TargetManifestDigestLabel]
	if !ok {
		return errors.New("layer has no image manifest attached")
	}
	manifest, err := fs.getImageManifest(ctx, imageDigest)
	if err != nil {
		return fmt.Errorf("cannot get image manifest: %w", err)
	}
	diffIDMap, err := fs.getDiffIDMap(ctx, manifest)
	if err != nil {
		return fmt.Errorf("error getting uncompressed shasums for image %s: %w", desc.Digest, err)
	}
	uncompressedDigest, ok := diffIDMap[desc.Digest.String()]
	if !ok {
		return fmt.Errorf("digest %s not found in image manifest", desc.Digest.String())
	}

	archive := NewLayerArchive(nil, newAsyncVerifier(uncompressedDigest.Verifier()), nil, nil)
	unpacker := NewLayerUnpacker(fetcher, archive)

	err = unpacker.Unpack(ctx, desc, mountpoint, mounts)
	if err != nil {
		return fmt.Errorf("cannot unpack the layer: %w", err)
	}

	return nil
}

func (fs *filesystem) getSociContext(ctx context.Context, imageRef, indexDigest, imageManifestDigest string, client *http.Client) (*sociContext, error) {
	cAny, _ := fs.sociContexts.LoadOrStore(imageManifestDigest, &sociContext{})
	c, ok := cAny.(*sociContext)
	if !ok {
		return nil, fmt.Errorf("could not load index: fs soci context is invalid type for %s", indexDigest)
	}
	err := c.Init(ctx, fs, imageRef, indexDigest, imageManifestDigest, client)
	if err != nil && !errors.Is(err, errdefs.ErrNotFound) && !errors.Is(err, ErrAllLazyPullModesDisabled) {
		// Only cache definitive "no index" results; evict transient failures so the next call retries.
		fs.sociContexts.CompareAndDelete(imageManifestDigest, c)
	}
	return c, err
}

func (fs *filesystem) fetchSociIndex(ctx context.Context, imageRef, indexDigest, imageManifestDigest string, client *http.Client) (*soci.Index, error) {
	refspec, err := reference.Parse(imageRef)
	if err != nil {
		return nil, err
	}

	remoteStore, err := newRemoteStore(refspec, client, fs.isInsecureHost(refspec.Hostname()))
	if err != nil {
		return nil, err
	}

	indexDesc, err := fs.findSociIndexDesc(ctx, imageManifestDigest, indexDigest, remoteStore)
	if err != nil {
		return nil, fmt.Errorf("%w: %w", snapshot.ErrNoIndex, err)
	}

	log.G(ctx).WithField("digest", indexDesc.Digest.String()).Infof("fetching SOCI artifacts using index descriptor")

	index, err := FetchSociArtifacts(ctx, refspec, indexDesc, fs.contentStore, remoteStore)
	if err != nil {
		return nil, fmt.Errorf("%w: error trying to fetch SOCI artifacts: %w", snapshot.ErrNoIndex, err)
	}
	return index, nil
}

func (fs *filesystem) findSociIndexDesc(ctx context.Context, imageManifestDigest string, sociIndexDigest string, remoteStore *orasremote.Repository) (ocispec.Descriptor, error) {
	imgDigest, err := digest.Parse(imageManifestDigest)
	if err != nil {
		return ocispec.Descriptor{}, fmt.Errorf("unable to parse image digest: %w", err)
	}

	// 1. Try to find an explicit index digest
	if sociIndexDigest != "" {
		log.G(ctx).Debug("using provided soci index digest")
		return parseIndexDigest(sociIndexDigest)
	}
	log.G(ctx).Debug("index digest not provided")

	if !fs.pullModes.SOCIv1.Enable && !fs.pullModes.SOCIv2.Enable {
		return ocispec.Descriptor{}, ErrAllLazyPullModesDisabled
	}

	// 2. Try to find an index digest in the manifest labels if SOCI v2 is enabled.
	if fs.pullModes.SOCIv2.Enable {
		log.G(ctx).Debug("checking for soci v2 index annotation")
		desc, err := findSociIndexDescAnnotation(ctx, imgDigest, remoteStore)
		if err == nil {
			log.G(ctx).Debug("using soci v2 index annotation")
			return desc, nil
		}
		if !errors.Is(err, errdefs.ErrNotFound) {
			return ocispec.Descriptor{}, err
		}
		log.G(ctx).Debug("soci v2 index annotation not found")
	} else {
		log.G(ctx).Debug("soci v2 is disabled")
	}

	// 3. Try to find an index using the referrers API if SOCI v1 is enabled.
	if fs.pullModes.SOCIv1.Enable {
		log.G(ctx).Debug("checking for soci v1 index via referrers API")
		desc, err := findSociIndexDescReferrer(ctx, imgDigest, remoteStore)
		if err == nil {
			log.G(ctx).Debug("using soci v1 index via referrers API")
			return desc, nil
		}
		if !errors.Is(err, ErrNoReferrers) {
			return ocispec.Descriptor{}, err
		}
		log.G(ctx).Debug("soci v1 referrers not found")
	} else {
		log.G(ctx).Debug("soci v1 is disabled")
	}

	return ocispec.Descriptor{}, errdefs.ErrNotFound
}

func parseIndexDigest(sociIndexDigest string) (ocispec.Descriptor, error) {
	dg, err := digest.Parse(sociIndexDigest)
	if err != nil {
		return ocispec.Descriptor{}, fmt.Errorf("unable to parse SOCI index digest: %w", err)
	}
	return ocispec.Descriptor{
		Digest: dg,
	}, nil
}

func findSociIndexDescAnnotation(ctx context.Context, imgDigest digest.Digest, remoteStore *orasremote.Repository) (ocispec.Descriptor, error) {
	ref := remoteStore.Reference
	ref.Reference = imgDigest.String()
	_, r, err := remoteStore.Manifests().FetchReference(ctx, ref.Reference)
	if err != nil {
		return ocispec.Descriptor{}, fmt.Errorf("could not fetch manifest: %w", err)
	}
	var manifest ocispec.Manifest
	err = json.NewDecoder(r).Decode(&manifest)
	if err != nil {
		return ocispec.Descriptor{}, fmt.Errorf("could not unmarshal manifest: %w", err)
	}
	if manifest.Annotations == nil {
		return ocispec.Descriptor{}, errdefs.ErrNotFound
	}

	indexDigestStr := manifest.Annotations[soci.ImageAnnotationSociIndexDigest]
	if indexDigestStr != "" {
		return parseIndexDigest(indexDigestStr)
	}
	return ocispec.Descriptor{}, errdefs.ErrNotFound
}

func findSociIndexDescReferrer(ctx context.Context, imgDigest digest.Digest, remoteStore *orasremote.Repository) (ocispec.Descriptor, error) {
	artifactClient := NewOCIArtifactClient(remoteStore)

	desc, err := artifactClient.SelectReferrer(ctx, ocispec.Descriptor{Digest: imgDigest}, defaultIndexSelectionPolicy)
	if err != nil {
		return ocispec.Descriptor{}, fmt.Errorf("cannot fetch list of referrers: %w", err)
	}
	return desc, nil
}

func getIDMappedMountpoint(mountpoint, activeLayerID string) string {
	d := filepath.Dir(mountpoint)
	return filepath.Join(fmt.Sprintf("%s_%s", d, activeLayerID), "fs")
}

func (fs *filesystem) IDMapMount(ctx context.Context, mountpoint, activeLayerID string, idmapper idtools.IDMap) (string, error) {
	newMountpoint := getIDMappedMountpoint(mountpoint, activeLayerID)
	logger := log.G(ctx).WithField("mountpoint", newMountpoint)

	logger.Debug("creating remote id-mapped mount")
	if err := os.Mkdir(filepath.Dir(newMountpoint), 0700); err != nil {
		return "", err
	}
	if err := os.Mkdir(newMountpoint, 0755); err != nil {
		return "", err
	}

	fs.layerMu.Lock()
	l := fs.layer[mountpoint]
	if l == nil {
		fs.layerMu.Unlock()
		logger.Warnf("failed to create remote id-mapped mount: %s", errdefs.ErrNotFound)
		return "", errdefs.ErrNotFound
	}
	fs.layer[newMountpoint] = l
	fs.layerMu.Unlock()
	node, err := l.RootNode(0, idmapper)
	if err != nil {
		return "", err
	}

	fuseLogger := log.L.
		WithField("mountpoint", mountpoint).
		WriterLevel(logrus.TraceLevel)

	return newMountpoint, fs.setupFuseServer(ctx, newMountpoint, node, l, fuseLogger, nil)
}

func (fs *filesystem) IDMapMountLocal(ctx context.Context, mountpoint, activeLayerID string, idmapper idtools.IDMap) (string, error) {
	newMountpoint := getIDMappedMountpoint(mountpoint, activeLayerID)
	logger := log.G(ctx).WithField("mountpoint", newMountpoint)

	logger.Debug("creating local id-mapped mount")
	if err := idtools.RemapDir(ctx, mountpoint, newMountpoint, idmapper); err != nil {
		logger.WithError(err).Error("failed to create local mount")
		return "", err
	}

	logger.Debug("successfully created local mountpoint")
	return newMountpoint, nil
}

func (fs *filesystem) Mount(ctx context.Context, mountpoint string, labels map[string]string) (retErr error) {
	// Setting the start time to measure the Mount operation duration.
	start := time.Now()
	ctx = log.WithLogger(ctx, log.G(ctx).WithField("mountpoint", mountpoint))

	// If this is empty or the label doesn't exist, then we will use the referrers API later
	// to get find an index digest.
	sociIndexDigest := labels[source.TargetSociIndexDigestLabel]
	imageRef, ok := labels[ctdsnapshotters.TargetRefLabel]
	if !ok {
		return fmt.Errorf("unable to get image ref from labels")
	}
	imgDigest, ok := labels[ctdsnapshotters.TargetManifestDigestLabel]
	if !ok {
		return fmt.Errorf("unable to get image digest from labels")
	}

	// Get source information of this layer.
	src, err := fs.getSources(labels)
	if err != nil {
		return err
	} else if len(src) == 0 {
		return fmt.Errorf("source must be passed")
	}
	client := src[0].Hosts[0].Client
	c, err := fs.getSociContext(ctx, imageRef, sociIndexDigest, imgDigest, client)
	if err != nil {
		return fmt.Errorf("unable to fetch SOCI artifacts for image %q: %w", imageRef, err)
	}

	// Resolve the target layer
	var (
		resultChan = make(chan layer.Layer)
		errChan    = make(chan error)
	)
	go func() {
		var rErr error
		for _, s := range src {
			sociDesc, ok := c.imageLayerToSociDesc[s.Target.Digest.String()]
			if !ok {
				log.G(ctx).WithFields(logrus.Fields{
					"layerDigest": s.Target.Digest.String(),
					"image":       s.Name.String(),
				}).Infof("skipping mounting layer as FUSE mount: %v", snapshot.ErrNoZtoc)
				rErr = fmt.Errorf("skipping mounting layer %s as FUSE mount: %w", s.Target.Digest.String(), snapshot.ErrNoZtoc)
				break
			}

			prefetchDesc := c.findPrefetchArtifact(s.Target.Digest.String())

			l, err := fs.resolver.Resolve(ctx, s.Hosts, s.Name, s.Target, sociDesc, c.fuseOperationCounter, fs.disableVerification, prefetchDesc)
			if err == nil {
				resultChan <- l
				return
			}
			rErr = fmt.Errorf("failed to resolve layer %q from %q: %w", s.Target.Digest, s.Name, err)
		}
		errChan <- rErr
	}()

	ns, ok := namespaces.Namespace(ctx)
	if !ok {
		return errors.New("could not find namespace attached to context")
	}
	// Also resolve and cache other layers in parallel.
	//
	// The set of layers to pre-resolve is taken from the SOCI index
	// (imageLayerToSociDesc) rather than the cri.image-layers snapshot label.
	// The label is populated by containerd's CRI handler and is subject to a
	// 4KB size cap: for images with many layers the deepest layers are
	// silently dropped from the list, and the list content also depends on
	// which layer containerd happens to mount first. The SOCI index instead
	// enumerates every zTOC-indexed layer of the image, so every lazily
	// loadable layer gets pre-resolved regardless of layer count or mount
	// order.
	preResolve := src[0] // TODO: should we pre-resolve blobs in other sources as well?
	targetDigest := preResolve.Target.Digest.String()
	preResolveHeaders := source.HeadersFromLabels(ctx, labels)
	for layerDigest, sociDesc := range c.imageLayerToSociDesc {
		// The target layer is resolved on the critical path above; skip it.
		if layerDigest == targetDigest {
			continue
		}
		layerDgst, err := digest.Parse(layerDigest)
		if err != nil {
			log.G(ctx).WithError(err).WithField("layerDigest", layerDigest).Debug("skipping layer pre-resolve: invalid digest")
			continue
		}
		// Size is intentionally left unset: the resolver falls back to the
		// compressed size recorded in the zTOC when the descriptor lacks one.
		desc := ocispec.Descriptor{Digest: layerDgst}
		imgNameAndDigest := preResolve.Name.String() + "/" + desc.Digest.String()
		fs.pr.Enqueue(imgNameAndDigest, func(ctx context.Context) string {
			// Use context from the preresolver, but append namespace from current ctx
			ctx = namespaces.WithNamespace(ctx, ns)
			ctx = socihttp.WithCustomHeaders(ctx, preResolveHeaders)

			prefetchDesc := c.findPrefetchArtifact(desc.Digest.String())

			l, err := fs.resolver.Resolve(ctx, preResolve.Hosts, preResolve.Name, desc, sociDesc, c.fuseOperationCounter, fs.disableVerification, prefetchDesc)
			if err != nil {
				log.G(ctx).WithError(err).Debug("failed to pre-resolve")
				return imgNameAndDigest
			}
			// Release this layer because this isn't target and we don't use it anymore here.
			// However, this will remain on the resolver cache until eviction.
			l.Done()

			return imgNameAndDigest
		})
	}

	// Wait for resolving completion
	var l layer.Layer
	select {
	case l = <-resultChan:
	case err := <-errChan:
		retErr = err
		return
	case <-time.After(fs.mountTimeout):
		log.G(ctx).WithFields(logrus.Fields{
			"timeout":     fs.mountTimeout.String(),
			"layerDigest": labels[ctdsnapshotters.TargetLayerDigestLabel],
		}).Info("timeout waiting for layer to resolve")
		retErr = fmt.Errorf("timeout waiting for layer %s to resolve", labels[ctdsnapshotters.TargetLayerDigestLabel])
		return
	}
	defer func() {
		if retErr != nil {
			l.Done() // don't use this layer.
		}
	}()

	node, err := l.RootNode(0, idtools.IDMap{})
	if err != nil {
		log.G(ctx).WithError(err).Warnf("Failed to get root node")
		retErr = fmt.Errorf("failed to get root node: %w", err)
		return
	}

	// Measuring duration of Mount operation for resolved layer.
	digest := l.Info().Digest // get layer sha
	defer commonmetrics.MeasureLatencyInMilliseconds(commonmetrics.Mount, digest, start)

	// Register the mountpoint layer
	fs.layerMu.Lock()
	fs.layer[mountpoint] = l
	fs.layerMu.Unlock()
	fs.metricsController.Add(mountpoint, l)

	// Pass in a logger to go-fuse with the layer digest
	// The go-fuse logs are useful for tracing exactly what's happening at the fuse level.
	fuseLogger := log.L.
		WithField("layerDigest", labels[ctdsnapshotters.TargetLayerDigestLabel]).
		WriterLevel(logrus.TraceLevel)

	retErr = fs.setupFuseServer(ctx, mountpoint, node, l, fuseLogger, c)
	return
}

func (fs *filesystem) setupFuseServer(ctx context.Context, mountpoint string, node fusefs.InodeEmbedder, l layer.Layer, logger *io.PipeWriter, c *sociContext) error {
	// mount the node to the specified mountpoint
	// TODO: bind mount the state directory as a read-only fs on snapshotter's side
	rawFS := fusefs.NewNodeFS(node, &fusefs.Options{
		AttrTimeout:     &fs.attrTimeout,
		EntryTimeout:    &fs.entryTimeout,
		NegativeTimeout: &fs.negativeTimeout,
		NullPermissions: true,
	})
	mountOpts := &fuse.MountOptions{
		AllowOther:    true,   // allow users other than root&mounter to access fs
		FsName:        "soci", // name this filesystem as "soci"
		Debug:         fs.debug,
		Logger:        golog.New(logger, "", 0),
		DisableXAttrs: l.DisableXAttrs(),
	}
	if _, err := exec.LookPath(fusermountBin); err == nil {
		mountOpts.Options = []string{"suid"} // option for fusermount; allow setuid inside container
	} else {
		log.G(ctx).WithField("binary", fusermountBin).WithError(err).Info("fusermount binary not installed; trying direct mount")
		mountOpts.DirectMountStrict = true
	}
	fuseMountStart := time.Now()
	server, err := fuse.NewServer(rawFS, mountpoint, mountOpts)
	if err != nil {
		log.G(ctx).WithError(err).Error("failed to make filesystem server")
		return err
	}

	go server.Serve()

	if c != nil {
		// Send a signal to the background fetcher that a new image is being mounted
		// and to pause all background fetches.
		c.bgFetchPauseOnce.Do(func() {
			if fs.bgFetcher != nil {
				fs.bgFetcher.Pause()
			}
		})
	}

	err = server.WaitMount()
	commonmetrics.MeasureLatencyInMilliseconds(commonmetrics.FuseMount, l.Info().Digest, fuseMountStart)
	return err
}

func (fs *filesystem) Check(ctx context.Context, mountpoint string, labels map[string]string) error {

	ctx = log.WithLogger(ctx, log.G(ctx).WithField("mountpoint", mountpoint))
	// Seed custom headers: a refresh rebuilds the fetcher, which reads them from ctx.
	ctx = socihttp.WithCustomHeaders(ctx, source.HeadersFromLabels(ctx, labels))

	fs.layerMu.Lock()
	l := fs.layer[mountpoint]
	fs.layerMu.Unlock()
	if l == nil {
		log.G(ctx).Debug("layer not registered")
		return fmt.Errorf("layer not registered")
	}

	if l.Info().FetchedSize < l.Info().Size {
		// Image contents hasn't fully cached yet.
		// Check the blob connectivity and try to refresh the connection on failure
		if err := fs.check(ctx, l, labels); err != nil {
			log.G(ctx).WithError(err).Warn("check failed")
			return err
		}
	}

	return nil
}

func (fs *filesystem) check(ctx context.Context, l layer.Layer, labels map[string]string) error {
	src, srcErr := fs.getSources(labels)

	// The snapshot was relabelled with a reference other than the one the
	// connection was resolved from (e.g. the layer is shared with an image
	// that has since lost access to the registry). Switch to it before
	// probing the old one, which may no longer be authorized. On failure,
	// fall through to the regular check.
	if srcErr == nil && len(src) > 0 && !resolvedFrom(l, src) {
		log.G(ctx).WithField("from", l.Refspec().String()).WithField("to", src[0].Name.String()).
			Debug("reference changed; refreshing connection")
		for _, s := range src {
			if err := l.Refresh(ctx, s.Hosts, s.Name, s.Target); err == nil {
				return nil
			}
		}
	}

	err := l.Check()
	if err == nil {
		return nil
	}
	log.G(ctx).WithError(err).Warn("failed to connect to blob")

	// Check failed. Try to refresh the connection with fresh source information
	if srcErr != nil {
		return srcErr
	}
	var (
		retrynum = 1
		rErr     = fmt.Errorf("failed to refresh connection")
	)
	for retry := 0; retry < retrynum; retry++ {
		log.G(ctx).Warnf("refreshing(%d)...", retry)
		for _, s := range src {
			err := l.Refresh(ctx, s.Hosts, s.Name, s.Target)
			if err == nil {
				log.G(ctx).Debug("Successfully refreshed connection")
				return nil
			}
			log.G(ctx).WithError(err).Warnf("failed to refresh the layer %q from %q",
				s.Target.Digest, s.Name)
			rErr = fmt.Errorf("failed(layer:%q, ref:%q): %w: %w",
				s.Target.Digest, s.Name, err, rErr)
		}
	}

	return rErr
}

// resolvedFrom reports whether the layer's connection was resolved from one
// of the given sources.
func resolvedFrom(l layer.Layer, src []source.Source) bool {
	current := l.Refspec().String()
	for _, s := range src {
		if s.Name.String() == current {
			return true
		}
	}
	return false
}

// isIDMappedDir reports whether mountpoint is an id-mapped mount created by
// IDMapMount. Those are mounted on "<snapshot>_<activeLayerID>/fs" (see
// getIDMappedMountpoint), so the marker is in the parent directory's name;
// the mountpoint's own base name is always "fs".
func isIDMappedDir(mountpoint string) bool {
	dirName := filepath.Base(filepath.Dir(mountpoint))
	return len(strings.Split(dirName, "_")) > 1
}

func (fs *filesystem) Unmount(ctx context.Context, mountpoint string) error {
	fs.layerMu.Lock()
	l, ok := fs.layer[mountpoint]
	if !ok {
		fs.layerMu.Unlock()
		return fmt.Errorf("specified path %q isn't a mountpoint", mountpoint)
	}

	delete(fs.layer, mountpoint)
	// If the mountpoint is an id-mapped layer, it is pointing to the
	// underlying layer, so we cannot call done on it.
	// We do a evict call to call the registered evict functions.
	// This cleans up layer resources and removes it from the resolver cache,
	// preparing the layer for removal and freeing associated memory done on
	// call of the finalizer in span manager
	if !isIDMappedDir(mountpoint) {
		l.Done()
		fs.resolver.Evict(l.GetCacheRefKey())
	}
	fs.layerMu.Unlock()
	fs.metricsController.Remove(mountpoint)
	// The goroutine which serving the mountpoint possibly becomes not responding.
	// In case of such situations, we use MNT_FORCE here and abort the connection.
	// In the future, we might be able to consider to kill that specific hanging
	// goroutine using channel, etc.
	// See also: https://www.kernel.org/doc/html/latest/filesystems/fuse.html#aborting-a-filesystem-connection
	return syscall.Unmount(mountpoint, syscall.MNT_FORCE)
}
