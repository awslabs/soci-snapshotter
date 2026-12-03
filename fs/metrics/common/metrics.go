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

package commonmetrics

import (
	"context"
	"sync"
	"time"

	digest "github.com/opencontainers/go-digest"
	"github.com/prometheus/client_golang/prometheus"
	dto "github.com/prometheus/client_model/go"
)

const (
	// OperationLatencyKeyMilliseconds is the key for soci operation latency metrics in milliseconds.
	OperationLatencyKeyMilliseconds = "operation_duration_milliseconds"

	// OperationLatencyKeyMicroseconds is the key for soci operation latency metrics in microseconds.
	OperationLatencyKeyMicroseconds = "operation_duration_microseconds"

	// OperationCountKey is the key for soci operation count metrics.
	OperationCountKey = "operation_count"

	// BytesServedKey is the key for any metric related to counting bytes served as the part of specific operation.
	BytesServedKey = "bytes_served"

	// ImageOperationCountKey is the key for any metric related to operation count metric at the image level (as opposed to layer).
	ImageOperationCountKey = "image_operation_count_key"

	// Keep namespace as soci and subsystem as fs.
	namespace = "soci"
	subsystem = "fs"
)

var (
	// fuseFailureSignal is used as a signalling mechanism
	// to notify a listener of a FUSE failure. The channel
	// is unbuffered so that only a single failure can be
	// emitted at any given time.
	fuseFailureSignal = make(chan struct{})
	// timeBlock defines a period of time in which we use
	// to evaluate whether any single FUSE failure occurred.
	// We chose the time block to be 5 minutes as it aligns
	// with the alarm period set by most monitoring services.
	timeBlock = 5 * time.Minute
)

// Lists all metric labels.
const (
	// prometheus metrics
	Mount             = "mount"
	RemoteRegistryGet = "remote_registry_get"
	NodeReaddir       = "node_readdir"
	InitMetadataStore = "init_metadata_store"
	SynchronousRead   = "synchronous_read"
	BackgroundFetch   = "background_fetch"
	// ZtocUnmarshal measures time to read and deserialize a layer's zTOC
	// flatbuffer (io.ReadAll + flatbufToZtoc) during layer resolve.
	ZtocUnmarshal = "ztoc_unmarshal"
	// FuseMount measures time to create and mount the go-fuse server for a
	// layer (fuse.NewServer + server.WaitMount) during layer resolve.
	FuseMount = "fuse_mount"
	// BlobRedirect measures time for the synchronous registry round-trip that
	// resolves a layer's blob URL (registry -> storage redirect) when creating
	// the HTTP fetcher during layer resolve.
	BlobRedirect = "blob_redirect"
	// GetLayerSize measures time for the synchronous registry round-trip that
	// fetches a layer's blob size when it is not present in the descriptor,
	// during layer resolve.
	GetLayerSize = "get_layer_size"

	SynchronousReadCount              = "synchronous_read_count"
	SynchronousReadRegistryFetchCount = "synchronous_read_remote_registry_fetch_count"
	SynchronousBytesServed            = "synchronous_bytes_served"

	// Global fuse failure state
	FuseFailureState = "fuse_failure_state"

	// fuse operation failure metrics
	FuseNodeGetattrFailureCount     = "fuse_node_getattr_failure_count"
	FuseNodeListxattrFailureCount   = "fuse_node_listxattr_failure_count"
	FuseNodeLookupFailureCount      = "fuse_node_lookup_failure_count"
	FuseNodeOpenFailureCount        = "fuse_node_open_failure_count"
	FuseNodeReaddirFailureCount     = "fuse_node_readdir_failure_count"
	FuseFileReadFailureCount        = "fuse_file_read_failure_count"
	FuseFileGetattrFailureCount     = "fuse_file_getattr_failure_count"
	FuseWhiteoutGetattrFailureCount = "fuse_whiteout_getattr_failure_count"
	FuseUnknownFailureCount         = "fuse_unknown_operation_failure_count"

	// TODO this metric is not available now. This needs to go down to BlobReader where the actuall http call is issued
	SynchronousBytesFetched = "synchronous_bytes_fetched"

	// Number of times the snapshotter falls back to use a normal overlay mount instead of mounting the layer as a FUSE mount.
	// Note that a layer not having a ztoc is NOT classified as an error, even though `fs.Mount` returns an error in that case.
	FuseMountFailureCount = "fuse_mount_failure_count"

	// Number of times that local mounts fail to be created.
	// This excludes the use case where we defer to container runtime early in the case of no ztoc.
	LocalMountFailureCount = "local_mount_failure_count"

	// Number of layers that parallel pull failed to prepare and that the snapshotter
	// handed back to the container runtime to pull and unpack.
	ParallelPullFallbackCount = "parallel_pull_fallback_count"

	// Number of errors of span fetch by background fetcher
	BackgroundSpanFetchFailureCount = "background_span_fetch_failure_count"

	// Number of spans fetched by background fetcher
	BackgroundSpanFetchCount = "background_span_fetch_count"

	// Number of times a fetched span could not be written to the span cache
	SpanCacheWriteFailureCount = "span_cache_write_failure_count"

	// Number of items in the work queue of background fetcher
	BackgroundFetchWorkQueueSize = "background_fetch_work_queue_size"

	// Number of entries evicted from the background fetcher work queue because it was full
	BackgroundFetchWorkQueueEvicted = "background_fetch_work_queue_evicted"

	// ResolveCacheHit counts layer resolves served from the resolver LRU cache
	// (e.g. a layer that was pre-resolved and is still cached when containerd
	// mounts it). A high hit ratio means pre-resolution is landing.
	ResolveCacheHit = "resolve_cache_hit"
	// ResolveCacheMiss counts layer resolves that were not in the resolver LRU
	// cache and had to be resolved on the critical path. A high miss ratio
	// during a burst usually means resolve_result_entry is too small to hold
	// the pre-resolved layers before they are used (they get evicted first).
	ResolveCacheMiss = "resolve_cache_miss"
	// PreresolveQueueDrop counts pre-resolve requests dropped because the
	// preresolver work queue was full. Dropped layers are not pre-resolved and
	// pay their full resolve cost serially on their own Mount.
	PreresolveQueueDrop = "preresolve_queue_drop"
	// SociIndexFetch measures the total time to fetch and store a SOCI index
	// and all of its zTOC blobs (FetchSociArtifacts). This runs once per image
	// (guarded by fetchOnce) and blocks the first Mount for that image, so it
	// contributes directly to pull latency, especially when many images are
	// pulled at once and their zTOC fetches contend on the registry.
	SociIndexFetch = "soci_index_fetch"
	// ZtocFetch measures the time to fetch and store a single zTOC blob from
	// the registry into the local content store, keyed by the image layer
	// digest the zTOC belongs to. These fetches are issued concurrently (one
	// per zTOC-indexed layer) with no cross-image bound, so a high value here
	// under parallel pulls indicates registry/connection contention.
	ZtocFetch = "ztoc_fetch"
)

