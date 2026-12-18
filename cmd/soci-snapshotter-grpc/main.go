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

package main

import (
	"context"
	"errors"
	"fmt"
	"io"
	golog "log"
	"net"
	"net/http"
	"os"
	"os/signal"
	"path/filepath"
	"strconv"
	"strings"
	"time"

	_ "net/http/pprof"

	"github.com/awslabs/soci-snapshotter/config"
	"github.com/awslabs/soci-snapshotter/fs"
	"github.com/awslabs/soci-snapshotter/metadata"
	"github.com/awslabs/soci-snapshotter/service"
	"github.com/awslabs/soci-snapshotter/service/keychain/cri/v1"
	"github.com/awslabs/soci-snapshotter/soci"

	"github.com/awslabs/soci-snapshotter/service/keychain/dockerconfig"
	"github.com/awslabs/soci-snapshotter/service/keychain/kubeconfig"
	"github.com/awslabs/soci-snapshotter/service/resolver"
	"github.com/awslabs/soci-snapshotter/version"
	"github.com/awslabs/soci-snapshotter/ztoc"
	snapshotsapi "github.com/containerd/containerd/api/services/snapshots/v1"
	"github.com/containerd/containerd/v2/contrib/snapshotservice"
	"github.com/containerd/containerd/v2/core/snapshots"
	"github.com/containerd/containerd/v2/defaults"
	"github.com/containerd/containerd/v2/pkg/dialer"
	"github.com/containerd/log"
	"github.com/coreos/go-systemd/v22/activation"
	sddaemon "github.com/coreos/go-systemd/v22/daemon"
	metrics "github.com/docker/go-metrics"
	"github.com/sirupsen/logrus"
	"github.com/urfave/cli/v3"
	bolt "go.etcd.io/bbolt"
	"golang.org/x/sys/unix"
	"google.golang.org/grpc"
	"google.golang.org/grpc/backoff"
	"google.golang.org/grpc/credentials/insecure"
	runtime "k8s.io/cri-api/pkg/apis/runtime/v1"
)

const (
	defaultAddress  = "/run/soci-snapshotter-grpc/soci-snapshotter-grpc.sock"
	defaultLogLevel = logrus.InfoLevel

	envAddress  = "SOCI_SNAPSHOTTER_ADDRESS"
	envConfig   = "SOCI_SNAPSHOTTER_CONFIG"
	envLogLevel = "SOCI_SNAPSHOTTER_LOG_LEVEL"
	envRoot     = "SOCI_SNAPSHOTTER_ROOT"
)

