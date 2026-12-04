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
	"fmt"
	"io"
	"io/fs"
	"os"
	"sync/atomic"
	"time"

	"github.com/awslabs/soci-snapshotter/soci/store"
	"github.com/containerd/containerd/v2/pkg/reference"
	"github.com/containerd/log"
	ocispec "github.com/opencontainers/image-spec/specs-go/v1"
	"golang.org/x/sync/errgroup"
)

// artifactFetcher is responsible for fetching and storing artifacts in the provided artifact store.
type parallelArtifactFetcher struct {
	*artifactFetcher
	layerUnpackJob *layerUnpackJob
	chunkSize      int64
	verifier       *asyncVerifier
	// fallbacks are tried in order if downloading from remoteStore fails,
	// e.g. the image registry after a mirror.
	fallbacks []*orasBlobStore
	// idleReadTimeout is how long a download waits for more bytes of a reply
	// before it fails.
	idleReadTimeout time.Duration
}

// defaultIdleReadTimeout is the idleReadTimeout of a new parallelArtifactFetcher.
const defaultIdleReadTimeout = 30 * time.Second

// errIdleTimeout is the error of a download whose reply sent no bytes for idleReadTimeout.
var errIdleTimeout = errors.New("timed out waiting for the registry to send more bytes")

// Constructs a new artifact fetcher
// Takes in the image reference, the local store and the resolver
func newParallelArtifactFetcher(
	refspec reference.Spec, localStore store.BasicStore, remoteStore resolverStorage,
	layerUnpackJob *layerUnpackJob, chunkSize int64, verifier *asyncVerifier,
) (*parallelArtifactFetcher, error) {
	if chunkSize <= 0 {
		chunkSize = unlimited
	}
	fetcher, err := newArtifactFetcher(refspec, localStore, remoteStore)
	if err != nil {
		return nil, err
	}
	return &parallelArtifactFetcher{
		artifactFetcher: fetcher,
		layerUnpackJob:  layerUnpackJob,
		chunkSize:       chunkSize,
		verifier:        verifier,
		idleReadTimeout: defaultIdleReadTimeout,
	}, nil
}

// Fetches the artifact identified by the descriptor.
// It first checks the local store for the artifact.
// If not found, if constructs the ref and writes to a temporary file on disk,
// then returns the readcloser for that file.
func (f *parallelArtifactFetcher) Fetch(ctx context.Context, desc ocispec.Descriptor) (io.ReadCloser, bool, error) {
	// Check local store first
	rc, err := f.localStore.Fetch(ctx, desc)
	if err == nil {
		// These bytes never reach the verifier, but the content store already
		// checked their digest on ingest.
		f.verifier.MarkLocallyVerified()
		return rc, true, nil
	}

	log.G(ctx).WithField("digest", desc.Digest.String()).Infof("fetching artifact from remote")
	startTime := time.Now()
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

	// If it doesn't exist locally, pull concurrently in chunks and write to temporary file
	rc, err = f.fetchFromRemoteAndWriteToTempDir(ctx, desc)
	if err != nil {
		return nil, false, fmt.Errorf("unable to fetch descriptor (%v) from remote store: %w", desc.Digest, err)
	}

	log.G(ctx).WithFields(
		log.Fields{
			"digest":     desc.Digest.String(),
			"size":       desc.Size,
			"latency_ms": time.Since(startTime).Milliseconds(),
		}).Debug("Artifact successfully fetched from remote")
	return rc, false, nil
}

// Returns [lower, upper] of the content we want to read.
func (f *parallelArtifactFetcher) getRange(i, descSize int64) (int64, int64) {
	if f.chunkSize <= unlimited {
		return 0, descSize - 1
	}

	lower := i * f.chunkSize
	upper := min(lower+f.chunkSize, descSize)
	upper-- // Range is inclusive
	return lower, upper
}

// Returns the number of loops needed to fetch a resource
// given a descriptor and the artifactFetcher's chunk size
func (f *parallelArtifactFetcher) calcNumLoops(size int64) int64 {
	if f.chunkSize <= 0 {
		return 1
	}

	// Return ceiling of size / f.chunkSize
	numLoops := size / f.chunkSize
	if size%f.chunkSize != 0 {
		numLoops++
	}
	return numLoops
}

