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

package resolver

import (
	"bytes"
	"context"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"github.com/awslabs/soci-snapshotter/config"
	"github.com/containerd/containerd/v2/core/remotes/docker"
)

const (
	// mockURL is a fake URL modeling soci-snapshotter fetching content from S3.
	mockURL = "https://s3.us-east-1.amazonaws.com/981ebdad55863b3631dce86a228a3ea230dc87673a06a7d216b1275d4dd707c9/12d7153d7eee2fd595a25e5378384f1ae4b6a1658298a54c5bd3f951ec50b7cb"

	// mockQuery is a fake HTTP query with sensitive information which should be redacted.
	mockQuery = "?username=admin&password=admin"

	// redactedQuery is the expected result of redacting mockQuery.
	// The query values will be sorted by key as a side-effect of encoding the URL query string back into the URL.
	// See https://pkg.go.dev/net/url#Values.Encode
	redactedQuery = "?password=redacted&username=redacted"
)

func TestHandleHTTPErrorRedactsHTTPQueries(t *testing.T) {
	createHTTPResponse := func(path string, query string) *http.Response {
		url, err := url.Parse(path + query)
		if err != nil {
			panic(err)
		}
		return &http.Response{
			Body: &mockBody{},
			Request: &http.Request{
				Method: "GET",
				URL:    url,
			},
		}
	}

	testcases := []struct {
		Name        string
		Description string
		Response    *http.Response
		Err         error
		Attempts    int
		Assert      func(*testing.T, *http.Response, error)
	}{
		{
			Name:        "NilResponseOrError",
			Description: "Handler should gracefully handle a nil response or error",
			Response:    nil,
			Err:         nil,
			Attempts:    10,
			Assert: func(t *testing.T, response *http.Response, err error) {
				if response != nil {
					t.Fatalf("Expected nil response, got '%v'", response)
				}

				const expected = "unknown \"unknown\": giving up request after 10 attempt(s)"
				if strings.Compare(expected, err.Error()) != 0 {
					t.Fatalf("Expected '%s', got '%s'", expected, err.Error())
				}
			},
		},
		{
			Name:        "RedactURLInResponse",
			Description: "Handler should redact HTTP queries in response",
			Response:    createHTTPResponse(mockURL, mockQuery),
			Err:         errors.New("connect: connection refused"),
			Attempts:    10,
			Assert: func(t *testing.T, response *http.Response, err error) {
				if response != nil {
					t.Fatalf("Expected nil response, got '%v'", response)
				}

				const expected = "GET \"" + mockURL + redactedQuery + "\": giving up request after 10 attempt(s): connect: connection refused"
				if strings.Compare(expected, err.Error()) != 0 {
					t.Fatalf("Expected '%s', got '%s'", expected, err.Error())
				}
			},
		},
		{
			Name:        "RedactURLInError",
			Description: "Handler should redact HTTP queries in error",
			Response:    createHTTPResponse(mockURL, ""),
			Err: &url.Error{
				Op:  "GET",
				URL: mockURL + mockQuery,
				Err: errors.New("connect: connection refused"),
			},
			Attempts: 10,
			Assert: func(t *testing.T, response *http.Response, err error) {
				if response != nil {
					t.Fatalf("Expected nil response, got '%v'", response)
				}

				const expected = "GET \"" + mockURL + "\": giving up request after 10 attempt(s): GET \"" + mockURL + redactedQuery + "\": connect: connection refused"
				if strings.Compare(expected, err.Error()) != 0 {
					t.Fatalf("Expected '%s', got '%s'", expected, err.Error())
				}
			},
		},
	}

	for _, testcase := range testcases {
		t.Run(testcase.Name, func(t *testing.T) {
			response, err := handleHTTPError(testcase.Response, testcase.Err, testcase.Attempts)
			testcase.Assert(t, response, err)
		})
	}
}

func TestHandleHTTPErrorReadsAndClosesResponseBody(t *testing.T) {
	body := &mockBody{}
	response := &http.Response{
		Body: body,
	}
	err := errors.New("connect: connection refused")

	_, _ = handleHTTPError(response, err, 0)

	if !body.WasRead {
		t.Fatalf("The response body was not read by handler")
	}

	if !body.Closed {
		t.Fatalf("The response body was not closed by handler")
	}
}

type mockBody struct {
	Closed  bool
	WasRead bool
}

func (b *mockBody) Read(_ []byte) (int, error) {
	b.WasRead = true
	return 0, io.EOF
}

func (b *mockBody) Close() error {
	b.Closed = true
	return nil
}