var (
	// Buckets for OperationLatency metrics.
	latencyBucketsMilliseconds = []float64{1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192, 16384} // in milliseconds
	latencyBucketsMicroseconds = []float64{1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024}                          // in microseconds

	// operationLatencyMilliseconds collects operation latency numbers in milliseconds grouped by
	// operation, type and layer digest.
	operationLatencyMilliseconds = prometheus.NewHistogramVec(
		prometheus.HistogramOpts{
			Namespace: namespace,
			Subsystem: subsystem,
			Name:      OperationLatencyKeyMilliseconds,
			Help:      "Latency in milliseconds of soci snapshotter operations. Broken down by operation type and layer sha.",
			Buckets:   latencyBucketsMilliseconds,
		},
		[]string{"operation_type", "layer"},
	)

	// operationLatencyMicroseconds collects operation latency numbers in microseconds grouped by
	// operation, type and layer digest.
	operationLatencyMicroseconds = prometheus.NewHistogramVec(
		prometheus.HistogramOpts{
			Namespace: namespace,
			Subsystem: subsystem,
			Name:      OperationLatencyKeyMicroseconds,
			Help:      "Latency in microseconds of soci snapshotter operations. Broken down by operation type and layer sha.",
			Buckets:   latencyBucketsMicroseconds,
		},
		[]string{"operation_type", "layer"},
	)

	// operationCount collects operation count numbers by operation
	// type and layer sha.
	operationCount = prometheus.NewCounterVec(
		prometheus.CounterOpts{
			Namespace: namespace,
			Subsystem: subsystem,
			Name:      OperationCountKey,
			Help:      "The count of soci snapshotter operations. Broken down by operation type and layer sha.",
		},
		[]string{"operation_type", "layer"},
	)

	// bytesCount reflects the number of bytes served as the part of specific operation type per layer sha.
	bytesCount = prometheus.NewGaugeVec(
		prometheus.GaugeOpts{
			Namespace: namespace,
			Subsystem: subsystem,
			Name:      BytesServedKey,
			Help:      "The number of bytes served per soci snapshotter operations. Broken down by operation type and layer sha.",
		},
		[]string{"operation_type", "layer"},
	)

	imageOperationCount = prometheus.NewGaugeVec(
		prometheus.GaugeOpts{
			Namespace: namespace,
			Subsystem: subsystem,
			Name:      ImageOperationCountKey,
			Help:      "The count of soci snapshotter operations. Broken down by operation type and image digest.",
		},
		[]string{"operation_type", "image"})
)

var register sync.Once

