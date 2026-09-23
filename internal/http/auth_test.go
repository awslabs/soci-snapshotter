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

package http

import (
	"cmp"
	"context"
	"encoding/base64"
	"errors"
	"fmt"
	"net/http"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"github.com/containerd/errdefs"
	rhttp "github.com/hashicorp/go-retryablehttp"
)

type authRoundTripper struct {
	reqCount         *reqCounter
	expectedUsername string
	expectedPassword string
}

func (arc authRoundTripper) RoundTrip(req *http.Request) (*http.Response, error) {
	arc.reqCount.increment()
	if arc.reqCount.count == 2 {
		user, pass, ok := req.BasicAuth()
		if !ok {
			return nil, fmt.Errorf("missing auth header")
		}
		if user != arc.expectedUsername {
			return nil, fmt.Errorf("unexpected username; expected: %s, got: %s", arc.expectedUsername, user)
		}
		if pass != arc.expectedPassword {
			return nil, fmt.Errorf("unexpected password; expected: %s, got: %s", arc.expectedPassword, pass)
		}
		return &http.Response{
			StatusCode: http.StatusOK,
		}, nil
	}
	return &http.Response{
		StatusCode: http.StatusUnauthorized,
	}, nil
}

type basicAuthHandler struct {
	username     string
	password     string
	encodedBasic string
}

func (m *basicAuthHandler) HandleChallenge(ctx context.Context, resp *http.Response) error {
	// Simulate fetch and cache creds
	auth, _ := base64.StdEncoding.DecodeString(m.encodedBasic)
	s := strings.Split(string(auth), ":")
	m.username = s[0]
	m.password = s[1]
	return nil
}
func (m *basicAuthHandler) AuthorizeRequest(ctx context.Context, req *http.Request) (*http.Request, error) {
	if m.username != "" && m.password != "" {
		req.SetBasicAuth(m.username, m.password)
	}
	return req, nil
}

func TestAuthHandler(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	username := "testuser"
	password := "testpassword"
	baseEncodedAuth := base64.StdEncoding.EncodeToString([]byte(fmt.Sprintf("%s:%s", username, password)))
	rc := rhttp.NewClient()
	rc.RetryMax = 0
	rc.HTTPClient.Transport = authRoundTripper{reqCount: &reqCounter{}, expectedUsername: username, expectedPassword: password}
	ac, _ := NewAuthClient(&basicAuthHandler{encodedBasic: baseEncodedAuth}, WithRetryableClient(rc))

	req, _ := http.NewRequestWithContext(ctx, "GET", "exampleurl", nil)
	_, err := ac.Do(req)
	if err != nil {
		t.Fatal(err)
	}
}

type policyAuthHandler struct {
	authCount int
}

func (m *policyAuthHandler) HandleChallenge(ctx context.Context, resp *http.Response) error {
	m.authCount = m.authCount + 1
	return nil
}
func (m *policyAuthHandler) AuthorizeRequest(ctx context.Context, req *http.Request) (*http.Request, error) {
	return req, nil
}

type statusRoundTripper struct {
	reqCount      int
	initialStatus int
}

func (srt statusRoundTripper) RoundTrip(req *http.Request) (*http.Response, error) {
	srt.reqCount = srt.reqCount + 1
	if srt.reqCount == 2 {
		return &http.Response{
			StatusCode: http.StatusOK,
		}, nil
	}
	return &http.Response{
		StatusCode: srt.initialStatus,
	}, nil
}

func TestCustomAuthPolicy(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	rc := rhttp.NewClient()
	rc.RetryMax = 0
	rc.HTTPClient.Transport = statusRoundTripper{initialStatus: http.StatusForbidden}

	// Only attempt authentication on 403
	expectedAuthCount := 1
	customAuthPolicy := func(res *http.Response) bool {
		return res.StatusCode == http.StatusForbidden
	}
	authHandler := &policyAuthHandler{}
	ac, _ := NewAuthClient(authHandler, WithAuthPolicy(customAuthPolicy), WithRetryableClient(rc))
	req, _ := http.NewRequestWithContext(ctx, "GET", "exampleurl", nil)
	_, err := ac.Do(req)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if authHandler.authCount != expectedAuthCount {
		t.Fatalf("unexpected auth attempt; expected: %v, got: %v", expectedAuthCount, authHandler.authCount)
	}
}

type headerRoundTripper struct {
	expectedHeaders http.Header
}

