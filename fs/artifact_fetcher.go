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
	"bytes"
	"context"
	"errors"
	"fmt"
	"io"
	"mime"
	"net/http"
	"net/url"
	"strconv"
	"strings"
	"time"

	commonmetrics "github.com/awslabs/soci-snapshotter/fs/metrics/common"
	sociremote "github.com/awslabs/soci-snapshotter/fs/remote"
	socihttp "github.com/awslabs/soci-snapshotter/internal/http"
	"github.com/awslabs/soci-snapshotter/soci"
	"github.com/awslabs/soci-snapshotter/soci/store"
	"github.com/awslabs/soci-snapshotter/util/ioutils"
	"github.com/containerd/containerd/v2/core/remotes/docker"
	ctdlabels "github.com/containerd/containerd/v2/pkg/labels"
	"github.com/containerd/containerd/v2/pkg/reference"
	"github.com/containerd/log"
	"github.com/opencontainers/go-digest"
	ocispec "github.com/opencontainers/image-spec/specs-go/v1"
	"golang.org/x/sync/errgroup"
	"oras.land/oras-go/v2/content"
	"oras.land/oras-go/v2/registry"
	"oras.land/oras-go/v2/registry/remote"
	"oras.land/oras-go/v2/registry/remote/errcode"
)

type Fetcher interface {
	// Fetch fetches the artifact identified by the descriptor. It first checks the local content store
	// and returns a `ReadCloser` from there. Otherwise it fetches from the remote, saves in the local content store
	// and then returns a `ReadCloser`.
	Fetch(ctx context.Context, desc ocispec.Descriptor) (io.ReadCloser, bool, error)
	// Store takes in a descriptor and io.Reader and stores it in the local store.
	Store(ctx context.Context, desc ocispec.Descriptor, reader io.Reader) error
}
type resolverStorage interface {
	content.Resolver
	content.Storage
}

// artifactFetcher is responsible for fetching and storing artifacts in the provided artifact store.
type artifactFetcher struct {
	remoteStore resolverStorage
	localStore  store.BasicStore
	refspec     reference.Spec
	// labels are set on content after it is stored in the local store.
	labels map[string]string
}

// This is a wrapper for the ORAS remote repository.
// We only need this to overwrite the Resolve call.
// By default ORAS will attempt to resolve manifests,
// so this allows us to resolve layers instead.
// However, ORAS uses a HEAD request to get layer info,
// which is not allowed in some repos, so we also
// add a manual retry with a GET call should we
// get a 401 or 403 error.
type orasBlobStore struct {
	*remote.Repository
	// refspec is the registry host and repository this store fetches from.
	refspec reference.Spec
}

func newRemoteBlobStore(refspec reference.Spec, client *http.Client, plainHTTP bool) (*orasBlobStore, error) {
	repo, err := newRemoteStore(refspec, client, plainHTTP)
	if err != nil {
		return nil, fmt.Errorf("cannot create remote store: %w", err)
	}
	return &orasBlobStore{Repository: repo, refspec: refspec}, nil
}

// Logic mostly taken from oras-go. Try to resolve with a HEAD, then a GET request.
// https://github.com/oras-project/oras-go/blob/d51a392ff5432a9090c64ffec6ca6a8690b55e18/registry/remote/repository.go#L944
func (r *orasBlobStore) Resolve(ctx context.Context, reference string) (ocispec.Descriptor, error) {
	ref, err := registry.ParseReference(reference)
	if err != nil {
		return ocispec.Descriptor{}, err
	}
	refDigest, err := ref.Digest()
	if err != nil {
		return ocispec.Descriptor{}, err
	}

	tr := &clientWrapper{r.Client}
	url := sociremote.CraftBlobURL(reference, ref, r.PlainHTTP)
	resp, err := sociremote.GetHeader(ctx, url, tr)
	if err != nil {
		return ocispec.Descriptor{}, err
	}

	// Construct the descriptor
	mediaType, _, _ := mime.ParseMediaType(resp.Header.Get("Content-Type"))
	if mediaType == "" {
		mediaType = "application/octet-stream"
	}

	size, err := sociremote.ParseSize(resp)
	if err != nil {
		return ocispec.Descriptor{}, err
	}

	return ocispec.Descriptor{
		MediaType: mediaType,
		Digest:    refDigest,
		Size:      size,
	}, nil
}