func TestAuthentication(t *testing.T) {
	ecrForbiddenResponse, _ := docker.Errors([]error{docker.ErrorCodeDenied.WithMessage(ecrTokenExpiredResponseMessage)}).MarshalJSON()
	normalForbiddenResponse, _ := docker.Errors([]error{docker.ErrorCodeDenied}).MarshalJSON()
	unauthorizedResponse, _ := docker.Errors([]error{docker.ErrorCodeUnauthorized}).MarshalJSON()
	testCases := []struct {
		name               string
		performAuth        bool
		response           *http.Response
		expectedAuthHeader string
	}{
		{
			name:        "Authenticate on 403 with token expiry.",
			performAuth: true,
			response: &http.Response{
				StatusCode: http.StatusForbidden,
				Body:       io.NopCloser(bytes.NewReader(ecrForbiddenResponse)),
			},
			expectedAuthHeader: "Basic realm=\"\",service=\"ecr.amazonaws.com\"",
		},
		{
			name:        "Do not authenticate on 403 without token expiry.",
			performAuth: false,
			response: &http.Response{
				StatusCode: http.StatusForbidden,
				Body:       io.NopCloser(bytes.NewReader(normalForbiddenResponse)),
			},
		},
		{
			name:        "Authenticate on 401.",
			performAuth: true,
			response: &http.Response{
				StatusCode: http.StatusUnauthorized,
				Body:       io.NopCloser(bytes.NewReader(unauthorizedResponse)),
			},
		},
		{
			name:        "Do not authenticate on 200.",
			performAuth: false,
			response: &http.Response{
				StatusCode: http.StatusOK,
				Body:       io.NopCloser(bytes.NewReader([]byte("data"))),
			},
		},
	}
	for _, tc := range testCases {
		shouldPerformAuthentication := shouldAuthenticate(tc.response)
		if tc.performAuth != shouldPerformAuthentication {
			t.Fatalf("failed test case: %s: expected auth: %v; got auth: %v",
				tc.name, tc.performAuth, shouldPerformAuthentication)
		}

		if tc.expectedAuthHeader != "" {
			authHeader, exists := tc.response.Header["Www-Authenticate"]
			if !exists {
				t.Fatalf("failed test case: %s: expected Www-Authenticate header: %s; got nothing",
					tc.name, tc.expectedAuthHeader)
			}
			if authHeader[0] != tc.expectedAuthHeader {
				t.Fatalf("failed test case: %s: expected Www-Authenticate header: %s; got %s",
					tc.name, tc.expectedAuthHeader, authHeader[0])
			}
		}

	}
}

// TestCrossHostRedirectIsAuthorized verifies that a registry which redirects
// to a proxy on another host requiring basic auth, which in turn redirects to
// storage, can be pulled from, and that storage receives no credentials.
func TestCrossHostRedirectIsAuthorized(t *testing.T) {
	testCases := []struct {
		name         string
		registryAuth bool
	}{
		{name: "only the redirected host requires auth", registryAuth: false},
		{name: "the registry requires auth too", registryAuth: true},
	}
	for _, tc := range testCases {
		t.Run(tc.name, func(t *testing.T) {
			serve := func(handler http.HandlerFunc) string {
				server := httptest.NewServer(handler)
				t.Cleanup(server.Close)
				return server.URL
			}
			authorized := func(w http.ResponseWriter, req *http.Request) bool {
				if _, _, ok := req.BasicAuth(); ok {
					return true
				}
				w.Header().Set("WWW-Authenticate", `Basic realm="test"`)
				w.WriteHeader(http.StatusUnauthorized)
				return false
			}
			var storageAuthorized atomic.Bool
			storage := serve(func(w http.ResponseWriter, req *http.Request) {
				if req.Header.Get("Authorization") != "" {
					storageAuthorized.Store(true)
				}
			})
			proxy := serve(func(w http.ResponseWriter, req *http.Request) {
				if authorized(w, req) {
					http.Redirect(w, req, storage, http.StatusTemporaryRedirect)
				}
			})
			registry := serve(func(w http.ResponseWriter, req *http.Request) {
				if !tc.registryAuth || authorized(w, req) {
					http.Redirect(w, req, proxy, http.StatusTemporaryRedirect)
				}
			})
			// The servers all listen on 127.0.0.1. Address the registry as
			// localhost so that the redirect to the proxy leaves its domain.
			registry = strings.Replace(registry, "127.0.0.1", "localhost", 1)

			credentials := func(host string) (string, string, error) {
				if strings.HasSuffix(registry, host) || strings.HasSuffix(proxy, host) {
					return "user", "secret", nil
				}
				return "", "", nil
			}
			retryClient := newRetryableClientFromConfig(config.RetryableHTTPClientConfig{})
			authClient, err := newAuthClient(retryClient, globalHeaders(), credentials, nil)
			if err != nil {
				t.Fatal(err)
			}
			// The second request finds every host already authorized.
			for range 2 {
				resp, err := authClient.StandardClient().Get(registry + "/v2/repo/blobs/sha256:abc")
				if err != nil {
					t.Fatal(err)
				}
				resp.Body.Close()
				if resp.StatusCode != http.StatusOK {
					t.Fatalf("expected status 200, got %d", resp.StatusCode)
				}
			}
			if storageAuthorized.Load() {
				t.Fatal("credentials were sent to storage")
			}
		})
	}
}

// blockingAuthorizer blocks the challenge of blockHost until it's released.
type blockingAuthorizer struct {
	docker.Authorizer
	blockHost        string
	blocked, release chan struct{}
	handled          chan string
}

func (a *blockingAuthorizer) AddResponses(_ context.Context, responses []*http.Response) error {
	host := responses[len(responses)-1].Request.URL.Host
	if host == a.blockHost {
		close(a.blocked)
		<-a.release
	}
	a.handled <- host
	return nil
}

// TestChallengesAreDeduplicatedPerHost verifies that the challenge of a host
// isn't mistaken for a duplicate of another host's challenge in flight.
func TestChallengesAreDeduplicatedPerHost(t *testing.T) {
	challenge := func(host string) *http.Response {
		return &http.Response{Request: &http.Request{URL: &url.URL{Host: host}}}
	}
	authorizer := &blockingAuthorizer{
		blockHost: "registry.test",
		blocked:   make(chan struct{}),
		release:   make(chan struct{}),
		handled:   make(chan string, 2),
	}
	handler := newDockerAuthHandler(authorizer)

	go handler.HandleChallenge(t.Context(), challenge("registry.test"))
	<-authorizer.blocked
	defer close(authorizer.release)

	ctx, cancel := context.WithTimeout(t.Context(), 5*time.Second)
	defer cancel()
	if err := handler.HandleChallenge(ctx, challenge("proxy.test")); err != nil {
		t.Fatal(err)
	}
	if host := <-authorizer.handled; host != "proxy.test" {
		t.Fatalf("expected the challenge of proxy.test to be handled, got %q", host)
	}
}
