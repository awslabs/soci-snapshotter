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

package config

import (
	"fmt"
	"os"
	"path/filepath"
	"reflect"
	"strings"
	"testing"
)

func TestConfigDefaults(t *testing.T) {
	cfg := NewConfig()

	tests := []struct {
		name     string
		expected any
		actual   any
	}{
		{
			name:     "soci v1 enabled",
			expected: DefaultSOCIV1Enable,
			actual:   cfg.PullModes.SOCIv1.Enable,
		},
		{
			name:     "soci v2 enabled",
			expected: DefaultSOCIV2Enable,
			actual:   cfg.PullModes.SOCIv2.Enable,
		},
		{
			name:     "parallel pull enabled",
			expected: DefaultParallelPullUnpackEnable,
			actual:   cfg.PullModes.Parallel.Enable,
		},
		{
			name:     "parallel pull as fallback",
			expected: DefaultExperimentalParallelPullAsFallback,
			actual:   cfg.PullModes.Parallel.ExperimentalParallelPullAsFallback,
		},
		{
			name:     "metrics network",
			expected: defaultMetricsNetwork,
			actual:   cfg.MetricsNetwork,
		},
		{
			name:     "metadata store",
			expected: defaultMetadataStore,
			actual:   cfg.MetadataStore,
		},
		{
			name:     "cri image service address",
			expected: DefaultImageServiceAddress,
			actual:   cfg.CRIKeychainConfig.ImageServicePath,
		},
		{
			name:     "mount timeout",
			expected: int64(defaultMountTimeoutSec),
			actual:   cfg.MountTimeoutSec,
		},
		{
			name:     "fuse metric emit wait duration",
			expected: int64(defaultFuseMetricsEmitWaitDurationSec),
			actual:   cfg.FuseMetricsEmitWaitDurationSec,
		},
		{
			name:     "max concurrency",
			expected: int64(defaultMaxConcurrency),
			actual:   cfg.MaxConcurrency,
		},
		{
			name:     "max concurrent zstd decodes",
			expected: defaultMaxConcurrentZstdDecodes,
			actual:   cfg.MaxConcurrentZstdDecodes,
		},
		{
			name:     "prefetch enabled",
			expected: defaultPrefetchEnable,
			actual:   cfg.PrefetchConfig.Enable,
		},
		{
			name:     "prefetch max concurrency",
			expected: int64(defaultPrefetchMaxConcurrency),
			actual:   cfg.PrefetchConfig.MaxConcurrency,
		},
		{
			name:     "fuse attr timeout",
			expected: int64(defaultFuseTimeoutSec),
			actual:   cfg.FuseConfig.AttrTimeout,
		},
		{
			name:     "fuse entry timeout",
			expected: int64(defaultFuseTimeoutSec),
			actual:   cfg.FuseConfig.EntryTimeout,
		},
		{
			name:     "fuse negative timeout",
			expected: int64(defaultFuseTimeoutSec),
			actual:   cfg.FuseConfig.NegativeTimeout,
		},
		{
			name:     "fuse directory cache direct",
			expected: true,
			actual:   cfg.FSConfig.DirectoryCacheConfig.Direct,
		},
		{
			name:     "bg fetch period",
			expected: int64(defaultBgFetchPeriodMsec),
			actual:   cfg.BackgroundFetchConfig.FetchPeriodMsec,
		},
		{
			name:     "bg silence period",
			expected: int64(defaultBgSilencePeriodMsec),
			actual:   cfg.BackgroundFetchConfig.SilencePeriodMsec,
		},

		{
			name:     "bg max queue size",
			expected: int(defaultBgMaxQueueSize),
			actual:   cfg.BackgroundFetchConfig.MaxQueueSize,
		},
		{
			name:     "bg drop policy",
			expected: defaultBgDropPolicy,
			actual:   cfg.BackgroundFetchConfig.DropPolicy,
		},
		{
			name:     "bg emit metrics period",
			expected: int64(defaultBgMetricEmitPeriodSec),
			actual:   cfg.BackgroundFetchConfig.EmitMetricPeriodSec,
		},
		{
			name:     "http dial timeout",
			expected: int64(defaultDialTimeoutMsec),
			actual:   cfg.RetryableHTTPClientConfig.TimeoutConfig.DialTimeoutMsec,
		},
		{
			name:     "http header timeout",
			expected: int64(defaultResponseHeaderTimeoutMsec),
			actual:   cfg.RetryableHTTPClientConfig.TimeoutConfig.ResponseHeaderTimeoutMsec,
		},
		{
			name:     "http request timeout",
			expected: int64(defaultRequestTimeoutMsec),
			actual:   cfg.RetryableHTTPClientConfig.TimeoutConfig.RequestTimeoutMsec,
		},
		{
			name:     "http max retries",
			expected: int(defaultMaxRetries),
			actual:   cfg.RetryableHTTPClientConfig.RetryConfig.MaxRetries,
		},
		{
			name:     "http retry min wait",
			expected: int64(defaultMinWaitMsec),
			actual:   cfg.RetryableHTTPClientConfig.RetryConfig.MinWaitMsec,
		},
		{
			name:     "http retry max wait",
			expected: int64(defaultMaxWaitMsec),
			actual:   cfg.RetryableHTTPClientConfig.RetryConfig.MaxWaitMsec,
		},
		{
			name:     "blob valid interval",
			expected: int64(defaultValidIntervalSec),
			actual:   cfg.BlobConfig.ValidInterval,
		},
		{
			name:     "blob fetch timeout",
			expected: int64(defaultFetchTimeoutSec),
			actual:   cfg.BlobConfig.FetchTimeoutSec,
		},
		{
			name:     "content store type",
			expected: SociContentStoreType,
			actual:   cfg.ContentStoreConfig.Type,
		},
		{
			name:     "max concurrent downloads",
			expected: int64(defaultMaxConcurrentDownloads),
			actual:   cfg.PullModes.Parallel.MaxConcurrentDownloads,
		},
		{
			name:     "max concurrent downloads per image",
			expected: int64(defaultMaxConcurrentDownloadsPerImage),
			actual:   cfg.PullModes.Parallel.MaxConcurrentDownloadsPerImage,
		},
		{
			name:     "concurrent download chunk size",
			expected: int64(defaultConcurrentDownloadChunkSize),
			actual:   cfg.PullModes.Parallel.ConcurrentDownloadChunkSize,
		},
		{
			name:     "max concurrent unpack",
			expected: int64(defaultMaxConcurrentUnpacks),
			actual:   cfg.PullModes.Parallel.MaxConcurrentUnpacks,
		},
		{
			name:     "max concurrent unpack per image",
			expected: int64(defaultMaxConcurrentUnpacksPerImage),
			actual:   cfg.PullModes.Parallel.MaxConcurrentUnpacksPerImage,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			if tc.expected != tc.actual {
				t.Fatalf("invalid default value. expected: %v. actual: %v", tc.expected, tc.actual)
			}
		})
	}
}