// sinceInMilliseconds gets the time since the specified start in milliseconds.
// The division is made to have the milliseconds value as floating point number, since the native method
// .Milliseconds() returns an integer value and you can lose precision for sub-millisecond values.
func sinceInMilliseconds(start time.Time) float64 {
	return float64(time.Since(start).Nanoseconds()) / float64(time.Millisecond/time.Nanosecond)
}

// sinceInMicroseconds gets the time since the specified start in microseconds.
// The division is made to have the microseconds value as floating point number, since the native method
// .Microseconds() returns an integer value and you can lose precision for sub-microsecond values.
func sinceInMicroseconds(start time.Time) float64 {
	return float64(time.Since(start).Nanoseconds()) / float64(time.Microsecond/time.Nanosecond)
}

// Register registers metrics. This is always called only once.
func Register() {
	register.Do(func() {
		prometheus.MustRegister(operationLatencyMilliseconds)
		prometheus.MustRegister(operationLatencyMicroseconds)
		prometheus.MustRegister(operationCount)
		prometheus.MustRegister(bytesCount)
		prometheus.MustRegister(imageOperationCount)
	})
}

// MeasureLatencyInMilliseconds wraps the labels attachment as well as calling Observe into a single method.
// Right now we attach the operation and layer digest, so it's possible to see the breakdown for latency
// by operation and individual layers.
// If you want this to be layer agnostic, just pass the digest from empty string, e.g.
// layerDigest := digest.FromString("")
func MeasureLatencyInMilliseconds(operation string, layer digest.Digest, start time.Time) {
	operationLatencyMilliseconds.WithLabelValues(operation, layer.String()).Observe(sinceInMilliseconds(start))
}

// MeasureLatencyInMicroseconds wraps the labels attachment as well as calling Observe into a single method.
// Right now we attach the operation and layer digest, so it's possible to see the breakdown for latency
// by operation and individual layers.
// If you want this to be layer agnostic, just pass the digest from empty string, e.g.
// layerDigest := digest.FromString("")
func MeasureLatencyInMicroseconds(operation string, layer digest.Digest, start time.Time) {
	operationLatencyMicroseconds.WithLabelValues(operation, layer.String()).Observe(sinceInMicroseconds(start))
}

// IncOperationCount wraps the labels attachment as well as calling Inc into a single method.
func IncOperationCount(operation string, layer digest.Digest) {
	operationCount.WithLabelValues(operation, layer.String()).Inc()
}

// InitOperationCount pre-creates the labeled series for an operation count
// metric at 0 so it is exposed by the metrics endpoint before the first
// increment (queries against a never-incremented counter otherwise return
// no data).
func InitOperationCount(operation string, layer digest.Digest) {
	operationCount.WithLabelValues(operation, layer.String()).Add(0)
}

// GetOperationCount returns the current value of an operation count metric for a given layer.
func GetOperationCount(operation string, layer digest.Digest) float64 {
	m := &dto.Metric{}
	if err := operationCount.WithLabelValues(operation, layer.String()).Write(m); err != nil {
		return 0
	}
	return m.GetCounter().GetValue()
}

// AddBytesCount wraps the labels attachment as well as calling Add into a single method.
func AddBytesCount(operation string, layer digest.Digest, bytes int64) {
	bytesCount.WithLabelValues(operation, layer.String()).Add(float64(bytes))
}

// AddImageOperationCount wraps the labels attachment as well as calling Add into a single method.
func AddImageOperationCount(operation string, image digest.Digest, count int32) {
	imageOperationCount.WithLabelValues(operation, image.String()).Add(float64(count))
}

// ListenForFuseFailure infinitely listens for any FUSE failure.
// If one occurs, it increments the `FuseFailureState` metric and
// sleeps for a time block. This should be run at an FS level
// in a separate routine so that it does not block the main
// thread.
func ListenForFuseFailure(ctx context.Context) {

	incrementWithBackoff := func(ctx context.Context) {
		IncOperationCount(FuseFailureState, digest.Digest(""))

		select {
		case <-ctx.Done():
			return
		case <-time.After(timeBlock):
			return
		}
	}

	for {
		select {
		case <-ctx.Done():
			return
		case <-fuseFailureSignal:
			incrementWithBackoff(ctx)
		}
	}
}

// notifyFuseFailureListener notifies the listener that a FUSE
// failure occurred. Note: We wrap the send in a select block
// with a default case to ensure the thread does not block if
// no receiver is available.
func notifyFuseFailureListener() {
	select {
	case fuseFailureSignal <- struct{}{}:
	default:
		return
	}
}

// ReportFuseFailure increments the in memory Prometheus counter
// failure metric for the FUSE op as well as notifying the global
// FUSE failure listener that a failure occurred.
func ReportFuseFailure(fuseOperation string, layerDigest digest.Digest) {
	IncOperationCount(fuseOperation, layerDigest)
	notifyFuseFailureListener()
}
