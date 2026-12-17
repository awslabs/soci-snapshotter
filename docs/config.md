# Config file options

SOCI has a multitude of variables that can customize SOCI behavior to best suit users' needs. This doc will break down the possible values for each variable, where the variable can be found, and what it can do.

This doc assumes the usage of a TOML file. Per TOML specs, Anything in [brackets] is the required header for the set of variables.

An example configuration file can be found in [config/config.toml](../config/config.toml).

The following format will be used throughout this doc:

## File path
### [toml_header]
- `toml_var_name` (type) — Brief description. Default: some value.

#

# Uncategorized

This set of variables must be at the top of your TOML file due to not belonging to any TOML header.

## config/fs.go
### FSConfig
- `resolve_result_entry` (int) — Max amount of entries allowed in the cache. Default: 30.
- `debug` (bool) — Enables debugging for go-fuse in logs. This often emits sensitive data, so this should be false in production. Default: false.
- `disable_verification` (bool) — Allows skipping TOC validation, which can give slight performance improvements if files have already been verified elsewhere. Default: false.
- `no_prometheus` (bool) — Toggle prometheus metrics. Default: false.
- `mount_timeout_sec` (int) — Timeout for mount if a layer can't be resolved. Default: 30.
- `fuse_metrics_emit_wait_duration_sec` (int) — The wait time before the snaphotter emits FUSE operation counts for an image. Default: 60.
- `max_concurrent_zstd_decodes` (int) — Maximum number of spans of zstd layers that the snapshotter decompresses at the same time, for all layers together. Each decompression of a span that starts inside a zstd frame needs up to about 24 MiB of memory for the decoder, in addition to the buffers for the compressed and decompressed span. FUSE reads and prefetch share this limit, so with a low value, a large prefetch can delay reads. A high value increases memory use. This setting applies to the snapshotter only. `soci create` and `soci convert` always use 4. Values less than 1 use the default. Default: 4.