// TestNewConfigFromToml asserts snapshotter configuration is parsed correctly.
func TestNewConfigFromToml(t *testing.T) {
	tests := []struct {
		name   string
		config []byte
		assert func(t *testing.T, actual *Config, err error)
	}{
		{
			name:   "DefaultConfig",
			config: []byte(``),
			assert: func(t *testing.T, actual *Config, err error) {
				if err != nil {
					t.Errorf("Expected no error, got %v", err)
				}
				cfg := NewConfig()
				if !reflect.DeepEqual(cfg, actual) {
					t.Errorf("Expected config %+v, got %+v", cfg, actual)
				}
			},
		},
		{
			name: "DecompressionConfig",
			config: []byte(`
[pull_modes.parallel_pull_unpack.decompress_streams."gzip"]
path = "/usr/bin/gzip"
args = ["-d", "-c"]

[pull_modes.parallel_pull_unpack.decompress_streams."zstd"]
path = "/usr/bin/zstd"
args = ["-d", "-c"]
`),
			assert: func(t *testing.T, actual *Config, err error) {
				if err != nil {
					t.Errorf("Expected no error, got %v", err)
				}
				if len(actual.PullModes.Parallel.DecompressStreams) != 2 {
					t.Errorf("Expected 2 decompression streams, got %d", len(actual.PullModes.Parallel.DecompressStreams))
				}
				if actual.PullModes.Parallel.DecompressStreams["gzip"].Path != "/usr/bin/gzip" {
					t.Errorf("Expected gzip path to be /usr/bin/gzip, got %s", actual.PullModes.Parallel.DecompressStreams["gzip"].Path)
				}
				if len(actual.PullModes.Parallel.DecompressStreams["gzip"].Args) != 2 {
					t.Errorf("Expected two args, got %d", len(actual.PullModes.Parallel.DecompressStreams["gzip"].Args))
				}
				if actual.PullModes.Parallel.DecompressStreams["zstd"].Path != "/usr/bin/zstd" {
					t.Errorf("Expected zstd path to be /usr/bin/zstd, got %s", actual.PullModes.Parallel.DecompressStreams["zstd"].Path)
				}
				if len(actual.PullModes.Parallel.DecompressStreams["zstd"].Args) != 2 {
					t.Errorf("Expected two args, got %d", len(actual.PullModes.Parallel.DecompressStreams["zstd"].Args))
				}
			},
		},
		{
			name: "ConcurrentChunkSizes",
			config: []byte(`
[pull_modes.parallel_pull_unpack]
concurrent_download_chunk_size = "1MB"
`),
			assert: func(t *testing.T, actual *Config, err error) {
				if err != nil {
					t.Errorf("Expected no error, got %v", err)
				}
				if actual.PullModes.Parallel.ConcurrentDownloadChunkSize != 1*1024*1024 {
					t.Errorf("Expected concurrent_download_chunk_size to be %d, got %d", 1*1024*1024, actual.PullModes.Parallel.ConcurrentDownloadChunkSize)
				}
			},
		},
		{
			name: "IncorrectChunkConfig",
			config: []byte(`
[pull_modes.parallel_pull_unpack]
concurrent_download_chunk_size = "badchunksize"
`),
			assert: func(t *testing.T, actual *Config, err error) {
				if err == nil {
					t.Error("Expected error, got none")
				}
			},
		},
		{
			name: "BackgroundFetchMaxQueueSizeUnlimited",
			config: []byte(`
[background_fetch]
max_queue_size = -1
`),
			assert: func(t *testing.T, actual *Config, err error) {
				if err != nil {
					t.Errorf("Expected no error, got %v", err)
				}
				if actual.BackgroundFetchConfig.MaxQueueSize != -1 {
					t.Errorf("Expected max_queue_size -1, got %d", actual.BackgroundFetchConfig.MaxQueueSize)
				}
			},
		},
		{
			name: "BackgroundFetchMaxQueueSizeZeroDefaultsTo300",
			config: []byte(`
[background_fetch]
max_queue_size = 0
`),
			assert: func(t *testing.T, actual *Config, err error) {
				if err != nil {
					t.Errorf("Expected no error, got %v", err)
				}
				if actual.BackgroundFetchConfig.MaxQueueSize != 300 {
					t.Errorf("Expected max_queue_size to default to 300, got %d", actual.BackgroundFetchConfig.MaxQueueSize)
				}
			},
		},
		{
			name: "BackgroundFetchMaxQueueSizeExplicit",
			config: []byte(`
[background_fetch]
max_queue_size = 50
`),
			assert: func(t *testing.T, actual *Config, err error) {
				if err != nil {
					t.Errorf("Expected no error, got %v", err)
				}
				if actual.BackgroundFetchConfig.MaxQueueSize != 50 {
					t.Errorf("Expected max_queue_size 50, got %d", actual.BackgroundFetchConfig.MaxQueueSize)
				}
			},
		},
		{
			name: "MaxConcurrentZstdDecodesExplicit",
			config: []byte(`
max_concurrent_zstd_decodes = 16
`),
			assert: func(t *testing.T, actual *Config, err error) {
				if err != nil {
					t.Errorf("Expected no error, got %v", err)
				}
				if actual.MaxConcurrentZstdDecodes != 16 {
					t.Errorf("Expected max_concurrent_zstd_decodes 16, got %d", actual.MaxConcurrentZstdDecodes)
				}
			},
		},
		{
			name: "MaxConcurrentZstdDecodesZeroDefaultsTo4",
			config: []byte(`
max_concurrent_zstd_decodes = 0
`),
			assert: func(t *testing.T, actual *Config, err error) {
				if err != nil {
					t.Errorf("Expected no error, got %v", err)
				}
				if actual.MaxConcurrentZstdDecodes != 4 {
					t.Errorf("Expected max_concurrent_zstd_decodes 4, got %d", actual.MaxConcurrentZstdDecodes)
				}
			},
		},
		{
			name: "MaxConcurrentZstdDecodesNegativeDefaultsTo4",
			config: []byte(`
max_concurrent_zstd_decodes = -1
`),
			assert: func(t *testing.T, actual *Config, err error) {
				if err != nil {
					t.Errorf("Expected no error, got %v", err)
				}
				if actual.MaxConcurrentZstdDecodes != 4 {
					t.Errorf("Expected max_concurrent_zstd_decodes 4, got %d", actual.MaxConcurrentZstdDecodes)
				}
			},
		},
		{
			name: "BackgroundFetchDropPolicyNewest",
			config: []byte(`
[background_fetch]
drop_policy = "newest"
`),
			assert: func(t *testing.T, actual *Config, err error) {
				if err != nil {
					t.Errorf("Expected no error, got %v", err)
				}
				if actual.BackgroundFetchConfig.DropPolicy != "newest" {
					t.Errorf("Expected drop_policy newest, got %q", actual.BackgroundFetchConfig.DropPolicy)
				}
			},
		},
		{
			name: "BackgroundFetchDropPolicyInvalid",
			config: []byte(`
[background_fetch]
drop_policy = "random"
`),
			assert: func(t *testing.T, actual *Config, err error) {
				if err == nil {
					t.Error("Expected error for invalid drop_policy, got none")
				}
			},
		},
		{
			name: "ParallelPullAsFallback",
			config: []byte(`
[pull_modes.soci_v2]
enable = true

[pull_modes.parallel_pull_unpack]
enable = false
experimental_parallel_pull_as_fallback = true
max_concurrent_downloads_per_image = 10
concurrent_download_chunk_size = "16mb"
`),
			assert: func(t *testing.T, actual *Config, err error) {
				if err != nil {
					t.Errorf("Expected no error, got %v", err)
				}
				if !actual.PullModes.SOCIv2.Enable {
					t.Error("Expected soci_v2 to be enabled")
				}
				if actual.PullModes.Parallel.Enable {
					t.Error("Expected parallel_pull_unpack.enable to be false")
				}
				if !actual.PullModes.Parallel.ExperimentalParallelPullAsFallback {
					t.Error("Expected experimental_parallel_pull_as_fallback to be true")
				}
				if actual.PullModes.Parallel.MaxConcurrentDownloadsPerImage != 10 {
					t.Errorf("Expected max_concurrent_downloads_per_image to be 10, got %d", actual.PullModes.Parallel.MaxConcurrentDownloadsPerImage)
				}
				if actual.PullModes.Parallel.ConcurrentDownloadChunkSize != 16*1024*1024 {
					t.Errorf("Expected concurrent_download_chunk_size to be %d, got %d", 16*1024*1024, actual.PullModes.Parallel.ConcurrentDownloadChunkSize)
				}
			},
		},
	}

	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			path := filepath.Join(t.TempDir(), "config.toml")
			err := os.WriteFile(path, test.config, 0644)
			if err != nil {
				t.Fatalf("Failed to write config file: %v", err)
			}

			actual, err := NewConfigFromToml(path)
			test.assert(t, actual, err)
		})
	}
}

