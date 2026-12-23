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

package fs

import (
	"context"
	"errors"
	"io"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/containerd/containerd/v2/pkg/reference"
	"github.com/opencontainers/go-digest"
	ocispec "github.com/opencontainers/image-spec/specs-go/v1"
	"oras.land/oras-go/v2/content/memory"
)

// closeRecorder is a body that records how many times Close was called.
type closeRecorder struct {
	io.Reader
	closed int
}

func (c *closeRecorder) Close() error {
	c.closed++
	return nil
}

type failingBody struct{}

func (failingBody) Read([]byte) (int, error) { return 0, errors.New("connection reset") }

// fixedBodyStore is a remote store whose Fetch returns body.
type fixedBodyStore struct {
	resolverStorage
	body io.ReadCloser
}

func (s *fixedBodyStore) Fetch(context.Context, ocispec.Descriptor) (io.ReadCloser, error) {
	return s.body, nil
}

func TestOneRequestFetchWriteClosesBody(t *testing.T) {
	layer := "layer bytes"
	desc := ocispec.Descriptor{Digest: digest.FromString(layer), Size: int64(len(layer))}
	tests := []struct {
		name string
		body io.Reader
		// closeFile closes the temp file first, so that writing to it fails.
		closeFile bool
		wantErr   bool
	}{
		{name: "success", body: strings.NewReader(layer)},
		{name: "read error", body: failingBody{}, wantErr: true},
		{name: "write error", body: strings.NewReader(layer), closeFile: true, wantErr: true},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			body := &closeRecorder{Reader: tc.body}
			job, _ := newRangeTestJob(t, desc)
			refspec, err := reference.Parse("example.com/repo:tag")
			if err != nil {
				t.Fatal(err)
			}
			store := &fixedBodyStore{resolverStorage: newFakeRemoteStore(nil), body: body}
			fetcher, err := newParallelArtifactFetcher(refspec, &fakeLocalStore{Store: memory.New()}, store,
				job, 0, newAsyncVerifier(desc.Digest.Verifier()))
			if err != nil {
				t.Fatal(err)
			}
			file, err := os.Create(filepath.Join(t.TempDir(), "layer"))
			if err != nil {
				t.Fatal(err)
			}
			if tc.closeFile {
				file.Close()
			} else {
				defer file.Close()
			}
			err = fetcher.oneRequestFetchWrite(context.Background(), desc, file)
			if (err != nil) != tc.wantErr {
				t.Fatalf("oneRequestFetchWrite() error = %v, wantErr %v", err, tc.wantErr)
			}
			if body.closed != 1 {
				t.Fatalf("body closed %d times, want 1", body.closed)
			}
		})
	}
}