// We use our own Fetch function to ensure sensitive information gets redacted from any Fetch calls
func (r *orasBlobStore) Fetch(ctx context.Context, target ocispec.Descriptor) (io.ReadCloser, error) {
	rc, err := r.Repository.Fetch(ctx, target)
	if err != nil {
		return nil, cleanFetchErrors(err)
	}
	return rc, nil
}

// errRangeNotSupported is returned when the server answers a ranged GET with a
// 200 and the whole content instead of a 206 and the requested range.
var errRangeNotSupported = errors.New("server does not support ranged GET requests")

// GetContentWithRange gets the requested content in the byte range [lower, upper].
// The reply is accepted only if its status is 206, its Content-Range is the
// requested range and, when present, its Content-Length is the length of the
// requested range. Only the headers are checked here, a body that ends early is
// the caller's to handle.
// A 200 means the server ignored the Range header; the error then wraps
// errRangeNotSupported.
func GetContentWithRange(ctx context.Context, realURL string, rt http.RoundTripper, lower, upper int64) (*http.Response, error) {
	if lower < 0 || upper < lower {
		return nil, fmt.Errorf("illogical content range [%d, %d]", lower, upper)
	}

	req, err := http.NewRequestWithContext(ctx, http.MethodGet, realURL, nil)
	if err != nil {
		return nil, err
	}
	r := fmt.Sprintf("bytes=%d-%d", lower, upper)
	req.Header.Set(socihttp.HeaderRange, r)

	resp, err := rt.RoundTrip(req)
	if err != nil {
		return nil, err
	}

	switch resp.StatusCode {
	case http.StatusPartialContent:
		if err := checkRangeResponse(resp, lower, upper); err != nil {
			socihttp.Drain(resp.Body)
			return nil, fmt.Errorf("error getting range %s: %w", r, err)
		}
		return resp, nil
	case http.StatusOK:
		socihttp.Drain(resp.Body)
		return nil, fmt.Errorf("error getting range %s: status %d: %w", r, resp.StatusCode, errRangeNotSupported)
	default:
		socihttp.Drain(resp.Body)
		return nil, fmt.Errorf("error getting range %s: %w: %v", r, sociremote.ErrUnexpectedStatusCode, resp.Status)
	}
}

// checkRangeResponse checks the Content-Range and Content-Length headers of a
// 206 response against the requested range [lower, upper].
func checkRangeResponse(resp *http.Response, lower, upper int64) error {
	contentRange := resp.Header.Get("Content-Range")
	first, last, ok := parseContentRange(contentRange)
	if !ok || first != lower || last != upper {
		return fmt.Errorf("received Content-Range %q, requested bytes %d-%d", truncateHeader(contentRange), lower, upper)
	}
	// ContentLength is -1 when the response does not state it.
	if want := upper - lower + 1; resp.ContentLength >= 0 && resp.ContentLength != want {
		return fmt.Errorf("received Content-Length %d, requested %d bytes", resp.ContentLength, want)
	}
	return nil
}

// parseContentRange parses the first and last byte of a Content-Range header
// of the form "bytes first-last/size". first and last are the positions of the
// first and the last byte of the range, inclusive. size can be "*". When size is
// a number it must be greater than last, so a size of 0 is rejected. The unit is
// not case-sensitive.
func parseContentRange(h string) (first, last int64, ok bool) {
	unit, rest, found := strings.Cut(h, " ")
	if !found || !strings.EqualFold(unit, "bytes") {
		return 0, 0, false
	}
	span, total, found := strings.Cut(rest, "/")
	if !found {
		return 0, 0, false
	}
	a, b, found := strings.Cut(span, "-")
	if !found {
		return 0, 0, false
	}
	// ParseUint rejects signs. A bit size of 63 keeps the values in int64.
	f, err1 := strconv.ParseUint(a, 10, 63)
	l, err2 := strconv.ParseUint(b, 10, 63)
	if err1 != nil || err2 != nil || f > l {
		return 0, 0, false
	}
	if total != "*" {
		n, err := strconv.ParseUint(total, 10, 63)
		if err != nil || n <= l {
			return 0, 0, false
		}
	}
	return int64(f), int64(l), true
}

// maxHeaderInError limits how much of a header value from the server an error
// message repeats.
const maxHeaderInError = 100

func truncateHeader(h string) string {
	if len(h) > maxHeaderInError {
		return h[:maxHeaderInError] + "..."
	}
	return h
}