func buildApp() *cli.Command {
	return &cli.Command{
		Name: "soci-snapshotter-grpc",
		Flags: []cli.Flag{
			&cli.StringFlag{
				Name:    "address",
				Usage:   "address for the snapshotter's GRPC server",
				Value:   defaultAddress,
				Sources: cli.EnvVars(envAddress),
			},
			&cli.StringFlag{
				Name:    "config",
				Usage:   "path to the configuration file",
				Value:   config.DefaultConfigPath,
				Sources: cli.EnvVars(envConfig),
			},
			&cli.StringFlag{
				Name:    "log-level",
				Usage:   "set the logging level [trace, debug, info, warn, error, fatal, panic]",
				Value:   defaultLogLevel.String(),
				Sources: cli.EnvVars(envLogLevel),
			},
			&cli.StringFlag{
				Name:    "root",
				Usage:   "path to the root directory for this snapshotter",
				Value:   config.DefaultSociSnapshotterRootPath,
				Sources: cli.EnvVars(envRoot),
			},
		},
		Version: fmt.Sprintf("%s %s", version.Version, version.Revision),
		Commands: []*cli.Command{
			ConfigCommand,
		},
		Action: func(ctx context.Context, cmd *cli.Command) error {
			lvl, err := logrus.ParseLevel(cmd.String("log-level"))
			if err != nil {
				return fmt.Errorf("failed to prepare logger: %w", err)
			}
			logrus.SetLevel(lvl)
			logrus.SetFormatter(&logrus.JSONFormatter{
				TimestampFormat: log.RFC3339NanoFixed,
			})

			ctx, cancel := context.WithCancel(log.WithLogger(ctx, log.L))
			defer cancel()
			// Streams log of standard lib (go-fuse uses this) into debug log
			// Snapshotter should use "github.com/containerd/log" otherwise
			// logs are always printed as "debug" mode.
			golog.SetOutput(log.G(ctx).WriterLevel(logrus.DebugLevel))
			log.G(ctx).WithFields(logrus.Fields{
				"version":  version.Version,
				"revision": version.Revision,
			}).Info("starting soci-snapshotter-grpc")

			cfg, err := config.NewConfigFromToml(cmd.String("config"))
			if err != nil {
				log.G(ctx).WithError(err).Fatal(err)
				return err
			}

			rootDir := cmd.String("root")
			if !cfg.SkipCheckSnapshotterSupported {
				if err := service.Supported(rootDir); err != nil {
					log.G(ctx).WithError(err).Fatalf("snapshotter is not supported")
					return err
				}
				log.G(ctx).Debug("snapshotter is supported")
			} else {
				log.G(ctx).Warn("skipped snapshotter is supported check")
			}

			serverOpts := []grpc.ServerOption{
				grpc.ChainUnaryInterceptor(unaryNamespaceInterceptor),
				grpc.ChainStreamInterceptor(streamNamespaceInterceptor),
			}

			// Create a gRPC server
			rpc := grpc.NewServer(serverOpts...)

			// Configure keychain
			credsFuncs := []resolver.Credential{dockerconfig.NewDockerConfigKeychain(ctx)}
			if cfg.KubeconfigKeychainConfig.EnableKeychain {
				var opts []kubeconfig.Option
				if kcp := cfg.KubeconfigKeychainConfig.KubeconfigPath; kcp != "" {
					opts = append(opts, kubeconfig.WithKubeconfigPath(kcp))
				}
				credsFuncs = append(credsFuncs, kubeconfig.NewKubeconfigKeychain(ctx, opts...))
			}
			if cfg.CRIKeychainConfig.EnableKeychain {

				connectV1CRI := func() (runtime.ImageServiceClient, error) {
					criConn, err := getCriConn(cfg.CRIKeychainConfig.ImageServicePath)
					if err != nil {
						return nil, err
					}
					return runtime.NewImageServiceClient(criConn), nil
				}

				// register v1 CRI server with the gRPC server
				f, criServer := cri.NewCRIKeychain(ctx, connectV1CRI)
				runtime.RegisterImageServiceServer(rpc, criServer)
				credsFuncs = append(credsFuncs, f)
			}
			var fsOpts []fs.Option
			mt, err := getMetadataStore(ctx, rootDir, *cfg)
			if err != nil {
				log.G(ctx).WithError(err).Fatalf("failed to configure metadata store")
				return err
			}
			log.G(ctx).Debug("metadata store initialized")

			fsOpts = append(fsOpts, fs.WithMetadataStore(mt))
			rs, err := service.NewSociSnapshotterService(ctx, rootDir, &cfg.ServiceConfig,
				service.WithCredsFuncs(credsFuncs...), service.WithFilesystemOptions(fsOpts...))
			if err != nil {
				log.G(ctx).WithError(err).Fatalf("failed to configure snapshotter")
				return err
			}

			cleanup, err := serve(ctx, rpc, cmd.String("address"), rs, *cfg)
			if err != nil {
				log.G(ctx).WithError(err).Fatalf("failed to serve snapshotter")
				return err
			}

			if cleanup {
				log.G(ctx).Debug("Closing the snapshotter")
				rs.Close()
			}
			log.G(ctx).Info("Exiting")
			return nil
		},
	}
}

func main() {
	app := buildApp()

	ctx, cancel := context.WithCancel(context.Background())
	if err := app.Run(ctx, os.Args); err != nil {
		cancel()
		fmt.Fprintf(os.Stderr, "soci-snapshotter-grpc: %v\n", err)
		os.Exit(1)
	}
	cancel()
}

