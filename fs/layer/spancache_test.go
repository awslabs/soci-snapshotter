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

package layer

import (
	"os"
	"path/filepath"
	"testing"

	"github.com/awslabs/soci-snapshotter/config"
)

func TestRemoveStaleSpanCaches(t *testing.T) {
	root := t.TempDir()
	dir := filepath.Join(root, spanCacheDirName)

	// Two span caches left behind by a previous process, one of them with
	// a cache file and a write in progress.
	stale := filepath.Join(dir, "123456")
	if err := os.MkdirAll(filepath.Join(stale, "wip"), 0700); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(stale, "0"), []byte("span"), 0600); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(stale, "wip", "1-abc"), []byte("partial"), 0600); err != nil {
		t.Fatal(err)
	}
	if err := os.MkdirAll(filepath.Join(dir, "789"), 0700); err != nil {
		t.Fatal(err)
	}

	removeStaleSpanCaches(dir)

	entries, err := os.ReadDir(dir)
	if err != nil {
		t.Fatalf("span cache directory should still exist: %v", err)
	}
	if len(entries) != 0 {
		t.Fatalf("expected no span caches left, got %d", len(entries))
	}
}

func TestRemoveStaleSpanCachesMissingDir(t *testing.T) {
	// A root that was never used has no span cache directory; that is fine.
	removeStaleSpanCaches(filepath.Join(t.TempDir(), spanCacheDirName))
}

func TestNewResolverRemovesStaleSpanCaches(t *testing.T) {
	root := t.TempDir()
	stale := filepath.Join(root, spanCacheDirName, "123456")
	if err := os.MkdirAll(stale, 0700); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(stale, "0"), []byte("span"), 0600); err != nil {
		t.Fatal(err)
	}

	if _, err := NewResolver(root, config.FSConfig{}, nil, nil, nil, OverlayOpaqueAll, nil); err != nil {
		t.Fatal(err)
	}
	if _, err := os.Stat(stale); !os.IsNotExist(err) {
		t.Fatalf("stale span cache should be removed at startup, stat: %v", err)
	}
}