## config/config.go
### Config
- `metrics_address` (string) — If empty, no metrics will be polled. Default: "".
- `metrics_network` (string) — Chooses protocol to send metrics over (e.g. tcp, unix, etc). Default: "tcp".
- `no_prometheus` — Defined [above](#configfsgofsconfig), cannot be redeclared.
- `debug_address` (string) — Address where [go pprof](https://pkg.go.dev/net/http/pprof) server will listen. If empty, no logs will be emitted. Default: "".
- `metadata_store` (string) — Metadata storage type. One of "db" or "db-multi". Default: "db".
  - `"db"` — Persists layer metadata to a single on-disk [bbolt](https://github.com/etcd-io/bbolt) database (`metadata.db`) shared by all layers, under the snapshotter root. All layers share one bbolt writer lock, so concurrent layer initializations serialize on it.
  - `"db-multi"` — Same on-disk bbolt format and code path as "db", but each layer gets its own database file (under the `metadata/` subdirectory), so concurrent layer initializations do not contend on a single writer lock. Each database is removed when its layer's reader is closed. Trades more open file descriptors for reduced write-lock contention when many layers initialize at once.
- `metadata_db_no_sync` (bool) — Disables bbolt's per-transaction fsync for the metadata store. The metadata DB is derived data rebuilt from zTOCs on each daemon restart, so fsync durability is unnecessary. Removes synchronous disk flushes from layer metadata initialization. Default: false.
- `metadata_insertion_chunk_size` (int) — Max node insertions per bbolt transaction during metadata init. Larger chunks amortize per-commit overhead. 0 means use the default. Default: 5000.
- `skip_check_snapshotter_supported` (bool) - skip check for snapshotter is supported which can give performance benefits for SOCI daemon startup time. This config should only be done if you are sure overlayfs is supported. Default: false

#

# Categorized

## config/fs.go

### [http]
- `MaxRetries` (int) — Max retries before giving up on a network request. Default: 8.
- `MinWaitMsec` (int) — Min time between network request attempts. Default: 30.
- `MaxWaitMsec` (int) — Max time between network request attempts. Default: 300000.
- `DialTimeoutMsec` (int) — Max time for a connection before timeout. Default: 3000.
- `ResponseHeaderTimeoutMsec` (int) — Maximum duration waiting for response headers before timeout. Default: 3000.
- `RequestTimeoutMsec` (int) — Maximum duration waiting for entire request before timeout. Default: 300000.

### [blob]
- `valid_interval` (int) — Checks blob regularly at this interval in seconds. Default: 60.
- `check_always` (bool) — Always check blobs. Default: false.
- `fetching_timeout_sec` (int) — Sets maximum amount of seconds to wait before failing to fetch. Default: 300.
- `max_retries` — Blob level MaxRetries. Will override the global MaxRetries set in [[http]](#http).
- `min_wait_msec` — Blob level MinWaitMsec. Will override the global MinWaitMsec set in [[http]](#http).
- `max_wait_msec` — Blob level MaxWaitMsec. Will override the global MaxWaitMsec set in in [[http]](#http).
- `max_span_verification_retries` (int) — Defines number of retries if blob fetch fails. Default: 0.

### [directory_cache]
- `max_lru_cache_entry` (int) — Max items in Least Recently Used (LRU) Cache. Default: 10.
- `max_cache_fds`  (int) — Max file descriptors in Least Recently Used (LRU) Cache. Default: 10.
- `sync_add` (bool) — When true, synchronously adds data to cache. Default: false. 

### [fuse]
- `attr_timeout` (int) — Max timeout for a file system in seconds. Default: 1.
- `entry_timeout` (int) — TTL for a directory name lookup in seconds. Default: 1.
- `negative_timeout` (int) — Defines overall entry timeout for failed lookups in seconds. Default: 1.
- `log_fuse_operations` (bool) — Similar to `debug`, enables debugging for FUSE FS in logs. This often emits sensitive data, so this should be false in production. Default: false.

### [background_fetch]
- `disable` (bool) — Disables the background fetcher. Default: false.
- `silence_period_msec` (int) — Time that the background fetcher will be paused when a new image is mounted. Default: 30000.
- `fetch_period_msec` (int) — How often spans will be fetched. Default: 500.
- `max_queue_size` (int) — Max entries in the background fetch work queue. When full, the entry chosen by `drop_policy` is evicted and that layer stays lazy-loaded on demand; adding never blocks layer mounts. -1 for unlimited. Default: 300.
- `drop_policy` (string) — Which entry to evict when `max_queue_size` is reached. "oldest" drops the head of the queue (longest-queued layer); "newest" drops the entry being added (the layer that just mounted). Default: "newest".
- `emit_metric_period_sec` (int) — Interval of background fetcher metric emission. Default: 10.

### [content_store]
- `type` (string) — Sets content store (e.g. "soci", "containerd"). Default: "soci".
- `namespace` (string) — Default: "default".

### [prefetch]
- `enable` (bool) — Enables the prefetch feature for downloading specified files before marking a layer download as complete. Default: false.
- `max_concurrency` (int) — Maximum number of layers that can perform prefetch operations concurrently at the snapshotter level. `0` means no limit. Default: 0.

## config/resolver.go

### [resolver]
- `auth_client_ttl_sec` (int) — How long (seconds) cached registry auth clients and resolved registry-host configurations are reused before being discarded and rebuilt (re-resolving credentials and re-authenticating). Bounds memory growth of the caches on long-lived daemons. Negative means never expire. Default: 3600.
- `enable_auth_client_sharing` (bool) — Shares auth clients between image references that target the same registry host with identical credentials, so same-registry images pay a single auth token exchange instead of one per image. When false, every image gets its own auth client and token exchange. Default: false.
- `custom_headers` ([]string) — Allowlist of custom request-header names the snapshotter may add to its registry requests. A custom header comes from a snapshot label `containerd.io/snapshot/remote/soci.header.<name> = "<value>"` set by the containerd client on `Prepare`; for example `containerd.io/snapshot/remote/soci.header.x-request-id = "abc"` sends `x-request-id: abc`. Any image can carry such labels, so only the custom header names listed here are forwarded. Required registry headers are unaffected. Invalid HTTP header names and reserved names (`Authorization`, `Range`, `Accept`, `Accept-Encoding`, `Content-Type`, `Content-Length`, `User-Agent`, `Referer`) cause configuration loading to fail. Names are case-insensitive. Default: empty, no custom header is forwarded.
#### [resolver.host]
#### [resolver.host.examplehost]
Use `"*"` as the host to configure mirrors for every registry that has no entry of its own.
#### [[resolver.host.examplehost.mirrors]]
- `host` (string) — hostname, optionally with a scheme. Without a scheme, https is used; an `http://` scheme implies `insecure = true`. Default: "".
- `insecure` (bool) — Allows usage of http instead of https only. Default: true.
- `request_timeout_sec` (int) — Timeout in seconds of each request to the registry. Default: infinity.

## config/service.go

## config/pull_modes.go

### [pull_modes.soci_v1]
- `enable` (bool) — Enables SOCI v1 index discovery via the OCI Referrers API. Default: false.

### [pull_modes.soci_v2]
- `enable` (bool) — Enables SOCI v2 index discovery via image manifest annotations. Default: true.

### [pull_modes.parallel_pull_unpack]
- `enable` (bool) — Enables parallel pull and unpack as the primary pull mode. When true, lazy-load is skipped entirely. Default: false.
- `experimental_parallel_pull_as_fallback` (bool) — **[EXPERIMENTAL]** When true (and `enable` is false), uses parallel-pull as an automatic fallback when lazy-load is the primary mode but no SOCI index is found for an image. Requires containerd content store (unless `discard_unpacked_layers = true`). Lazy-load with the containerd content store may have garbage collection edge cases. See [#1843](https://github.com/awslabs/soci-snapshotter/issues/1843). Ignored when `enable` is true. Default: false.
- `max_concurrent_downloads` (int) — Max concurrent downloads across all images. -1 for unlimited. Default: -1.
- `max_concurrent_downloads_per_image` (int) — Max concurrent downloads per image. Default: 3.
- `concurrent_download_chunk_size` (string) — Size of each download chunk (e.g. "8mb", "16mb"). Empty means full layer. Default: "".
- `max_concurrent_unpacks` (int) — Max concurrent unpacks across all images. -1 for unlimited. Default: -1.
- `max_concurrent_unpacks_per_image` (int) — Max concurrent unpacks per image. Default: 1.
- `discard_unpacked_layers` (bool) — Discard layer blobs after unpacking to save disk space. Default: false.

### [snapshotter]
- `min_layer_size` (int) — Sets the minimum threshold for lazy loading a layer. Any layer smaller than this value will ignore the zTOC for the layer and pull the entire layer ahead of time. We generally recommend setting it to 10MiB (10000000). Default: 0.
- `allow_invalid_mounts_on_restart` (bool) — Allows the snapshotter to start even if preexisting snapshots cannot connect to their data source on startup. Useful on unexpected daemon crashes/corruption. Default: false.
- `enable_overlayfs_volatile` (bool) — Adds the overlayfs `volatile` mount option to the overlay mounts of active (writable) snapshots. The kernel then skips syncing the upper filesystem, including the sync when a container's rootfs is unmounted, which can otherwise wait for all dirty data on the filesystem to be written back. Data in a container's writable layer, and in layers committed from it, is not guaranteed to survive a host crash. overlayfs refuses to mount a volatile upper directory a second time, even after a clean unmount, so each active snapshot can be mounted only once. This suits Kubernetes (CRI), which creates a new snapshot for every container start, but not starting the same container again (for example `nerdctl start` or `docker start` with the containerd image store) or committing a container after it ran. Read-only views and bind mounts are not changed. Requires a kernel with overlayfs `volatile` support (5.10+) and containerd 1.6.38+, 1.7.19+ or 2.0+, which remove the option from containerd's own temporary mounts. Default: false.