// fetchFromRemoteAndWriteToTempDir pulls the artifact from the remote repository,
// writes it to a file on disk, and returns a ReadCloser for the new file.
// This way we can control when exactly the content is being fetched,
// and any further reads to this content will be fetched from disk,
// not from upstream.
func (f *parallelArtifactFetcher) fetchFromRemoteAndWriteToTempDir(ctx context.Context, desc ocispec.Descriptor) (io.ReadCloser, error) {
	ingestPath := f.layerUnpackJob.GetIngestLocation()

	// Refuse to unpack if file already exists
	_, err := os.Stat(ingestPath)
	if err == nil {
		err = fs.ErrExist
	}
	if !errors.Is(err, fs.ErrNotExist) {
		return nil, fmt.Errorf("error setting up temporary file: %w", err)
	}

	file, err := os.Create(ingestPath)
	if err != nil {
		return nil, fmt.Errorf("error creating temp ingest file at %s: %w", ingestPath, err)
	}

	defer func() {
		if err != nil {
			file.Close()
		}
	}()

	err = file.Truncate(desc.Size)
	if err != nil {
		return nil, fmt.Errorf("error truncating temp ingest file at %s: %w", ingestPath, err)
	}

	err = f.download(ctx, desc, file)
	// The layer is only unpacked and verified after it is fully downloaded,
	// so a failed download can be retried from the next host.
	for len(f.fallbacks) > 0 && err != nil && ctx.Err() == nil {
		next := f.fallbacks[0]
		log.G(ctx).WithError(err).WithFields(log.Fields{"digest": desc.Digest, "failed": f.refspec.Hostname(), "next": next.refspec.Hostname()}).Warn("layer download failed, trying next registry host")
		f.refspec, f.remoteStore, f.fallbacks = next.refspec, next, f.fallbacks[1:]
		if _, err = file.Seek(0, io.SeekStart); err != nil {
			break
		}
		if err = file.Truncate(0); err != nil {
			break
		}
		if err = file.Truncate(desc.Size); err != nil {
			break
		}
		err = f.download(ctx, desc, file)
	}
	if err != nil {
		return nil, fmt.Errorf("error writing to temp ingest file at %s: %w", ingestPath, err)
	}

	n, err := file.Seek(0, io.SeekStart)
	if n != 0 {
		err = errors.Join(err, errors.New("seek position != zero"))
	}
	if err != nil {
		return nil, fmt.Errorf("error reopening file at %s after writing: %w", ingestPath, err)
	}

	// start async verification of the blob digest
	if err = f.asyncVerifyBlobDigest(ctx, ingestPath); err != nil {
		return nil, fmt.Errorf("error starting async verification of blob digest: %w", err)
	}

	return file, nil
}

// download fetches the layer from remoteStore into file, with ranged GETs if
// the layer is large enough and the registry supports them.
func (f *parallelArtifactFetcher) download(ctx context.Context, desc ocispec.Descriptor, file *os.File) error {
	doMultipleFetches := false
	numLoops := f.calcNumLoops(desc.Size)
	if numLoops > 1 {
		if rs, ok := f.remoteStore.(*orasBlobStore); ok {
			// If this layer does not support ranged GET, it is very likely
			// all other layers of this image do not either.
			var err error
			var whole io.ReadCloser
			doMultipleFetches, whole, err = rs.doInitialFetch(ctx, f.constructRef(desc))
			if err != nil {
				return fmt.Errorf("error doing initial authorization for layer: %w", err)
			}
			if whole != nil {
				// The server ignored Range and sent the whole layer. Use that reply.
				return f.writeWholeReply(ctx, file, whole)
			}
		}
	}
	if doMultipleFetches {
		err := f.multiRequestFetchWrite(ctx, desc, file, numLoops)
		if !errors.Is(err, errRangeNotSupported) {
			return err
		}
		// A server that ignores Range answers with the whole layer. All chunk
		// requests of this layer are done by now. Drop what they wrote and
		// download the layer with one plain GET. This applies to this layer only.
		log.G(ctx).WithField("digest", desc.Digest).Warn("server does not support ranged GET requests, downloading the layer with a single request")
		if _, err := file.Seek(0, io.SeekStart); err != nil {
			return fmt.Errorf("error rewinding temp ingest file: %w", err)
		}
		if err := file.Truncate(0); err != nil {
			return fmt.Errorf("error truncating temp ingest file: %w", err)
		}
		if err := file.Truncate(desc.Size); err != nil {
			return fmt.Errorf("error truncating temp ingest file: %w", err)
		}
	}
	return f.oneRequestFetchWrite(ctx, desc, file)
}

// writeWholeReply writes rc, a reply with the whole layer, to file, and closes rc.
func (f *parallelArtifactFetcher) writeWholeReply(ctx context.Context, file *os.File, rc io.ReadCloser) error {
	defer rc.Close()
	if err := f.layerUnpackJob.AcquireDownload(ctx, 1); err != nil {
		return fmt.Errorf("error acquiring semaphore: %w", err)
	}
	defer f.layerUnpackJob.ReleaseDownload(1)
	return writeToEntireFile(file, rc)
}

// oneRequestFetchWrite does a normal fetch for the content from the repo and writes it to the given file descriptor
func (f *parallelArtifactFetcher) oneRequestFetchWrite(ctx context.Context, desc ocispec.Descriptor, file *os.File) error {
	err := f.layerUnpackJob.AcquireDownload(ctx, 1)
	if err != nil {
		return fmt.Errorf("error acquiring semaphore: %w", err)
	}
	defer f.layerUnpackJob.ReleaseDownload(1)

	reqCtx, cancelReq := context.WithCancel(ctx)
	defer cancelReq()
	rc, err := f.remoteStore.Fetch(reqCtx, desc)
	if err != nil {
		return fmt.Errorf("error fetching from remote: %w", err)
	}
	return writeToEntireFile(file, newIdleTimeoutReader(rc, cancelReq, f.idleReadTimeout))
}

