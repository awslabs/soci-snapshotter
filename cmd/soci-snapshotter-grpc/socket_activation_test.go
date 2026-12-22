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

package main

import (
	"bytes"
	"context"
	"io"
	"net"
	"net/http"
	"os"
	"os/exec"
	"strconv"
	"sync"
	"testing"
	"time"

	"github.com/awslabs/soci-snapshotter/config"
	"google.golang.org/grpc"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/credentials/insecure"
	"google.golang.org/grpc/status"
	"google.golang.org/protobuf/types/known/emptypb"
)

func TestActivatedMetricsAndGRPC(t *testing.T) {
	if os.Getenv("SOCI_TEST_ACTIVATION") == "1" {
		os.Setenv("LISTEN_PID", strconv.Itoa(os.Getpid()))
		_, err := serve(context.Background(), grpc.NewServer(), "fd://0", nil, config.Config{MetricsAddress: "fd://1", MetricsNetwork: "tcp"})
		if err != nil {
			t.Fatalf("serve activated sockets: %v", err)
		}
		return
	}

	var files []*os.File
	var addresses []string
	for i := 0; i < 2; i++ {
		l, err := net.Listen("tcp", "127.0.0.1:0")
		if err != nil {
			t.Fatal(err)
		}
		addresses = append(addresses, l.Addr().String())
		f, err := l.(*net.TCPListener).File()
		l.Close()
		if err != nil {
			t.Fatal(err)
		}
		files = append(files, f)
		defer f.Close()
	}
	cmd := exec.Command(os.Args[0], "-test.run=^TestActivatedMetricsAndGRPC$")
	cmd.Env = append(os.Environ(), "SOCI_TEST_ACTIVATION=1", "LISTEN_FDS=2")
	cmd.ExtraFiles = files
	var output syncBuffer
	cmd.Stdout, cmd.Stderr = &output, &output
	if err := cmd.Start(); err != nil {
		t.Fatal(err)
	}
	done := make(chan error, 1)
	go func() { done <- cmd.Wait() }()
	defer func() { cmd.Process.Kill(); <-done }()

	client := &http.Client{Timeout: 200 * time.Millisecond}
	deadline := time.Now().Add(10 * time.Second)
	for {
		resp, err := client.Get("http://" + addresses[1] + "/metrics")
		if err == nil {
			io.Copy(io.Discard, resp.Body)
			resp.Body.Close()
			if resp.StatusCode != http.StatusOK {
				t.Fatalf("metrics status: %s", resp.Status)
			}
			break
		}
		if time.Now().After(deadline) {
			t.Fatalf("activated metrics unavailable: %v; child output: %s", err, output.String())
		}
		time.Sleep(100 * time.Millisecond)
	}
	conn, err := grpc.NewClient("passthrough:///"+addresses[0], grpc.WithTransportCredentials(insecure.NewCredentials()))
	if err != nil {
		t.Fatal(err)
	}
	defer conn.Close()
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()
	if err := conn.Invoke(ctx, "/test.Service/Method", &emptypb.Empty{}, &emptypb.Empty{}); status.Code(err) != codes.Unimplemented {
		t.Fatalf("activated gRPC unavailable: %v", err)
	}
}

// syncBuffer permits reading the child's output while it is still running.
type syncBuffer struct {
	mu sync.Mutex
	b  bytes.Buffer
}

func (b *syncBuffer) Write(p []byte) (int, error) {
	b.mu.Lock()
	defer b.mu.Unlock()
	return b.b.Write(p)
}
func (b *syncBuffer) String() string { b.mu.Lock(); defer b.mu.Unlock(); return b.b.String() }

func TestActivatedSocketSelection(t *testing.T) {
	for _, tc := range []struct {
		name         string
		index        string
		allowDefault bool
		count        int
		wantError    bool
	}{
		{name: "legacy single socket", index: "", allowDefault: true, count: 1},
		{name: "legacy ambiguous sockets", index: "", allowDefault: true, count: 2, wantError: true},
		{name: "metrics requires index", index: "", count: 1, wantError: true},
		{name: "negative index", index: "-1", count: 1, wantError: true},
		{name: "out of range", index: "1", count: 1, wantError: true},
		{name: "non-numeric index", index: "abc", count: 1, wantError: true},
		{name: "missing socket", index: "0", count: 0, wantError: true},
	} {
		t.Run(tc.name, func(t *testing.T) {
			listeners := make([]net.Listener, tc.count)
			for i := range listeners {
				l, err := net.Listen("tcp", "127.0.0.1:0")
				if err != nil {
					t.Fatal(err)
				}
				listeners[i] = l
				defer l.Close()
			}
			l, err := listenFd(context.Background(), tc.index, listeners, tc.allowDefault)
			if (err != nil) != tc.wantError {
				t.Fatalf("listener=%v error=%v", l, err)
			}
			if err == nil {
				if l == nil {
					t.Fatal("expected a listener")
				}
				if _, err := listenFd(context.Background(), "0", listeners, false); err == nil {
					t.Fatal("a socket cannot be used for both endpoints")
				}
			}
		})
	}
}