// FetchRange returns the response body of the range requested.
// This assumes the upstream repo supports ranged GET calls.
// If it does not, return an error.
// TODO: Unify this with the artifact fetching done in fs/remote/resolver.go
func (r *orasBlobStore) FetchRange(ctx context.Context, reference string, lower, upper int64) (io.ReadCloser, error) {
	ref, err := registry.ParseReference(reference)
	if err != nil {
		return nil, err
	}

	tr := &clientWrapper{r.Client}
	realURL := sociremote.CraftBlobURL(reference, ref, r.PlainHTTP)
	resp, err := GetContentWithRange(ctx, realURL, tr, lower, upper)
	if err != nil {
		return nil, cleanFetchErrors(err)
	}

	// Check if upstream allows for ranged GET requests
	if rangeUnit := resp.Header.Get("Accept-Ranges"); rangeUnit != "bytes" {
		resp.Body.Close()
		return nil, fmt.Errorf("upstream repo does not support ranged GET requests")
	}
	return resp.Body, nil
}

func cleanFetchErrors(err error) error {
	{
		var retErr *errcode.ErrorResponse
		var retErr1 *url.Error
		switch {
		// Redact URLs from ORAS errors, as they might have sensitive info cached
		case errors.As(err, &retErr):
			socihttp.RedactHTTPQueryValuesFromURL(retErr.URL)
			return retErr
		// Eat URL errors as a malformed URL might still have credentials.
		case errors.As(err, &retErr1):
			return errors.New("URL error during fetch")
		// Otherwise it should be safe to print
		default:
			return err
		}
	}
}

// doInitialFetch makes a first request for the specified content, allowing the authClient
// to pre-populate fields for future requests for the same content, and reports whether the
// content can be downloaded with ranged GETs.
// This is only called in the ParallelPull path as sparse index cases will only ever call each layer sequentially.
//
// The request asks for the first two bytes. A 200 means the server ignored the Range header,
// whether or not it advertises Accept-Ranges, and its body is the whole content. doInitialFetch
// then returns that body, so that the caller can write it instead of downloading the content
// again. The caller must close it. If the ranged request gets any other status, doInitialFetch
// retries once without the Range header, as some registries require.
func (r *orasBlobStore) doInitialFetch(ctx context.Context, reference string) (bool, io.ReadCloser, error) {
	ref, err := registry.ParseReference(reference)
	if err != nil {
		return false, nil, err
	}

	tr := &clientWrapper{r.Client}
	url := sociremote.CraftBlobURL(reference, ref, r.PlainHTTP)
	var statusCodes [2]int
	for i, rangeHeader := range []string{"bytes=0-1", ""} {
		req, err := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)
		if err != nil {
			return false, nil, err
		}
		if rangeHeader != "" {
			req.Header.Set(socihttp.HeaderRange, rangeHeader)
		}
		resp, err := tr.RoundTrip(req)
		if err != nil {
			return false, nil, fmt.Errorf("error getting header info: %w", err)
		}
		statusCodes[i] = resp.StatusCode
		switch resp.StatusCode {
		case http.StatusPartialContent:
			socihttp.Drain(resp.Body)
			// Check if upstream allows for ranged GET requests
			return resp.Header.Get("Accept-Ranges") == "bytes", nil, nil
		case http.StatusOK:
			log.G(ctx).WithField("reference", reference).WithField("status", resp.StatusCode).
				Warn("registry did not answer the first ranged request with a 206, downloading the layer without ranges")
			return false, resp.Body, nil
		default:
			socihttp.Drain(resp.Body)
		}
	}
	return false, nil, fmt.Errorf("error getting header info: failed to get header via GET with code (range GET=%v, GET=%v)",
		statusCodes[0], statusCodes[1])
}

// hasBlob reports whether the registry has the blob. It is used to probe
// mirrors, where a miss is expected, so a 404 to the HEAD request is final.
// For other statuses (some registries do not allow HEAD requests) it falls
// back to GetHeader, which retries with GET.
func (r *orasBlobStore) hasBlob(ctx context.Context, reference string) (bool, error) {
	ref, err := registry.ParseReference(reference)
	if err != nil {
		return false, err
	}
	url := sociremote.CraftBlobURL(reference, ref, r.PlainHTTP)
	tr := &clientWrapper{r.Client}
	req, err := http.NewRequestWithContext(ctx, http.MethodHead, url, nil)
	if err != nil {
		return false, err
	}
	resp, err := tr.RoundTrip(req)
	if err != nil {
		return false, err
	}
	socihttp.Drain(resp.Body)
	switch resp.StatusCode {
	case http.StatusOK:
		return true, nil
	case http.StatusNotFound:
		return false, nil
	}
	if _, err := sociremote.GetHeader(ctx, url, tr); err != nil {
		return false, err
	}
	return true, nil
}