// multiRequestFetchWrite will make parallel calls to the upstream repo for chunks of the file and buffer it from the given file descriptor.
// This assumes that we will be fetching multiple chunks of the file and that we are using our own blob store implementation.
func (f *parallelArtifactFetcher) multiRequestFetchWrite(ctx context.Context, desc ocispec.Descriptor, file *os.File, numLoops int64) error {
	eg, egCtx := errgroup.WithContext(ctx)
	reference := f.constructRef(desc)

	blobStore, ok := f.remoteStore.(*orasBlobStore)
	if !ok {
		return errors.New("did not pass orasBlobStore type to parallel fetcher")
	}

	var acquireErr error
	for i := range numLoops {
		// Stop starting chunk requests once one has failed. egCtx is done then.
		err := f.layerUnpackJob.AcquireDownload(egCtx, 1)
		if err != nil {
			acquireErr = fmt.Errorf("error acquiring semaphore: %w", err)
			break
		}

		eg.Go(func() error {
			defer f.layerUnpackJob.ReleaseDownload(1)

			lower, upper := f.getRange(i, desc.Size)
			reqCtx, cancelReq := context.WithCancel(egCtx)
			defer cancelReq()
			body, err := blobStore.FetchRange(reqCtx, reference, lower, upper)
			if err != nil {
				return err
			}
			rc := newIdleTimeoutReader(body, cancelReq, f.idleReadTimeout)

			errCh := make(chan error, 1)
			defer close(errCh)

			copyFunc := func() <-chan error {
				defer rc.Close()

				errCh <- writeToFileRange(file, rc, lower, upper)
				return errCh
			}

			select {
			case <-egCtx.Done():
				err = egCtx.Err()
			case err = <-copyFunc():
			}
			return err
		})
	}

	errCh := make(chan error, 1)
	go func() {
		errCh <- eg.Wait()
		close(errCh)
	}()

	var err error
	select {
	case <-ctx.Done():
		err = ctx.Err()
	case err = <-errCh:
	}
	// A chunk failure is the cause of a failed acquire, so it takes precedence.
	if err == nil {
		err = acquireErr
	}
	return err
}

func (f *parallelArtifactFetcher) asyncVerifyBlobDigest(ctx context.Context, path string) error {
	file, err := os.Open(path)
	if err != nil {
		log.G(ctx).WithError(err).Errorf("failed to open file %s for digest verification", path)
		return err
	}
	f.verifier.AsyncVerify(file)
	return err
}

func writeToEntireFile(file *os.File, rc io.ReadCloser) error {
	_, err := io.Copy(file, rc)
	if err != nil {
		return fmt.Errorf("failed to write to temp file %s: %w", file.Name(), err)
	}

	return nil
}

func writeToFileRange(file *os.File, rsc io.ReadCloser, lower, upper int64) error {
	w := io.NewOffsetWriter(file, lower)

	readSize := upper - lower + 1
	// Reading any more or less will result in an incorrect file being created,
	// so use io.CopyN to guarantee we read exactly lower - upper + 1 bytes.
	_, err := io.CopyN(w, rsc, readSize)
	io.Copy(io.Discard, rsc) // Drain remaining data
	if err != nil {
		return fmt.Errorf("failed to write to temp file %s at offset %d: %w", file.Name(), lower, err)
	}

	return nil
}

// idleTimeoutReader fails a read of a reply that gets no bytes for idle. The client that
// parallel pull downloads layers with has no request timeout, so without it a reply that
// stops sending bytes blocks the download until the pull is cancelled.
type idleTimeoutReader struct {
	io.ReadCloser
	// cancel cancels the request of the reply, which makes the blocked read return.
	cancel context.CancelFunc
	idle   time.Duration
	fired  atomic.Bool
	// afterFunc is time.AfterFunc, except in tests.
	afterFunc func(time.Duration, func()) stopper
}

// stopper is the part of *time.Timer that idleTimeoutReader uses.
type stopper interface {
	Stop() bool
}

func newIdleTimeoutReader(rc io.ReadCloser, cancel context.CancelFunc, idle time.Duration) *idleTimeoutReader {
	return &idleTimeoutReader{
		ReadCloser: rc,
		cancel:     cancel,
		idle:       idle,
		afterFunc:  func(d time.Duration, f func()) stopper { return time.AfterFunc(d, f) },
	}
}

func (r *idleTimeoutReader) Read(p []byte) (int, error) {
	timer := r.afterFunc(r.idle, func() {
		r.fired.Store(true)
		r.cancel()
	})
	n, err := r.ReadCloser.Read(p)
	timer.Stop()
	if err != nil && !errors.Is(err, io.EOF) && r.fired.Load() {
		err = fmt.Errorf("%w (%s)", errIdleTimeout, r.idle)
	}
	return n, err
}