func (hrt headerRoundTripper) RoundTrip(req *http.Request) (*http.Response, error) {
	reqHeader := req.Header
	if len(hrt.expectedHeaders) != len(reqHeader) {
		return nil, fmt.Errorf("unequal header length; expected: %v, got: %v", len(hrt.expectedHeaders), len(reqHeader))
	}
	for key := range hrt.expectedHeaders {
		expectedValue := hrt.expectedHeaders.Get(key)
		reqValue := reqHeader.Get(key)
		if reqValue == "" {
			return nil, fmt.Errorf("request header missing key: %s", key)
		}
		if reqValue != expectedValue {
			return nil, fmt.Errorf("unequal value for key: %s; expected: %s, got: %s", key, expectedValue, reqValue)
		}
	}
	return &http.Response{
		StatusCode: http.StatusOK,
	}, nil

}

func TestCustomAuthHeaders(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	customHeader := http.Header{}
	customHeader.Set("User-Agent", "test")
	customHeader.Set("Accept", "text/html")
	ac := SimpleMockAuthClient(&headerRoundTripper{expectedHeaders: customHeader}, customHeader)
	req, _ := http.NewRequestWithContext(ctx, "GET", "exampleurl", nil)
	_, err := ac.Do(req)
	if err != nil {
		t.Fatal(err)
	}
}

type reqCounter struct {
	count int
}

func (rc *reqCounter) increment() {
	rc.count++
}

type emptyAuthHandler struct{}

func (m *emptyAuthHandler) HandleChallenge(ctx context.Context, resp *http.Response) error {
	return nil
}
func (m *emptyAuthHandler) AuthorizeRequest(ctx context.Context, req *http.Request) (*http.Request, error) {
	return req, nil
}

func SimpleMockAuthClient(tr http.RoundTripper, header http.Header) *AuthClient {
	rc := rhttp.NewClient()
	rc.RetryMax = 0
	rc.HTTPClient.Transport = tr
	ac, _ := NewAuthClient(&emptyAuthHandler{}, WithRetryableClient(rc), WithHeader(header))
	return ac
}

// redirectRoundTripper simulates a server that redirects requests.
// On the first request it returns a response whose Request.URL differs
// from the original (simulating a followed redirect). On subsequent
// requests it records the incoming request for inspection.
type redirectRoundTripper struct {
	callCount   int
	redirectURL string
	lastRequest *http.Request
}

func (rt *redirectRoundTripper) RoundTrip(req *http.Request) (*http.Response, error) {
	rt.callCount++
	rt.lastRequest = req

	// Simulate that the HTTP client followed a redirect:
	// resp.Request.URL is the final URL after redirect.
	finalURL, _ := http.NewRequest(req.Method, rt.redirectURL, nil)
	return &http.Response{
		StatusCode: http.StatusOK,
		Request:    finalURL,
	}, nil
}

func TestRedirectCacheSetsRefererHeader(t *testing.T) {
	originalURL := "http://registry.example.com/v2/repo/blobs/sha256:abc123"
	redirectTarget := "http://storage.example.com/blob?sig=xyz"

	rt := &redirectRoundTripper{redirectURL: redirectTarget}
	rc := rhttp.NewClient()
	rc.RetryMax = 0
	rc.HTTPClient.Transport = rt

	ac, err := NewAuthClient(&emptyAuthHandler{}, WithRetryableClient(rc))
	if err != nil {
		t.Fatal(err)
	}
	ac.CacheRedirects(true)

	ctx := context.Background()

	// First request: populates the redirect cache
	req1, _ := http.NewRequestWithContext(ctx, "GET", originalURL, nil)
	_, err = ac.Do(req1)
	if err != nil {
		t.Fatalf("first request failed: %v", err)
	}

	// Second request: should hit the cache and set Referer
	req2, _ := http.NewRequestWithContext(ctx, "GET", originalURL, nil)
	_, err = ac.Do(req2)
	if err != nil {
		t.Fatalf("second request failed: %v", err)
	}

	// Verify the second request was sent to the redirect target
	if rt.lastRequest.URL.String() != redirectTarget {
		t.Fatalf("expected request URL %q, got %q", redirectTarget, rt.lastRequest.URL.String())
	}

	// Verify the Referer header is set to the original URL
	referer := rt.lastRequest.Header.Get("Referer")
	if referer != originalURL {
		t.Fatalf("expected Referer header %q, got %q", originalURL, referer)
	}
}

type allowlistCaptureRoundTripper struct{ got http.Header }

func (c *allowlistCaptureRoundTripper) RoundTrip(req *http.Request) (*http.Response, error) {
	c.got = req.Header.Clone()
	return &http.Response{StatusCode: http.StatusOK, Body: http.NoBody, Request: req}, nil
}