func serve(ctx context.Context, rpc *grpc.Server, addr string, rs snapshots.Snapshotter, cfg config.Config) (bool, error) {
	// Convert the snapshotter to a gRPC service,
	snsvc := snapshotservice.FromSnapshotter(rs)

	// Register the service with the gRPC server
	snapshotsapi.RegisterSnapshotsServer(rpc, snsvc)

	errCh := make(chan error, 1)

	var cleanupFns []func() error
	defer func() {
		for _, cleanupFn := range cleanupFns {
			cleanupFn()
		}
	}()

	// Systemd's activation environment can only be consumed once. Keep the
	// listeners together so each endpoint can claim one by index.
	var activated []net.Listener
	if strings.HasPrefix(addr, "fd://") || (cfg.MetricsAddress != "" && !cfg.NoPrometheus && strings.HasPrefix(cfg.MetricsAddress, "fd://")) {
		var err error
		activated, err = activation.Listeners()
		if err != nil {
			return false, fmt.Errorf("failed to get activated listeners: %w", err)
		}
		defer func() {
			for _, l := range activated {
				if l != nil {
					l.Close()
				}
			}
		}()
	}

	// We need to consider both the existence of MetricsAddress as well as NoPrometheus flag not set
	if cfg.MetricsAddress != "" && !cfg.NoPrometheus {
		var l net.Listener
		var err error
		if strings.HasPrefix(cfg.MetricsAddress, "fd://") {
			l, err = listenFd(ctx, strings.TrimPrefix(cfg.MetricsAddress, "fd://"), activated, false)
		} else if cfg.MetricsNetwork == "unix" {
			l, err = listenUnix(cfg.MetricsAddress)
		} else {
			l, err = net.Listen(cfg.MetricsNetwork, cfg.MetricsAddress)
		}
		if err != nil {
			return false, fmt.Errorf("failed to get listener for metrics endpoint: %w", err)
		}
		cleanupFns = append(cleanupFns, l.Close)
		m := http.NewServeMux()
		m.Handle("/metrics", metrics.Handler())
		go func() {
			if err := http.Serve(l, m); err != nil {
				errCh <- fmt.Errorf("error on serving metrics via socket %q: %w", addr, err)
			}
		}()
	}

	if cfg.DebugAddress != "" {
		log.G(ctx).Infof("listen %q for debugging", cfg.DebugAddress)
		go func() {
			if err := http.ListenAndServe(cfg.DebugAddress, nil); err != nil {
				errCh <- fmt.Errorf("error on serving a debug endpoint via socket %q: %w", addr, err)
			}
		}()
	}

	// Listen and serve
	l, err := listen(ctx, addr, activated)
	if err != nil {
		return false, fmt.Errorf("error on listen socket %q: %w", addr, err)
	}
	cleanupFns = append(cleanupFns, l.Close)
	go func() {
		if err := rpc.Serve(l); err != nil {
			errCh <- fmt.Errorf("error on serving via socket %q: %w", addr, err)
		}
	}()

	if os.Getenv("NOTIFY_SOCKET") != "" {
		notified, notifyErr := sddaemon.SdNotify(false, sddaemon.SdNotifyReady)
		log.G(ctx).Debugf("SdNotifyReady notified=%v, err=%v", notified, notifyErr)
	}
	defer func() {
		if os.Getenv("NOTIFY_SOCKET") != "" {
			notified, notifyErr := sddaemon.SdNotify(false, sddaemon.SdNotifyStopping)
			log.G(ctx).Debugf("SdNotifyStopping notified=%v, err=%v", notified, notifyErr)
		}
	}()

	log.G(ctx).WithField("address", addr).Info("soci-snapshotter-grpc successfully started")

	var s os.Signal
	sigCh := make(chan os.Signal, 1)
	signal.Notify(sigCh, unix.SIGINT, unix.SIGTERM)
	select {
	case s = <-sigCh:
		log.G(ctx).Infof("Got %v", s)
	case err := <-errCh:
		return false, err
	}
	if s == unix.SIGINT {
		return true, nil // do cleanup on SIGINT
	}
	return false, nil
}

const (
	dbMetadataType      = "db"
	dbMultiMetadataType = "db-multi"
)