// This wrapper is to allow a [remote.Client] to implement the
// [http.RoundTripper] interface by calling Client.Do() in place of RoundTrip.
type clientWrapper struct {
	remote.Client
}

func (c *clientWrapper) RoundTrip(req *http.Request) (*http.Response, error) {
	return c.Client.Do(req)
}

func newRemoteStore(refspec reference.Spec, client *http.Client, plainHTTP bool) (*remote.Repository, error) {
	repo, err := remote.NewRepository(refspec.Locator)
	if err != nil {
		return nil, fmt.Errorf("cannot create repository %s: %w", refspec.Locator, err)
	}
	repo.Client = client
	if plainHTTP {
		repo.PlainHTTP = true
	} else {
		repo.PlainHTTP, err = docker.MatchLocalhost(refspec.Hostname())
		if err != nil {
			return nil, fmt.Errorf("cannot create repository %s: %w", refspec.Locator, err)
		}
	}

	return repo, nil
}

// Constructs a new artifact fetcher
// Takes in the image reference, the local store and the resolver
func newArtifactFetcher(refspec reference.Spec, localStore store.BasicStore, remoteStore resolverStorage) (*artifactFetcher, error) {
	return &artifactFetcher{
		localStore:  localStore,
		remoteStore: remoteStore,
		refspec:     refspec,
		labels:      distributionSourceLabels(refspec),
	}, nil
}

// Takes in a descriptor and returns the associated ref to fetch from remote.
// i.e. <hostname>/<repo>@<digest>
func (f *artifactFetcher) constructRef(desc ocispec.Descriptor) string {
	return constructRef(f.refspec, desc)
}

// distributionSourceLabels returns the containerd distribution source label for
// content pulled from refspec, in the same format containerd sets it when it
// fetches content itself (see containerd's docker.AppendDistributionSourceLabel).
// Tools that share content between nodes, such as registry mirrors backed by the
// containerd content store, use this label to know which registry and repository
// a blob belongs to.
func distributionSourceLabels(refspec reference.Spec) map[string]string {
	// The dummy scheme lets url.Parse split the host (without port) from the path, like containerd does.
	u, err := url.Parse("dummy://" + refspec.Locator)
	if err != nil {
		return nil
	}
	source, repo := u.Hostname(), strings.TrimPrefix(u.Path, "/")
	if source == "" || repo == "" {
		return nil
	}
	key := ctdlabels.LabelDistributionSource + "." + source
	if err := ctdlabels.Validate(key, repo); err != nil {
		return nil
	}
	return map[string]string{key: repo}
}

func constructRef(refspec reference.Spec, desc ocispec.Descriptor) string {
	return fmt.Sprintf("%s@%s", refspec.Locator, desc.Digest.String())
}

// Fetches the artifact identified by the descriptor.
// It first checks the local store for the artifact.
// If not found, if constructs the ref and fetches it from remote.
func (f *artifactFetcher) Fetch(ctx context.Context, desc ocispec.Descriptor) (io.ReadCloser, bool, error) {

	// Check local store first
	rc, err := f.localStore.Fetch(ctx, desc)
	if err == nil {
		return rc, true, nil
	}

	log.G(ctx).WithField("digest", desc.Digest.String()).Infof("fetching artifact from remote")
	if desc.Size == 0 {
		// Digest verification fails is desc.Size == 0
		// Therefore, we try to use the resolver to resolve the descriptor
		// and hopefully get the size.
		// Note that the resolve would fail for size > 4MiB, since that's the limit
		// for the manifest size when using the Docker resolver.
		log.G(ctx).WithField("digest", desc.Digest).Warnf("size of descriptor is 0, trying to resolve it...")
		desc, err = f.resolve(ctx, desc)
		if err != nil {
			return nil, false, fmt.Errorf("size of descriptor is 0; unable to resolve: %w", err)
		}
	}
	rc, err = f.remoteStore.Fetch(ctx, desc)
	if err != nil {
		return nil, false, fmt.Errorf("unable to fetch descriptor (%v) from remote store: %w", desc.Digest, err)
	}

	return rc, false, nil
}