func TestCustomHeadersAllowlistAtSink(t *testing.T) {
	rc := rhttp.NewClient()
	rc.RetryMax = 0
	rt := &allowlistCaptureRoundTripper{}
	rc.HTTPClient.Transport = rt
	ac, err := NewAuthClient(&emptyAuthHandler{},
		WithRetryableClient(rc), WithHeader(http.Header{}),
		WithAllowedHeaders([]string{"x-request-id"}),
	)
	if err != nil {
		t.Fatal(err)
	}
	// Clones used for blob and mirror requests must retain the allowlist.
	ac = ac.CloneWithNewClient(rc)
	custom := http.Header{}
	custom.Set("x-request-id", "caller-123")
	custom.Set("x-injected", "evil")
	ctx := WithCustomHeaders(context.Background(), custom)
	req, _ := http.NewRequestWithContext(ctx, "GET", "http://example/blob", nil)
	if _, err := ac.Do(req); err != nil {
		t.Fatal(err)
	}
	if got := rt.got.Get("x-request-id"); got != "caller-123" {
		t.Fatalf("allowlisted header dropped: got %q", got)
	}
	if got := rt.got.Get("x-injected"); got != "" {
		t.Fatalf("non-allowlisted header must be dropped at the sink: got %q", got)
	}
}

func TestCustomHeadersDeniedWithoutAllowlist(t *testing.T) {
	rc := rhttp.NewClient()
	rc.RetryMax = 0
	rt := &allowlistCaptureRoundTripper{}
	rc.HTTPClient.Transport = rt
	ac, err := NewAuthClient(&emptyAuthHandler{},
		WithRetryableClient(rc), WithHeader(http.Header{}),
	)
	if err != nil {
		t.Fatal(err)
	}
	custom := http.Header{}
	custom.Set("x-request-id", "caller-123")
	ctx := WithCustomHeaders(context.Background(), custom)
	req, _ := http.NewRequestWithContext(ctx, "GET", "http://example/blob", nil)
	if _, err := ac.Do(req); err != nil {
		t.Fatal(err)
	}
	if got := rt.got.Get("x-request-id"); got != "" {
		t.Fatalf("custom header must be dropped when no allowlist is configured: got %q", got)
	}
}

// hostAuthHandler authorizes requests to the hosts that challenged it, like
// containerd's docker authorizer.
type hostAuthHandler struct {
	hosts     sync.Map
	authorize func(ctx context.Context, req *http.Request) error // optional
}

func (h *hostAuthHandler) HandleChallenge(_ context.Context, resp *http.Response) error {
	if resp.Header.Get("Www-Authenticate") == "" {
		return errdefs.ErrNotImplemented
	}
	h.hosts.Store(resp.Request.URL.Host, true)
	return nil
}

func (h *hostAuthHandler) AuthorizeRequest(ctx context.Context, req *http.Request) (*http.Request, error) {
	if h.authorize != nil {
		if err := h.authorize(ctx, req); err != nil {
			return nil, err
		}
	}
	if _, ok := h.hosts.Load(req.URL.Host); ok {
		req.SetBasicAuth("user", "pass")
	}
	return req, nil
}

// redirectChain fakes a registry that redirects to a proxy requiring basic
// auth, which redirects to storage.
type redirectChain struct {
	registryAuth  bool // the registry requires basic auth too
	storageStatus int  // defaults to 200

	registryRequests  atomic.Int32
	storageAuthorized atomic.Bool
}

func (c *redirectChain) RoundTrip(req *http.Request) (*http.Response, error) {
	respond := func(status int, header http.Header) (*http.Response, error) {
		return &http.Response{StatusCode: status, Header: header, Body: http.NoBody, Request: req}, nil
	}
	challenge := http.Header{"Www-Authenticate": {"Basic"}}
	_, _, authorized := req.BasicAuth()
	switch req.URL.Host {
	case "registry.test":
		c.registryRequests.Add(1)
		if c.registryAuth && !authorized {
			return respond(http.StatusUnauthorized, challenge)
		}
		return respond(http.StatusTemporaryRedirect, http.Header{"Location": {"https://proxy.test/blob"}})
	case "proxy.test":
		if !authorized {
			return respond(http.StatusUnauthorized, challenge)
		}
		return respond(http.StatusTemporaryRedirect, http.Header{"Location": {"https://storage.test/blob"}})
	default:
		c.storageAuthorized.Store(authorized)
		return respond(cmp.Or(c.storageStatus, http.StatusOK), nil)
	}
}

type roundTripFunc func(*http.Request) (*http.Response, error)

