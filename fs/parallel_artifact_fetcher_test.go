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
	"errors"
	"io"
	"os"
	"strings"
	"testing"
)

// closeRecorder is a body that records whether Close was called.
type closeRecorder struct {
	io.Reader
	closed int
}

func (c *closeRecorder) Close() error {
	c.closed++
	return nil
}

type errReader struct{}

func (errReader) Read([]byte) (int, error) { return 0, errors.New("connection reset") }

func TestWriteToEntireFileClosesBody(t *testing.T) {
	tests := []struct {
		name    string
		body    io.Reader
		file    func(t *testing.T) *os.File
		wantErr bool
	}{
		{
			name: "success",
			body: strings.NewReader("layer bytes"),
			file: func(t *testing.T) *os.File {
				f, err := os.CreateTemp(t.TempDir(), "ingest")
				if err != nil {
					t.Fatal(err)
				}
				t.Cleanup(func() { f.Close() })
				return f
			},
		},
		{
			name: "read error",
			body: errReader{},
			file: func(t *testing.T) *os.File {
				f, err := os.CreateTemp(t.TempDir(), "ingest")
				if err != nil {
					t.Fatal(err)
				}
				t.Cleanup(func() { f.Close() })
				return f
			},
			wantErr: true,
		},
		{
			name: "write error",
			body: strings.NewReader("layer bytes"),
			file: func(t *testing.T) *os.File {
				f, err := os.CreateTemp(t.TempDir(), "ingest")
				if err != nil {
					t.Fatal(err)
				}
				f.Close() // writes to a closed file fail
				return f
			},
			wantErr: true,
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			body := &closeRecorder{Reader: tc.body}
			err := writeToEntireFile(tc.file(t), body)
			if (err != nil) != tc.wantErr {
				t.Fatalf("writeToEntireFile() error = %v, wantErr %v", err, tc.wantErr)
			}
			if body.closed != 1 {
				t.Fatalf("body closed %d times, want 1", body.closed)
			}
		})
	}
}

func TestWriteToFileRangeLeavesBodyToCaller(t *testing.T) {
	// writeToFileRange does not close its body; multiRequestFetchWrite closes
	// it on every path. This documents that contract.
	f, err := os.CreateTemp(t.TempDir(), "ingest")
	if err != nil {
		t.Fatal(err)
	}
	defer f.Close()
	body := &closeRecorder{Reader: strings.NewReader("0123456789")}
	if err := writeToFileRange(f, body, 0, 9); err != nil {
		t.Fatal(err)
	}
	if body.closed != 0 {
		t.Fatalf("writeToFileRange closed the body %d times, want 0", body.closed)
	}
}