func (f *artifactFetcher) resolve(ctx context.Context, desc ocispec.Descriptor) (ocispec.Descriptor, error) {
	ref := f.constructRef(desc)
	desc, err := f.remoteStore.Resolve(ctx, ref)
	if err != nil {
		return desc, fmt.Errorf("unable to resolve ref (%s): %w", ref, err)
	}
	return desc, nil
}

// Store takes in an descriptor and io.Reader and stores it in the local store.
func (f *artifactFetcher) Store(ctx context.Context, desc ocispec.Descriptor, reader io.Reader) error {
	err := f.localStore.Push(ctx, desc, reader)
	if err != nil && !store.IsErrAlreadyExists(err) {
		return fmt.Errorf("unable to push to local store: %w", err)
	}
	if err == nil {
		// The store may be a [store.BasicStore] without labels, in which case there is nothing to set.
		if ls, ok := f.localStore.(store.Store); ok {
			for k, v := range f.labels {
				if err := ls.Label(ctx, desc, k, v); err != nil {
					return fmt.Errorf("unable to label content in local store: %w", err)
				}
			}
		}
	}
	return nil
}

func FetchSociArtifacts(ctx context.Context, refspec reference.Spec, indexDesc ocispec.Descriptor, localStore store.Store, remoteStore resolverStorage) (*soci.Index, error) {
	// Measure the total index+zTOC fetch. This blocks the first Mount for the
	// image, so it is on the pull critical path.
	indexFetchStart := time.Now()
	defer commonmetrics.MeasureLatencyInMilliseconds(commonmetrics.SociIndexFetch, indexDesc.Digest, indexFetchStart)

	fetcher, err := newArtifactFetcher(refspec, localStore, remoteStore)
	if err != nil {
		return nil, fmt.Errorf("could not create an artifact fetcher: %w", err)
	}

	log.G(ctx).WithField("digest", indexDesc.Digest).Infof("fetching SOCI index from remote registry")

	indexReader, local, err := fetcher.Fetch(ctx, indexDesc)
	if err != nil {
		return nil, fmt.Errorf("unable to fetch SOCI index: %w", err)
	}
	defer indexReader.Close()

	tr := ioutils.NewPositionTrackerReader(indexReader)

	var index soci.Index
	err = soci.DecodeIndex(tr, &index)
	if err != nil {
		return nil, fmt.Errorf("cannot deserialize byte data to index: %w", err)
	}

	desc := ocispec.Descriptor{
		Digest: indexDesc.Digest,
		Size:   tr.CurrentPos(),
	}

	// batch will prevent content from being garbage collected in the middle of the following operations
	ctx, batchDone, err := localStore.BatchOpen(ctx)
	if err != nil {
		return nil, err
	}
	defer batchDone(ctx)

	if !local {
		b, err := soci.MarshalIndex(&index)
		if err != nil {
			return nil, err
		}

		err = localStore.Push(ctx, desc, bytes.NewReader(b))
		if err != nil && !store.IsErrAlreadyExists(err) {
			return nil, fmt.Errorf("unable to store index in local store: %w", err)
		}

		err = store.LabelGCRoot(ctx, localStore, desc)
		if err != nil {
			return nil, fmt.Errorf("unable to label index to prevent garbage collection: %w", err)
		}
	}

	eg, ctx := errgroup.WithContext(ctx)
	for i, blob := range index.Blobs {
		eg.Go(func() error {
			// Key the metric by the image layer digest the zTOC belongs to so
			// it aligns with the other per-layer metrics; fall back to the zTOC
			// blob digest if the annotation is absent.
			layerDigest := digest.Digest(blob.Annotations[soci.IndexAnnotationImageLayerDigest])
			if layerDigest == "" {
				layerDigest = blob.Digest
			}
			ztocFetchStart := time.Now()
			rc, local, err := fetcher.Fetch(ctx, blob)
			if err != nil {
				return fmt.Errorf("cannot fetch artifact: %w", err)
			}
			defer rc.Close()
			if local {
				return nil
			}
			if err := fetcher.Store(ctx, blob, rc); err != nil && !store.IsErrAlreadyExists(err) {
				return fmt.Errorf("unable to store ztoc in local store: %w", err)
			}
			commonmetrics.MeasureLatencyInMilliseconds(commonmetrics.ZtocFetch, layerDigest, ztocFetchStart)
			return store.LabelGCRefContent(ctx, localStore, desc, "ztoc."+strconv.Itoa(i), blob.Digest.String())
		})
	}

	if err := eg.Wait(); err != nil {
		return nil, err
	}

	return &index, nil
}
