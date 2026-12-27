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

package layer

import (
	"os"
	"path/filepath"
	"testing"

	"github.com/awslabs/soci-snapshotter/config"
	spanmanager "github.com/awslabs/soci-snapshotter/fs/span-manager"
)

func TestNewResolverRemovesStaleSpanCaches(t *testing.T) {
	root := t.TempDir()
	stale := filepath.Join(root, spanmanager.CacheDirName, "123456")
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