func (f roundTripFunc) RoundTrip(req *http.Request) (*http.Response, error) {
	return f(req)
}

func newTestRetryableClient(rt http.RoundTripper) *rhttp.Client {
	rc := rhttp.NewClient()
	rc.Logger = nil
	rc.RetryMax = 0
	rc.HTTPClient.Transport = rt
	return rc
}

func getFromRegistry(ctx context.Context, rc *rhttp.Client, handler AuthHandler) (*http.Response, error) {
	ac, err := NewAuthClient(handler, WithRetryableClient(rc))
	if err != nil {
		return nil, err
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, "https://registry.test/blob", nil)
	if err != nil {
		return nil, err
	}
	return ac.Do(req)
}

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
			chain := &redirectChain{registryAuth: tc.registryAuth}
			rc := newTestRetryableClient(chain)
			resp, err := getFromRegistry(t.Context(), rc, &hostAuthHandler{})
			if err != nil {
				t.Fatal(err)
			}
			if resp.StatusCode != http.StatusOK {
				t.Fatalf("expected status 200, got %d", resp.StatusCode)
			}
			if chain.storageAuthorized.Load() {
				t.Fatal("credentials were sent to storage")
			}
			if rc.HTTPClient.CheckRedirect != nil {
				t.Fatal("the retryable client was modified")
			}
		})
	}
}

func TestHostIsChallengedOnce(t *testing.T) {
	var requests int
	rc := newTestRetryableClient(roundTripFunc(func(req *http.Request) (*http.Response, error) {
		requests++
		return &http.Response{
			StatusCode: http.StatusUnauthorized,
			Header:     http.Header{"Www-Authenticate": {"Basic"}},
			Body:       http.NoBody,
			Request:    req,
		}, nil
	}))
	resp, err := getFromRegistry(t.Context(), rc, &hostAuthHandler{})
	if err != nil {
		t.Fatal(err)
	}
	if resp.StatusCode != http.StatusUnauthorized || requests != 2 {
		t.Fatalf("expected status 401 after 2 requests, got %d after %d", resp.StatusCode, requests)
	}
}

func TestUnanswerableRedirectChallengeReturnsResponse(t *testing.T) {
	rc := newTestRetryableClient(&redirectChain{registryAuth: true, storageStatus: http.StatusUnauthorized})
	resp, err := getFromRegistry(t.Context(), rc, &hostAuthHandler{})
	if err != nil {
		t.Fatal(err)
	}
	if resp.StatusCode != http.StatusUnauthorized || resp.Request.URL.Host != "storage.test" {
		t.Fatalf("expected status 401 from storage.test, got %d from %s", resp.StatusCode, resp.Request.URL.Host)
	}
}

func TestRedirectAuthorizationFailureIsNotRetried(t *testing.T) {
	chain := &redirectChain{}
	rc := newTestRetryableClient(chain)
	rc.RetryMax = 3
	rc.RetryWaitMin, rc.RetryWaitMax = time.Millisecond, time.Millisecond
	errRejected := errors.New("rejected")
	_, err := getFromRegistry(t.Context(), rc, &hostAuthHandler{
		authorize: func(_ context.Context, req *http.Request) error {
			if req.URL.Host == "proxy.test" {
				return errRejected
			}
			return nil
		},
	})
	if !errors.Is(err, ErrFailedToAuthorizeRequest) || !errors.Is(err, errRejected) {
		t.Fatalf("expected ErrFailedToAuthorizeRequest wrapping the handler error, got %v", err)
	}
	if n := chain.registryRequests.Load(); n != 1 {
		t.Fatalf("expected 1 request, got %d", n)
	}
}

// Every hop, including those of re-sent requests, must be authorized with
// the context of the caller, which carries the token scope.
func TestRedirectIsAuthorizedWithCallerContext(t *testing.T) {
	type scopeKey struct{}
	var unscoped atomic.Int32
	handler := &hostAuthHandler{
		authorize: func(ctx context.Context, _ *http.Request) error {
			if ctx.Value(scopeKey{}) == nil {
				unscoped.Add(1)
			}
			return nil
		},
	}
	ctx := context.WithValue(t.Context(), scopeKey{}, "repository:repo:pull")
	resp, err := getFromRegistry(ctx, newTestRetryableClient(&redirectChain{registryAuth: true}), handler)
	if err != nil {
		t.Fatal(err)
	}
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("expected status 200, got %d", resp.StatusCode)
	}
	if n := unscoped.Load(); n != 0 {
		t.Fatalf("%d hops were authorized without the context of the caller", n)
	}
}
