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

package spanmanager

import (
	"os"
	"path/filepath"

	"github.com/containerd/log"
)

// CacheDirName is the directory under the resolver root that holds one
// temporary directory per resolved layer for its span cache.
const CacheDirName = "spancache"

// RemoveStaleCaches removes every span cache directory left under dir.
// Each resolved layer gets a fresh temporary directory there and removes it
// when the layer is closed, so at startup nothing under dir belongs to a
// live layer: whatever is left was orphaned by a previous process that did
// not shut down cleanly, and would otherwise sit on disk until the root is
// wiped by hand.
//
// The cleanup is best-effort: errors are logged and never returned, so a
// directory that cannot be listed or removed does not stop the snapshotter
// from starting.
func RemoveStaleCaches(dir string) {
	entries, err := os.ReadDir(dir)
	if err != nil {
		if !os.IsNotExist(err) {
			log.L.WithField("dir", dir).WithError(err).Warn("failed to list stale span caches")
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
			log.L.WithField("path", path).WithError(err).Warn("failed to remove stale span cache")
			continue
		}
		removed++
	}
	if removed > 0 {
		log.L.WithFields(log.Fields{"dir": dir, "count": removed, "bytes": size}).Info("removed stale span caches")
	}
}