func TestSizeParser(t *testing.T) {
	tests := []struct {
		name     string
		input    string
		expected int64
		experror bool
	}{
		{"Empty", "", -1, false},
		{"Bytes", "100B", 100, false},
		{"Kilobytes", "1KB", 1024, false},
		{"Megabytes", "1MB", 1024 * 1024, false},
		{"Gigabytes", "1GB", 1024 * 1024 * 1024, false},
		{"WithDecimal", "1.5MB", int64(1.5 * 1024 * 1024), false},
		{"MixedCase", "1Kb", 1024, false},
		{"WithSpaces", "  1 MB  ", 1024 * 1024, false},
		{"Zero", "0", -1, false},
		{"Negative", "-100B", -100, true},
		{"Invalid", "invalid", -1, true},
		{"WithUnit", "1000m", -1, true},
	}

	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			actual, err := parseSize(test.input)
			if err != nil {
				if !test.experror {
					t.Errorf("Unexpected error: %v", err)
				}
			} else if test.experror {
				t.Errorf("Expected error for input %q, but got none", test.input)
			} else if actual != test.expected {
				t.Errorf("Expected %d, got %d for input %q", test.expected, actual, test.input)
			}
		})
	}
}

func TestResolverCustomHeadersFromToml(t *testing.T) {
	tests := []struct {
		name     string
		config   string
		expected []string
	}{
		{
			name:     "unset means no custom header is forwarded",
			config:   "[resolver]\nenable_auth_client_sharing = true\n",
			expected: nil,
		},
		{
			name:     "empty means no custom header is forwarded",
			config:   "[resolver]\ncustom_headers = []\n",
			expected: []string{},
		},
		{
			name:     "listed names are kept as written",
			config:   "[resolver]\ncustom_headers = [\"x-request-id\", \"X-Trace-Id\", \"x-amzn-requestid\"]\n",
			expected: []string{"x-request-id", "X-Trace-Id", "x-amzn-requestid"},
		},
	}

	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			path := filepath.Join(t.TempDir(), "config.toml")
			if err := os.WriteFile(path, []byte(test.config), 0644); err != nil {
				t.Fatalf("Failed to write config file: %v", err)
			}
			cfg, err := NewConfigFromToml(path)
			if err != nil {
				t.Fatalf("NewConfigFromToml: %v", err)
			}
			got := cfg.ResolverConfig.CustomHeaders
			if len(got) != len(test.expected) {
				t.Fatalf("custom_headers = %v, want %v", got, test.expected)
			}
			for i := range got {
				if got[i] != test.expected[i] {
					t.Fatalf("custom_headers = %v, want %v", got, test.expected)
				}
			}
		})
	}
}

func TestResolverRejectsInvalidCustomHeadersFromToml(t *testing.T) {
	for _, name := range []string{
		"",
		"x with space",
		"x:request-id",
		"x-request-id\r\nInjected",
		"x-réquest-id",
		"Authorization",
		"aUtHoRiZaTiOn",
		"Range",
		"Accept",
		"Accept-Encoding",
		"Content-Type",
		"Content-Length",
		"User-Agent",
		"Referer",
	} {
		t.Run(name, func(t *testing.T) {
			path := filepath.Join(t.TempDir(), "config.toml")
			content := fmt.Sprintf("[resolver]\ncustom_headers = [%q]\n", name)
			if err := os.WriteFile(path, []byte(content), 0644); err != nil {
				t.Fatal(err)
			}
			if _, err := NewConfigFromToml(path); err == nil || !strings.Contains(err.Error(), "resolver.custom_headers") {
				t.Fatalf("NewConfigFromToml: got %v, want an error identifying resolver.custom_headers", err)
			}
		})
	}
}