func getMetadataStore(ctx context.Context, rootDir string, config config.Config) (metadata.Store, error) {
	switch config.MetadataStore {
	case "", dbMetadataType:
		log.G(ctx).WithFields(logrus.Fields{
			"root":       rootDir,
			"store_type": config.MetadataStore,
		}).Debug("initializing metadata store")

		bOpts := bolt.Options{
			NoFreelistSync:  true,
			InitialMmapSize: 64 * 1024 * 1024,
			FreelistType:    bolt.FreelistMapType,
			NoSync:          config.MetadataDBNoSync,
		}
		db, err := bolt.Open(filepath.Join(rootDir, "metadata.db"), 0600, &bOpts)
		if err != nil {
			return nil, err
		}
		return func(sr *io.SectionReader, toc ztoc.TOC, opts ...metadata.Option) (metadata.Reader, error) {
			if config.MetadataInsertionChunkSize > 0 {
				opts = append(opts, metadata.WithInsertionChunkSize(config.MetadataInsertionChunkSize))
			}
			return metadata.NewReader(db, sr, toc, opts...)
		}, nil
	case dbMultiMetadataType:
		log.G(ctx).WithFields(logrus.Fields{
			"root":       rootDir,
			"store_type": config.MetadataStore,
		}).Debug("initializing per-layer (db-multi) metadata store")

		// Same bbolt tuning as the shared "db" store, but each layer gets its
		// own database file, so concurrent layer initializations don't contend
		// on a single bbolt writer lock. Databases are removed when their
		// reader is closed.
		bOpts := bolt.Options{
			NoFreelistSync:  true,
			InitialMmapSize: 64 * 1024 * 1024,
			FreelistType:    bolt.FreelistMapType,
		}
		dbDir := filepath.Join(rootDir, "metadata")
		return metadata.NewMultiReader(dbDir, metadata.DBMultiOptions{BoltOptions: &bOpts}), nil
	default:
		return nil, fmt.Errorf("unknown metadata store type: %v; must be %v or %v",
			config.MetadataStore, dbMetadataType, dbMultiMetadataType)
	}
}

// getCriConn gets the gRPC client connection to the backend CRI service (defaults to containerd socket).
func getCriConn(criAddr string) (*grpc.ClientConn, error) {
	backoffConfig := backoff.DefaultConfig
	backoffConfig.MaxDelay = 3 * time.Second
	connParams := grpc.ConnectParams{
		Backoff: backoffConfig,
	}
	gopts := []grpc.DialOption{
		grpc.WithTransportCredentials(insecure.NewCredentials()),
		grpc.WithConnectParams(connParams),
		grpc.WithContextDialer(dialer.ContextDialer),
		grpc.WithDefaultCallOptions(grpc.MaxCallRecvMsgSize(defaults.DefaultMaxRecvMsgSize)),
		grpc.WithDefaultCallOptions(grpc.MaxCallSendMsgSize(defaults.DefaultMaxSendMsgSize)),
	}
	return grpc.NewClient(dialer.DialAddress(criAddr), gopts...)
}

func listen(ctx context.Context, address string, activated []net.Listener) (net.Listener, error) {
	protocol, addr, found := strings.Cut(address, "://")
	if !found {
		// The address doesn't start with a protocol, assume it's a path to a unix socket
		protocol = "unix"
		addr = address
	}
	switch protocol {
	case "unix":
		return listenUnix(addr)
	case "fd":
		return listenFd(ctx, addr, activated, true)
	default:
		return nil, fmt.Errorf("unknown protocol for address %s", address)
	}
}

func listenUnix(addr string) (net.Listener, error) {
	// Prepare the directory for the socket
	if err := soci.EnsureSnapshotterRootPath(filepath.Dir(addr)); err != nil {
		return nil, fmt.Errorf("failed to create directory %q: %w", filepath.Dir(addr), err)
	}

	// Try to remove the socket file to avoid EADDRINUSE
	if err := os.RemoveAll(addr); err != nil {
		return nil, fmt.Errorf("failed to remove %q: %w", addr, err)
	}
	return net.Listen("unix", addr)
}

func listenFd(ctx context.Context, index string, listeners []net.Listener, allowDefault bool) (net.Listener, error) {
	if index == "" && allowDefault {
		if len(listeners) == 0 {
			log.G(ctx).Info("Address was set to listen on a file descriptor, but no file descriptors were passed. Perhaps soci was launched directly without using systemd socket activation?")
			log.G(ctx).Info("Listening on the default socket address")
			return listenUnix(defaultAddress)
		}
		if len(listeners) > 1 {
			return nil, errors.New("soci only supports a single systemd socket on activation without an index")
		}
		index = "0"
	}
	i, err := strconv.Atoi(index)
	if err != nil || i < 0 || i >= len(listeners) {
		return nil, fmt.Errorf("invalid systemd socket index %q", index)
	}
	l := listeners[i]
	if l == nil {
		return nil, fmt.Errorf("systemd socket index %d is unavailable or already in use", i)
	}
	listeners[i] = nil
	return l, nil
}
