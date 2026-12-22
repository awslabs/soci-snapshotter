window.BENCHMARK_DATA = {
  "lastUpdate": 1797981876281,
  "repoUrl": "https://github.com/awslabs/soci-snapshotter",
  "entries": {
    "Soci Benchmark": [
      {
        "commit": {
          "author": {
            "email": "arjunry@amazon.com",
            "name": "Arjun Yogidas"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "184d1715fe4985936018f8013dd81c54019ae4e4",
          "message": "Add benchmark visualization workflow\n\nThis commit changes the benchmark.yml workflow into\nbenchmark_visualization.yml. The new workflow runs on every code merge,\nit will run the benchmark target and upload the result as\nbenchmark-result-artifact. The results are then converted to the\nappropriate format for visualization using the\nvisualization_data_converter.sh shell script. It then uploads the newly\ngenerated data files to Github-pages using the github-action-benchmark\naction.\n\nSigned-off-by: Arjun Raja Yogidas <arjunry@amazon.com>",
          "timestamp": "2023-08-14T14:24:40-04:00",
          "tree_id": "4d49c9a79b3c29a9a58706a04dc54cbdfcd909e7",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/184d1715fe4985936018f8013dd81c54019ae4e4"
        },
        "date": 1692038787541,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 2.8515,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4050000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 167.96699999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arjunry@amazon.com",
            "name": "Arjun Yogidas"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "184d1715fe4985936018f8013dd81c54019ae4e4",
          "message": "Add benchmark visualization workflow\n\nThis commit changes the benchmark.yml workflow into\nbenchmark_visualization.yml. The new workflow runs on every code merge,\nit will run the benchmark target and upload the result as\nbenchmark-result-artifact. The results are then converted to the\nappropriate format for visualization using the\nvisualization_data_converter.sh shell script. It then uploads the newly\ngenerated data files to Github-pages using the github-action-benchmark\naction.\n\nSigned-off-by: Arjun Raja Yogidas <arjunry@amazon.com>",
          "timestamp": "2023-08-14T14:24:40-04:00",
          "tree_id": "4d49c9a79b3c29a9a58706a04dc54cbdfcd909e7",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/184d1715fe4985936018f8013dd81c54019ae4e4"
        },
        "date": 1692038787541,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 2.8515,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4050000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 167.96699999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "8c6880c62279317ca0e66629f70f70ce99babcc5",
          "message": "Retain original cache.Get error in span manager\n\nBefore this change, the span manager would replace the error received\nfrom `m.cache.Get` with a generic `ErrSpanNotAvailable`. The way we use\nthe cache is really just as an abstraction of disk storage for span\ndata so we don't generally expect `m.cache.Get` to throw an error. If it\ndoes, we should keep that context.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2023-08-16T18:01:03-04:00",
          "tree_id": "83d33914f5d563e4c644cfc16d06871653d1c13c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/8c6880c62279317ca0e66629f70f70ce99babcc5"
        },
        "date": 1692224211229,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 2.216,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 1.918,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 76.06,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "turyasin@amazon.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "d290e21d0a705c7cc530221a16dbc959eb3f2941",
          "message": "Deterministically close open span cache file descriptors\n\nThe snapshotter stores fetched spans in a cache either in memory\nor on disk. When reading from the cache on disk we use a Finalizer\nconstruct to close the open file descriptors when the Go garbage\ncollector sees that the fd is no longer being referenced. The issue with\nthis is that we don't have control over when the GC runs (although it's\npossible), and so the process could hold on too open fds for a unknown\namount of time causing a sort of leak. On systems where the snapshotter is\nbounded by a ulimit in the number of open files, this can cause the\nsnapshotter span cache get calls to fail, causing `file.Read` failures for the\nrunning container/process. This change wraps the readers returned by the\ncache in `io.ReadCloser`'s, so we can deterministically close the files\nonce the content has been read from them.\n\nSigned-off-by: Yasin Turan <turyasin@amazon.com>",
          "timestamp": "2023-08-18T16:01:10-07:00",
          "tree_id": "ce88584a4d3302fab09faff35dc07a43f4b0110d",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d290e21d0a705c7cc530221a16dbc959eb3f2941"
        },
        "date": 1692400667024,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 2.5595,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.053,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 75.50399999999999,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arjunry@amazon.com",
            "name": "Arjun Yogidas"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "670edd50e7640c86af4e64120ac9b68da9914ffd",
          "message": "Update check_regreesion.sh file\n\nThis commit updates the regression check script to skip the initial\nvalue in all BenchmarkTimes array of the benchmark results json file to\ncalculate a new p90. We use this new p90 to identify regression, this\nchange was made to combat the skewed p90 metrics we were seeing due to\nthe slow starts of the benchmark pull times which were affecting the\noverall regression comparison. Skipping the first value allows us to\nhave a more uniform comparison, remove github environment noise and we'd\nbe able to identify true regression in our code.\n\nSigned-off-by: Arjun Raja Yogidas <arjunry@amazon.com>",
          "timestamp": "2023-08-22T13:27:16-04:00",
          "tree_id": "7e0bf34018e2cf82ac9a943db20cbeb7c4d2ece5",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/670edd50e7640c86af4e64120ac9b68da9914ffd"
        },
        "date": 1692726131329,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 2.4825,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 1.9645000000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 75.44749999999999,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "manujgrover71@gmail.com",
            "name": "Manuj Grover",
            "username": "manujgrover71"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "5a40aff504535a863e0655de76a77b058184cafc",
          "message": "Using standard error package instead of go-multierror for multierror error.\n\nSigned-off-by: Manuj Grover <manujgrover71@gmail.com>",
          "timestamp": "2023-08-22T15:49:08-04:00",
          "tree_id": "b3c836a33b9dbca10ef7d1afb88e4e343a05e9b3",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/5a40aff504535a863e0655de76a77b058184cafc"
        },
        "date": 1692734803224,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 3.978,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.542,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 91.2995,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "ec1e62326578318ace5048c487b7e155a068dd4b",
          "message": "Remove remote snapshot key from local mount logs\n\nIn an attempt to make it more clear when we aren't lazily loading\nlayers, we emit logs with a \"remote-snapshot-prepared\":\"false\" context.\nThis often happens when a layer doesn't have a ztoc.\n\nWhen we skipped lazy loading, we emitted a log saying that we skipped,\nbut we also emitted a confusing (and incorrect) message like:\n\n```\n{\"msg\":\"local snapshot successfully prepared\",\"remote-snapshot-prepared\":\"true\"}\n```\n\nThis could say \"remote-snapshot-prepared\":\"false\", but this change is\nmore clear because there is exactly 1 log line that contains the key per\nimage layer. By inspecting the logs, you can count how many layers\nweren't lazily loaded by counting the number of log lines with\n\"remote-snapshot-prepared\":\"false\".\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2023-08-28T12:15:51-07:00",
          "tree_id": "4e6fafff7a0e2e95bdf435130130c01496d85d8a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/ec1e62326578318ace5048c487b7e155a068dd4b"
        },
        "date": 1693251850857,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 3.3810000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.105,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 265.3935,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "turyasin@amazon.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "7cc04aff01bce06f3b1759cf1eecf4cebdeeb2cb",
          "message": "Fix integration test failures on non-x86\n\nThere were several issues that caused integration tests to fail\non non-x86. The first one was our dependency GHCR registry image which\nis only supported on amd64. The GHCR registry was needed when we supported artifact\nmanifests, but those have been seemingly removed from the OCI 1.1 spec proposal,\nso we no longer need it. We also had 2 tests that relied on a pinned amd64\nvariant of rabbitmq. Those have been replaced with a pinned multi-arch index.\n\nSigned-off-by: Yasin Turan <turyasin@amazon.com>",
          "timestamp": "2023-08-30T16:26:31-05:00",
          "tree_id": "455f1564db6ccfe97230840e05d49071744b1f72",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/7cc04aff01bce06f3b1759cf1eecf4cebdeeb2cb"
        },
        "date": 1693431941929,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 3.683,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2824999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 130.6205,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "a1ec4dab790da07e9e29f94293a1f7338b38068d",
          "message": "Allow manually tirggering bump-deps on forks\n\nBy default, bump-deps doesn't run on forks since forks will generally\nget updates by rebasing on awslabs/soci-snapshotter. When making\nchanges to dump-deps.sh, however, we generally want to test on a fork\nbefore merging the change upstream. Before this change, users had to\ntemporarily enable the cron workflow on their fork to manually test,\nthen re-disable it before submitting a PR. With this change, you can\nmanually run bump-deps on a fork without any changes.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2023-09-06T12:27:11-05:00",
          "tree_id": "4eb7da66d75b52564f688942e5d8dc2134fa8abe",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a1ec4dab790da07e9e29f94293a1f7338b38068d"
        },
        "date": 1694022252699,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 3.2145,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.144,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 96.932,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "53fb9d9960c929faf0b69260e79567e5c5323f02",
          "message": "Add TOC entry validation on first read\n\nThis change validates that when a file is read, the TOC entry is checked\nto be sure that it matches the TAR header in the image layer.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2023-09-06T17:49:28-05:00",
          "tree_id": "ed569c30379a2e50121f3e34afe125c1852afc2e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/53fb9d9960c929faf0b69260e79567e5c5323f02"
        },
        "date": 1694042013982,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 3.2085,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.0505,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 216.9985,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "e464dda76e10cbd842ffadfbe9c0eb0bed9e9548",
          "message": "Bump actions/checkout from 3 to 4\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 3 to 4.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v3...v4)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2023-09-06T22:10:21-04:00",
          "tree_id": "438e921396cef07dbb949a6b9406e949f3c93ca2",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/e464dda76e10cbd842ffadfbe9c0eb0bed9e9548"
        },
        "date": 1694053630364,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 3.4735,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.221,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 95.4175,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "fe6994c8f582f2983b11898a41c98e3328f4bbb8",
          "message": "Skip grpc in bump-deps.sh\n\nThe latest version of grpc is not compatible with the version containerd\nis using. Skip automatic updates.\n\nThis change also stops using the `-u` flag in `go get`. The flag causes\n`go get` to update transitive depdendencies which means that grpc was\ngetting update whenever we tried to update containerd.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2023-09-07T15:06:01-07:00",
          "tree_id": "9b6ac4ac3a67490f0c31dcc673a4475db8690fe3",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/fe6994c8f582f2983b11898a41c98e3328f4bbb8"
        },
        "date": 1694125753080,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 2.216,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 1.9675,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 181.7045,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "1e0057135d22a2bd91567200be8a73ead99bb63e",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: GitHub <noreply@github.com>",
          "timestamp": "2023-09-07T16:49:08-07:00",
          "tree_id": "1116478adde69f9e2fb42f43ce5bc7f04587b49b",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/1e0057135d22a2bd91567200be8a73ead99bb63e"
        },
        "date": 1694131831413,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 4.5845,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7874999999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 86.1515,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "b06aad0ad53dcd7a0c08e92b56a6237bad969e8f",
          "message": "Set fuse.Attr.Blocks to # of 512-byte blocks\n\nBefore this change, SOCI set fuse.Attr.Blocks to the number of\nblockSize-byte blocks instead of the expected number of 512-byte blocks.\nThis caused the files to appear sparse and uncovered a bug in go-fuse.\nOnce the go-fuse bug is fixed, there shouldn't be any functional\ndifference, but it causes unnecessary lseeks which we can eliminate.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2023-09-18T11:57:23-07:00",
          "tree_id": "ec128ba9f372c53384d67b818f2ad248ddec6512",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/b06aad0ad53dcd7a0c08e92b56a6237bad969e8f"
        },
        "date": 1695065086631,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 4.1265,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8129999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 249.3415,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "eebd84e352a64731a92412447c6dbfcd198328cd",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: GitHub <noreply@github.com>",
          "timestamp": "2023-09-21T13:38:39-04:00",
          "tree_id": "2bab2f344cc75b1bc12b09777499a4ef32944930",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/eebd84e352a64731a92412447c6dbfcd198328cd"
        },
        "date": 1695318881115,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 2.298,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 1.9905,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 76.5535,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "xiainx@gmail.com",
            "name": "Iain Macdonald",
            "username": "iain-macdonald"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "af3111d99f24e2653312682495e52dd91b2fa688",
          "message": "Protect access to node.ents and node.entsCached with a mutex in fs/layer/node.go\n\nSigned-off-by: Iain Macdonald <xiainx@gmail.com>",
          "timestamp": "2023-09-27T19:19:07-04:00",
          "tree_id": "5387197f5deb6917dde49a3c1fc182316b6c9c3a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/af3111d99f24e2653312682495e52dd91b2fa688"
        },
        "date": 1695858003161,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 3.621,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.2314999999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 97.075,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "52bd24d685711b33c3893a3a3b6540f97153c8e4",
          "message": "Fix integrations tests with cgroupv2\n\nWith cgroupv2, dind doesn't work out of the box because the inner docker\nprocess is in the (containerized) root cgroup so it can't create the\ninner container's cgroups because doing so would make the inner docker a\nprocess on an interior cgroup node. cgroupv2 only allows processes on\nthe leaf nodes.\n\nThe solution is to move docker to a child cgroup (called init) so that\nthe container can exist as a sibling.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2023-10-02T13:02:00-07:00",
          "tree_id": "e4e5cc9c570a3d592ace5c45948ce84f831df589",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/52bd24d685711b33c3893a3a3b6540f97153c8e4"
        },
        "date": 1696278364712,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 5.4515,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.0220000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 202.42950000000002,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "3dff0ad97b658b008fe9f0b98605b2a60f4a5839",
          "message": "Add extra comments on deprecated functions\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2023-10-02T15:15:32-07:00",
          "tree_id": "d754687fc7ca5d44b2fd2a9b5003812f7023cb6c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/3dff0ad97b658b008fe9f0b98605b2a60f4a5839"
        },
        "date": 1696286137395,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 3.7119999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2295,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 159.5795,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "turyasin@amazon.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "342eff60b4eee144fe7b92a125a79a301e53725a",
          "message": "Upgrade go-fuse to address LSEEK bug\n\nUpgrade go-fuse to commit fc2c4d3, as it contains the\nfix for the LSEEK bug that caused cp/mv/install on sparse\nfiles to hang.\n\nSigned-off-by: Yasin Turan <turyasin@amazon.com>",
          "timestamp": "2023-10-03T10:45:56-04:00",
          "tree_id": "b5d2b3bbc1496359609d8f6a1eb5a0a3de2ad572",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/342eff60b4eee144fe7b92a125a79a301e53725a"
        },
        "date": 1696345621650,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 4.587,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.1420000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 161.043,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "turyasin@amazon.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "f72ea9ceea656c4b1e0c1c9745550cf732c26cb2",
          "message": "Add support for CRI v1 API\n\nSigned-off-by: Yasin Turan <turyasin@amazon.com>",
          "timestamp": "2023-10-03T10:46:20-04:00",
          "tree_id": "65f15d1f31e3edf0aee01a339adb75ea246601ad",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f72ea9ceea656c4b1e0c1c9745550cf732c26cb2"
        },
        "date": 1696345643636,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 3.9909999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5145,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 119.6395,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "b5c2e7a05e6df6963f58da810d182245d60931ba",
          "message": "Support xattrs\n\nBefore this change, SOCI stored all PAX header records as linux xattrs.\nPAX header records are a generic key-value pair for TAR files, not\nspecifically linux xattrs. While go does support linux xattrs by\nprefixing them with SCHILY.xattr, since we didn't parse them back to\nlinux xattrs, they did not behave correctly with SOCI. The most likely\nway users would experience this is that file capabilities don't work\nwith SOCI.\n\nThis change keeps all PAX header records in the ztoc format, but parses\nout just the linux xattrs without the prefix when creating the\nfilesystem metadata from a ztoc.\n\nDocker, buildkit, buildah/podman, and kaniko all use the go\ntarHeader.Xattrs to add xattrs which uses the `SCHILY.xattr.` prefix.\nWhile there are technically other ways to encode xattrs (e.g.\n`LIBARCHIVE.xattr.`) it doesn't seem common.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2023-10-06T09:51:51-07:00",
          "tree_id": "ef8d0d55dc9b97763e485f351de050886fd5ea52",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/b5c2e7a05e6df6963f58da810d182245d60931ba"
        },
        "date": 1696612162991,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 2.947,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2640000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 103.2305,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "6fb58b582f4d01c9399387ef606ee23e36fc9e5b",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: GitHub <noreply@github.com>",
          "timestamp": "2023-10-06T09:52:12-07:00",
          "tree_id": "13b31f4d6018116cf13a4da02b84b52a3466a3fa",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/6fb58b582f4d01c9399387ef606ee23e36fc9e5b"
        },
        "date": 1696612337606,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 2.191,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 1.8635000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 124.7435,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "104c68c2c6e9c3e10770413862d17f237c9a2600",
          "message": "Add go-fuse logger\n\nsoci-snapshotter-gprc overrides the default logger to be a logrus logger\nwith debug as the write level. If the snapshotter is invoked with\n`--log-level debug`, then logs from e.g. `log.PrinLn` are visibile.\n\ngo-fuse uses this logging method to output a complete transaction of\nfuse operations keeping track of each request/response with a unique id.\nThe ID is only unique within a single server, so trying to parse the\nlogs is ambiguous since you don't know which server a response\ncorresponds to.\n\ngo-fuse recently added support for per-server loggers. This change uses\nthat functionality to add the layer digest to the logs from each fuse\nserver so request/response pairs can be unambiguously matched.\n\nIt also changes the log level of go-fuse logs to trace since there\nreally is no debug reason for enabling them.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2023-10-16T10:52:17-04:00",
          "tree_id": "e087b5bfa3e6a2ae50fe2ce44e6f5df2a4de7a04",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/104c68c2c6e9c3e10770413862d17f237c9a2600"
        },
        "date": 1697469280581,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 2.8975,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4105,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 174.427,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "turyasin@amazon.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "31a8bcc683f7522d146d0505d034558909e53433",
          "message": "Upgrade to go 1.21 to fix `go get` panic when upgrading dependencies.\n\nSigned-off-by: Yasin Turan <turyasin@amazon.com>",
          "timestamp": "2023-10-17T19:58:21-07:00",
          "tree_id": "c051abe9866d955621a3d549b524851ce6a47cf5",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/31a8bcc683f7522d146d0505d034558909e53433"
        },
        "date": 1697599040256,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 3.0975,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 1.939,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 106.99000000000001,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "68b8fee8acf27bb58b43a13ceefaf666613b980a",
          "message": "Move to github.com/containerd/log\n\nContainerd moved their log package from in tree\ngithub.com/containerd/containerd/log to it's own module at\ngithub.com/containerd/log. The in-tree log is deprecated as of 1.7.7\nwhich is tripping up the linter when we do the containerd update.\n\nThis change moves to the new log package.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2023-10-23T11:02:24-04:00",
          "tree_id": "c6be5553ef0715f5c024d418c9b892c06595b599",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/68b8fee8acf27bb58b43a13ceefaf666613b980a"
        },
        "date": 1698074715261,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 5.6345,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.0525,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 94.2575,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "114d5ddb8b8db27e5bd588afd30044fa65ed5e00",
          "message": "Add example config TOML\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2023-10-23T15:46:15-07:00",
          "tree_id": "c550b30a782e928c0abdc7830d6ffeba1aa2fde7",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/114d5ddb8b8db27e5bd588afd30044fa65ed5e00"
        },
        "date": 1698102727859,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 4.195,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.2744999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 211.96699999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "d85cdbe880f320f8f56de11d3fa00811b5dde0d3",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: GitHub <noreply@github.com>",
          "timestamp": "2023-10-24T17:22:16-07:00",
          "tree_id": "4d40fa282cc1b9c33c5e321e0bcdc1f4bc6ee12c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d85cdbe880f320f8f56de11d3fa00811b5dde0d3"
        },
        "date": 1698194345177,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 2.567,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.1630000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 76.85499999999999,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "83aa1d02e0b22e5ff7e0f90ff071080d02ca6a03",
          "message": "Update scripts with minor changes\n\nThis changeset adds consistent naming to shell scripts, adds copyrights\nto benchmark scripts, and changes shebangs to env bash to work in\nenvironments when bash is not under `/bin/`.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2023-10-26T08:21:36-07:00",
          "tree_id": "ebc50b2a859f3b208acc286de68f54345b856878",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/83aa1d02e0b22e5ff7e0f90ff071080d02ca6a03"
        },
        "date": 1698334838424,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 2.2640000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 1.967,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 205.13400000000001,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "turyasin@amazon.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "fe3fc9339a3fa5a3f602cfcbc21842bb8d3b9028",
          "message": "Add global FUSE failure metric\n\nAdded a global FUSE failure metric that is only ever incremented\nevery time block (5 mins).\n\nSigned-off-by: Yasin Turan <turyasin@amazon.com>",
          "timestamp": "2023-10-26T15:04:42-04:00",
          "tree_id": "da786762df60afd87214a13ca0944c39e4ffb79f",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/fe3fc9339a3fa5a3f602cfcbc21842bb8d3b9028"
        },
        "date": 1698348448597,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 3.359,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7265,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 92.743,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "49dc6a77a41175bca0dc74d43389c61edc171803",
          "message": "Add test against referrers API\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2023-10-27T10:31:47-07:00",
          "tree_id": "e9e58433bb8cd7b8480baf068fcd6a1d950a3d66",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/49dc6a77a41175bca0dc74d43389c61edc171803"
        },
        "date": 1698428814599,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 2.5175,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.1814999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 80.25800000000001,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "5af486cba306bf0b04da5e8b66072a13d259063a",
          "message": "Keep directories when SIGINT sent to daemon\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2023-10-30T12:37:17-07:00",
          "tree_id": "f9e335adb72eb5b0c9481810a79bf8f486f4f491",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/5af486cba306bf0b04da5e8b66072a13d259063a"
        },
        "date": 1698695679196,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 4.09,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 1.983,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 111.07150000000001,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "c41c572ff684055a1fa8b954921d12da30fbcdba",
          "message": "Improve benchmark make rules\n\nThis change improves benchmark make rules to reduce duplication, add\ndependencies between targets, and properly mark phony targets.\n\nIt also adds a new `BENCHMARK_FLAGS` option so that we can control how\nthe benchmarks run from make, e.g.\n\n```\nBENCHMARK_FLAGS='-count 10' make benchmarks\n```\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2023-10-31T10:21:35-07:00",
          "tree_id": "53226c875bfe716243a080b9a96688fd4625eb5c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/c41c572ff684055a1fa8b954921d12da30fbcdba"
        },
        "date": 1698773906142,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 2.5745,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.198,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 79.04599999999999,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "a8df3385dac204a450285f4119542d138c6b04fa",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: GitHub <noreply@github.com>",
          "timestamp": "2023-10-31T10:39:02-07:00",
          "tree_id": "0649b80f86f2131bb27d3ce71190587cae804f7b",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a8df3385dac204a450285f4119542d138c6b04fa"
        },
        "date": 1698774938144,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 4.627000000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.1449999999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 74.857,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "7557b6c3bcf91092c52f38e6f02afdbb38e54a32",
          "message": "Remove most references to ctr\n\nRemoved all references except from \"image rpull\" and \"run\".\n\"run\" is entirely delegated to ctr and thus probably not worth porting.\n\"image rpull\" uses more than just flags and might be a tad more\ndifficult to port over.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2023-10-31T14:19:54-07:00",
          "tree_id": "0ee27429a49842b9155c2a9279cbcb0dcdd63dce",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/7557b6c3bcf91092c52f38e6f02afdbb38e54a32"
        },
        "date": 1698788110806,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 2.3564999999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.017,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 77.4345,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "a8db74e2bc2637ffb89d510efba4025840fd5340",
          "message": "Add release automation on tag push\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2023-11-01T12:01:01-07:00",
          "tree_id": "8655ecc47d36a7ef6cda31d31423147d485e7ea8",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a8db74e2bc2637ffb89d510efba4025840fd5340"
        },
        "date": 1698865875251,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 1.5325,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 1.5535,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 43.922,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "c270e9aac507a4c71d558bc22fabf91c1c681e17",
          "message": "Bump github.com/docker/docker in /cmd\n\nBumps [github.com/docker/docker](https://github.com/docker/docker) from 23.0.5+incompatible to 24.0.7+incompatible.\n- [Release notes](https://github.com/docker/docker/releases)\n- [Commits](https://github.com/docker/docker/compare/v23.0.5...v24.0.7)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/docker/docker\n  dependency-type: indirect\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2023-11-01T12:00:05-07:00",
          "tree_id": "e51ab831f992c16885e27b4da5e825db9c06c4d6",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/c270e9aac507a4c71d558bc22fabf91c1c681e17"
        },
        "date": 1698865974556,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 1.6825,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 1.715,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 39.8585,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "3d74f165ab4a75840876f4f70d18d404f303e148",
          "message": "Bump github.com/docker/docker\n\nBumps [github.com/docker/docker](https://github.com/docker/docker) from 23.0.5+incompatible to 24.0.7+incompatible.\n- [Release notes](https://github.com/docker/docker/releases)\n- [Commits](https://github.com/docker/docker/compare/v23.0.5...v24.0.7)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/docker/docker\n  dependency-type: indirect\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2023-11-01T13:33:02-07:00",
          "tree_id": "3a3405cb57d34adc9f40b71ca59070ec9a5003e5",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/3d74f165ab4a75840876f4f70d18d404f303e148"
        },
        "date": 1698871916906,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 2.195,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 1.9035,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 81.994,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "ca55a07e2811d7fc0319b349a81990b2343d2bc6",
          "message": "Bump github.com/containerd/containerd\n\nThe previous dependabot commit somehow downgraded containerd.\nThis commit should bring it back to v1.7.8.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2023-11-02T10:27:22-07:00",
          "tree_id": "dd6550fe1c88b677d6112409f2def6affc495f03",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/ca55a07e2811d7fc0319b349a81990b2343d2bc6"
        },
        "date": 1698947106922,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 3.616,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.083,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 72.714,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "e616fa75dd1a01b9dc55232a7300efce055aa7f5",
          "message": "Add algorithm to default benchmarker index digests\n\nBefore this change, running the benchmarker with default images didn't\nwork as expected because the SOCI index digests were missing the\nalgorithm. This adds the algorithms so the default benchmarks work as\nexpected.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2023-11-02T16:49:39-07:00",
          "tree_id": "f2f168985065a78b7f96dc2a1add31770a201d34",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/e616fa75dd1a01b9dc55232a7300efce055aa7f5"
        },
        "date": 1698969842779,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 55.2275,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 4.796,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.6695,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "bed91dd46a947040b9bee09fefc6d0dec677940d",
          "message": "Log benchmark errors to stdout\n\nWhen manually running benchmarks with `testing.Benchmark`, the\nnon-configurable output writer is set to discard. This means that if the\nbenchmarker fails, the fatal logs are lost. This change wraps the\nbenchmarker fatal with a direct write to stdout.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2023-11-03T11:09:52-07:00",
          "tree_id": "10a6120080bd4cd762cc579791d808cbcdc3c23a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/bed91dd46a947040b9bee09fefc6d0dec677940d"
        },
        "date": 1699035511508,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 23.676000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.55,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.2765,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "c68b5c4172259d450f02f8e050ecad53b4a6214b",
          "message": "Bump actions/checkout from 3 to 4\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 3 to 4.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v3...v4)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2023-11-03T15:47:20-07:00",
          "tree_id": "93d03e782edc71d916507770f325c055226d124b",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/c68b5c4172259d450f02f8e050ecad53b4a6214b"
        },
        "date": 1699052331767,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 25.1655,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 5.257,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3935,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "turyasin@amazon.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "192b50eb6b16809f604599585a3a2c7004ac3aa9",
          "message": "Bump go-fuse to v2.4.1\n\nUpgrading go-fuse to a tagged revision which contains\nthe bug fix for the sparse file `cp/mv/install` bug on\nimages with coreutils version >= v9.0.\n\nSigned-off-by: Yasin Turan <turyasin@amazon.com>",
          "timestamp": "2023-11-07T15:50:32-05:00",
          "tree_id": "b050ecf4574d99b17b50b607ee525c572b24c535",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/192b50eb6b16809f604599585a3a2c7004ac3aa9"
        },
        "date": 1699391105299,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 37.0155,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.0665,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.9355,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "f25e4591adb3524981f2dafb19b196453d7f201a",
          "message": "Allow benchmarks config as json\n\nBenchmarks can currently be passed as a csv file. This additionally adds\njson as an option to make it not order dependent and to allow us to add\nmore complex options in the future (e.g. mounts).\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2023-11-08T11:52:53-08:00",
          "tree_id": "6900591438deee7739ff3aa04b4f6977d1ca789e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f25e4591adb3524981f2dafb19b196453d7f201a"
        },
        "date": 1699473743768,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 22.365000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4850000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.544,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "bc17f0851c97218562bf7786a940f37904a44758",
          "message": "Remove \"soci run\" from CLI\n\nWith the effort to remove ctr code from CLI, we removed `soci run`,\nas it ran `ctr run` under the hood with no additional functionality.\nIn the testing suite, `soci run` has been replaced in favor of\n`nerdctl run` for similar reasons to above.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2023-11-08T12:00:37-08:00",
          "tree_id": "eb0f665e3fc6779665c3c9061751ae4ed663d772",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/bc17f0851c97218562bf7786a940f37904a44758"
        },
        "date": 1699474144207,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 17.0995,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.51,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.4220000000000002,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "1cafe7c668de7dfeba8c5f573bfc58b5c5b07940",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: GitHub <noreply@github.com>",
          "timestamp": "2023-11-08T11:53:12-08:00",
          "tree_id": "1a5da9f95d6de6f5083a9908da352d04a2f1321b",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/1cafe7c668de7dfeba8c5f573bfc58b5c5b07940"
        },
        "date": 1699474351550,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 59.0485,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 4.9805,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.5229999999999997,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "8dfb7071444c53c3bbdc8c10cbc45eb940186589",
          "message": "Switch release workflow to on.push\n\nBefore this change, the release workflow was running when creating a\nbranch.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2023-11-14T11:35:24-08:00",
          "tree_id": "26af82720df0e8873c20a4fa461902ad82469d07",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/8dfb7071444c53c3bbdc8c10cbc45eb940186589"
        },
        "date": 1699991111876,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 47.488,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.495,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.616,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@tuananh.org",
            "name": "Tuan Anh Tran",
            "username": "tuananh"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "3aaee249831a3c45152acfdd05b3cdd1e83187a2",
          "message": "fix: trim unix:// prefix for address flag\n\nSigned-off-by: Tuan Anh Tran <me@tuananh.org>",
          "timestamp": "2023-11-14T20:53:31-08:00",
          "tree_id": "9cf995711952c3013521e9b0d94a55a18b9608bc",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/3aaee249831a3c45152acfdd05b3cdd1e83187a2"
        },
        "date": 1700024503628,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 19.5355,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.491,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.4975,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@tuananh.org",
            "name": "Tuan Anh Tran",
            "username": "tuananh"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "bfd6bb6112413e647db6e5625628de2a842a8a10",
          "message": "feat: export emptyindex error when ztoc empty\n\nSigned-off-by: Tuan Anh Tran <me@tuananh.org>",
          "timestamp": "2023-11-15T14:31:51-05:00",
          "tree_id": "76509bc88bb8da16a7313a0d98683f7ba74713b2",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/bfd6bb6112413e647db6e5625628de2a842a8a10"
        },
        "date": 1700077214158,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 19.811,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.433,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.4415,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "f6759462a16208204a8e2da5195efdbf172068d2",
          "message": "Add image-specific options to benchmarker\n\nAll of our existing benchmark images are run with the same set of containerd\noptions which are only configurable at the test level to control things\nlike which snapshotter is used.\n\nThis is a problem for benchmarking GPU workloads, for example, where we need to\npass additional options to mount the GPU in the container which don't\napply to all images in the test.\n\nAdditionally, our benchmarker assumes that the benchmarked images\nrequire no configuration, however this can make experimentation hard in\ncases where a single base-image can be used for multiple use cases\ndepending on environment variables, confiration mounts, etc.\n\nThis change adds the ability to configure image-specific options when\nloading benchmarks from json. The options are not required and if not\npassed, the benchmarker will behave as it did before this change.\n\nThe set of options available in this change are those that were\nnecessary for benchmarking the LLM workloads that I was trying to test.\nThey are not comprehensive, but can be built upon as use cases arise.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2023-11-15T15:58:08-08:00",
          "tree_id": "c0284443fb1a4262865509a911539609ccf90ce8",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f6759462a16208204a8e2da5195efdbf172068d2"
        },
        "date": 1700093158367,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 18.444499999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.309,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.3355000000000001,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "87ab22b4d4f0ad7f069e3a0dd71487529c1b67e3",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: GitHub <noreply@github.com>",
          "timestamp": "2023-11-16T08:56:04-08:00",
          "tree_id": "6bcc78163298c03b8acfcdc5dd7f17ba7e6624ca",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/87ab22b4d4f0ad7f069e3a0dd71487529c1b67e3"
        },
        "date": 1700154380897,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 22.308500000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.622,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.7595,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "e1c66c057b5de0afb278058519ea20844309504a",
          "message": "Redact HTTP query values from logs\n\nHTTP client logs are mostly disabled with the exception of a request\nretry log. The issue observed is that error messages may contain the\nfull HTTP request including the query component which can contain\nsensitive information like credentials or session tokens. To prevent\nleaking sensitive information, this change will redact HTTP query values\nfrom log messages.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2023-11-17T11:00:27-05:00",
          "tree_id": "4f20d050b4267fdd5f9eee60638de4d5c7b4d540",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/e1c66c057b5de0afb278058519ea20844309504a"
        },
        "date": 1700237689186,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 69.512,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4575,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.8705000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@tuananh.org",
            "name": "Tuan Anh Tran",
            "username": "tuananh"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "e6dfa2426f39ca083166c8c9bca72610f34bd8ed",
          "message": "fix: remove unnecessary conversion\n\nSigned-off-by: Tuan Anh Tran <me@tuananh.org>",
          "timestamp": "2023-11-17T17:03:12-08:00",
          "tree_id": "ee90030e5a52b5b5c5cc4dc726ed6710040dbd21",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/e6dfa2426f39ca083166c8c9bca72610f34bd8ed"
        },
        "date": 1700269957094,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 47.3985,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.35,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.5785,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "turyasin@amazon.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "6dcfca7bc0c70b00a5f23813d468379d6fbc8de5",
          "message": "Support re-authentication on 403\n\nAlthough in most cases 403 responses represent authorization\nissues that generally cannot be resolved by re-authentication,\nsome registries like ECR, will return a 403 on credential\nexpiration. We will attempt to re-authenticate only if the\nresponse body indicates credential expiration.\n\nRef: https://docs.aws.amazon.com/AmazonECR/latest/userguide/common-errors-docker.html#error-403\n\nSigned-off-by: Yasin Turan <turyasin@amazon.com>",
          "timestamp": "2023-11-20T11:16:12-05:00",
          "tree_id": "ea5f244f00095de13836e211f3bf733f3d7157ab",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/6dcfca7bc0c70b00a5f23813d468379d6fbc8de5"
        },
        "date": 1700497719147,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 23.8985,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3805,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.285,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "39aec385976cb8a2e9b7eef754754143fa76c47c",
          "message": "Add unpack stats to benchmarker\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2023-11-22T12:03:11-08:00",
          "tree_id": "8f1cec2ecbe03e4ccf9380e6de5a4cd7da142e82",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/39aec385976cb8a2e9b7eef754754143fa76c47c"
        },
        "date": 1700684017711,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 18.4975,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.269,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.4754999999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "21ec5445ea5e0908861e60e92cbdcd70d3251c93",
          "message": "Enable build workflow for release branches\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2023-11-22T13:21:25-08:00",
          "tree_id": "84405cc3b84969b99dcdfb52381154e9711b7823",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/21ec5445ea5e0908861e60e92cbdcd70d3251c93"
        },
        "date": 1700688680980,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 45.456,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.319,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6820000000000004,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "34e03174462b00b48b8ecbbe25d75dc6c53c8d06",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: GitHub <noreply@github.com>",
          "timestamp": "2023-11-29T15:33:47-05:00",
          "tree_id": "53f5afd4f99bf2d3fec7b3e365cce33961ee1454",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/34e03174462b00b48b8ecbbe25d75dc6c53c8d06"
        },
        "date": 1701290573672,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 19.225499999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5214999999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6225,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "turyasin@amazon.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "cf25e82c4f729232981c5146890055da518007b3",
          "message": "Store file name as is in metadata DB\n\nRight now, when converting the TOC to metadata entries, we call `path.Clean`\non every file name before writing it to metadata DB. Calling `path.Clean`\non a directory path removes the trailing separator. This isn't directly a problem\nsince we only ever perform TAR header file name validation on file reads, not\ndirectories, since the kernel VFS disallows reads on directories (`EISDIR`).\nCleaning the path, however, also removes the current working directory token\n(`./`) from a path. This means that if a path in a TAR file were prefixed with\n`./`, we would clean the path, removing the `./`, in turn causing our TAR header\nfile name validation check to fail when we attempt to read from the file.\nTo avoid TAR edge cases like this one, we should store TAR names as is in\nour metadata DB.\n\nSigned-off-by: Yasin Turan <turyasin@amazon.com>",
          "timestamp": "2023-12-07T11:41:06-05:00",
          "tree_id": "568172f3946feb88fd9610a67f0f34b4806247a5",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/cf25e82c4f729232981c5146890055da518007b3"
        },
        "date": 1701967868788,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 24.1175,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3865,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.0585,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "d43b09491beced4c09273659e8b0676a43994b27",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: GitHub <noreply@github.com>",
          "timestamp": "2023-12-08T13:57:32-05:00",
          "tree_id": "3e6ee8095f6506875e974a78b7a912114b7415e8",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d43b09491beced4c09273659e8b0676a43994b27"
        },
        "date": 1702062682790,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 63.051500000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.511,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.3345000000000002,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "57b3b667cd2d96bdc34281b0db58bbdefac18a39",
          "message": "Free zTOC from memory\n\nBefore this change, the uncompressed zTOC would stay in memory. This\nwas because when converting the full uncompressed bytes into a struct,\nwe erreneously retained a reference to the original byte array in\nztoc.Checkpoints, because compressionInfo.CheckpointsBytes() returns\na slice of the uncompressed bytes. This change copies the bytes into\na dedicated buffer to free up the full uncompressed byte array.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2023-12-08T15:07:17-08:00",
          "tree_id": "24c7d75997cc2ae4f63cb9c5b552f88b6ff9db98",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/57b3b667cd2d96bdc34281b0db58bbdefac18a39"
        },
        "date": 1702077454827,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 25.541,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2960000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4855,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "8752222b64ecf6173468e3286c5d02071ec1d4b5",
          "message": "Bump actions/setup-go from 4 to 5\n\nBumps [actions/setup-go](https://github.com/actions/setup-go) from 4 to 5.\n- [Release notes](https://github.com/actions/setup-go/releases)\n- [Commits](https://github.com/actions/setup-go/compare/v4...v5)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-go\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2023-12-11T07:54:55-08:00",
          "tree_id": "d9af9a69647dbe0ab0c472408f548b6ade53466c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/8752222b64ecf6173468e3286c5d02071ec1d4b5"
        },
        "date": 1702310609291,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 19.887,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2935,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.375,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "f8a6d298e741c4871bee930df32a1577c2062562",
          "message": "Adds a newline to pretty print JSON\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2023-12-11T13:20:10-08:00",
          "tree_id": "c03896464f8e23b94950362b9910a1ad008694bc",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f8a6d298e741c4871bee930df32a1577c2062562"
        },
        "date": 1702330170199,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 23.432000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3715,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.947,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "7044591a8acbe9148cf5e740540d894840210a7f",
          "message": "Fix index info command with containerd content store\n\nPreviously SOCI CLI index info command would fail with context deadline\nexceeded error when the content store was set to containerd. The root\ncause was the default global duration for the app context is zero if not\nset. The result was Go context with an immediate deadline thus resulting\nin the error. The fix is to not set a deadline if the duration is zero.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2023-12-11T13:20:32-08:00",
          "tree_id": "12c0ae241bca30706abc3dd2a667691d0d77079a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/7044591a8acbe9148cf5e740540d894840210a7f"
        },
        "date": 1702330267324,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 23.328000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2095000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3685,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "5d1022b0def534e457fd0f649b99e3874dc38eaa",
          "message": "Update Go version in CI to v1.20.12\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2023-12-12T10:34:32-08:00",
          "tree_id": "4253100a6509502208864c5e41005b382f37c038",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/5d1022b0def534e457fd0f649b99e3874dc38eaa"
        },
        "date": 1702406757414,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 65.606,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.338,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.971,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "carlhilt@amazon.com",
            "name": "Carl Hiltbrunner",
            "username": "Subzidion"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "462303a7635a3df834e84a9cbcc15d3efa1b62bc",
          "message": "Log successful startup of soci-snapshotter-grpc\n\nSigned-off-by: Carl Hiltbrunner <carlhilt@amazon.com>",
          "timestamp": "2023-12-15T09:36:03-08:00",
          "tree_id": "69b9c908e95cca8c2d02c1375ec74784a915484a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/462303a7635a3df834e84a9cbcc15d3efa1b62bc"
        },
        "date": 1702662473129,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 50.6725,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2960000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.296,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "d40fe8b3d990ffe88af9d9fb20ac020145670af9",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: GitHub <noreply@github.com>",
          "timestamp": "2023-12-15T15:01:56-08:00",
          "tree_id": "1f1eb1257f1687ea7651ed8d81ea91dd22e34d76",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d40fe8b3d990ffe88af9d9fb20ac020145670af9"
        },
        "date": 1702681870570,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 21.6645,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3255,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.6155,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "b09af65431afdbef231ea932e3fd994d1910e8ff",
          "message": "Bump actions/download-artifact from 3 to 4\n\nBumps [actions/download-artifact](https://github.com/actions/download-artifact) from 3 to 4.\n- [Release notes](https://github.com/actions/download-artifact/releases)\n- [Commits](https://github.com/actions/download-artifact/compare/v3...v4)\n\n---\nupdated-dependencies:\n- dependency-name: actions/download-artifact\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2023-12-18T07:21:08-08:00",
          "tree_id": "c883aeeeef2bc97491303d65ff53a3da1ecbbf43",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/b09af65431afdbef231ea932e3fd994d1910e8ff"
        },
        "date": 1702913489773,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 48.079,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.299,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.5465,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "579268175a0fdde7c54ef14da0f57424d27b7dd8",
          "message": "Remove test dependency on docker-compose\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2023-12-18T07:23:33-08:00",
          "tree_id": "9a83a3257e40a625e3aa8c0cd16f0254772fd1a0",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/579268175a0fdde7c54ef14da0f57424d27b7dd8"
        },
        "date": 1702913523291,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 21.439999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3415,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.5235000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "74be0dae7e05d68428fef0a3b37173c7af51bd7d",
          "message": "Remove \"image rpull\" from CLI\n\nAs an effort to streamline our CLI usage, \"image rpull\" has been removed.\nWhile it technically retains some functionality special to SOCI, it is\nultimately up to the CLI to pass the requisite parameters to the remote\nsnapshotter.\n\nThis also removes the last of our references to ctr.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2023-12-20T09:51:05-08:00",
          "tree_id": "43d866002e1b18ba9b4782468a09a9a9e3b3ce54",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/74be0dae7e05d68428fef0a3b37173c7af51bd7d"
        },
        "date": 1703095459267,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 83.7735,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3810000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.131,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "680cbba65e8e81ceac04284698cc32ab583f480e",
          "message": "Add documentation for most TOML variables\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2023-12-20T13:39:08-08:00",
          "tree_id": "0ebcae466efd28c0a6d3bdada5942101c6fad9ae",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/680cbba65e8e81ceac04284698cc32ab583f480e"
        },
        "date": 1703108943892,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 31.993499999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.246,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.166,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "26cd9bc358cd4f560dda30128f102dc2f60b8de9",
          "message": "Change LogMonitor to look for correct string\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2023-12-20T13:39:28-08:00",
          "tree_id": "6a65d1f5ca7f9384acaf44253b315e170ab9f9d9",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/26cd9bc358cd4f560dda30128f102dc2f60b8de9"
        },
        "date": 1703109050937,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 40.2215,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.307,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.355,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "9eeadeb0ddf04558e85e5d652e02bf3ab54c4616",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: GitHub <noreply@github.com>",
          "timestamp": "2023-12-20T15:38:59-08:00",
          "tree_id": "fbaee144c35b51583693af0d63a48f80647140b8",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9eeadeb0ddf04558e85e5d652e02bf3ab54c4616"
        },
        "date": 1703116253376,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 56.5215,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2744999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.1624999999999996,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "turyasin@amazon.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "666ef0467e8111d1e57a43d9273ac8bcc770edca",
          "message": "Unified HTTP client\n\nRight now, the snapshotter maintains a single HTTP client for fetching\nSOCI artifacts and `n` clients for every layer in an image (used to fetch\nspans/layers). Every client maintains its own credential cache, meaning\nwe have to re-authenticate an extra `n` times every time we need to fetch/\nrefresh credentials. This change unifies client creation at a global level\n(a single global retryable client) and authentication at an image level,\nwhere we we create a new `AuthClient` for every image. The AuthClient is\nresponsible for authenticating with registries and sending the request\nout via it's inner retryable HTTP client. This effectively reduces the\namount of round trips we make to registries/authorization servers,\nreducing the risk of network failures.\n\nThis change also fixes a bug in our blob/http fetcher where we always\ncache the base blob URL as the redirected/\"real\" URL, even if the\nblob existed in a nested storage backend.\n\nSigned-off-by: Yasin Turan <turyasin@amazon.com>",
          "timestamp": "2023-12-21T19:09:05-05:00",
          "tree_id": "d9440d0145a0b7530fc3c228316c60f6c79d151e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/666ef0467e8111d1e57a43d9273ac8bcc770edca"
        },
        "date": 1703204325563,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 39.4205,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.247,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.084,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anhtt109@vpbank.com.vn",
            "name": "Tuan Anh Tran"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "91ce7a8fcb74deb01a950b891b7c8ad5d0dcb2e1",
          "message": "fix: fix: strip path in release tar\n\nSigned-off-by: Tuan Anh Tran <anhtt109@vpbank.com.vn>",
          "timestamp": "2023-12-24T23:39:32-08:00",
          "tree_id": "b588108a93af66d065e4a1fc252b7b9c93e4f093",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/91ce7a8fcb74deb01a950b891b7c8ad5d0dcb2e1"
        },
        "date": 1703490544418,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 43.383500000000005,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.285,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6660000000000004,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "00b3501b309d13c8e00e8c244c55476943cdfbb6",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: GitHub <noreply@github.com>",
          "timestamp": "2023-12-28T12:27:50-05:00",
          "tree_id": "65e67be48e29664c95e19c5fcfebb922ad3925aa",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/00b3501b309d13c8e00e8c244c55476943cdfbb6"
        },
        "date": 1703785035630,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 42.006,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2805,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.742,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "4d0cf944bc61d727a9a6c4b905caef4992451c93",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: GitHub <noreply@github.com>",
          "timestamp": "2024-01-03T10:08:58-08:00",
          "tree_id": "af4f98884c8ee9d8b0bc62d11e3794c34b84dc4c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/4d0cf944bc61d727a9a6c4b905caef4992451c93"
        },
        "date": 1704305967139,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 44.916,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2430000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.868,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "f925c9d9c1e8ca02fc6059467331d8d0dd2bede4",
          "message": "Add ztoc generation benchmark\n\nWe have benchmarks for pulling and running images with OverlayFS vs\nSOCI, but we don't have any benchmarking for how long it takes to build\nztocs. This adds a benchmark for building ztocs to give us directional\ninformation about how the changes we make affect build times.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2024-01-05T14:45:29-08:00",
          "tree_id": "a93c448548cb6f6cc723e903be03c9548cd332ae",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f925c9d9c1e8ca02fc6059467331d8d0dd2bede4"
        },
        "date": 1704495122318,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.453,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4005,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.4915,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "88bcf75788de454dd03137b65ed29c7e662e0333",
          "message": "Add verification step to release automation\n\nThis change includes enhancements to the release automation workflow.\nThe primary focus is adding a release artifact verification script to\nthe automation to validate release artifact contents and checksums.\n\nOther minor changes include reordering of release automation workflow\njobs and declaration of job environment variables to resolve warnings.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-01-05T17:53:13-06:00",
          "tree_id": "a5c0a4662d4f3a3e6f689665fc4889f0b8866402",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/88bcf75788de454dd03137b65ed29c7e662e0333"
        },
        "date": 1704499236189,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 20.589,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3635,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.6280000000000001,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "44ab5b734c6141b1edc72a3b9cc0df9dd840919d",
          "message": "Fix containerd socket address when using containerd as content store\n\nPreviously the CLI and snapshotter service would use\n'/run/containerd/containerd.sock' as the containerd socket when using\ncontainerd as content store. This resulted in errors for users not using\nthe default install path for containerd. This change allows for pass\nthrough of `--address` flag to content store and configuration of\ncontaienrd socket in SOCI config.toml.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-01-09T09:12:19-06:00",
          "tree_id": "83043e1d13d0c3d40a0d4c04f18fb2c65e7668eb",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/44ab5b734c6141b1edc72a3b9cc0df9dd840919d"
        },
        "date": 1704813573788,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.4765,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4050000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.276,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "turyasin@amazon.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "a8d99b93c13c9f96e771ce36cdf395bf80f7a88d",
          "message": "Revert Credential function signature\n\nCommit 666ef04 introduced the notion of an `AuthClient`. We create new\n`AuthClient`'s for every unique image reference since credentials can be\nscoped to specific images/repositories. This also included mirrors,\nmeaning mirror credentials are completely independent of the host\ncredentials. For the most part this is correct, but the CRI\nimplementation in `containerd` does not do this, instead they try to use\nthe same CRI/kubelet credentials for every endpoint (host and mirrors),\nunless there are host credentials directly provided in the config. We should\nadopt this same policy as-well. This means we'll have to re-introduce the\n`host` argument in our `Credential` type, so that when we attempt to get\ncredentials through our CRI implementation for a mirror, we try to use\nthe credentials for the base host first. If that fails, we can try other\ncredential providers using the `host` argument as our index.\n\nThis also prevents us from blindly sending the credentials we have\ncached in our CRI implementation for a specific image reference when the\nauthorizer asks for a set of credentials for a host.\n\neg: If we make a request for image ref `host.io/namespace/repo:latest`\nand we somehow get a 401 response from some other host `differenthost.io`,\nwe shouldn't send the credentials for `host.io/namespace/repo:latest`.\n\nSigned-off-by: Yasin Turan <turyasin@amazon.com>",
          "timestamp": "2024-01-09T10:13:03-05:00",
          "tree_id": "5f22db046f18ff2a283a58d4d26e652fe5dd2515",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a8d99b93c13c9f96e771ce36cdf395bf80f7a88d"
        },
        "date": 1704813607678,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.6995,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3475,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.104,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "95c139e65a4bdfca058cec324403afad0f8fcd58",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: GitHub <noreply@github.com>",
          "timestamp": "2024-01-10T14:07:37-05:00",
          "tree_id": "24b0d034d0bf46740134b1584469109e254b4365",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/95c139e65a4bdfca058cec324403afad0f8fcd58"
        },
        "date": 1704914092735,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.3205,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.291,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.4355,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "2b56440396ffcb8403e82b1f57d528704a5b2084",
          "message": "Eagerly resolve local blobs\n\nFor local snapshots, we previously encountered a bug where the\nsize of a layer was resported as zero in its descriptor. This caused the\nFetch function to attempt to resolve it as a manifest, which would then\ncause the local snapshot to defer to container runtime, causing\ncontainerd to fetch all remaining layers ahead of time.\nThis change resolves the local blob earlier to populate\nthe size field, avoiding this issue.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-01-10T12:31:36-08:00",
          "tree_id": "b595ef98cc1cd0b41af9e7e8c5c817ea505a36c5",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/2b56440396ffcb8403e82b1f57d528704a5b2084"
        },
        "date": 1704919123126,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.777000000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.282,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.935,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "47839a01b06ce50c6f5415e4c13ecfc6d75b0f72",
          "message": "Run build workflow on change\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-01-11T10:41:00-08:00",
          "tree_id": "5e1c5f3e0862812a770eea6e538f1f7adb34f34e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/47839a01b06ce50c6f5415e4c13ecfc6d75b0f72"
        },
        "date": 1704998849275,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.798,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2645,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.4205,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "21181edae6b06ce5511bf72eb8204c853fee3ae1",
          "message": "Update containerd versions in workflows\n\nv1.6.19 -> v1.6.26\nv1.7.0 -> v1.7.11\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-01-11T13:44:06-08:00",
          "tree_id": "71870bc042f89c39d6228997516958c1d25c44dd",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/21181edae6b06ce5511bf72eb8204c853fee3ae1"
        },
        "date": 1705010053620,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 44.393,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.574,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.7325,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "9edd90fdd030672ec7383a20ecc91f3da304fa24",
          "message": "Update Go version in workflows\n\nv1.20.12 -> v1.20.13\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-01-11T15:35:34-08:00",
          "tree_id": "04631c82256e8abfe3d6f1addb9b702fd8f802dd",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9edd90fdd030672ec7383a20ecc91f3da304fa24"
        },
        "date": 1705016723955,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 36.551,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.306,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.7585,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "adaef47049c7a81ec4461cbe72a31508edd09728",
          "message": "Add +x to scripts/verify-release-artifacts.sh\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-01-12T15:25:53-08:00",
          "tree_id": "7d53fe978bcc9641639fd2f9acacee421c3a1433",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/adaef47049c7a81ec4461cbe72a31508edd09728"
        },
        "date": 1705102384728,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.058,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2729999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3810000000000002,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "c1152e9549df07609e6d31c0016e954bcbf71191",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: GitHub <noreply@github.com>",
          "timestamp": "2024-01-16T12:41:16-06:00",
          "tree_id": "14b917355e6147b7fa7335f43aa0a2e4b36d35f6",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/c1152e9549df07609e6d31c0016e954bcbf71191"
        },
        "date": 1705431018782,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 26.4255,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3155,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.656,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davanum@gmail.com",
            "name": "Davanum Srinivas",
            "username": "dims"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "ece7c95acd735292d78b52f7daa6219396cc5d1b",
          "message": "Call fs.Unmount only if needed\n\nSigned-off-by: Davanum Srinivas <davanum@gmail.com>",
          "timestamp": "2024-01-16T14:03:44-06:00",
          "tree_id": "56769120b2b7ccae7718208b767d4081bc65a910",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/ece7c95acd735292d78b52f7daa6219396cc5d1b"
        },
        "date": 1705435976552,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 45.8015,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.341,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.008,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davanum@gmail.com",
            "name": "Davanum Srinivas",
            "username": "dims"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "335515f746f50c964ed48159257e1aeba04805b6",
          "message": "Leave Debug breadcrumbs for snapshotter functions called\n\nSigned-off-by: Davanum Srinivas <davanum@gmail.com>",
          "timestamp": "2024-01-17T16:05:55-05:00",
          "tree_id": "d14ab6a942093823a58e7c3a4b59a32a491cbfac",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/335515f746f50c964ed48159257e1aeba04805b6"
        },
        "date": 1705526061903,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 25.5775,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.356,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3819999999999997,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "9731bb29b37b0fb4e5b2c4f366f05eb38b4464da",
          "message": "Disable release note generation in release automation\n\nAs part of the v0.5.0 release, automation generated release notes which\nincluded every commit in history. Instead the desired effect was to only\ninclude the diff since the last release. Disabling for now until another\nsolution is found.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-01-22T09:06:06-06:00",
          "tree_id": "200c2b6be8e694e5f1f894c12225f557033b6610",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9731bb29b37b0fb4e5b2c4f366f05eb38b4464da"
        },
        "date": 1705936387298,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 10.893999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.45,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.9575,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "akihiro.suda.cz@hco.ntt.co.jp",
            "name": "Akihiro Suda",
            "username": "AkihiroSuda"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "8d2b306690f9484a21c29963c6c56315580258fa",
          "message": "fs/source: drop indirect dependency on k8s.io/cri-api\n\nnerdctl imports `soci-snapshotter/fs/source` but does not want to import\nk8s.io/cri-api\n\nSee containerd/nerdctl PR 2761\n\nSigned-off-by: Akihiro Suda <akihiro.suda.cz@hco.ntt.co.jp>",
          "timestamp": "2024-01-23T09:44:19-06:00",
          "tree_id": "17c65e4452569ff175e57513fd42ad066fb400f6",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/8d2b306690f9484a21c29963c6c56315580258fa"
        },
        "date": 1706025060106,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.283999999999999,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.349,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.5245,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "b81ba3ba594a5857e9e1d3e63ce09c6fb7ef1f58",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: GitHub <noreply@github.com>",
          "timestamp": "2024-01-23T10:29:09-08:00",
          "tree_id": "ad5bce5caa577b6818c311c80ea34d5a9e149280",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/b81ba3ba594a5857e9e1d3e63ce09c6fb7ef1f58"
        },
        "date": 1706035007676,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.366,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3095,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.8515,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "db7df3ab2a840bc927417a84448263885b3e21ff",
          "message": "Fix file descriptor leak\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-01-23T11:07:22-08:00",
          "tree_id": "4bb28524fbd14033535eaa41d6d75e165576cd76",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/db7df3ab2a840bc927417a84448263885b3e21ff"
        },
        "date": 1706037436678,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 51.8955,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3565,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.2030000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "ee0693e125229dc60bbd052e9808a10636d675c0",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: GitHub <noreply@github.com>",
          "timestamp": "2024-02-01T22:07:32-06:00",
          "tree_id": "dcd7e913a34d996e60ad9e2c7d1b4dd14f0a0888",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/ee0693e125229dc60bbd052e9808a10636d675c0"
        },
        "date": 1706847392175,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 17.26,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.342,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.974,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "04a83aaa56243152a0c14828a12cb810997ea6d8",
          "message": "Modify artifact verification script\n\nAllowed artifact verification to be called without having to cd into\nthe release directory\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-02-02T15:24:48-08:00",
          "tree_id": "cd20bdccb2420224875483d34a685875ac332b02",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/04a83aaa56243152a0c14828a12cb810997ea6d8"
        },
        "date": 1706916724047,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.6665,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2535,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.4175,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "f5333b01e5ca34fa8221f79a8a116e014e51ce08",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: GitHub <noreply@github.com>",
          "timestamp": "2024-02-06T15:20:58-06:00",
          "tree_id": "5cd3e2bb37e7ecaf2ad60e8f666db15103cf01ef",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f5333b01e5ca34fa8221f79a8a116e014e51ce08"
        },
        "date": 1707255076107,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 45.927,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3245,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.9545,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "159e1a49352a822cea37b96def89166ce9b84cb7",
          "message": "Bump peter-evans/create-pull-request from 5 to 6\n\nBumps [peter-evans/create-pull-request](https://github.com/peter-evans/create-pull-request) from 5 to 6.\n- [Release notes](https://github.com/peter-evans/create-pull-request/releases)\n- [Commits](https://github.com/peter-evans/create-pull-request/compare/v5...v6)\n\n---\nupdated-dependencies:\n- dependency-name: peter-evans/create-pull-request\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-02-06T13:30:17-08:00",
          "tree_id": "0fc4616039af9921c6b677f414c4096387c49552",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/159e1a49352a822cea37b96def89166ce9b84cb7"
        },
        "date": 1707255407046,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 10.943999999999999,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.228,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.7725,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "0065fb0e834ee5c81cf60fe36f0b072f1c0393d0",
          "message": "Remove testing from release workflow\n\nTesting on tag push is somewhat redundant since we will not be pushing\nout new versions unless the previous commit has passing tests, and\nmanual testing on ARM must be done before the release tag is pushed, so\nthis just saves us some time.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-02-06T16:48:02-08:00",
          "tree_id": "08e3a29b7fa38bc62549842128b9e0e32865a5c6",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0065fb0e834ee5c81cf60fe36f0b072f1c0393d0"
        },
        "date": 1707267318315,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.3415,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2565,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.351,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "2e3df4a92415ff02ccc76ed9ceb1c25ef9b5c75f",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-02-13T19:04:09-06:00",
          "tree_id": "3cb855e8c7f8f83aa00a0f752555989f1105e642",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/2e3df4a92415ff02ccc76ed9ceb1c25ef9b5c75f"
        },
        "date": 1707873410130,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 56.120000000000005,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2779999999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.5755,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "e3b7acbff3356dc69c89a77dad5708546600b164",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-02-20T13:02:22-08:00",
          "tree_id": "2ce6f05629dd20766d7a434efbf12fcc1e332ef0",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/e3b7acbff3356dc69c89a77dad5708546600b164"
        },
        "date": 1708463607576,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 50.531,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.377,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.1275,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "ae21d2640e9e409f73afa2c932a2965fbddb4994",
          "message": "Remove unparsed references from zTOC\n\nOur current zTOC structure uses more memory than needed. Specifically,\nthe Checkpoints and FileMetadata arrays only get called once, yet they\ncannot be freed because the SpanManager retains a reference to them,\ndespite never needing either past their initial calls. This is an\ninherent design flaw with our zTOC APIs, and this fix is a temporary\nworkaround to increase performance. Once we can flesh out the zTOC\nAPI, this solution can be much more elegant, or even unneeded.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-02-26T15:28:08-08:00",
          "tree_id": "c1f0537042b441dfe3464ae0b4b8af168c972d9a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/ae21d2640e9e409f73afa2c932a2965fbddb4994"
        },
        "date": 1708990557268,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.279,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4074999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.6384999999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "turyasin@amazon.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "committer": {
            "email": "66654647+turan18@users.noreply.github.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "distinct": true,
          "id": "3cd8cd448a09b4f9d69213da3075b3d045fd6a73",
          "message": "Ensure bbolt KV pairs are inserted in key sorted order\n\nSigned-off-by: Yasin Turan <turyasin@amazon.com>",
          "timestamp": "2024-02-27T10:04:12-05:00",
          "tree_id": "8e93e925895b910d945fcfa0c0090ae2aeb0c7f6",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/3cd8cd448a09b4f9d69213da3075b3d045fd6a73"
        },
        "date": 1709046697970,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.692,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4175,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.8795,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "ba1058799622817963cbb694f0d9a3e5d3c2d9d5",
          "message": "Add concurrency limits\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-02-27T09:50:22-08:00",
          "tree_id": "eecb6b370deb0b58ff7cad4e5b019713c4d27469",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/ba1058799622817963cbb694f0d9a3e5d3c2d9d5"
        },
        "date": 1709056648725,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.823,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.332,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.556,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "acbe54dc00b7c8ac2d8bbe4a84b139c64add4ec5",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-02-29T06:28:14-08:00",
          "tree_id": "2781bd169aeb9e0dcbe033099a195b0398f05081",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/acbe54dc00b7c8ac2d8bbe4a84b139c64add4ec5"
        },
        "date": 1709217484064,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 23.692999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.418,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.7904999999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "0b85085ef6a20e1ef9aa95029794e72aaf1e0b2c",
          "message": "Fix tar archive generation\n\nOur release scripts erreneously created tar archives with the ./ prefix.\nThis change removes this bug.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-03-01T14:23:07-08:00",
          "tree_id": "86b1942bb2a942779de7dfea65884819aa42e16e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0b85085ef6a20e1ef9aa95029794e72aaf1e0b2c"
        },
        "date": 1709332174721,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.376999999999999,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3085,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.473,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "9bc4984587d46b8a8c4043858e564027ebed38ff",
          "message": "Temporarily modify DCO check\n\nWe erreneously allowed a non-signed commit into main, so our pre-build\nscript would fail as long as this commit was put into the checker. This\nchange temporarily only checks from every commit after this commit, and\nshould be reverted once it falls out of the original scope.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-03-04T10:27:59-08:00",
          "tree_id": "de6942af406f7d20d624da1f3d6898b59d611af2",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9bc4984587d46b8a8c4043858e564027ebed38ff"
        },
        "date": 1709577522797,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 49.957499999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.268,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.4685,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "bb526c30097754683e91abb7836252b1bc3663f4",
          "message": "Update RUNC_VERSION in Dockerfile\n\nThis addresses CVE-2024-21626 in our testing suite. Note that our\nbinaries do not depend on runc, and thus are unaffected.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-03-04T11:25:22-08:00",
          "tree_id": "ca222f98a34c20558e258320bbd84fe178756ae1",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/bb526c30097754683e91abb7836252b1bc3663f4"
        },
        "date": 1709580962787,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 48.848,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4345,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.5460000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "1f3e47e7d4b741aa86b15099fe4cc15df91455f1",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-03-05T10:24:05-08:00",
          "tree_id": "b0dc0873b1dd45ded729ae59756ee32b3a8a5b44",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/1f3e47e7d4b741aa86b15099fe4cc15df91455f1"
        },
        "date": 1709663474058,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 10.962,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3760000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.595,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "1d4d288d008d5f9b67f7179e25e2b6f22e8d1365",
          "message": "Update zot image tag to v2.0.1\n\nThe v2.0.0-rc6 tag got removed, so using the latest stable version\nas of the time of this commit.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-03-07T11:02:45-08:00",
          "tree_id": "f0d00c483ca3a8d05c9f116856f02f010cdd3ebf",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/1d4d288d008d5f9b67f7179e25e2b6f22e8d1365"
        },
        "date": 1709838771184,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 44.718,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5365,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.6855,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "2ed2689b48ac9f49d17bbf8aa0bb9260fd185090",
          "message": "Bump softprops/action-gh-release from 1 to 2\n\nBumps [softprops/action-gh-release](https://github.com/softprops/action-gh-release) from 1 to 2.\n- [Release notes](https://github.com/softprops/action-gh-release/releases)\n- [Changelog](https://github.com/softprops/action-gh-release/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/softprops/action-gh-release/compare/v1...v2)\n\n---\nupdated-dependencies:\n- dependency-name: softprops/action-gh-release\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-03-14T07:58:25-07:00",
          "tree_id": "62bf71d96cbcc32a786cf3492dc58177e83d2195",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/2ed2689b48ac9f49d17bbf8aa0bb9260fd185090"
        },
        "date": 1710428990232,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 48.8385,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4505,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.8000000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "27d6b4064e76871646fe021258556de436b669ae",
          "message": "Update Golang to v1.21.7\n\nDockerfile + workflows — 1.20.13 -> 1.21.7\ngo.mod — 1.20 -> 1.21\ngolangci-lint — 1.53.3 -> 1.56.2\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-03-15T10:42:37-07:00",
          "tree_id": "4e2567a4e86cd5fe989120713488e14e88401ddc",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/27d6b4064e76871646fe021258556de436b669ae"
        },
        "date": 1710525045404,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 20.728,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.324,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6955,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "0da1238f9ca1aaa021ae3de092f4cebba793b3a4",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-03-15T11:06:39-07:00",
          "tree_id": "f8153603f5e3d38bac36e2045bbd61e6de623f10",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0da1238f9ca1aaa021ae3de092f4cebba793b3a4"
        },
        "date": 1710526509155,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 16.8105,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.33,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.2859999999999996,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "7af8577ac627f991d561f94d476ea4529a02626a",
          "message": "Bump google.golang.org/protobuf from 1.32.0 to 1.33.0\n\nBumps google.golang.org/protobuf from 1.32.0 to 1.33.0.\n\n---\nupdated-dependencies:\n- dependency-name: google.golang.org/protobuf\n  dependency-type: indirect\n...\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-03-15T11:43:40-07:00",
          "tree_id": "27e8c2fffa72d90e7badc3246e1b6fc8b2547045",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/7af8577ac627f991d561f94d476ea4529a02626a"
        },
        "date": 1710528655924,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 10.021,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.318,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.782,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "f3eb99da462a140d0b4a581791bfefcc21eec0df",
          "message": "Bump github.com/docker/cli\n\nBumps [github.com/docker/cli](https://github.com/docker/cli) from 25.0.4+incompatible to 25.0.5+incompatible.\n- [Commits](https://github.com/docker/cli/compare/v25.0.4...v25.0.5)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/docker/cli\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-03-20T18:17:31-07:00",
          "tree_id": "006b0f56f20e0bb39b9541a5da4fad9db6e6b279",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f3eb99da462a140d0b4a581791bfefcc21eec0df"
        },
        "date": 1710984373141,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 15.2015,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3615,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.2984999999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "b881ab5d4f9c88b32226efe94d78a37ec6c95da2",
          "message": "Bump github.com/docker/docker\n\nBumps [github.com/docker/docker](https://github.com/docker/docker) from 24.0.7+incompatible to 25.0.5+incompatible.\n- [Release notes](https://github.com/docker/docker/releases)\n- [Commits](https://github.com/docker/docker/compare/v24.0.7...v25.0.5)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/docker/docker\n  dependency-type: indirect\n...\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-03-21T08:53:59-07:00",
          "tree_id": "bc9f83f6c45ea6b35372c19ff03d2bd17588bf3b",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/b881ab5d4f9c88b32226efe94d78a37ec6c95da2"
        },
        "date": 1711036904088,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.825,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5759999999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6005000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "fa59739309c7f823196aa54427742071736860cd",
          "message": "Add make tidy and make vendor targets\n\nThis change reworks the vendor make target to vendor dependencies for\nusers looking for stronger build reproducibility. This change adds a new\ntidy make target for the previous behavior to install dependencies in\nthe local Go module cache and ensures go.mod file matches the source\ncode in the module.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-03-21T10:56:16-07:00",
          "tree_id": "8692edf3bb8f29c79640492dc1568a7096b0a05a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/fa59739309c7f823196aa54427742071736860cd"
        },
        "date": 1711044227192,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.838000000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2755,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.253,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "d85499605b926c3bb94b125e76715d745387546a",
          "message": "Fix max concurrent uploads on SOCI push\n\nThis change fixes the SOCI push command to set the maximum number of\nconcurrent copy tasks to the value passed via the CLI flag. Before this\nchange, the concurrency limit would ignore the value set via CLI and\ndefault to 3 copy tasks.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-03-21T11:01:23-07:00",
          "tree_id": "7f3eb3701e32effdfc4aada2cbfc559a592c0d8c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d85499605b926c3bb94b125e76715d745387546a"
        },
        "date": 1711044522402,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.405999999999999,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.255,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.5035,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "c9d49c352b6fce9fd7b364bee7c3025cdb31d168",
          "message": "Update go.work example for Go 1.21\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-03-21T11:12:21-07:00",
          "tree_id": "9fc6b83957ef422d45155c507310f9d9ae83316f",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/c9d49c352b6fce9fd7b364bee7c3025cdb31d168"
        },
        "date": 1711045162868,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.947,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3150000000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.6585,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arjunry@amazon.com",
            "name": "Arjun Raja Yogidas",
            "username": "coderbirju"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "f0a1fe4c4dae7a940c7932fdaf86ee03c5a66395",
          "message": "Update go version in toolchain\n\nSigned-off-by: Arjun Raja <arjunry@amazon.com>",
          "timestamp": "2024-03-21T13:06:56-07:00",
          "tree_id": "b0bafdfd4df2535864b5c3a051d6f4579a92dfdb",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f0a1fe4c4dae7a940c7932fdaf86ee03c5a66395"
        },
        "date": 1711052037034,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 10.198,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.374,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.4449999999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "715ac46f5741ac246435b31556aca7f53177e70a",
          "message": "Fix xattr optimization\n\nThis change updates the xattr optimizaion by:\n1) Properly handling opaque directories\n2) Changing the CLI flag to `--optimizations xattr`\n3) Changing the label to `disable-xattrs`\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2024-03-22T12:06:48-07:00",
          "tree_id": "c4d79f627ad2b72a0189771bde246f6b5aa04b20",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/715ac46f5741ac246435b31556aca7f53177e70a"
        },
        "date": 1711134803894,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.3,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3035,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.6515,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "9d6a4202b4831daa193ccd08ae125ba216b09780",
          "message": "Add shellcheck to lint\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-03-25T15:10:56-07:00",
          "tree_id": "251be8188e5ba5ee274b7279eefcf25c49ba8b34",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9d6a4202b4831daa193ccd08ae125ba216b09780"
        },
        "date": 1711405142908,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 26.2155,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3175,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.418,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "1997f8731ed7c4ab068c2dbb9f7eec62b3ef4584",
          "message": "Fix scripts/check-dco.sh CI failure\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-03-26T08:46:43-07:00",
          "tree_id": "9583df4662cb0b06923db3a9692a62a2cf92d1f5",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/1997f8731ed7c4ab068c2dbb9f7eec62b3ef4584"
        },
        "date": 1711468456147,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.037499999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.273,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.457,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "eb5189203bfaf5e30b8f11e406aa1f5200ae536b",
          "message": "Revert changes to bump-deps script and ignore SC2046\n\nThis change reverts the changes to quote the output of go list in\nbump-deps script to prevent word splitting. This has caused a regression\nin the dependency update automation.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-03-26T09:52:54-07:00",
          "tree_id": "d436ad45e83860e126d3f7a043098ae713002625",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/eb5189203bfaf5e30b8f11e406aa1f5200ae536b"
        },
        "date": 1711472624806,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 25.843,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2705,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3785,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "7c8c4584838784e4f93b6e7d0145246097e181b5",
          "message": "Remove release directory on make clean\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-03-26T10:33:18-07:00",
          "tree_id": "a8b1ab186b474f5f222bcae965c4129509585d5e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/7c8c4584838784e4f93b6e7d0145246097e181b5"
        },
        "date": 1711474775299,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 10.3825,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.34,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.3679999999999999,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "a9f14c218b3ce1813b932ffcff928c69d6381342",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-03-26T10:34:23-07:00",
          "tree_id": "14b797d28c8fe8b69b5d573d7d81a48867edf2e5",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a9f14c218b3ce1813b932ffcff928c69d6381342"
        },
        "date": 1711475063068,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 30.116999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.495,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.707,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "wh_henry@hotmail.com",
            "name": "Henry Wang",
            "username": "henry118"
          },
          "distinct": true,
          "id": "059e9e86b69e1c545504d4a89c6a0de3c732c51e",
          "message": "Allow make clean to be called from anywhere\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-03-27T10:02:40-07:00",
          "tree_id": "1478bc1064835067109e718df40d2823a16f5d4d",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/059e9e86b69e1c545504d4a89c6a0de3c732c51e"
        },
        "date": 1711559345140,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.2295,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3064999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.483,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "wh_henry@hotmail.com",
            "name": "Henry Wang",
            "username": "henry118"
          },
          "distinct": true,
          "id": "41bbfbb384eaad104bb8b7393d0b8e2cf5e60dc1",
          "message": "Add debug logging to metadata DB initialization\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-03-27T10:03:22-07:00",
          "tree_id": "6189f24d7ce6a0b6b80c80df461fdcf72f85f4ba",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/41bbfbb384eaad104bb8b7393d0b8e2cf5e60dc1"
        },
        "date": 1711559507658,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 28.335,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2445,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.487,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arjunry@amazon.com",
            "name": "Arjun Raja Yogidas",
            "username": "coderbirju"
          },
          "committer": {
            "email": "wh_henry@hotmail.com",
            "name": "Henry Wang",
            "username": "henry118"
          },
          "distinct": true,
          "id": "f78090a12c74ec4a98c9172d519a8811dbf8d97c",
          "message": "Update containerd version in build.yml\n\nSigned-off-by: Arjun Raja <arjunry@amazon.com>",
          "timestamp": "2024-03-27T12:14:52-07:00",
          "tree_id": "3560b08a303f2a8042018ef622e1d09ac7591182",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f78090a12c74ec4a98c9172d519a8811dbf8d97c"
        },
        "date": 1711567481197,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 46.493500000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.271,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.181,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "wh_henry@hotmail.com",
            "name": "Henry Wang",
            "username": "henry118"
          },
          "distinct": true,
          "id": "e8ffbc8f7f93e3313f30af2650ff9ba251c666ba",
          "message": "Update registry test dependency to registry:3.0.0-alpha.1\n\nThis change updates the test registry version to v3.0.0-alpha.1 for\nregistry CVE updates.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-03-27T15:44:43-07:00",
          "tree_id": "688fa07f8e7e7da10eb202e3d755ad0eb6842c63",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/e8ffbc8f7f93e3313f30af2650ff9ba251c666ba"
        },
        "date": 1711579930367,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 15.440999999999999,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.251,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.2984999999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "373be7f0fa8cb9ba631c55a45fb8c61eacbdecc8",
          "message": "Run shellcheck from container in CI\n\nThis change runs shellcheck from container in CI instead of installing\nthe binary to the system and running from the lint bash script.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-03-27T15:52:20-07:00",
          "tree_id": "745cfd2435e374186ae326719449c18e8d0c4f65",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/373be7f0fa8cb9ba631c55a45fb8c61eacbdecc8"
        },
        "date": 1711580552200,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 95.881,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 11.671000000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.7135,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "a85ea6c84d5d0cf369a707f3800eaffeb64fa8f9",
          "message": "Fine-tune shell scripts\n\nAdded some modularity in our installation scripts by moving versions\ninto their own variable. Also added an integrity check for cmake, as\nwell as TODO comments for the other scripts.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-03-28T16:25:57-07:00",
          "tree_id": "74832e057642560ffcdc7bdf5ef78b324e543ae2",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a85ea6c84d5d0cf369a707f3800eaffeb64fa8f9"
        },
        "date": 1711668842687,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 15.4955,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4915000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.991,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "wh_henry@hotmail.com",
            "name": "Henry Wang",
            "username": "henry118"
          },
          "distinct": true,
          "id": "cc90b9b2f645972aef36230323366d108ee06dd0",
          "message": "Move golangci-lint to GH Actions\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-03-28T21:49:28-07:00",
          "tree_id": "2bc14fd50356c6a67e009b092bdd30e260ca9033",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/cc90b9b2f645972aef36230323366d108ee06dd0"
        },
        "date": 1711688233852,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 22.674500000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2655000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.821,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "2a70d12d833f8e93f62dea30d400bac1e2d7810d",
          "message": "Disable xattrs by default\n\nChange --optimizations xattr to be default behavior, and add a new flag\nto disable this annotation when creating a SOCI index.\n\nThis change also eliminated the need for the optimizations structure in\nthe CLI.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-03-30T08:04:50-07:00",
          "tree_id": "d37fbdcd7d94d32f6aecd11f9503f65173093511",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/2a70d12d833f8e93f62dea30d400bac1e2d7810d"
        },
        "date": 1711811481199,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.444500000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3195,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3415,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "1e42eeb6f8e1ddcc9888b86c74a5601d2517d473",
          "message": "Add git secrets scanning to CI\n\nThis change adds a GitHub Actions job to validate git secrets are not\nsubmitted to version control.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-04-01T09:57:08-07:00",
          "tree_id": "25fb2506384f170ab73131b8930693280d54803d",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/1e42eeb6f8e1ddcc9888b86c74a5601d2517d473"
        },
        "date": 1711991108587,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.096,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2965,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.23,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "4d6b50fc8aae3bee70551c77dd457ae7779087cf",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-04-02T10:17:55-07:00",
          "tree_id": "2b938e2e13c8e5a2c052ab5dbeda92294734080f",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/4d6b50fc8aae3bee70551c77dd457ae7779087cf"
        },
        "date": 1712078878015,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 40.339,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3724999999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.7605,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "d0e78441b1a03e88fe5d74fd875c8df5968a0b68",
          "message": "Pull container images from ECR Public instead of Docker Hub\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-04-02T11:33:06-07:00",
          "tree_id": "58f7791573dcd0457e1df33050bdc490f42370c3",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d0e78441b1a03e88fe5d74fd875c8df5968a0b68"
        },
        "date": 1712083293984,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 15.488500000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.48,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.56,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "ab85d3dee2d5471b864e1b0a54ed4a187db2f22f",
          "message": "Check connection only when image isn't fully cached\n\nTaken from stargz:\nhttps://github.com/containerd/stargz-snapshotter/pull/1584/files\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-04-03T11:23:32-07:00",
          "tree_id": "62f928928bddce2ec80c9a4229561d7de3d61a1d",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/ab85d3dee2d5471b864e1b0a54ed4a187db2f22f"
        },
        "date": 1712169066106,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.7655,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.237,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.8045,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "a04f8abec2ea6ebcbde26eccf02ec9ad8065f023",
          "message": "Hardcode cmake.sh expected shasum\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-04-03T11:26:19-07:00",
          "tree_id": "b498629b2f5c4a2df7be946a12035bc897196c3a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a04f8abec2ea6ebcbde26eccf02ec9ad8065f023"
        },
        "date": 1712169215238,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.317,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.521,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.3965,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "4547e50a7c9961d0cf1c2d534a85d1a7cd7efdc3",
          "message": "Add prebuild workflow to release branches\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-04-03T14:46:10-07:00",
          "tree_id": "e1ba618e874be0ba09baf06cfaf8f1fda196c160",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/4547e50a7c9961d0cf1c2d534a85d1a7cd7efdc3"
        },
        "date": 1712181281443,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.5625,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.306,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6055,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "dbdef0840b1d5fa609273829f438361d5a5d9f70",
          "message": "Address yamllint findings\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-04-09T10:19:41-07:00",
          "tree_id": "8bbd5cc118003574234ff8da2e180a67f5dedb9a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/dbdef0840b1d5fa609273829f438361d5a5d9f70"
        },
        "date": 1712683718492,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 38.2385,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.299,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.8245,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "cf3f3d9874b22a3b9efd0c777bb56f6914ceef96",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-04-09T10:21:35-07:00",
          "tree_id": "e44acdbaae6e2509c279c065889253edb565bb33",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/cf3f3d9874b22a3b9efd0c777bb56f6914ceef96"
        },
        "date": 1712683846395,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 31.027,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.309,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.7675,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "afec192851a0783ed504d49f06997aa57c7d01c4",
          "message": "Check first header in each layer\n\nIn #1147, we cherry-picked a commit from stargz where we don't make\nregistry calls if layers are fully pulled. This works fine for stargz,\nbut for SOCI, we skip reading the first header for each layer, as we\ndon't need it. This caused a bug where our fetched size never matched\nour expected size, so this condition was never met.\n\nThis commit fixes this by reading the initially skipped header. This\ncommit also checks this header to ensure that it is not malformed for\nany reason.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-04-11T15:29:53-07:00",
          "tree_id": "cf0bbd527eb9906bbf8fc3692e94f198c09180c8",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/afec192851a0783ed504d49f06997aa57c7d01c4"
        },
        "date": 1712875108924,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 19.7675,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4314999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3289999999999997,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "779edee7a038c13875945f4c6db56c575d0c0266",
          "message": "Disable TestNetworkRetry on ARM machines\n\nThis test currently hangs on ARM machines, so disabling till we can fix\nthis.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-04-11T15:33:37-07:00",
          "tree_id": "5bea95a4da1476f3ef79c504292734e370aff90c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/779edee7a038c13875945f4c6db56c575d0c0266"
        },
        "date": 1712875338044,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 16.2675,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5995,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.364,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "39548da712e7eda5be77a6c879457b7b68572f45",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-04-16T15:04:48-07:00",
          "tree_id": "979976bc7130e37127b1b02c8632e361b4e9e08b",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/39548da712e7eda5be77a6c879457b7b68572f45"
        },
        "date": 1713305581672,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.793,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4085,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.6469999999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "8a3b3617a0dff68c7728b99369e458e360d48c53",
          "message": "Fix binary download directory in release workflow\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-04-16T15:40:18-07:00",
          "tree_id": "21856b2491d6aa882134c9063eb7b4ca8edcd54c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/8a3b3617a0dff68c7728b99369e458e360d48c53"
        },
        "date": 1713307730865,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 34.019999999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3395,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.583,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "dfcd5e5fd22bf0e78fb6b666b522613964a3f933",
          "message": "Add release workflow testing\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-04-22T16:21:42-07:00",
          "tree_id": "0f02d28390e2daba3e7d8eca6000583f8154af0c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/dfcd5e5fd22bf0e78fb6b666b522613964a3f933"
        },
        "date": 1713828527509,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.5045,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.385,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.4895,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "711afec16b4e3fe2eda8738978f3ea93bae83806",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-04-24T16:35:10-07:00",
          "tree_id": "30e2441478f7ebd91f8ec0934b28acd38ddcf204",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/711afec16b4e3fe2eda8738978f3ea93bae83806"
        },
        "date": 1714002185777,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 26.5165,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3695,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.5545,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "haddscot@amazon.com",
            "name": "Scott Haddlesey",
            "username": "haddscot"
          },
          "committer": {
            "email": "160976906+haddscot@users.noreply.github.com",
            "name": "haddscot",
            "username": "haddscot"
          },
          "distinct": true,
          "id": "a9952c0206f197e6479cea8722de7785b9f7b8d3",
          "message": "remove duplicate logging on integ tests, add info for where log came from\n\nSigned-off-by: Scott Haddlesey <haddscot@amazon.com>",
          "timestamp": "2024-04-26T10:53:07-07:00",
          "tree_id": "fd68ec48b398cd3fcce8bf5d42cced1e80fe05ad",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a9952c0206f197e6479cea8722de7785b9f7b8d3"
        },
        "date": 1714154495885,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 15.772,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.302,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.109,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "94bccb2c9554c5feb39890a9da3733db31bd091a",
          "message": "Bump golangci/golangci-lint-action from 4 to 5\n\nBumps [golangci/golangci-lint-action](https://github.com/golangci/golangci-lint-action) from 4 to 5.\n- [Release notes](https://github.com/golangci/golangci-lint-action/releases)\n- [Commits](https://github.com/golangci/golangci-lint-action/compare/v4...v5)\n\n---\nupdated-dependencies:\n- dependency-name: golangci/golangci-lint-action\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-04-26T13:57:56-07:00",
          "tree_id": "ea3bb442e57b4405e4985114cf2a80d755c8666c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/94bccb2c9554c5feb39890a9da3733db31bd091a"
        },
        "date": 1714165551852,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 18.588,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.43,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.709,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "01840577363d68f36060bf7079fea055a35dcc6c",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-04-30T15:24:40-07:00",
          "tree_id": "3316b094723f3cd70fa4d13fe960ccb46bcbd0c4",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/01840577363d68f36060bf7079fea055a35dcc6c"
        },
        "date": 1714516412656,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 23.732,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2584999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4635,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "3fd12f4337230326e8df20a3c759e1e6c11c8f18",
          "message": "Fix scripts/install-dep.sh cmake shasum for ARM64\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-05-01T16:15:53-07:00",
          "tree_id": "4eb5459d4c775dbed1737cf76906b750c851d6a3",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/3fd12f4337230326e8df20a3c759e1e6c11c8f18"
        },
        "date": 1714605818588,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 16.11,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3005,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.6305,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "bf4c69d854d8e10be4a555658010277139d6ff12",
          "message": "Use public ECR zot image\n\nPer Amazon best security practices, we switched to using a version of\nproject zot hosted on public ECR instead of ghcr.io.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-05-01T22:56:23-07:00",
          "tree_id": "6cb04fd54212aad678777ed085074bd04cd86181",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/bf4c69d854d8e10be4a555658010277139d6ff12"
        },
        "date": 1714629858477,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.1055,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3825,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.5775000000000001,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "2cb31a4f8277a31a29d4bb3c441231647a2b5177",
          "message": "Add timeouts to testing in CI\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-05-06T15:44:11-04:00",
          "tree_id": "5a4913faa4197550211a17c39274852418e41297",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/2cb31a4f8277a31a29d4bb3c441231647a2b5177"
        },
        "date": 1715025210815,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 36.4575,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3145,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.472,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "haddscot@amazon.com",
            "name": "haddscot",
            "username": "haddscot"
          },
          "committer": {
            "email": "160976906+haddscot@users.noreply.github.com",
            "name": "haddscot",
            "username": "haddscot"
          },
          "distinct": true,
          "id": "21b8effe32e05e174e685a24773334c1e19a7b0d",
          "message": "Remove benchmarker CSV input in favor of JSON #946\n\nSigned-off-by: Scott Haddlesey <haddscot@amazon.com>",
          "timestamp": "2024-05-07T10:32:33-07:00",
          "tree_id": "c6c0a6567c8150bdd82e4c9780fd87e6e55ef69a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/21b8effe32e05e174e685a24773334c1e19a7b0d"
        },
        "date": 1715103674484,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 24.965,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.282,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.5445,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "69583117e3bde0833c0d949d38911e3455ee7072",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-05-07T11:33:35-07:00",
          "tree_id": "0ce0be9d55853b77a6668dff8f0f4e2441769a27",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/69583117e3bde0833c0d949d38911e3455ee7072"
        },
        "date": 1715107273836,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.8225,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.294,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.384,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "941a2072aaaddc44087ae9b6ba857a5acb4cb0d1",
          "message": "Bump golangci/golangci-lint-action from 5 to 6\n\nBumps [golangci/golangci-lint-action](https://github.com/golangci/golangci-lint-action) from 5 to 6.\n- [Release notes](https://github.com/golangci/golangci-lint-action/releases)\n- [Commits](https://github.com/golangci/golangci-lint-action/compare/v5...v6)\n\n---\nupdated-dependencies:\n- dependency-name: golangci/golangci-lint-action\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-05-08T07:29:30-07:00",
          "tree_id": "aae317f3df714e4e0c9a987d7c79d08151666089",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/941a2072aaaddc44087ae9b6ba857a5acb4cb0d1"
        },
        "date": 1715179110446,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 19.557000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.326,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.1734999999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "f2e945397fe6bf9f1f1440dd66c3ca9a6d1d27c5",
          "message": "Update to Go 1.21.10 in CI\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-05-08T08:03:41-07:00",
          "tree_id": "3ffc261330e72110219cbe6139d3721dbbd172dc",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f2e945397fe6bf9f1f1440dd66c3ca9a6d1d27c5"
        },
        "date": 1715181170304,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 17.108999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3145,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.659,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "turyasin@amazon.com",
            "name": "Yasin Turan",
            "username": "turan18"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "3a5819f9fe8f54d842d53f59eef68bb07689d4f3",
          "message": "Fix network retry integration test\n\nSigned-off-by: Yasin Turan <turyasin@amazon.com>\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-05-09T14:45:51-07:00",
          "tree_id": "657dbe3975d3d76207604288dc937c82f7322766",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/3a5819f9fe8f54d842d53f59eef68bb07689d4f3"
        },
        "date": 1715291708765,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 22.741500000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.463,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3815,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "c098211421153be89d153688210c69cfb9aaf08f",
          "message": "Change containerd-snapshotter-base to alpine based\n\nThis was done to use a smaller base image which makes us less prone to\nsecurity issues.\n\nAdditionally, this commit switches to using raw image URLs instead of\ninserting in the version via a variable, so that dependabot can track\nnew versions.\n\nThe Dockerfile line that pulls the registry  was moved up to allow\nproper tagging when building locally instead of with Docker Compose.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-05-10T15:08:59-07:00",
          "tree_id": "194608fc3eb730d98fba6678ce5162e3758723fa",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/c098211421153be89d153688210c69cfb9aaf08f"
        },
        "date": 1715379615015,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 59.391000000000005,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.338,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.483,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "3e86314f49f7f00289cec39f43ea0668c281a7f8",
          "message": "Fix digest formatting in soci index remove error\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-05-10T20:50:53-07:00",
          "tree_id": "20f025754f01a6dd581a26494bed3eb00ecad15d",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/3e86314f49f7f00289cec39f43ea0668c281a7f8"
        },
        "date": 1715400002936,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 18.022,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.275,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.6719999999999997,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "7a5056d16a5b1ad0845ba5ef58c77ef4108b2f60",
          "message": "Add manual arch option in artifact verification\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-05-11T04:41:29-07:00",
          "tree_id": "1abdad6cf4206ccc3e44d5ac73edc00aeca4ba9d",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/7a5056d16a5b1ad0845ba5ef58c77ef4108b2f60"
        },
        "date": 1715428136059,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 15.200500000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.271,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.0035,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "steven.davidovitz@dominodatalab.com",
            "name": "Steven Davidovitz",
            "username": "steved"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "071a9111ec94afedd38f4deac7c960b803710059",
          "message": "Trigger Docker auth on ECR token expiry\n\nAn expired token passed to ECR will return a 403, which lacks a\nWww-Authenticate header required to trigger the docker authorizer. This\nmeant that credential helpers like amazon-ecr-credential-helper would\nnot refresh the token. This change adds the proper header to fix this\nbehavior.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-05-11T04:42:39-07:00",
          "tree_id": "5084428f0af5e11612e6aaacf4d58e3bb790124b",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/071a9111ec94afedd38f4deac7c960b803710059"
        },
        "date": 1715428280940,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.5335,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.301,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.5725,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "292499059e1bc84bef2fa227b7c56361752cb7cf",
          "message": "Regenerate changed flatbuffer definitions\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-05-13T09:49:29-07:00",
          "tree_id": "955bfde5fbd2a27cea3d41d2cb196fbc40242545",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/292499059e1bc84bef2fa227b7c56361752cb7cf"
        },
        "date": 1715619400140,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.3655,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3129999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.574,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "1142aec4a8b18a763e2e76284cfaa48a36012fc3",
          "message": "Add testing suite cleanup to Makefile\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-05-13T10:29:54-07:00",
          "tree_id": "a90a804d63109c6a585bb2b873d51a8c3a5cc1d9",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/1142aec4a8b18a763e2e76284cfaa48a36012fc3"
        },
        "date": 1715621989668,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 29.5485,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.457,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.59,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "d25a2ea1b3565f7220e0bc33bb40a4d1fed80484",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-05-14T09:21:38-07:00",
          "tree_id": "f4b2e93335536150a8bc8f7c9ec5b15ad5ec9e9f",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d25a2ea1b3565f7220e0bc33bb40a4d1fed80484"
        },
        "date": 1715704124685,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.3475,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.239,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.492,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "0fc1d822ecca3bf0ae09f1c0b794410f1e7eebbc",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-05-22T11:32:29-07:00",
          "tree_id": "a79d502e57f41ad326499446597f864cf0ab3b68",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0fc1d822ecca3bf0ae09f1c0b794410f1e7eebbc"
        },
        "date": 1716403271679,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.9845,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.27,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4515,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "d0a67cf8230d2b9a4ffd136a770f200de6057aae",
          "message": "Add dependabot configuration to ignore Go minor updates\n\nThis change adds dependabot configuration to ignore Go major and minor\nupdates. This is to keep the container image aligned with the version\nused by the release pipeline. A major update should not occur.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-05-23T07:43:10-07:00",
          "tree_id": "92d6967acaec2093eed70bfbdf112667bd1d09fc",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d0a67cf8230d2b9a4ffd136a770f200de6057aae"
        },
        "date": 1716475798227,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 10.5435,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2809999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.307,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "81b170fdf88c19efa3c35c431abd3cfd511c6903",
          "message": "Bump docker/library/golang from 1.21.9-alpine to 1.21.10-alpine\n\nBumps docker/library/golang from 1.21.9-alpine to 1.21.10-alpine.\n\n---\nupdated-dependencies:\n- dependency-name: docker/library/golang\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-05-23T12:59:49-07:00",
          "tree_id": "b6767dc2f1661eb0fbc004fb61b6cd99f2f5c7b0",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/81b170fdf88c19efa3c35c431abd3cfd511c6903"
        },
        "date": 1716494940193,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 36.5345,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.334,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.67,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "310a88e7a7d9ef8fcc6f8c835edb2edb71a87642",
          "message": "Add workflow to update getting started guide\n\nThis change adds an automated workflow to open a pull request to update the\nversion in the getting started guide when a release is made.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-05-31T10:44:25-07:00",
          "tree_id": "efa4a8b4b08318e0a9c1163f145b8dcf9d959567",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/310a88e7a7d9ef8fcc6f8c835edb2edb71a87642"
        },
        "date": 1717177972820,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.5555,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2655,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3525,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arjunry@amazon.com",
            "name": "Arjun Raja Yogidas",
            "username": "coderbirju"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "98f2fb42d88484398bdd125a8d20f0468ec1088b",
          "message": "fix fuse test issues\n\nSigned-off-by: Arjun Raja Yogidas <arjunry@amazon.com>",
          "timestamp": "2024-06-03T09:46:21-07:00",
          "tree_id": "6f15ffd5c51460d47dd7392e6d46da399996dd4f",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/98f2fb42d88484398bdd125a8d20f0468ec1088b"
        },
        "date": 1717433694808,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.431999999999999,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4475,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.71,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "f7858b69111e1f68e8d94e0f178c7a548744d3e9",
          "message": "Enforce lease when building SOCI index\n\nPreviously, in our CLI create command, we would create zTOCs, push them\nto the content store, then label the index to refer to the zTOCs.\nThis created a problem where a user using the containerd content store\nmight have their zTOCs deleted by the containerd garbage collector\nbefore it could be labeled. While a lease was used, it was only done\nduring the latter step, so it did not prevent zTOCs from being deleted\nbefore being labeled.\n\nThis commit fixes this by using a lease on the entire process via a new\ncommand, BuildAndWriteIndex, which is called by \"soci create\".\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-06-03T10:20:46-07:00",
          "tree_id": "136b9859783114dea8ef1bc95a56341b442447c7",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f7858b69111e1f68e8d94e0f178c7a548744d3e9"
        },
        "date": 1717435686975,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 10.759,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2960000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.508,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sbora@amazon.com",
            "name": "Swagat Bora",
            "username": "swagatbora90"
          },
          "committer": {
            "email": "swagatbora90@gmail.com",
            "name": "Swagat Bora",
            "username": "swagatbora90"
          },
          "distinct": true,
          "id": "c538952debec5e42451b5accf04dc77ac60a7558",
          "message": "Update Go version to 1.21.11 in CI\n\nSigned-off-by: Swagat Bora <sbora@amazon.com>",
          "timestamp": "2024-06-06T12:22:31-07:00",
          "tree_id": "ed9d4cd916a88d0186a88301f963f8a42e6eb3e8",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/c538952debec5e42451b5accf04dc77ac60a7558"
        },
        "date": 1717702347203,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 37.960499999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5060000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.7855,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "swagatbora90@gmail.com",
            "name": "Swagat Bora",
            "username": "swagatbora90"
          },
          "distinct": true,
          "id": "95695e23c08cf33b64bc150e0281ac3fe36b9d92",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-06-06T12:22:50-07:00",
          "tree_id": "6a552dc884a1eb51f3fb3483fa55094b908f6d45",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/95695e23c08cf33b64bc150e0281ac3fe36b9d92"
        },
        "date": 1717702387486,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 41.307,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4105,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4405,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "99fc201a71114eafcc9b0c8a126a968d319b1138",
          "message": "Update SOCI rebuild DB CLI help text and doc\n\nRemoves rpull command reference from help text which support has been\nremoved. Aligns help text in CLI and documentation to match.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-06-06T14:33:12-07:00",
          "tree_id": "dc0af7b575d7c4750408be1136b6510929d84ff9",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/99fc201a71114eafcc9b0c8a126a968d319b1138"
        },
        "date": 1717710093939,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.2985,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3455000000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6864999999999997,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "184d564b9003d0fca62b6e8cc331bb5451a06bc3",
          "message": "Add workflow to label pull requests\n\nThis change adds a GitHub Actions workflow to label PR's based on their\nchanges. The following labels will be applied to pull requests:\n\n- `documentation` - updates to `**/*.md`\n- `go` - updates to `**/*.go`\n- `testing` - updates to `**/*_test.go`\n- `github_actions` - updates to `.github/`\n- `benchmarking` - updates to `benchmark/`\n- `dependencies` - updates to `go.(mod|sum)`\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-06-12T16:32:52-07:00",
          "tree_id": "f719eade37bc161b09ccdd52d683701e38a5901d",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/184d564b9003d0fca62b6e8cc331bb5451a06bc3"
        },
        "date": 1718235696229,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 21.6725,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3449999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6665,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "1a00a81fed3422845e4773311c5bb0267bcbc86e",
          "message": "Fix bug in update getting started guide workflow\n\nThis change fixes a bug in the update getting started guide workflow\nwhen assertions are disabled. This change also fixes a bug where\n'--verbose' executed git diff command in interactive mode.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-06-13T10:06:10-07:00",
          "tree_id": "5f773d856156000cdb485960a4f85d2c2a89b153",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/1a00a81fed3422845e4773311c5bb0267bcbc86e"
        },
        "date": 1718298909525,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 19.459500000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3785,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.8685,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "847f01a0ea0a43bc090e72daa3f887ef4c51394f",
          "message": "Fix label workflow configuration\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-06-14T11:13:07-07:00",
          "tree_id": "7a0e82f4fadb59fd71da78915205bac198da9565",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/847f01a0ea0a43bc090e72daa3f887ef4c51394f"
        },
        "date": 1718389231620,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.324,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3114999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.4855,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "e1ceff5a0bdf951a6fc80dcf9e7866e38dc1d96b",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-06-18T12:47:45-07:00",
          "tree_id": "d49063f8cbf96642d4f7fa999ed05b5b8a92cdc9",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/e1ceff5a0bdf951a6fc80dcf9e7866e38dc1d96b"
        },
        "date": 1718740527947,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 15.2675,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3165,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.7295,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "shubhum@amazon.com",
            "name": "Shubharanshu Mahapatra",
            "username": "Shubhranshu153"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "07296f9741ff540f226125dfa795270c2f9900a7",
          "message": "Fix daemon startup latency issue by providing an option to skip snapshotter supported flag\n\nSigned-off-by: Shubharanshu Mahapatra <shubhum@amazon.com>",
          "timestamp": "2024-06-19T15:48:43-07:00",
          "tree_id": "3b0ccddec373fb6aec21c3e932067bbfe0bb32a9",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/07296f9741ff540f226125dfa795270c2f9900a7"
        },
        "date": 1718837745259,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 9.682,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2664999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.8900000000000001,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "swagatbora90@gmail.com",
            "name": "Swagat Bora",
            "username": "swagatbora90"
          },
          "distinct": true,
          "id": "145a4382bad97921bb72b08a8376d6276b58afbc",
          "message": "Auto-update packages in Dockerfile\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-06-21T08:56:25-07:00",
          "tree_id": "53fd21ddcb40740f3af3c8d794af8a8e7170981d",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/145a4382bad97921bb72b08a8376d6276b58afbc"
        },
        "date": 1718985863171,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.115,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3689999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 4.5785,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "shubhum@amazon.com",
            "name": "Shubharanshu Mahapatra",
            "username": "Shubhranshu153"
          },
          "committer": {
            "email": "47723536+Shubhranshu153@users.noreply.github.com",
            "name": "Subhransu",
            "username": "Shubhranshu153"
          },
          "distinct": true,
          "id": "a857d2b83d3c86e70392ae658e918816c747d5d8",
          "message": "Bump version of containerd to 1.7.18 for latest and 1.6.33 for LTS\n\nSigned-off-by: Shubharanshu Mahapatra <shubhum@amazon.com>",
          "timestamp": "2024-06-24T09:18:25-07:00",
          "tree_id": "a2d8d2413c0a74defbfb63af7c7eec8e8f416f20",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a857d2b83d3c86e70392ae658e918816c747d5d8"
        },
        "date": 1719246381914,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 22.844,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3505000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.9434999999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "a6719c59c314db23612386b28bfa8115f140ffad",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-06-26T20:31:18-07:00",
          "tree_id": "7c8cc38c7a59993c0d3a294d8988563526d96a73",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a6719c59c314db23612386b28bfa8115f140ffad"
        },
        "date": 1719459657299,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 40.1195,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.293,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.109,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "3510a9663bc0b18c72bcf6692fc1233776648330",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-07-02T13:42:06-07:00",
          "tree_id": "8d220b202fa652cb9437d9789f9623cf88ce431c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/3510a9663bc0b18c72bcf6692fc1233776648330"
        },
        "date": 1719953485414,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 35.02,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.274,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.2415,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "0e1e73bac251896a7658a03913771cb73b8997b4",
          "message": "Remove ioutils.CountWriter\n\nWe had 2 implementations to keep track of how long an io.Reader is:\nioutils.CountWriter and ioutils.PositionTrackerReader.\n\nioutils.CountWriter implements io.Writer, but it just discards the bytes\nand keeps track of the number of bytes written. The caller connects it\nto an existing io.Reader by creating an io.TeeReader which writes to it\nwhenever the original reader is read.\n\nioutils.PositionTrackerReader is a simpler interface that wraps an\nexisting io.Reader and proxies Read requests while updating it's\ninternal position.\n\nThis change removes CountWriter in favor of the simpler and better\ntested PositionTrackerReader.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2024-07-02T15:32:27-07:00",
          "tree_id": "eb7c01ca1df7bf5b18b45e2aa826444089ec43ef",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0e1e73bac251896a7658a03913771cb73b8997b4"
        },
        "date": 1719960010202,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.469000000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4015,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.0695,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "2f82461d214d2bc30843af32c52b7883b304db60",
          "message": "Allow insecure localhost connections\n\nBefore this change, the `docker.MatchLocalhost` function was applied to\nhosts retrieved from labels on snapshots, but not in the artifact\nfetcher. This meant that data could be lazily loaded from an insecure\nlocalhost, but we couldn't fetch the SOCI index/ztocs from an insecure\nlocalhost. This change adds the matcher to the artifact fetcher so that\nimages can be lazily loaded from an insecure localhost.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2024-07-02T15:32:40-07:00",
          "tree_id": "7907d519c02959f738f4bfb449a3249cc69e6075",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/2f82461d214d2bc30843af32c52b7883b304db60"
        },
        "date": 1719960231642,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 51.8645,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3825,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.4379999999999997,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "9aaf67e8cca2fd24e91dffea3b8e1b9c09842c84",
          "message": "Update to Go 1.21.12 in CI\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-07-05T09:40:29-07:00",
          "tree_id": "b653a4fb59d11ffb1cb2729873b1b7d65c32b9c7",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9aaf67e8cca2fd24e91dffea3b8e1b9c09842c84"
        },
        "date": 1720198175872,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 29.878999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2720000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.8290000000000002,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "0d06c8814527d128499f08422e892e4ca0c83b24",
          "message": "Update deprecated packages\n\ngithub.com/containerd/containerd/platforms ->\ngithub.com/containerd/platforms\n\ngithub.com/containerd/containerd/reference/docker ->\ngithub.com/distribution/reference\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-07-09T13:32:51-07:00",
          "tree_id": "70f6ffe8aefa1cbe89d4f6ca651875a0632ea819",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0d06c8814527d128499f08422e892e4ca0c83b24"
        },
        "date": 1720557667451,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 15.206999999999999,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4859999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.404,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "0399e9a07784ea35e3daa1b457b32e8c840afe7f",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-07-09T14:21:18-07:00",
          "tree_id": "4365c03fb5eb05b6e128339e61f88ee2800d4300",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0399e9a07784ea35e3daa1b457b32e8c840afe7f"
        },
        "date": 1720560683162,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 40.557,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4444999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.07,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "702560159c04ec049c5e120d02f641ae5f9586bc",
          "message": "Test against containerd 2.0 in CI\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2024-07-09T19:40:08-07:00",
          "tree_id": "da394ac0e4950aa9b7dc1de3efdf85a7278ff26c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/702560159c04ec049c5e120d02f641ae5f9586bc"
        },
        "date": 1720579750154,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 21.8655,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3025,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3434999999999997,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "9eef2c0ff55f7e52d9b2f47364dce56eaef63e9e",
          "message": "Use rabbitmqImage in FUSE failure test\n\nOn ARM instances, pinnedRabbitmqImage does not work for this test due to\nsome issues with xattr/whiteout dir detection. This is either a bug in\nthe image or our code, but to get around CI for now we will just use a\nregular rabbitmq image.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-07-16T08:54:51-07:00",
          "tree_id": "17760429481a83641d9808691159a22144684d68",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9eef2c0ff55f7e52d9b2f47364dce56eaef63e9e"
        },
        "date": 1721145866473,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 16.222,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6719999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.0945,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arjunry@amazon.com",
            "name": "Arjun Raja Yogidas",
            "username": "coderbirju"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "436e476c69c767b0a1f265e8944477d2a2d9c00b",
          "message": "add codebuild integration to build workflow\n\nSigned-off-by: Arjun Raja Yogidas <arjunry@amazon.com>",
          "timestamp": "2024-07-16T12:03:18-07:00",
          "tree_id": "ace3ed6080666d6eaef94c0ad96008e1c6bd971f",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/436e476c69c767b0a1f265e8944477d2a2d9c00b"
        },
        "date": 1721157125992,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 31.845,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6025,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.816,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "64f0e37a75b63cac1e163442b21c772de3706687",
          "message": "Add back containerd 2.0 testing to CI\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-07-17T08:58:22-07:00",
          "tree_id": "38d338f4d2c3f4a61684b59c91acd04bbfc3096e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/64f0e37a75b63cac1e163442b21c772de3706687"
        },
        "date": 1721232466758,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 33.106500000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.628,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.211,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "a641e0de43b1e5c2939fc36f9c8727933d2da8de",
          "message": "Revert \"Disable xattrs by default\"\n\nThis reverts commit 2a70d12d833f8e93f62dea30d400bac1e2d7810d and some\nextra reverts related to it.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-07-17T14:52:37-07:00",
          "tree_id": "f158afe3c3e171afc1f9d4f85e3b74d23386dc16",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a641e0de43b1e5c2939fc36f9c8727933d2da8de"
        },
        "date": 1721253618187,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.0285,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6725000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.5314999999999999,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "alvajus@amazon.com",
            "name": "Justin Alvarez",
            "username": "pendo324"
          },
          "committer": {
            "email": "pendo324@users.noreply.github.com",
            "name": "Justin",
            "username": "pendo324"
          },
          "distinct": true,
          "id": "914f9a03a6757210daba3add12b20b0d6c145142",
          "message": "fix errdefs deprecation warning\n\nSigned-off-by: Justin Alvarez <alvajus@amazon.com>",
          "timestamp": "2024-07-18T14:27:49-04:00",
          "tree_id": "35d732a0e79fc2caabee730cc47f16cbe42c2b6d",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/914f9a03a6757210daba3add12b20b0d6c145142"
        },
        "date": 1721327844946,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 18.967,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.686,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.8664999999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "alvajus@amazon.com",
            "name": "Justin Alvarez",
            "username": "pendo324"
          },
          "committer": {
            "email": "pendo324@users.noreply.github.com",
            "name": "Justin",
            "username": "pendo324"
          },
          "distinct": true,
          "id": "327fbed1a5376493080ec758e9eb83a0390225f8",
          "message": "Bump containerd 1.6 and 1.7 versions to latest\n\nSigned-off-by: Justin Alvarez <alvajus@amazon.com>",
          "timestamp": "2024-07-18T16:23:57-04:00",
          "tree_id": "b8b3ec207c858cb2394c78381825dce1370636d1",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/327fbed1a5376493080ec758e9eb83a0390225f8"
        },
        "date": 1721334782713,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 38.86,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5715,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.4235,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "9b19a99205c05056a5e2e8785c8a3822f57e53e0",
          "message": "Add integration test for offline content\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-07-19T14:59:52-07:00",
          "tree_id": "b48a2bdf7bf80d6d66cba4ae4dc2d2364c64e3b0",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9b19a99205c05056a5e2e8785c8a3822f57e53e0"
        },
        "date": 1721426830936,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.2365,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4865000000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3575,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "846397c346c81fc03b8eab44236c0dfe7f22419b",
          "message": "Add integration test for no image index\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-07-19T14:59:41-07:00",
          "tree_id": "6541eaf5b9b1dee3e1b59f711d9e9b288aa55760",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/846397c346c81fc03b8eab44236c0dfe7f22419b"
        },
        "date": 1721426841335,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.52,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.569,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.5525,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "237fc956b8366e49927c84fcfee9a2defbb8f53c",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-07-30T22:37:12-07:00",
          "tree_id": "361b2e9618eb42c60ad1cbfadf1f7fab4bdbeb77",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/237fc956b8366e49927c84fcfee9a2defbb8f53c"
        },
        "date": 1722404773135,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 31.0875,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5309999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.7269999999999999,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "d0fc67eb4aaf7870afac4a607b053a718da8a9af",
          "message": "Add review dependencies workflow to CI\n\nThis change adds a new CI workflow for reviewing added Go dependencies.\nThis include license and vulnerability checks.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-08-02T10:49:15-07:00",
          "tree_id": "9a2a2437d50a3648e6c52b6c78aa0adb5be0cc7e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d0fc67eb4aaf7870afac4a607b053a718da8a9af"
        },
        "date": 1722621567740,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 42.759,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.715,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.0875000000000004,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "alvajus@amazon.com",
            "name": "Justin Alvarez",
            "username": "pendo324"
          },
          "committer": {
            "email": "pendo324@users.noreply.github.com",
            "name": "Justin",
            "username": "pendo324"
          },
          "distinct": true,
          "id": "49fc2dedccbc4e6fd31b325f0a49e76353a3021c",
          "message": "fix architecture check in verify-release-artifacts\n\nSigned-off-by: Justin Alvarez <alvajus@amazon.com>",
          "timestamp": "2024-08-05T16:22:46-04:00",
          "tree_id": "deb5661c10e6a22421742b7bf55faedbf8ca8a15",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/49fc2dedccbc4e6fd31b325f0a49e76353a3021c"
        },
        "date": 1722890064484,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 45.324999999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6165000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.711,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "9a5d7266be448e071de8b7618c7a8256bf31aa39",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-08-06T14:52:50Z",
          "tree_id": "4a8b6ff22113f89b68c7b0942614fb9986154308",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9a5d7266be448e071de8b7618c7a8256bf31aa39"
        },
        "date": 1722956660445,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 54.3105,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.661,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.673,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "bae6ba541385466e3fb0de2f3117ad2585258468",
          "message": "Bump docker/library/golang from 1.21.12-alpine to 1.21.13-alpine\n\nBumps docker/library/golang from 1.21.12-alpine to 1.21.13-alpine.\n\n---\nupdated-dependencies:\n- dependency-name: docker/library/golang\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-08-08T07:25:43-07:00",
          "tree_id": "e40a508814fa04e5956cf8c5d1e080975e5cbfe0",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/bae6ba541385466e3fb0de2f3117ad2585258468"
        },
        "date": 1723127820776,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 50.0125,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5415,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.613,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "0a4347677028f58706272e72a03365f38c1f88c2",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-08-13T20:01:17-07:00",
          "tree_id": "8bf170b68c767c78e2cb87481ec2a5aba4fb5728",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0a4347677028f58706272e72a03365f38c1f88c2"
        },
        "date": 1723605075571,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 49.196,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.521,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.2615,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "a0a267164ae3b8eb33b60eaf72258424c473d303",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-08-21T11:52:04-07:00",
          "tree_id": "6c9dc70cf5468283f0768dc8852e7cbc5800f91c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a0a267164ae3b8eb33b60eaf72258424c473d303"
        },
        "date": 1724267002759,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 49.407,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6595,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.143,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "e8636bcff9141fa387ce3c30c6b1ebb7cf6d6551",
          "message": "Update toolchain min version to Go 1.22\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-08-27T15:41:16-07:00",
          "tree_id": "af2e6f05feeae857e36fe4d2c3d608dade571c46",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/e8636bcff9141fa387ce3c30c6b1ebb7cf6d6551"
        },
        "date": 1724799008662,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 21.130499999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.605,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.643,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "0aeabca1e8ac34a1e260d736eecb0a336159db3c",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-08-28T08:58:41-07:00",
          "tree_id": "1fcfa6bdb72c468b816086ebd247cd00254431ed",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0aeabca1e8ac34a1e260d736eecb0a336159db3c"
        },
        "date": 1724861330116,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 21.1265,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7185,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6109999999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "3bc2ce5a10c1b143d39b9e557a5eb08f39eb3d73",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-09-04T16:10:51-07:00",
          "tree_id": "e81b43f0b1d8922f52aec6c44bdf62db1c825cd3",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/3bc2ce5a10c1b143d39b9e557a5eb08f39eb3d73"
        },
        "date": 1725492113278,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 62.800000000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6585,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.3659999999999997,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "d61fec4ad62ef060d3950d8e2af9a489767ec8bb",
          "message": "Bump peter-evans/create-pull-request from 6 to 7\n\nBumps [peter-evans/create-pull-request](https://github.com/peter-evans/create-pull-request) from 6 to 7.\n- [Release notes](https://github.com/peter-evans/create-pull-request/releases)\n- [Commits](https://github.com/peter-evans/create-pull-request/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: peter-evans/create-pull-request\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-09-04T19:23:13-07:00",
          "tree_id": "e045984da49d2ab3d989c8d0208d2b70b5e05833",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d61fec4ad62ef060d3950d8e2af9a489767ec8bb"
        },
        "date": 1725503531438,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 40.696,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6494999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.9375,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "51f88f689c9c3ca5e1ad208282dcfec1ca3d2085",
          "message": "Bump docker/library/golang from 1.22.6-alpine to 1.22.7-alpine\n\nBumps docker/library/golang from 1.22.6-alpine to 1.22.7-alpine.\n\n---\nupdated-dependencies:\n- dependency-name: docker/library/golang\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-09-09T08:52:23-07:00",
          "tree_id": "e2ba8e27afc8d7a3326c41396d28fe8643ce76f9",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/51f88f689c9c3ca5e1ad208282dcfec1ca3d2085"
        },
        "date": 1725897694057,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 26.2515,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8605,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4234999999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "871bec22b92b8f343d3546f76c76826fa526aab1",
          "message": "Add test coverage to workflows\n\nThis change adds code coverage to our workflows and the necessary\nMakefile targets to support this.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-09-11T19:49:27-07:00",
          "tree_id": "e46d04ff2bba5287f537efe72aabaa078d9b6d50",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/871bec22b92b8f343d3546f76c76826fa526aab1"
        },
        "date": 1726109909286,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 17.005499999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6135,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.0915,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "375a699e959947890aadf164e84a9d45b81c547b",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-09-13T11:15:49-07:00",
          "tree_id": "88288fe8587afb59b1e3e328089050c57e55f599",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/375a699e959947890aadf164e84a9d45b81c547b"
        },
        "date": 1726251961749,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 47.4985,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5835,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.4515000000000002,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "0a3b4b452b1a9536b05d29d8e87f15125c999b75",
          "message": "Remove obsolete \"version\" definition in tests\n\nPer warning messages, the \"version\" definition in Docker compose files\nis obsolete, so removing it.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-10-01T14:41:00-07:00",
          "tree_id": "03d38b4ea519cf3738e54f35c540dc9acaf2b73e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0a3b4b452b1a9536b05d29d8e87f15125c999b75"
        },
        "date": 1727819404718,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 31.3505,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5255,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.448,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "1c9035236e32e077f326249942153bdc7fe15767",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-10-02T21:15:45-07:00",
          "tree_id": "cd00de0a5681b39ead3fa2e1327e755042d192da",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/1c9035236e32e077f326249942153bdc7fe15767"
        },
        "date": 1727929452277,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.761500000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.587,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6505,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "212fe220f061413eb9f1a86556057128b25f4cab",
          "message": "Use AL2023 for integ test container\n\nThis change moves our integ test container from Alpine to AL2023. The\nmotivation is to be able to test features of a bigger OS, such as\ntesting systemd socket activation.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2024-10-04T13:20:50-07:00",
          "tree_id": "0965d1a8323185f82fc32c731d4ae10b8c28d302",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/212fe220f061413eb9f1a86556057128b25f4cab"
        },
        "date": 1728073838951,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 34.650999999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5715000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.1695,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "97bb872478e308e22f93c01c7a77befa29a2dd6e",
          "message": "Move TestSnapshotterStartup to startup_test.go\n\nThis change consolidates snapshotter startup tests into a single file\ninstead of putting it in pull_test.go\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2024-10-07T12:43:29-07:00",
          "tree_id": "6c2508d1ccb170f4ec45e089ff7a79e1f12c0a5b",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/97bb872478e308e22f93c01c7a77befa29a2dd6e"
        },
        "date": 1728330752365,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 31.859,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6574999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.8495,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "cd3f1f4e70d191fb54a18c850dad9760ccd0a6ac",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-10-14T15:36:23-07:00",
          "tree_id": "e909fccbefc3d99ac91c00b3cb14f1b4ae94f204",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/cd3f1f4e70d191fb54a18c850dad9760ccd0a6ac"
        },
        "date": 1728945933413,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.1585,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.636,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.052,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "eb67eda19ed156fea94286f1bf970c26c0172d1a",
          "message": "Remove VerifiableReader\n\nVerifiableReader was code that SOCI inherited from Stargz, but didn't\nuse. With estargz images, the TOC is embedded in the layer in the remote\nstore. When setting up a reader, you can optionally pass a digest of the\nTOC which the stargz-snaphostter will verify against the actual TOC in\nthe remote registry.\n\nSOCI stores TOCs in zTOCs which have integrity rooted in the SOCI index.\nTherefore, you get equivalent verification by specifing a SOCI index\ndigest when pulling an image. By the time we're setting up a reader,\nwe've already verified the ztocs and their layer mapping which means\nthere is nothing to verify here.\n\nInitially we initially just made Verify a no-op and bypassed it.\nThis change cleans up that unneeded code entirely.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2024-10-18T10:51:54-07:00",
          "tree_id": "89fa3583353a3ddabd9e6f944d72354f4d21c889",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/eb67eda19ed156fea94286f1bf970c26c0172d1a"
        },
        "date": 1729274386855,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.2045,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5934999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.583,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "30217c2f91e7ad2451240654b03b9acbe37da9ed",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-10-27T17:33:49-07:00",
          "tree_id": "1e0f9cd9d4e5b9bea7239374dde12fa5d7b2879f",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/30217c2f91e7ad2451240654b03b9acbe37da9ed"
        },
        "date": 1730076124559,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.709,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.605,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.4395,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "cd0bd7c4c4baa26534ddab623b41225cb6eba53b",
          "message": "Update containerd version in workflows\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-10-31T10:42:54-07:00",
          "tree_id": "3c96434625107a7826b77f939b31d06c866875e3",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/cd0bd7c4c4baa26534ddab623b41225cb6eba53b"
        },
        "date": 1730397076032,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.3765,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6335,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6385,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "c3c64a20d57b90567774a257221cffeaab19b332",
          "message": "Update to Go 1.22.8 in CI\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-10-31T10:43:35-07:00",
          "tree_id": "524399b7fc4b9be9f30264a1e9c1217d7beb1f3b",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/c3c64a20d57b90567774a257221cffeaab19b332"
        },
        "date": 1730397137876,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 22.5505,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6109999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.0255,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "f8309afec3c56f7b3e58d283730b2c95cf5032b8",
          "message": "Add support for idmapped layers\n\nThis commit adds ID mapping functionality in SOCI. ID mapping is enabled\nif the correct labels are passed through.\n\nTo avoid having containerd handle the ID mapping, we must declare in the\ncontainerd config file that the snapshotter supports ID mapping.\n\nNote that usage of this feature requires proxy plugins to have\ncapabilities, which is only supported in containerd v1.7.23 onwards.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-11-04T08:22:35-08:00",
          "tree_id": "6fc5e3be05a54d830ef34ae684246f058b942a6f",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f8309afec3c56f7b3e58d283730b2c95cf5032b8"
        },
        "date": 1730737906469,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 31.707500000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5415,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.933,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "92910f8efc392b777c32bc9ea9832ab4e037e826",
          "message": "Add EKS docs to automated version updating\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-11-04T10:27:41-08:00",
          "tree_id": "5575e6ecacbdba54727485ad64ba70874c292381",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/92910f8efc392b777c32bc9ea9832ab4e037e826"
        },
        "date": 1730745518341,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 47.9135,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.677,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.912,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "4aeb0c1235dd0c3bcdfd16e84266c4f0adabed7b",
          "message": "Update golangci-lint to 1.61.0\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-11-07T12:59:08-08:00",
          "tree_id": "b0898ddb54fdea0cf400ed70b20b8f8bd584f810",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/4aeb0c1235dd0c3bcdfd16e84266c4f0adabed7b"
        },
        "date": 1731013704283,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 29.4055,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7199999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.048,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "09b075f6ffb89e367ce08e1b88a3518c7fceeab5",
          "message": "Ignore benchmark dir for unit/integration tests\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2024-11-07T13:30:15-08:00",
          "tree_id": "b343b8524703a7a6ddb11bf9ac563f2bf16d48d6",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/09b075f6ffb89e367ce08e1b88a3518c7fceeab5"
        },
        "date": 1731015502946,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.8585,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5709999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.0425,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "dd67cb8d5651951240f0840a11f8fabe357a8303",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-11-07T21:47:27-08:00",
          "tree_id": "6c5a18afe491e9184653f5f864c5abd65037f9ff",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/dd67cb8d5651951240f0840a11f8fabe357a8303"
        },
        "date": 1731045390318,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 20.104,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.533,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.5855,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "8fa766d430c709a5e4300a5e86f962775ea80415",
          "message": "Update runc v1.2.1\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-11-18T10:15:50-07:00",
          "tree_id": "b44d6ef9b440a624abb384e7abd94f8d767f42bb",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/8fa766d430c709a5e4300a5e86f962775ea80415"
        },
        "date": 1731950652415,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.621,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.642,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.0305,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "ffa83d2fdd050edc724c733739268b0189ff30a8",
          "message": "Update containerd v2.0.0 in test matrix\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-11-19T14:43:59-07:00",
          "tree_id": "671167d72a84990667046bb7e656527a2fa7578e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/ffa83d2fdd050edc724c733739268b0189ff30a8"
        },
        "date": 1732053169428,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 31.0015,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5995,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.847,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "82e58929920881709051151536bb489541db9140",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-11-21T09:08:52-08:00",
          "tree_id": "d1f26b217914f483bcc7f9c03b0cd4016966736c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/82e58929920881709051151536bb489541db9140"
        },
        "date": 1732209506485,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 22.695,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.73,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.923,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "388bb3b775cbf16eca62e348b599522a3c408da0",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-11-27T21:23:57-08:00",
          "tree_id": "878cf84075693ec1b791a181eeb503d65c658a41",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/388bb3b775cbf16eca62e348b599522a3c408da0"
        },
        "date": 1732772027967,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 42.908,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.607,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.8365,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "3b10bf683e4ba09633c86c4256b3ce4da117382e",
          "message": "Truncate benchmark logs on re-run\n\nRerunning benchmarks did not truncate the benchmark log file before this\nchange. New line would overwrite old lines, but you had to scan\ntimestamps to figure out where exactly the new run was at. It also\nprevented `tail -f` to get real-time updates.\n\nThis change truncates the benchmark file on each execution.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2024-12-10T09:40:07-08:00",
          "tree_id": "4ee23512f39676552a7d94e9aa8ab6c0d6983655",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/3b10bf683e4ba09633c86c4256b3ce4da117382e"
        },
        "date": 1733852975935,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 28.872,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6265,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.9595000000000002,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "0a554a183c99b2d77dec026f71d603eaaad0a9fa",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-12T09:49:43-08:00",
          "tree_id": "6e479f1c4b371d82aef2298c1d6075ac3fd98fec",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0a554a183c99b2d77dec026f71d603eaaad0a9fa"
        },
        "date": 1734026327413,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 15.195,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7510000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.718,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arjunry@amazon.com",
            "name": "Arjun Raja Yogidas",
            "username": "coderbirju"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "81dececfa3e82e367b28eeda36ab997a4e4421bf",
          "message": "fix: Update go mod to fix CVE-2024-45338\n\nSigned-off-by: Arjun Raja Yogidas <arjunry@amazon.com>",
          "timestamp": "2024-12-18T19:27:10-08:00",
          "tree_id": "0ee105ef04e439051d024ec30e16d1ddce574e35",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/81dececfa3e82e367b28eeda36ab997a4e4421bf"
        },
        "date": 1734579401491,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 32.3125,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5465,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.8659999999999997,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "ac157d85f29f5fa81b8cd9a44d018db6ccd8f849",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-20T11:25:22-08:00",
          "tree_id": "e01fc213e6da5a98175d3246b90b3d7e3a5024af",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/ac157d85f29f5fa81b8cd9a44d018db6ccd8f849"
        },
        "date": 1734723227704,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 19.1045,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7025,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.23,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "aa306e4bf5657ce4a0aca4e0c64ff6828523d362",
          "message": "Create metrics socket dir\n\nBefore this change, if the metrics socket was a unix socket, SOCI would\nnot create the parent dir before trying to bind. This exposed an\nimplicit dependency on bind order if you tried to put the metrics\naddress next to the main socket which we broke when we introduced\nsystemd socket activation.\n\nThis change ensures that we create the parent dir before binding the\nmetrics socket.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2024-12-20T13:48:59-08:00",
          "tree_id": "3f3fdf0c018de5d17b0da0cc1e4955a27c712566",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/aa306e4bf5657ce4a0aca4e0c64ff6828523d362"
        },
        "date": 1734731848659,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 24.375,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5275,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.598,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "ed29d70ae6e0e7a882d90345692e3e019828fa2b",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-01-02T19:12:23-08:00",
          "tree_id": "1c5e4768041610a4aa486e86ca3fa39be6e9fab6",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/ed29d70ae6e0e7a882d90345692e3e019828fa2b"
        },
        "date": 1735874506485,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 33.047,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5515,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.896,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "0a7f14681a24904fcdbf66b773f424fccd9b2899",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-01-10T07:27:52-08:00",
          "tree_id": "868e41fff072ba33fdc6862d1b66ddf392f8aaa5",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0a7f14681a24904fcdbf66b773f424fccd9b2899"
        },
        "date": 1736523463041,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 39.0135,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6005000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6015,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "1b2442118aac93685d5a6f95ca6e49101a0e6f96",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-01-15T11:13:43-06:00",
          "tree_id": "ed17c90070bfa100a2370bb18d00f7d2d8dc3f0f",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/1b2442118aac93685d5a6f95ca6e49101a0e6f96"
        },
        "date": 1736961714538,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.469000000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.629,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.306,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "alvajus@amazon.com",
            "name": "Justin Alvarez",
            "username": "pendo324"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "5f3847cb9ae490478b2ee05ef14af73d48d896c5",
          "message": "Allow setting version and revision\n\nSigned-off-by: Justin Alvarez <alvajus@amazon.com>",
          "timestamp": "2025-01-15T14:58:16-08:00",
          "tree_id": "7cce33c3aaf5e3a0876284cf113a632c7b56001c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/5f3847cb9ae490478b2ee05ef14af73d48d896c5"
        },
        "date": 1736982404853,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 22.1925,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.561,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.446,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "4cfe4cc3e5c576737d20baaf95b6f45874b690d8",
          "message": "Update Go 1.22.10 in CI\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-01-15T17:07:10-06:00",
          "tree_id": "61da8f8612ea0ffe414518dc2e55c08c8eefe6d6",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/4cfe4cc3e5c576737d20baaf95b6f45874b690d8"
        },
        "date": 1736982898478,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.305,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5780000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.7880000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "b8102223c08b72a0870953300a8364dd9afb9ad6",
          "message": "Update containerd 1.7.25, 2.0.2 in CI\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-01-22T10:18:12-06:00",
          "tree_id": "579a1ba090f01f540be0ee21b8eecdd03f0ca994",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/b8102223c08b72a0870953300a8364dd9afb9ad6"
        },
        "date": 1737563229678,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 34.039,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7649999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6995,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "4691e977191148fe01f6e5de35b1e01a5e87ded1",
          "message": "Update Go 1.22.11 in CI\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-01-22T12:07:28-06:00",
          "tree_id": "c89fc862fec0bf838a0398b9713b6a46d71c529f",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/4691e977191148fe01f6e5de35b1e01a5e87ded1"
        },
        "date": 1737569767863,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.572,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.551,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.693,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "986864c6532b8b391ac64c9cef029a6c1a78dd58",
          "message": "Move io abstractions to ioutils\n\nSOCI has a couple of extensions to combine various `io` interfaces. This\nPR moves these under `ioutils` instead of defining them in the packages\nwhere they were first needed to encourage reuse.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-01-24T11:21:29-06:00",
          "tree_id": "073280ae78771d5c5cea0d798348cdded3b05ca7",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/986864c6532b8b391ac64c9cef029a6c1a78dd58"
        },
        "date": 1737739793863,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.306999999999999,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6825,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3025,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "3b846abeb4da3cf417227041f8bf0ffc9e06a3f7",
          "message": "Remove allow_no_verification option\n\nallow_no_verification was an option that SOCI inherited from Stargz that\nis not used by SOCI. It wasn't well documented and was not connected to\nanything.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-01-24T11:22:04-06:00",
          "tree_id": "a560fb987b66203b7a944bbda97fedc09dc99504",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/3b846abeb4da3cf417227041f8bf0ffc9e06a3f7"
        },
        "date": 1737739857827,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.704,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7039999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.867,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "8d03ee610d4aeefbc002b1e6f232a956543ba2d6",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-02-03T16:11:31-08:00",
          "tree_id": "e5293cf5f74199cec6ccb8d724f4c0a264f5142a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/8d03ee610d4aeefbc002b1e6f232a956543ba2d6"
        },
        "date": 1738628534867,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 44.769000000000005,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.505,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.396,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "033739819b123aaec1761c793aa8f71a4e9b5ff7",
          "message": "Update runc 1.2.5 in CI\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-03-12T22:32:10-05:00",
          "tree_id": "d8dd83646f49f2e7c4d4aadb54ff57d7387f6654",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/033739819b123aaec1761c793aa8f71a4e9b5ff7"
        },
        "date": 1741837234763,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 20.4235,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.526,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.9215,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "f397d107aeb778b9bfdb7def5dfdd1c47609c59d",
          "message": "Properly refresh expired tokens\n\nAs issue 8735 in containerd has been fixed, we can remove this\nworkaround to force credential refresh.\n\nFunnily enough, this logic was actually broken by another bugfix in\ncontainerd (issue 9274), so we're conveniently killing two birds with\none stone here :)\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-03-12T22:34:13-05:00",
          "tree_id": "e2e5cd1b23a4ce2114f8d24c5a8e16aceccaff80",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f397d107aeb778b9bfdb7def5dfdd1c47609c59d"
        },
        "date": 1741837305944,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 22.430500000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5715000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.589,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "7c69e4e7a275ffbb19199eff03b0e370f9d9170c",
          "message": "Update golangci-lint to v1.63.4\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-03-13T10:48:29-07:00",
          "tree_id": "e8b5b335dc8521fd01e1657cef6d1eeda905bc49",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/7c69e4e7a275ffbb19199eff03b0e370f9d9170c"
        },
        "date": 1741888658243,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 24.301000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.559,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4485,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "81b03e600f7adc16b993b594b0dfb1b98b0c3c6c",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-03-13T13:52:02-05:00",
          "tree_id": "f4fb32bdf0536fd65d58bc418818f8a0d79a6677",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/81b03e600f7adc16b993b594b0dfb1b98b0c3c6c"
        },
        "date": 1741892410902,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.011,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.598,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.1109999999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "ebc8e5718967fc6aa5a435ec9ce2fa5a1375d5cd",
          "message": "Bump golang.org/x/net from 0.33.0 to 0.37.0\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-03-13T15:41:47-05:00",
          "tree_id": "af8cdceb25cc401535791f3b677c74c0603f4a74",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/ebc8e5718967fc6aa5a435ec9ce2fa5a1375d5cd"
        },
        "date": 1741899006916,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.7305,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7235,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.0045,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "shubhum@amazon.com",
            "name": "Shubharanshu Mahapatra",
            "username": "Shubhranshu153"
          },
          "committer": {
            "email": "47723536+Shubhranshu153@users.noreply.github.com",
            "name": "Subhransu",
            "username": "Shubhranshu153"
          },
          "distinct": true,
          "id": "71581c2687880181a5de40fdaae9bcc3f6a6e244",
          "message": "fix: fuse file seek\n\nFind file for some containers were failing while launching containers with SOCI\n\nWe checked this was introduced via the go-fuse update to remove seek in dirstreams from 2.5.1 to 2.7.2\nin the commit hanwen/go-fuse@e885cea,\n\nThis was subsequently fixed via re-introducing the seek functionality in the pr: hanwen/go-fuse@d6170d0\n\nSigned-off-by: Shubharanshu Mahapatra <shubhum@amazon.com>",
          "timestamp": "2025-03-13T13:43:26-07:00",
          "tree_id": "e1cb87797312d0e7ad44875206560f3ed9a6c547",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/71581c2687880181a5de40fdaae9bcc3f6a6e244"
        },
        "date": 1741899083632,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.938500000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5815,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.6869999999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "01fec775333eb637e9c6ee3af4dfd29ecdf2dfa7",
          "message": "Bump golang.org/x/oauth2 from 0.21.0 to 0.28.0\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-03-13T15:26:49-07:00",
          "tree_id": "66f3fe248e0c08fbc2f3f951616638589b563199",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/01fec775333eb637e9c6ee3af4dfd29ecdf2dfa7"
        },
        "date": 1741905318159,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 18.991,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5475000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.8094999999999999,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "2a0b49fe1111fe3e574256a1aef24767e40a4f5a",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-03-17T17:15:23-05:00",
          "tree_id": "e647076d7efeecea2c8bcebc3a23639381ebd845",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/2a0b49fe1111fe3e574256a1aef24767e40a4f5a"
        },
        "date": 1742250273320,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.1475,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.555,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.5095,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "170d5232609c0094570fea754b05ce3283f5fefb",
          "message": "Add metric for failing to prepare local snapshot\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-03-21T11:48:41-07:00",
          "tree_id": "34cb9e8e4691c3d3110a6cfb6d8802ea6a4d9419",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/170d5232609c0094570fea754b05ce3283f5fefb"
        },
        "date": 1742583388415,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.150500000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7009999999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.142,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "fadf416a4d5120e340686e298b14688270a8551c",
          "message": "Update runners to ubuntu 22.04\n\nGitHub is removing ubuntu 20.04 hosted runners on April 15. This bumps\nall of our runners to 22.04\n\nThe most significant change for us is that ubuntu 22.04 uses libc 2.34\nwhich will be used in our release artifacts and may not be compatible\nwith older systems (e.g. AL2). For affected customers, we also ship a\nstatically linked binary, so this should have minimal impact.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-04-01T13:32:27-07:00",
          "tree_id": "674935e6091d7e7cdcb9169519e901abfabef9a7",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/fadf416a4d5120e340686e298b14688270a8551c"
        },
        "date": 1743540101861,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.8335,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7220000000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.5205,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "84ad7cb1d6840950acc6e04c390b08a401e0e4bb",
          "message": "Remove ORAS Resolve calls in MountLocal\n\nThis PR has two parts:\n\nPreviously in #1025, we fixed an issue where MountLocal would fail as\nthe artifact fetcher would make a call to the remote store, but since we\npassed it an ORAS Repository, the Resolve call would assume it was given\na ref to a manifest, which will never be the case in this call stack.\n\nBy passing the artifact fetcher a BlobStore instead in this callstack,\nwe can remove redundant logic. However, the ORAS resolve call will\nalways try to resolve with a HEAD request, which some repos do not\nsupport. This is not a problem for the remote snapshot codepath, as it\nresolves manually via the RoundTripper. These two codepaths should\nreally be using the same logic but currently are not, so by removing the\nORAS resolve codepath in MountLocal, we can also squash this bug.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-04-07T16:49:37-07:00",
          "tree_id": "dbf490d1b7a4a8c150d075cbd61fa248ed65cecf",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/84ad7cb1d6840950acc6e04c390b08a401e0e4bb"
        },
        "date": 1744070298320,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 25.490000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7009999999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.7145,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "404f9b95ad9d99aaa08766f5334db48ee1513698",
          "message": "Attach SOCI index GC to Image\n\nBefore this change, SOCI indexes were given a root garbage collection\nlabel when using the containerd content store. This meant that in order\nto remove SOCI indexes, customers would have to know to delete the\ncontent in containerd (e.g. with ctr).\n\nThis change adds an option to the `Build` API to skip the GC root label\nand instead allow the caller to manage GC labels. As an example, it\nupdates the CLI's `create` command to set the SOCI index as a content\nref for the image. When using the contaienrd content store, the SOCI\nindex will be removed if/when the image gets removed.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-04-08T09:19:44-07:00",
          "tree_id": "bf3c8d383c385d14bf26b1daac086ded739b1101",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/404f9b95ad9d99aaa08766f5334db48ee1513698"
        },
        "date": 1744129761368,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 27.007,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7515,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3935,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "fc8257f8f1a706a4f7aa84655865ddef0e917edc",
          "message": "Always use namespace from request context\n\nBefore this change, any calls (mostly to the containerd content store)\nwould use the namespace specified in the config. This means that\nmaking changes to the content store within one namespace would still be\naccessible when using another namespace. This was done because the\ncontext would have a namespace attached in the gRPC header, but not in\nthe context struct, so if we didn't explicitly attach a namespace to the\ncontext, any calls to the containerd content store would fail.\n\nThis change adds middleware to the gRPC to explicitly attach the context\nfrom the header to the context, so that it can be passed to store calls.\n\nThis change also removes the config option to specify a specific\nnamespace, which is okay since the CLI was never tied to this and still\nrequires a namespace to be used, and the correct namespace to use is the\none attached to the containerd context anyway.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-04-08T11:13:31-07:00",
          "tree_id": "4bd9b3625d4fc1a1cbaa55c556e06498c9f18fab",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/fc8257f8f1a706a4f7aa84655865ddef0e917edc"
        },
        "date": 1744136710722,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 40.4635,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7279999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.7350000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "745588355d864c4bf96d81af8de07aeeeba3b847",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-04-09T15:19:48-05:00",
          "tree_id": "9ffa273d3695feb6e01eb9ddc6bcfb219696d717",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/745588355d864c4bf96d81af8de07aeeeba3b847"
        },
        "date": 1744230501365,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.905000000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7305,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6215,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "15370c6fd7af921f6ca9daeb6ef14621592823e1",
          "message": "Refactor SOCI Init logic\n\nThis change moves most of the SOCI init logic out of `SociContext.Init`\ninto `fs.fetchSociIndex`. This is to reduce the number of args we need\nto sent to `SociContext.Init`.\n\nThere are 2 logic changes here:\n\n1. Remove the cached error lock on `SociContext`. `sync.Once` guarantees\n   that no call to `Do` will return until exactly 1 executes the\n   function. Therefore, there was never any concurrent access as the\n   write to the cached error will always happen before any read.\n2. The SOCI index digest is parsed rather than casted to a\n   digest.Digest.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-04-10T09:05:21-07:00",
          "tree_id": "531b7ab2204af7e525a810a457b1d26ca2d2bd13",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/15370c6fd7af921f6ca9daeb6ef14621592823e1"
        },
        "date": 1744301614523,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.0885,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.67,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.7855,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "d484678111e08ef4de7b439805982074d264c007",
          "message": "Dockerfile: update container registry to v3.0.0\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-04-15T18:35:35-05:00",
          "tree_id": "c83663dd3a4a0dfc2b13fc14e160b4d7296fc314",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d484678111e08ef4de7b439805982074d264c007"
        },
        "date": 1744760632022,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 27.816000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6555,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.653,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "2b3b87767712d503fe72462f35bb948dbe37601b",
          "message": "Update containerd {1.6.38,1.7.27,2.0.4} in CI\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-04-15T18:36:22-05:00",
          "tree_id": "c7db9aac2ace44e9d66f80f93c4f409c5e9c5cac",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/2b3b87767712d503fe72462f35bb948dbe37601b"
        },
        "date": 1744760649997,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 16.1645,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.786,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.7245,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "4544842f4b54548facccdfa94f358f6fc6bf3518",
          "message": "Disable systemd tests on x86 codebuild\n\nsystemd tests fail on codebuild x86 runners due to some issue with\ncgroups v2. For now, disable the tests (they should still pass on ARM)\nso we're not blocking PRs while we investigate.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-04-16T21:28:12-07:00",
          "tree_id": "574ba06596a078fed9eb3d5aaa2569c41ff5ba35",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/4544842f4b54548facccdfa94f358f6fc6bf3518"
        },
        "date": 1744864606015,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 24.603,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.668,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.574,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "575576db28b6b50c313e17a77dcdc3dda8a0a2dc",
          "message": "Update golang.org/x/net to v0.39.0\n\nThis is a manual dependency bump to patch CVE GO-2025-3595, since our\nautomated script doesn't auto-bump indirect dependencies.\n\nhttps://pkg.go.dev/vuln/GO-2025-3595\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-04-17T10:25:52-07:00",
          "tree_id": "f33f8b2d723a67910167ab265347621f85cf23ff",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/575576db28b6b50c313e17a77dcdc3dda8a0a2dc"
        },
        "date": 1744911313322,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 32.335499999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7065,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.037,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "f1dc793496e7fcda14974c9ef9fae36df78044cc",
          "message": "Dockerfile: add igzip and rapidgzip to development container\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-04-18T17:51:06-05:00",
          "tree_id": "6195d2cf98b1bb70618932924e92ef424f5a9899",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f1dc793496e7fcda14974c9ef9fae36df78044cc"
        },
        "date": 1745017120365,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.2655,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7475,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.7520000000000002,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "8674b00fbbc98df538c41f7820ed2d85a34c173d",
          "message": "Dockerfile: build rapidgzip on ARM\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-04-21T11:07:08-07:00",
          "tree_id": "3c93603f85fff35798dfe6f2d9ba08e56fa79c91",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/8674b00fbbc98df538c41f7820ed2d85a34c173d"
        },
        "date": 1745259300968,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 15.089500000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7535,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.0525,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "e155859d63cadcb6dbf02ad09cb70c6eea17185f",
          "message": "Use functional args for config in integ tests\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-04-21T12:46:57-07:00",
          "tree_id": "632985df0688565cad6cc358ee34caaf07dc2aec",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/e155859d63cadcb6dbf02ad09cb70c6eea17185f"
        },
        "date": 1745265272779,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 10.974499999999999,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.601,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.0140000000000002,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "69e9063ef54c93575c154caf37f8bae650a19027",
          "message": "Add error to unexpected read failures\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-04-22T19:53:16-07:00",
          "tree_id": "52981c0462bce01d822945a21a9aa5c06bb46929",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/69e9063ef54c93575c154caf37f8bae650a19027"
        },
        "date": 1745377324625,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 20.2815,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.708,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.793,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "60475f67947df43dcb075e93b41fd9b4b5393906",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-04-23T09:18:04-07:00",
          "tree_id": "cd3fdbd4a52073891e5ffcf230683dcada2fe49c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/60475f67947df43dcb075e93b41fd9b4b5393906"
        },
        "date": 1745425601308,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 16.307,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5915,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.9355,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "739c04f167b63b334e6cdae4486cabe8b17f69a7",
          "message": "Pass cache options to spancache.Get\n\nBefore this change, the span manager did not pass cache opts to the span\ncache when getting keys, but it did pass options when putting keys. This\nchange makes them consistent.\n\nThis is problematic with the Direct option because writes are directly\nto files, but reads use a file descriptor cache. This leads to the\nfollowing issue:\n\n1. The background fetcher fetches a span, but does not decompress it\n2. The background fetcher writes the compressed span to the span cache\n3. A later read loads the compressed data from the span cache. This\n   caches the file descriptor\n4. The span is decompressed\n5. The span is rewritten to the same cache key by opening a temp file,\n   writing the decompressed span data, then renaming it to the original\n   name. NOTE: This is a different file descriptor from step 3!\n6. The span is marked decompressed\n7. Another read hits in the cache and get's back the fd to the (now\n   deleted) compressed file from step 3.\n8. SOCI returns compressed data or get's an unxpected EOF because there\n   isn't as much compressed data as uncompressed data.\n\nThe solution here is to pass cache options. Each cache Get opens a new\nfile descriptor, so the caching issue is bypassed.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-04-25T11:06:26-07:00",
          "tree_id": "bb6e930d3a227a6c9e9b80f7fe543672fe37fa9c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/739c04f167b63b334e6cdae4486cabe8b17f69a7"
        },
        "date": 1745604940887,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 40.44,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6470000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3425000000000002,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "d72b9cc31885f9f6192adceeea73bb8c6e3d07b2",
          "message": "ci: add containerd-2.1.0-rc.0 to integration test matrix\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-04-30T08:18:51-07:00",
          "tree_id": "2a278881ca3a38b28bb8c43544c45f57e59bec29",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d72b9cc31885f9f6192adceeea73bb8c6e3d07b2"
        },
        "date": 1746026916749,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 25.218,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.636,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.2405,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "963edca6d4a103f15c04cfbb77ae3e17ee17f4cf",
          "message": "Add SOCI conversion\n\nThis change adds a command to convert an image to a SOCI-enabled image which\ncontains strong references to both the image and SOCI index in a\nlogically single, deployable artifact.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-04-30T15:20:03-07:00",
          "tree_id": "3e7f4b53bb17cf40556545332fb8370edda97667",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/963edca6d4a103f15c04cfbb77ae3e17ee17f4cf"
        },
        "date": 1746052124933,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 21.6845,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.676,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4690000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "528b46ae132735ab96dd2e6b3d1ba6c2adbe83c1",
          "message": "Fix config mediatype in Convert\n\nConverting an image to a soci-enabled image also converts docker v2\nimages to oci v1 images. Before this change, we didn't change the\nimage config's mediatype meaning the image would claim it is an OCI v1\nimage while the config would claim it's a Docker v2 image. This caused\nsome registries to interpret this as a non-image artifact. This change\nsets the config media type to be a OCI v1 config.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-05-01T13:48:08-07:00",
          "tree_id": "90cecfb6aca42624a0fdcd3657e9e994ddf89933",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/528b46ae132735ab96dd2e6b3d1ba6c2adbe83c1"
        },
        "date": 1746132998832,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.241499999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.76,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4555,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "82530d44ee2f477a9bbd2b821d6bfcb7711b5c16",
          "message": "Support finding SOCI indexes in image annotations\n\nThis change adds a new mechanism to discover SOCI indexes without the\nOCI referrers API via annotations on the image manifest. The new\nmechanism is called SOCI v2 while the original is called SOCI v1.\n\nBy default, SOCI v1 is disabled and SOCI v2 is enabled.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-05-02T14:12:37-07:00",
          "tree_id": "c632f197ff6ca7ad554eb0d8642dc59ce2ad26bc",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/82530d44ee2f477a9bbd2b821d6bfcb7711b5c16"
        },
        "date": 1746220867714,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 21.709500000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8354999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.129,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "2618de545e9cf5fbc1e4056540eb6743e14e0ace",
          "message": "Run benchmark workflows on change\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-05-05T10:20:28-07:00",
          "tree_id": "7162068db80b9c20bbf33f10132c4a24fbd2a2fb",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/2618de545e9cf5fbc1e4056540eb6743e14e0ace"
        },
        "date": 1746466099070,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.6625,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.733,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4025,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "869f8b30841c6836f426c187ab88cadc4de8b25f",
          "message": "Increase CI Integration test timeout\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-05-06T11:40:25-07:00",
          "tree_id": "5dcb9340697e5e5132b17fc576a6409cb46cf920",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/869f8b30841c6836f426c187ab88cadc4de8b25f"
        },
        "date": 1746557276845,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.6475,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.911,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.178,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "6f51b4b32ed6740b11d8de9cc1c978f075dcda7b",
          "message": "ci: integration test containerd@v2.1.0-rc.1\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-05-07T09:26:27-07:00",
          "tree_id": "90e0f818e499d4eedb711216dabee344c310ab8c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/6f51b4b32ed6740b11d8de9cc1c978f075dcda7b"
        },
        "date": 1746635648540,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.228000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7729999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3274999999999997,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "retornam@users.noreply.github.com",
            "name": "retornam",
            "username": "retornam"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "4b87d89f2f2965160ee5edd34d24ad962469cc93",
          "message": "Updates to Dockerfile\n\ncontainerd to 1.7\n\nAccording to [1] the 1.6 branch of containerd is in log term testing\nuntil July 23, 2025, they suggest upgrading to 1.7 which will be\nin long term testing until March 10, 2026.\n\n[1]https://github.com/containerd/containerd/blob/main/RELEASES.md\n\nUpgrade runc to 1.3.0\n\nAccording to [1] opencontainers/runc\n\n\"runc follows a 6-month minor version release schedule, with the\n aim of releases happening at the end of April and October each\nyear.\"\n\nStarting with 1.3.0 which was released Apr 30th, 2025.\n\nThis PR upgrades the image so we can follow their release cadence.\n\n[1] https://github.com/opencontainers/runc/blob/main/RELEASES.md\n\nClear dnf cache after install\n\nAdd the dnf clean command to clear the DNF cache, deletie temporary\nfiles, metadata, and cached packages.\n\nI also reformatted the Dockerfile to be follow recommended formatting\nguidelines\n\nUpgrade nerdctl to 1.7.7\n\nA new version of nerdctl has been released[1] with\nseveral fixes and is compatible with containerd versions\nv1.6 and v1.7\n\n[1] https://github.com/containerd/nerdctl/releases/tag/v1.7.7\n\nSigned-off-by: Raymond Etornam <retornam@users.noreply.github.com>",
          "timestamp": "2025-05-07T11:25:33-07:00",
          "tree_id": "99ef4706499a483af9d6d66273fecb35484a85c1",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/4b87d89f2f2965160ee5edd34d24ad962469cc93"
        },
        "date": 1746642794441,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 19.501,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.731,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.0015,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "1499076f097d7334dbcb395f60c222a90268530d",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-05-08T08:10:29-07:00",
          "tree_id": "9fa74cd853ecafbc21d2b782dfbde0c0f35fbc55",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/1499076f097d7334dbcb395f60c222a90268530d"
        },
        "date": 1746717593302,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 27.2705,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6639999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.356,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "65562008c43fb5231ac104cf038aecc4dd6d30ca",
          "message": "Add FetchSociArtifacts test\n\nThis adds tests to verify that we correctly reject SOCI indexes if\nthey are somehow modified by the registry. We have always done this, but\nthis verifies it via a test that's run continuously.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-05-08T09:48:28-07:00",
          "tree_id": "e36b363026c7d8f974aaebe80e0c93abc4bf4b92",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/65562008c43fb5231ac104cf038aecc4dd6d30ca"
        },
        "date": 1746723457070,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 15.123,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7935,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.096,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "9266a7cf122b1315e24dcf8f438137fc1d1976fe",
          "message": "ci: update containerd@v2.1.0 integration testing\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-05-13T07:28:54-07:00",
          "tree_id": "8677bfa4ee1c13bbda7e86ffc08fcff104764c79",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9266a7cf122b1315e24dcf8f438137fc1d1976fe"
        },
        "date": 1747147110605,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 23.617,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6145,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.803,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "9fae5811513832d244c90bbf7dcbdd7b52e10e64",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-05-13T15:36:24-07:00",
          "tree_id": "1d0c61c2b60667072c0c4ce7930b4e42dd004de4",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9fae5811513832d244c90bbf7dcbdd7b52e10e64"
        },
        "date": 1747176400992,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 30.8345,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.705,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6180000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "926f17e7c6a55c61c3bbc53616a04619144de3ee",
          "message": "Add test for dangling SOCI index v2 reference\n\nIf an image manifest contains a reference to a SOCI index, but the SOCI\nindex doesn't exist in the registry, the snapshotter should try to use\nthat SOCI index, but then fallback to non-lazy loading when it can't\nfind the SOCI index. This adds a test to verify that.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-05-15T08:57:13-07:00",
          "tree_id": "b525ce2c91ccb91ed70e1bad94e38c4b7bcf0518",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/926f17e7c6a55c61c3bbc53616a04619144de3ee"
        },
        "date": 1747325153012,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.6695,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7634999999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.452,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "ca55b7fe5f35682e24c69da51ce93b584b3c6359",
          "message": "Add SOCI CLI root flag\n\nThis change adds --root flag for the soci command and refactors common\ncode with the snapshotter grpc for similar logic.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-05-19T09:57:40-07:00",
          "tree_id": "4a26569726033740b5195af7f609bb7ceffdd774",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/ca55b7fe5f35682e24c69da51ce93b584b3c6359"
        },
        "date": 1747674421024,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 25.3055,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.771,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4575,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "f2d8312d0d12fdc40d5964b3b8dd203968c9a02d",
          "message": "Add test for pulling an image with the wrong index\n\nThis change adds a test that if you manage to pull and image with a SOCI\nindex that was built for another image, the SOCI snapshotter will use\nthe SOCI index, but the image will not be lazy loaded.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-05-21T14:09:48-07:00",
          "tree_id": "58b5a81defe8c0835fa1d4374d3a7f350de554a4",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f2d8312d0d12fdc40d5964b3b8dd203968c9a02d"
        },
        "date": 1747862289258,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.493500000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.641,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.483,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "8bbfe951bbb411798ee85dbd908544df4a1619a8",
          "message": "Add test for span arg validation\n\nThis adds a test that a user cannot specify a min-layer-size or\nspan-size that is negative or larger than what can fit into a signed\n64-bit integer.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-05-21T14:22:17-07:00",
          "tree_id": "c8707347eb25b8b26d06222e27f816c6c8a92d79",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/8bbfe951bbb411798ee85dbd908544df4a1619a8"
        },
        "date": 1747863021139,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.9515,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7085,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.5865,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "16d71c28b17e959def9c226111f41df1b5e9bb3a",
          "message": "Test invalid conversions\n\nIf a SOCI index or image manifest is removed from a converted image, the\nimage should be invalid. This change adds a test to confirm this.\n\nThis effectively tests that we are actually putting the SOCI index into\nthe converted Image Index.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-05-21T14:21:52-07:00",
          "tree_id": "32133fe99e972c0c55692283735f359c3d170ec2",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/16d71c28b17e959def9c226111f41df1b5e9bb3a"
        },
        "date": 1747863019080,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 15.642499999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8485,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.621,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "f69ce011022e04482a91f9ffce7d012bb4b620bc",
          "message": "Resolve descriptor before unpacking\n\nIn #1493, we introduced a fix where OPAS Resolve calls would fail when\npulling images from Public ECR using crictl by implementing our own\nlogic to populate the descriptor size. In doing this we removed\n\"redundant\" logic in fs/fs.go, but this removal actually broke the same\nuse case using the ORAS store. (containerd content store doesn't check\nthe expected descriptor size if it is zero, so it passed in this use\ncase.) This is because we would resolve the descriptor in Fetch, but\nthen when storing we would use the unresolved descriptor, which ORAS\ndoes not have a special ignore case for if the descriptor size is zero,\nso it would fail to ingest and error out.\n\nThis change re-adds this logic back.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-05-23T15:56:38-07:00",
          "tree_id": "f886c22c07444e62db46b18320d1d8c285d77d19",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f69ce011022e04482a91f9ffce7d012bb4b620bc"
        },
        "date": 1748041557013,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 31.405,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.854,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.401,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "fb0570f8d239d60e9bcec994a059dd24d5beb1ac",
          "message": "Add ARM release workflow\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-05-28T15:28:04-07:00",
          "tree_id": "3828926c8edc490f924ab9f2da9b74a6b35b3c5b",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/fb0570f8d239d60e9bcec994a059dd24d5beb1ac"
        },
        "date": 1748471774662,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.0295,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6814999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.0965,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "f53f34731338305393662163675d30dfe87fcc92",
          "message": "Fix TestOverlayView in userns\n\nTestOverlayView assumes that it is not run in a user namespace or that\n/tmp is a tmpfs. If it is run in a user namespace with a non-tmpfs /tmp,\nthen the mount contains an additional `userxattr` mount option. This\nchange checks if we expect that option and asserts on it as necessary.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-05-28T15:35:06-07:00",
          "tree_id": "4cb81574241a33221a9c43a801c42789110a780a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f53f34731338305393662163675d30dfe87fcc92"
        },
        "date": 1748472176681,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 10.711,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.662,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.963,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "fa7d4ca92b444e71b4cd54c757e9165552838eed",
          "message": "Use default platform in convert\n\nBefore this change, the SOCI cli defaulted to converting all platforms.\nThis is inconsistent with nerdctl's pull, push, and convert functions.\nIt also leads to weird issues like this not working:\n\n```\nnerdctl pull docker.io/library/busybox:latest\nsoci convert docker.io/library/busybox:latest other:latest-soci\n```\n\nthe solution is either to pull with `--all-platforms` or convert with\n`--platform`. The latter had an additional bug that convert touched all\nmanifests, even if you didn't convert them.\n\nThis change makes SOCI default to single platform conversions and fixes\nthe manifests bug. SOCI convert now behaves like nerdctl\npull/convert/push.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-05-29T10:13:03-07:00",
          "tree_id": "5d9b8231688dd86e2e15b93e8556893a63e20b75",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/fa7d4ca92b444e71b4cd54c757e9165552838eed"
        },
        "date": 1748539368634,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 32.826,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.938,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.464,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "32dcd22b868132b63b974d6c346c84ae6eb50193",
          "message": "Upgrade to github.com/pelletier/go-toml/v2\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-06-02T14:50:16-07:00",
          "tree_id": "2cdc09fcf7074d65bc4a0280ea198cec631d27cc",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/32dcd22b868132b63b974d6c346c84ae6eb50193"
        },
        "date": 1748901653246,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 38.692,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6875,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.5540000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "e0be12595269793172abfb80394f4eaebe1941eb",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-03T14:12:44-07:00",
          "tree_id": "be93d052b723cf47add8de9d78d5df425e0ad9a7",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/e0be12595269793172abfb80394f4eaebe1941eb"
        },
        "date": 1748985694738,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.4985,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7485,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.417,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "3d62be8fe92673e2c465e68dd4a5985c5dd5da8d",
          "message": "Update SOCI index manifest V2 db references\n\nWhen we convert images to SOCI index manifest v2, we first create SOCI\nindexes, then add the annotations to the image manifests. In the process\nof creating the SOCI indexes, we create an artifacts DB reference to the\nSOCI index using the original manifest and image ids. This change goes\nback after everything is done and updates the artifacts DB so the index\nis associated with the new manifest and image.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-06-05T13:52:02-07:00",
          "tree_id": "1a79bd97ab12bbf3d7a1e6556abf8f1e05b29ee6",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/3d62be8fe92673e2c465e68dd4a5985c5dd5da8d"
        },
        "date": 1749157255219,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 28.4695,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.875,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.8274999999999997,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "d96cd2d58828d1d5ebe41a97d9ab4e421e9cac30",
          "message": "Prevent pushing SOCI index manifest v2\n\nSOCI index manifest v2 does not have a subject field and instead relies\non a connection to an image via an image index. Before this change, you\ncould use `soci push` to push a SOCI index manifest v2 without the rest\nof the image which is unusable without the image index. This change\ndetects SOCI index manifest v2 and skips the push.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-06-09T12:51:20-07:00",
          "tree_id": "89a210f1fc0d59a0459a3f2b1dc62caf32103954",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d96cd2d58828d1d5ebe41a97d9ab4e421e9cac30"
        },
        "date": 1749499258229,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 23.573999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.702,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.098,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "4f5969182edd24feb9c5ef8f91e7309b982cb414",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-11T10:57:45-07:00",
          "tree_id": "85dfc000ddbaccada29fd2d8c4285de494d38678",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/4f5969182edd24feb9c5ef8f91e7309b982cb414"
        },
        "date": 1749665360029,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 58.598,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7119999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 5.338,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "0a23f72a606f1105002c3a52ecbac4658722dff1",
          "message": "Add pull_modes to example config\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-06-11T13:26:20-07:00",
          "tree_id": "802320761ff9769e32c89c792369ae02243d4f07",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0a23f72a606f1105002c3a52ecbac4658722dff1"
        },
        "date": 1749674051327,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.739,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.632,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.122,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "edb6dcfebbc00731896935d1701c5177a3e7069b",
          "message": "Add debug documentation for pull mode\n\nThis change adds information to debug how the SOCI snapshotter pulls an\nimage.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-06-13T16:20:58-07:00",
          "tree_id": "00fc359dc03c99912c8e3e3d995fb7c661c8bc69",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/edb6dcfebbc00731896935d1701c5177a3e7069b"
        },
        "date": 1749857341417,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.584499999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.693,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.509,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "63e5cf953dd1e5c680d81af21e2702ad84db3314",
          "message": "Fix incorrect type check for soci ztoc info\n\nWe used to check the artifact's MediaType to determine if the artifact\nbeing passed to the command was a SOCI index or a zTOC, but the\nMediaType will always be the same regardless of the artifact type. This\nfixes the check to look for the artifact type instead of the MediaType.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-06-23T13:26:24-07:00",
          "tree_id": "06584353512fe588ae9d3a06e00e0134b941ac2c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/63e5cf953dd1e5c680d81af21e2702ad84db3314"
        },
        "date": 1750710870757,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.367,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.754,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.7245,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "f08749521a52434456a9affe32848f0bb5778bf4",
          "message": "Update go in CI to 1.24.4\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-06-26T11:30:16-07:00",
          "tree_id": "9bd1d5377cd85c857f71f1d85b33d67017092b1f",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f08749521a52434456a9affe32848f0bb5778bf4"
        },
        "date": 1750963206483,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 29.9675,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8155,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.5774999999999997,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "506e318fcc768b1140b6cbd223baf0091bb2d0ee",
          "message": "Bump golangci/golangci-lint-action from 6 to 7\n\nBumps [golangci/golangci-lint-action](https://github.com/golangci/golangci-lint-action) from 6 to 7.\n- [Release notes](https://github.com/golangci/golangci-lint-action/releases)\n- [Commits](https://github.com/golangci/golangci-lint-action/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: golangci/golangci-lint-action\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-06-26T12:50:44-07:00",
          "tree_id": "d18d896c5ad491651868d9f6b9ffa45ef955f9aa",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/506e318fcc768b1140b6cbd223baf0091bb2d0ee"
        },
        "date": 1750967971113,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.5725,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6565,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.312,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "472f4e5b563910064e4d040e62f49cacfef9c134",
          "message": "Wait for containerd in systemd tests\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-06-26T13:41:29-07:00",
          "tree_id": "b9a7433e4abc59ad139644acbc2afa270c74e199",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/472f4e5b563910064e4d040e62f49cacfef9c134"
        },
        "date": 1750971012666,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 23.747,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7199999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.399,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "henwang@amazon.com",
            "name": "Henry Wang",
            "username": "henry118"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "4a78fc699fb41ca6401ac9b457b11bde4014b257",
          "message": "refactor parallel pull mode configs\n\nSigned-off-by: Henry Wang <henwang@amazon.com>",
          "timestamp": "2025-06-27T11:20:02-07:00",
          "tree_id": "2593c5bc40b4cfabc52bbd6d4ae070eaa51fd393",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/4a78fc699fb41ca6401ac9b457b11bde4014b257"
        },
        "date": 1751048910788,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.253,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8369999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.106,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "296f71fd15a03ec2859a76a2eb0081999ac0a85e",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-27T13:18:42-07:00",
          "tree_id": "2760b2e82225f0474344325b85cea49d7af73e8f",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/296f71fd15a03ec2859a76a2eb0081999ac0a85e"
        },
        "date": 1751056030222,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.587,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.83,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.5685000000000002,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "57fc72d626cee0a6ae328c02dce4c91f50309fef",
          "message": "Bump golangci/golangci-lint-action from 7 to 8\n\nBumps [golangci/golangci-lint-action](https://github.com/golangci/golangci-lint-action) from 7 to 8.\n- [Release notes](https://github.com/golangci/golangci-lint-action/releases)\n- [Commits](https://github.com/golangci/golangci-lint-action/compare/v7...v8)\n\n---\nupdated-dependencies:\n- dependency-name: golangci/golangci-lint-action\n  dependency-version: '8'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-06-30T11:38:16-07:00",
          "tree_id": "2efcb095becdfc2ac9e68804a33887a0d76634cb",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/57fc72d626cee0a6ae328c02dce4c91f50309fef"
        },
        "date": 1751309245085,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 25.908500000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8165,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.717,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "cf5bfbaa3727b032c993a99d99933fbdde6b773a",
          "message": "Upgrade benchmark scripts to 1.24.4\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-06-30T11:38:25-07:00",
          "tree_id": "3bd68878cb0d502c17b9c4953cc085c9618019b0",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/cf5bfbaa3727b032c993a99d99933fbdde6b773a"
        },
        "date": 1751309303358,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 30.698,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7270000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.0084999999999997,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "53b432fd5886653c3cea800bc01ba073f5041aa5",
          "message": "Fix snapshotter startup when config is missing\n\nIf the default config file is missing, the snapshotter should start up\nand use the default parsed config file. If the user explicitly passes a\nconfig file with `--config` that's different than the default, then that\nsnapshotter will not start if it is missing.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-07-01T10:41:02-07:00",
          "tree_id": "0fc95c28b6a6287b387098c1e2e88f00bfc86072",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/53b432fd5886653c3cea800bc01ba073f5041aa5"
        },
        "date": 1751392149276,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.786,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6414999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4085,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "8b2bf80a852b68e7bdc24fcb5d35772566376ada",
          "message": "Remove image if rebase or initial fetch fails\n\nIf an image is unable to be claimed, the associated image pull with this\nrequest will fail, so it would make sense to also remove the rest of the\njobs associated with this image.\n\nAdditionally, if the initial authorization fetch fails, we should also\nremove the image from unpackJobs to avoid blocking future image pulls.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-07-09T15:57:56-07:00",
          "tree_id": "5e695f026412da4546dcde51c6f53a237a06c413",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/8b2bf80a852b68e7bdc24fcb5d35772566376ada"
        },
        "date": 1752102420834,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.583,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.683,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.1165000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sbora@amazon.com",
            "name": "Swagat Bora",
            "username": "swagatbora90"
          },
          "committer": {
            "email": "swagatbora90@gmail.com",
            "name": "Swagat Bora",
            "username": "swagatbora90"
          },
          "distinct": true,
          "id": "8d8d1200b8eba2daf31a95ce8585a44a553d91cc",
          "message": "handle failures while commiting duplicate layer ztocs\n\nSigned-off-by: Swagat Bora <sbora@amazon.com>",
          "timestamp": "2025-07-14T14:01:43-07:00",
          "tree_id": "2faeda2ade27fc8e9196a8b17f8dc0988618ba0e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/8d8d1200b8eba2daf31a95ce8585a44a553d91cc"
        },
        "date": 1752527457611,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 29.316000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7030000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4705,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "73dd46eed7a77f5f5b454eaeb1c227fb5efab320",
          "message": "Hard-fail on config parsing errors\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-07-21T11:27:20-07:00",
          "tree_id": "8001452945121a6ee88368ec2794c0b4079fd070",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/73dd46eed7a77f5f5b454eaeb1c227fb5efab320"
        },
        "date": 1753122973755,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.893,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.959,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.316,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "790a445854406da5b174b267104be43a01bd37ec",
          "message": "Only instantiate parallel pull structs if enabled\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-07-22T14:54:15-07:00",
          "tree_id": "554d7fb68d9252d04c2f4f941376a403be1d0df7",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/790a445854406da5b174b267104be43a01bd37ec"
        },
        "date": 1753221853684,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 33.7355,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7489999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4645,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "erezz@amazon.com",
            "name": "Erez Zarum",
            "username": "erezzarum"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "45def2dcf87781de75634f5e2744b73fdb2dd8aa",
          "message": "script to setup SOCI parallel mode\n\nSigned-off-by: Erez Zarum <erezz@amazon.com>",
          "timestamp": "2025-07-23T13:14:55-07:00",
          "tree_id": "c240bf5ca72c2e69e5c4f7ab0045d374ee924da9",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/45def2dcf87781de75634f5e2744b73fdb2dd8aa"
        },
        "date": 1753302283807,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 26.160999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8085,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.7694999999999999,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "56f893d87b5eb52d04206992c3edcef1fc4aa182",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-07-29T15:27:37-07:00",
          "tree_id": "47dbb4aed0309102e0bec378ea50678bd81416f2",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/56f893d87b5eb52d04206992c3edcef1fc4aa182"
        },
        "date": 1753828582466,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.2865,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7645,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3505000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "f698d94a448f4dd4152bc8695ce846e68bab30ad",
          "message": "Move the snapshotter to urfave\n\nBefore this change, the SOCI CLI used urfave CLI, but the snapshotter\nused go's flag package. This moved the snapshotter to urfave as well.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-07-30T10:21:35-07:00",
          "tree_id": "9dfb8fe5cd1914660894cc025edca15a69533493",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f698d94a448f4dd4152bc8695ce846e68bab30ad"
        },
        "date": 1753896571782,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.896999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8465,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.556,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "70d0a37970ebd201c0226a8e177d27a92de2c260",
          "message": "Add integration test for config paths\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-07-30T15:22:36-07:00",
          "tree_id": "326218b1f1e13434acd1d19eec62eda24cc7ceaa",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/70d0a37970ebd201c0226a8e177d27a92de2c260"
        },
        "date": 1753914633702,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.818,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.675,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.72,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "f94b989ab5fdd473e7afac45151f3d229a035285",
          "message": "Use common IsErrAlreadyExists for Push errors\n\ncontainerd and ORAS both return a var named ErrAlreadyExists when\npushing to their respective local content stores. This leads to some\npretty cumbersome error checking cases. This change should make it a\nlittle easier to work with.\n\nThis also changes the push behavior to return an error if content\nalready exists. This is to match the ORAS behavior for if content\nalready exists and relies on the caller to catch this error.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-07-30T15:22:22-07:00",
          "tree_id": "313b3feed38c71823f6b96326015526e0b361d0f",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f94b989ab5fdd473e7afac45151f3d229a035285"
        },
        "date": 1753914643462,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.647,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.68,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.1305,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "6d62f0b50968dc378576edd6b82eaa876b2f4e24",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-08-05T11:13:32-07:00",
          "tree_id": "c5f852b9ffb81b8eeaa5e4ce432332ec8f8ff790",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/6d62f0b50968dc378576edd6b82eaa876b2f4e24"
        },
        "date": 1754418232486,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 25.381,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8375,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.46,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "3008f273c357b986dbd571fdd709d7d4b6921881",
          "message": "Use -q flag when pulling with nerdctl in tests\n\nThis should hopefully greatly reduce the number of log lines we get.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-08-05T14:50:23-07:00",
          "tree_id": "60f1ba9189bb5598a12ec25147fc8095872585d8",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/3008f273c357b986dbd571fdd709d7d4b6921881"
        },
        "date": 1754431133940,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.463000000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.719,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.267,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "a998022a174bc2ddc6c258c6d880f663c9664b2a",
          "message": "Update dependabot.yml and remove custom workflow\n\nSince June 25 2024, dependabot has added multi-directory support for\ndependencies. As the existing bump-deps.yml was meant as a workaround\nfor this, we can safely remove it and rely solely on dependabot instead.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-08-05T14:49:51-07:00",
          "tree_id": "ad979db0e6230edc269950a46486bbfe9aa8fdce",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a998022a174bc2ddc6c258c6d880f663c9664b2a"
        },
        "date": 1754431138809,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 20.843,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.732,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.9225,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "5570f817ea39b5c4d73f8fce3efaa80cbb1f2074",
          "message": "Enable copyloopvar rule in Go linter\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-08-05T14:50:46-07:00",
          "tree_id": "cb554bad5677b5e696d3b197f813b2e6d03f55c2",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/5570f817ea39b5c4d73f8fce3efaa80cbb1f2074"
        },
        "date": 1754431160256,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.544,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.74,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.2475,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "bdd630e2f63811782606ddfce57cf4cab783663b",
          "message": "Move to math/rand/v2 and remove containerd/seed\n\nGo 1.22 introduced math/rand/v2, which introduced breaking changes from\nthe math/rand library. Notably, it removed ambiguity on who seeds the\nRNG used for global random number calls. By moving away from this\nlibrary we can remove our usage of containerd/seed, which has been\ndeprecated anyway.\n\nThis process included moving away from ThreadsafeRandom in our testutil\npackage. The idea made sense (we want to seed the RNG but make it\nthreadsafe) but in practice it never really worked properly since the\norder the tests run in aren't really deterministic, and if it's not\ndeterministic then there's no reason to seed it to begin with. By\nleveraging the new rand.Source and ensuring we create a new Random\nvariable for every instance we need it, we can achieve the actual end\ngoal of deterministic randomness in our testing suite.\n\nPart of this change also included ensuring all of our calls to TestRand\nare tied to a TestRand object, which removes the ambiguity present in\nsome of our other functions (some would just use the global rand while\nothers created a new ThreadsafeRandom in place) and allows the caller\nto control the amount of randomness they wish.\n\nWith that said, I did make a best effort to ensure that we are always\ncreating new TestRand calls within single-threaded operations, but it's\npossible that I missed a couple cases.\n\nThere's still a couple of considerations even after this commit:\n\n1. We still use the global RNG in two places: jitter() which is used for\n   our HTTP backoff strategy, and generateUniqueString(), which is used\n   for our parallel pull mode. I can't imagine either is particularly\n   impactful, but it's still worth noting that we are not making that\n   deterministic within our tests.\n2. If we consume any libraries that still use math/rand, we might lose\n   reproducible behavior as Go 1.20 has math/rand calls be\n   nondeterministic unless it is seeded, which we always did.\n\nIn spite of these caveats, this is hopefully still a net positive :)\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-08-05T15:42:08-07:00",
          "tree_id": "ade9bc937fb757f8ca36d7022acadba2021302d2",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/bdd630e2f63811782606ddfce57cf4cab783663b"
        },
        "date": 1754434253650,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.942,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.697,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.2875,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "45a548c076b82d883b887e87a014af0f8fe2871a",
          "message": "Reduce integration test log noise\n\nThis change reduces the integration test log volume by only printing\nlogs when a test fails. Even when the tests are run with `go test -v`,\nthe logs from docker compose, soci, and all the shell commands will be\nsurpressed unless the test fails.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-08-06T14:56:36-07:00",
          "tree_id": "691aaaa3d1bc0cc95f666d57848cb4bedc1bc403",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/45a548c076b82d883b887e87a014af0f8fe2871a"
        },
        "date": 1754517920019,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.156,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6574999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.6225,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "austin.vazquez.dev@gmail.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "c8bc2dcc8b596075be5769c3800e3c2ecdd86166",
          "message": "Migrate soci to urfave/cli/v2\n\nSigned-off-by: Austin Vazquez <austin.vazquez.dev@gmail.com>\nCo-authored-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-08-07T16:01:26-07:00",
          "tree_id": "f25d6126f42a6754e6858482a642ebde71b091aa",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/c8bc2dcc8b596075be5769c3800e3c2ecdd86166"
        },
        "date": 1754608163347,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.185500000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8505000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.693,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "6036fdc455e1f778d79b99eae1064d677f923aca",
          "message": "Revert \"Update dependabot.yml and remove custom workflow\"\n\nThis reverts commit a998022a174bc2ddc6c258c6d880f663c9664b2a.\n\nUnfortunately dependabot does not recursively run go mod tidy for nested\ngomodules (e.g.: https://github.com/awslabs/soci-snapshotter/pull/1673)\n\nThere is currently an issue open for this, once it is resolved we can\nprobably un-revert this.\n\nIssue: https://github.com/dependabot/dependabot-core/issues/11046\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-08-13T12:53:08-04:00",
          "tree_id": "39f37dd784bce63bccf61c42e303550420d02bc3",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/6036fdc455e1f778d79b99eae1064d677f923aca"
        },
        "date": 1755104469232,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.7045,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.835,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.5815000000000001,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "60ccb2aea0c20c734f83ad9c9d822d7441c84be9",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-08-14T13:19:32-04:00",
          "tree_id": "00810415655493acba26c4c0d4447709016654a1",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/60ccb2aea0c20c734f83ad9c9d822d7441c84be9"
        },
        "date": 1755192493516,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.4265,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7435,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.277,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "swpnlg@amazon.com",
            "name": "Swapnanil-Gupta",
            "username": "Swapnanil-Gupta"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "6f4ed94a36d94e583749fc0e1e68a1d69ccaed5d",
          "message": "Changes:\n\n- Remove filenames from `metadata/reader` error logs\n- Remove filenames from `metadata/db` error logs\n\nSigned-off-by: Swapnanil-Gupta <swpnlg@amazon.com>",
          "timestamp": "2025-08-15T13:54:02-07:00",
          "tree_id": "0a9ebcb8ede21a877c3475735854f571a78492b5",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/6f4ed94a36d94e583749fc0e1e68a1d69ccaed5d"
        },
        "date": 1755291729878,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.922,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6925,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.1195,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "dd007b3a699343fca7f9e9be46415d9c16948645",
          "message": "Bump actions/checkout from 4 to 5\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 4 to 5.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v4...v5)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '5'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-08-15T14:46:13-07:00",
          "tree_id": "de2b4ac4d5a9a10a96f6b715d4fd497d8b8e6b3a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/dd007b3a699343fca7f9e9be46415d9c16948645"
        },
        "date": 1755294961237,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 30.8115,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.647,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.428,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "981ca38ecc578a07999de5b93498dde50c20fd1f",
          "message": "Bump actions/download-artifact from 4 to 5\n\nBumps [actions/download-artifact](https://github.com/actions/download-artifact) from 4 to 5.\n- [Release notes](https://github.com/actions/download-artifact/releases)\n- [Commits](https://github.com/actions/download-artifact/compare/v4...v5)\n\n---\nupdated-dependencies:\n- dependency-name: actions/download-artifact\n  dependency-version: '5'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-08-18T14:15:10-04:00",
          "tree_id": "cc7cadf9b2433bbe4697af751466a28bf571af51",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/981ca38ecc578a07999de5b93498dde50c20fd1f"
        },
        "date": 1755541479319,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 22.3235,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.676,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.534,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "henwang@amazon.com",
            "name": "Henry Wang",
            "username": "henry118"
          },
          "committer": {
            "email": "wh_henry@hotmail.com",
            "name": "Henry Wang",
            "username": "henry118"
          },
          "distinct": true,
          "id": "7d775f472842a9ae96744d8529bbcd6a266971fe",
          "message": "Async digest verification\n\nSigned-off-by: Henry Wang <henwang@amazon.com>",
          "timestamp": "2025-08-18T13:49:13-07:00",
          "tree_id": "102194b97184a9f74ad70280cb393088606f6d08",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/7d775f472842a9ae96744d8529bbcd6a266971fe"
        },
        "date": 1755550672190,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 19.446,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7145,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3890000000000002,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "a38ca24b42c245124ed818bbc526243674b430c7",
          "message": "Use own fetcher for ranged GET + small refactor\n\nTo avoid creating our own fetcher, we have been using the oras-go\nRepository implementation, which handles a lot of the logic of fetching.\nThe parallel pull mode that was introduced additionally leveraged its\nSeek call to seek the file at a specific offset, however its\nimplementation will close the http.Response body, which is both an extra\nround trip and also closes the connection for HTTP 1.1 connections,\nforcing a lot of extra overhead.\n\nBy using our own ranged fetch (which we already have, just abstracted\naway into the lazy-loaded path, which we should really unify...) we can\nreduce the overhead for ahead-of-time pulls.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-08-20T13:28:23-04:00",
          "tree_id": "a75af924e0178e2d4aab0df1ddb8aa25f9d567a2",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a38ca24b42c245124ed818bbc526243674b430c7"
        },
        "date": 1755711443523,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 16.1555,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8855000000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.421,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "774a3a96f65d7322460136d2c710de4b25519fa2",
          "message": "Bump actions/checkout from 4 to 5\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 4 to 5.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v4...v5)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '5'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-08-20T15:57:18-04:00",
          "tree_id": "465f7825e653a60316bbdadfafe6b78ab0186a00",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/774a3a96f65d7322460136d2c710de4b25519fa2"
        },
        "date": 1755720433973,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 32.3095,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8395,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.832,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "86d13d311718704ecd7ca08f0af1669c15036c70",
          "message": "Use DirectMountStrict if fusermount is missing\n\nWhen `fusermount` isn't found on the path, SOCI used to set\n`DirectMount = true` in the go-fuse options. This will try to direct\nmount, but if it fails, it will fall back to trying fusermount. This\nwill never work if `fusermount` isn't on the path, but it also causes\nthe mount error to log to the go-fuse logger which is connected to\nSOCI's trace log level so the error is lost.\n\nThis change switches to `DirectMountStrict` so that we will get the\nmount error and can debug if this happens.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-08-26T13:02:28-07:00",
          "tree_id": "7b1087eb8e17fcd13347789b13abf4af332a6e8e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/86d13d311718704ecd7ca08f0af1669c15036c70"
        },
        "date": 1756239142306,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.947,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.737,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.9415,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "d27a4b595853e257e160e1b101c6a8686a940f22",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-08-27T17:46:29-04:00",
          "tree_id": "ab69de3ed1c47bb6fc59629606cf6705acfa9239",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d27a4b595853e257e160e1b101c6a8686a940f22"
        },
        "date": 1756331718727,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 23.8385,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.851,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.6755,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "austin.vazquez.dev@gmail.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "a6df487780834e6bb8af2b4c7cfa4a0fd0a6c133",
          "message": "Migrate soci command to urfave/cli/v3\n\nSigned-off-by: Austin Vazquez <austin.vazquez.dev@gmail.com>\nCo-authored-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-08-28T13:32:59-07:00",
          "tree_id": "55106c29d7cddd5f26310274ebeab83d5da2faf3",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a6df487780834e6bb8af2b4c7cfa4a0fd0a6c133"
        },
        "date": 1756413753027,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 26.1135,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6425,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.9330000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "df275a360b83a7b2c5fb29201213294e73877a75",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-09-03T13:36:44-04:00",
          "tree_id": "36f07ebb65854de0a24fe0e2bc27967ad9f99109",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/df275a360b83a7b2c5fb29201213294e73877a75"
        },
        "date": 1756921563783,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 33.708,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.643,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 4.8775,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "bf29e77745b3d06dce9effe3d5e38496ea009ab4",
          "message": "Add soci-snapshotter-grpc config dump command\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2025-09-03T15:33:14-07:00",
          "tree_id": "c802de11b4954076fba0276c96f36ebecc6a85bc",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/bf29e77745b3d06dce9effe3d5e38496ea009ab4"
        },
        "date": 1756939350300,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 27.551499999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.653,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.535,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "9e23782d4f1752285473511e0c6f3f984d005697",
          "message": "Bump Go min version to 1.24\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-09-11T13:46:50-04:00",
          "tree_id": "116a0ada8944e2a7281af3104281d7b88fc1d86e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9e23782d4f1752285473511e0c6f3f984d005697"
        },
        "date": 1757613303244,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.181000000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.765,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.7045,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "690b9c72937ee56594eea38b72eb59e51df09640",
          "message": "Add soci-snapshotter-grpc config default command\n\nThis feature allows the user to dump the default config used by\nsoci-snapshotter-grpc via \"soci-snapshotter-grpc config default\".\n\nAdding this command also means we no longer need to manually update our\nconfig.toml example in \"config/config.toml\", so this commit also adds a\nMakefile target to generate a new config as well as a workflow to ensure\nthis TOML is kept up to date.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-09-11T13:46:59-04:00",
          "tree_id": "ff4e507a233c7c1da6279342c749ecba2cb0e307",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/690b9c72937ee56594eea38b72eb59e51df09640"
        },
        "date": 1757613350956,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 24.0015,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6835,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.2640000000000002,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "7996746e2eb3b6ea12c957819a76742b3b003785",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-09-15T14:37:58-04:00",
          "tree_id": "62cedb75ec55f7bd23b0a362f8c28279891f14ef",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/7996746e2eb3b6ea12c957819a76742b3b003785"
        },
        "date": 1757962023902,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 23.8215,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.987,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.9985,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "github@adolfo.ochagavia.nl",
            "name": "Adolfo Ochagavía",
            "username": "aochagavia"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "586e301cdbc9fa58e7e05e7e12f30f13b041d7d9",
          "message": "Actually check the download's sha256 checksum in parallel-mode-install.sh\n\nThe script was mistakingly _calculating_ the sha256 hash of the checksum, instead of _using_ the checksum to check against the downloaded file.\n\nSigned-off-by: Adolfo Ochagavía <github@adolfo.ochagavia.nl>",
          "timestamp": "2025-09-29T14:06:57-04:00",
          "tree_id": "ed4aa1beb29849b7b25244bd09f73541c1ccefe1",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/586e301cdbc9fa58e7e05e7e12f30f13b041d7d9"
        },
        "date": 1759169764591,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.1435,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6505,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.86,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "c1548e0fa6099363fbf42d771f7a6fc2993e7b84",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-09-30T18:59:28-04:00",
          "tree_id": "70309c8da10447123f0864273cf3db765afcf918",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/c1548e0fa6099363fbf42d771f7a6fc2993e7b84"
        },
        "date": 1759273663008,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.415,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.774,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.663,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "8d1d59880b06c576b12321ac9c7a103f77b3aa96",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-10-15T13:52:42-04:00",
          "tree_id": "aa320b1fb91c49c05c342bdcae23a806000792d8",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/8d1d59880b06c576b12321ac9c7a103f77b3aa96"
        },
        "date": 1760551285974,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 18.151,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8655,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.0455,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "f044f74a8d0b33b259628c9c3ae4fab93979ec05",
          "message": "ci: Properly check if Docker Compose is installed\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-10-15T18:19:06-04:00",
          "tree_id": "6b16d0daa0405e9ceefd82fda38b82ad832b8680",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f044f74a8d0b33b259628c9c3ae4fab93979ec05"
        },
        "date": 1760567320998,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 35.4015,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.785,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.321,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "swpnlg@amazon.com",
            "name": "Swapnanil Gupta",
            "username": "Swapnanil-Gupta"
          },
          "distinct": true,
          "id": "3565951fec8fde4bdb740ba0f57e5e8786bfdc11",
          "message": "Fix race condition in rebuild-db\n\nWhen we walk the filesystem to check for content, we can run into a race\nin environments where we are constantly modifying the content store.\nIn particular, we would hard-fail if a file was given from filepath.Walk\nbut was not found with the following os.Open to get said content.\n\nFixing this is simple — do a no-op if the content is not found in the\nfilesystem, which is safe as the content is already being removed\nanyway, so we don't want to do any operations on it.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-10-15T17:01:44-07:00",
          "tree_id": "8f28887ee4866a69d0c209c5ea9a0cc8a99eedeb",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/3565951fec8fde4bdb740ba0f57e5e8786bfdc11"
        },
        "date": 1760573459121,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 26.151,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8155,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6675,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "39b226555dafb6c3b52297ca5d348c1fbfac430e",
          "message": "Add extra check for rebuild-db race condition\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-10-21T14:02:29-04:00",
          "tree_id": "4c0d0eca0a93a60e66a68828a16eec4445e3f99d",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/39b226555dafb6c3b52297ca5d348c1fbfac430e"
        },
        "date": 1761070276612,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 15.4345,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6085000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.9260000000000002,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "724678ac1ad773aacc368ccae68e13a55b726bff",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-10-21T17:12:39-04:00",
          "tree_id": "1f5a4b95f996366e7b7a10ac23d2887020116589",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/724678ac1ad773aacc368ccae68e13a55b726bff"
        },
        "date": 1761081644434,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.7735,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6805000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.62,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "b8e6688853f6b7209e8b7f20d92c69dd5fe3002b",
          "message": "Bump actions/setup-go from 5 to 6\n\nBumps [actions/setup-go](https://github.com/actions/setup-go) from 5 to 6.\n- [Release notes](https://github.com/actions/setup-go/releases)\n- [Commits](https://github.com/actions/setup-go/compare/v5...v6)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-go\n  dependency-version: '6'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-10-22T17:46:34-04:00",
          "tree_id": "96dab95e04f0d0dcbb265c876eca44ccf3eceea2",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/b8e6688853f6b7209e8b7f20d92c69dd5fe3002b"
        },
        "date": 1761170112050,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.695,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7205,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.26,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "1a868cdd3ff55918d80439cca7878c95d14ed071",
          "message": "Bump actions/labeler from 5 to 6\n\nBumps [actions/labeler](https://github.com/actions/labeler) from 5 to 6.\n- [Release notes](https://github.com/actions/labeler/releases)\n- [Commits](https://github.com/actions/labeler/compare/v5...v6)\n\n---\nupdated-dependencies:\n- dependency-name: actions/labeler\n  dependency-version: '6'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-10-22T17:46:44-04:00",
          "tree_id": "557e4e90a9472e536376a6dba8fb17dd64695aee",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/1a868cdd3ff55918d80439cca7878c95d14ed071"
        },
        "date": 1761170434457,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 57.3445,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7455,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.8865,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "swpnlg@amazon.com",
            "name": "Swapnanil-Gupta",
            "username": "Swapnanil-Gupta"
          },
          "committer": {
            "email": "swpnlg@amazon.com",
            "name": "Swapnanil Gupta",
            "username": "Swapnanil-Gupta"
          },
          "distinct": true,
          "id": "0d04fff38c8c0544d62f4f469f67691b955e4749",
          "message": "fix!: ztocs from other images showing up in `ztoc ls` when these images share layers\n\nSigned-off-by: Swapnanil-Gupta <swpnlg@amazon.com>",
          "timestamp": "2025-10-24T13:53:58-07:00",
          "tree_id": "0a4e6e150efba5fc9565c49790ef7539c0a9d236",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0d04fff38c8c0544d62f4f469f67691b955e4749"
        },
        "date": 1761339835660,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 35.816500000000005,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9115,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4985,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "95b4ba850c1871357ade82d96a52daed9624b093",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-10-29T14:27:51-04:00",
          "tree_id": "8f00ccae8a0b8b40afb76b411ce8297f0e6c9548",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/95b4ba850c1871357ade82d96a52daed9624b093"
        },
        "date": 1761762977972,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 10.8865,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.849,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.2025,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "swpnlg@amazon.com",
            "name": "Swapnanil-Gupta",
            "username": "Swapnanil-Gupta"
          },
          "committer": {
            "email": "swpnlg@amazon.com",
            "name": "Swapnanil Gupta",
            "username": "Swapnanil-Gupta"
          },
          "distinct": true,
          "id": "3fe7f855cea9fc0b1eb448e1d707a809b0058561",
          "message": "feat: skip existing ztoc generation\n\nSigned-off-by: Swapnanil-Gupta <swpnlg@amazon.com>",
          "timestamp": "2025-10-30T09:39:59-07:00",
          "tree_id": "9d97f8bfc134d3e2d088b8222e88251a1beabf9f",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/3fe7f855cea9fc0b1eb448e1d707a809b0058561"
        },
        "date": 1761843954017,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 16.628,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8585,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.399,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "7fd48151498952cdd2224d8ba329b1c4d9bc2ef7",
          "message": "Upgrade to nerdctl v2.1.6\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-11-03T14:11:52-05:00",
          "tree_id": "9410a28c819a43559372806de1e9c553b036a2e8",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/7fd48151498952cdd2224d8ba329b1c4d9bc2ef7"
        },
        "date": 1762197711870,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 26.6705,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.658,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.7885,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "88fe5688e9adba8232e2f72053919bd3a5e53a4b",
          "message": "Remove Go patch version requirement\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-11-10T19:20:37-05:00",
          "tree_id": "ab4f34126cedb40bbd3cbb24f627e8d0e5ca2154",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/88fe5688e9adba8232e2f72053919bd3a5e53a4b"
        },
        "date": 1762820924895,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.857,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7795,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6345,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "2681ed5ce486f725a4fc7612c13b87967a86882f",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-11-12T14:01:43-05:00",
          "tree_id": "7e378860dbe42b70f218f7f0d59309bdcede7667",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/2681ed5ce486f725a4fc7612c13b87967a86882f"
        },
        "date": 1762974647424,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 15.8545,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6605,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.7085000000000001,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abushwang@tencent.com",
            "name": "abushwang"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "e97b5e9fa021b2015b55e16765c798abd7efee79",
          "message": "refactor newNode to simplify function header\n\nSigned-off-by: abushwang <abushwang@tencent.com>",
          "timestamp": "2025-11-12T14:01:48-05:00",
          "tree_id": "b6e58cc6ae9bd1c2544641f97d01596d0e005ae6",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/e97b5e9fa021b2015b55e16765c798abd7efee79"
        },
        "date": 1762974674235,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 20.4985,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.687,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.0035,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "a6982c310a92fa118aa3bf72b48b496b195f257d",
          "message": "Lower Error to Warn in remote mount id-mapping\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-11-17T17:25:22-05:00",
          "tree_id": "6ead4b035fa097befe85113be9de81916a866377",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a6982c310a92fa118aa3bf72b48b496b195f257d"
        },
        "date": 1763418924159,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 31.0735,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8434999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6295,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "142eba47cec482dcc3105c746b6e8776c97870d3",
          "message": "Bump golang.org/x/crypto from 0.43.0 to 0.45.0\n\nBumps [golang.org/x/crypto](https://github.com/golang/crypto) from 0.43.0 to 0.45.0.\n- [Commits](https://github.com/golang/crypto/compare/v0.43.0...v0.45.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/crypto\n  dependency-version: 0.45.0\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: Arjun Raja Yogidas <arjunry@amazon.com>",
          "timestamp": "2025-11-20T15:09:30-08:00",
          "tree_id": "fcb0605f2e0b86617138a1e54e6a09ad54c86696",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/142eba47cec482dcc3105c746b6e8776c97870d3"
        },
        "date": 1763680694523,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 20.459,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6875,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.5475,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "henwang@amazon.com",
            "name": "Henry Wang",
            "username": "henry118"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "7a6464abb91054de30797d02d70475d0f5f3ce2e",
          "message": "Make sure draining the resp body for range-gets\n\nSigned-off-by: Henry Wang <henwang@amazon.com>",
          "timestamp": "2025-11-24T11:10:15-05:00",
          "tree_id": "94f56140fc11d809abac787e0c5333cb992fdcde",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/7a6464abb91054de30797d02d70475d0f5f3ce2e"
        },
        "date": 1764001177070,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 19.8405,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.806,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.266,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "546eba2db00fcbba26272c5a9391ff27f614be39",
          "message": "Run CI on ztoc module changes\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-11-24T14:50:50-05:00",
          "tree_id": "7281e3e6152b7474374789d877119792eadc6528",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/546eba2db00fcbba26272c5a9391ff27f614be39"
        },
        "date": 1764014390561,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.8275,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.677,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.2975,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "9565bf45e87f6a698a42d0e5b5fbf056bafd32b1",
          "message": "Bump actions/download-artifact from 5 to 6\n\nBumps [actions/download-artifact](https://github.com/actions/download-artifact) from 5 to 6.\n- [Release notes](https://github.com/actions/download-artifact/releases)\n- [Commits](https://github.com/actions/download-artifact/compare/v5...v6)\n\n---\nupdated-dependencies:\n- dependency-name: actions/download-artifact\n  dependency-version: '6'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-11-24T14:53:54-05:00",
          "tree_id": "4e35bc45672e44b7d324db374c2857603e75eac0",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9565bf45e87f6a698a42d0e5b5fbf056bafd32b1"
        },
        "date": 1764014552299,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 21.177500000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.658,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.8415,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "0cd92cb6c7c80c590a71c350d5b6cf59f7dafdc5",
          "message": "Bump actions/upload-artifact from 4 to 5\n\nBumps [actions/upload-artifact](https://github.com/actions/upload-artifact) from 4 to 5.\n- [Release notes](https://github.com/actions/upload-artifact/releases)\n- [Commits](https://github.com/actions/upload-artifact/compare/v4...v5)\n\n---\nupdated-dependencies:\n- dependency-name: actions/upload-artifact\n  dependency-version: '5'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-11-24T14:54:11-05:00",
          "tree_id": "f2076137e463b5d1877d0ed73198b51b1e15e7c9",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0cd92cb6c7c80c590a71c350d5b6cf59f7dafdc5"
        },
        "date": 1764014611079,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 28.537,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.646,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3415,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "01fc39e1e411ad5b9a08a407ac6de672681a1f7f",
          "message": "Bump golangci/golangci-lint-action from 8 to 9\n\nBumps [golangci/golangci-lint-action](https://github.com/golangci/golangci-lint-action) from 8 to 9.\n- [Release notes](https://github.com/golangci/golangci-lint-action/releases)\n- [Commits](https://github.com/golangci/golangci-lint-action/compare/v8...v9)\n\n---\nupdated-dependencies:\n- dependency-name: golangci/golangci-lint-action\n  dependency-version: '9'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-11-24T14:51:11-05:00",
          "tree_id": "59fddaabd583aa1d18d6343163cba2b53909ef23",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/01fc39e1e411ad5b9a08a407ac6de672681a1f7f"
        },
        "date": 1764014628011,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 78.62650000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5330000000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.795,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "e387001e4f6b392b5211519cddecb7412cb03bc0",
          "message": "Bump containerd + runc versions in CI\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-11-24T15:13:46-05:00",
          "tree_id": "b5724ec375c80a11d73cdf04eeeb57f1965ac665",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/e387001e4f6b392b5211519cddecb7412cb03bc0"
        },
        "date": 1764015733086,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 10.767,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.0385,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.9729999999999999,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "eaf7aba3c8caf1b40f5e1f0c4e23b6d2986dce35",
          "message": "Bump actions/checkout from 5 to 6\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 5 to 6.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v5...v6)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '6'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-11-24T16:04:36-05:00",
          "tree_id": "cad7c315d8a50a4048da2a7c76b3fe542a7c5950",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/eaf7aba3c8caf1b40f5e1f0c4e23b6d2986dce35"
        },
        "date": 1764018810178,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 15.329,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7315,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.2465,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "b0ee43284310a1c05b986696bac4d46249d1e74c",
          "message": "Upgrade Go 1.24.10 in CI\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-11-24T17:46:01-05:00",
          "tree_id": "aca3ff1b674860e8d7a0481812c6ba6c70b43b0d",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/b0ee43284310a1c05b986696bac4d46249d1e74c"
        },
        "date": 1764024923071,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 16.3495,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.827,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4245,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "9ec9719dcb958ded4a57ecc4ce3057386fa76c03",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-11-25T16:29:15-05:00",
          "tree_id": "7494b7e7760079a3cf30aad76a9fc45b2c652e06",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9ec9719dcb958ded4a57ecc4ce3057386fa76c03"
        },
        "date": 1764106743915,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 30.291999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7235,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4455,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "swpnlg@amazon.com",
            "name": "Swapnanil-Gupta",
            "username": "Swapnanil-Gupta"
          },
          "committer": {
            "email": "swpnlg@amazon.com",
            "name": "Swapnanil Gupta",
            "username": "Swapnanil-Gupta"
          },
          "distinct": true,
          "id": "c1111b599e2576ca1c0ba85c49abf7ed026579d9",
          "message": "fix: skip processing ztocs/indexes that are found in the artifacts store but not in the content store\n\nSigned-off-by: Swapnanil-Gupta <swpnlg@amazon.com>",
          "timestamp": "2025-12-02T11:51:24-08:00",
          "tree_id": "c5035b4f1349cc4f6e3f04f86924961a407c3ae5",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/c1111b599e2576ca1c0ba85c49abf7ed026579d9"
        },
        "date": 1764705650182,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 31.0745,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6544999999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3529999999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arjunry@amazon.com",
            "name": "Arjun Raja Yogidas",
            "username": "coderbirju"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "fa65e2c694b5110d22cf3ec46f01006b609af846",
          "message": "add garbage collection labels to image mainfest\n\nSigned-off-by: Arjun Raja Yogidas <arjunry@amazon.com>",
          "timestamp": "2025-12-08T15:19:51-08:00",
          "tree_id": "cabf228f4b6dfcb9ab0dac7cc02dfa334d927435",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/fa65e2c694b5110d22cf3ec46f01006b609af846"
        },
        "date": 1765236478925,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.339500000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.659,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.261,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "a91cdb35e106cbe934655dd1e2adae4c25d73fa6",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-08T19:19:19-05:00",
          "tree_id": "cd9c2dc305d908269cccad646cbc3e3b88c1f955",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a91cdb35e106cbe934655dd1e2adae4c25d73fa6"
        },
        "date": 1765240135703,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 32.9125,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6405,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.7635,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "swpnlg@amazon.com",
            "name": "Swapnanil-Gupta",
            "username": "Swapnanil-Gupta"
          },
          "committer": {
            "email": "swpnlg@amazon.com",
            "name": "Swapnanil Gupta",
            "username": "Swapnanil-Gupta"
          },
          "distinct": true,
          "id": "98f63cb073e86dfea11f2c0b3f6057816cd0f9b2",
          "message": "Upgrade go to 1.24.11 in CI\n\nSigned-off-by: Swapnanil-Gupta <swpnlg@amazon.com>",
          "timestamp": "2025-12-09T13:13:04-08:00",
          "tree_id": "034e6989459a389292bcbafd48c2b7c797a0ce40",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/98f63cb073e86dfea11f2c0b3f6057816cd0f9b2"
        },
        "date": 1765315341023,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 19.003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.633,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.498,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "f2b5076096347a395df5d664ae450fb543bb0687",
          "message": "Ignore runtime-spec in dependency bump script\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-12-11T14:29:09-05:00",
          "tree_id": "1c763e1b80d51b0cb9500a5ff2bbfc09472da219",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f2b5076096347a395df5d664ae450fb543bb0687"
        },
        "date": 1765481867285,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 19.278,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5999999999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.362,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abushwang@tencent.com",
            "name": "abushwang"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "77613ab98817e2062ebe5076597c29973394d2e4",
          "message": "Add UT for \"Support specifying content directory via root option\"\n\nSigned-off-by: abushwang <abushwang@tencent.com>",
          "timestamp": "2025-12-12T14:37:44-05:00",
          "tree_id": "5b4f29f26cfe12b942b3f8efad9a7bd97450a4af",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/77613ab98817e2062ebe5076597c29973394d2e4"
        },
        "date": 1765568851609,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 31.6585,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3605,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.364,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "d0c013410a10fa24073cd69338be2f17a5229fa1",
          "message": "Add golang patent license to allowlist\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-12-17T13:36:34-05:00",
          "tree_id": "9dd2854d6e94b8221577e729c72c0b6f22f2e73c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d0c013410a10fa24073cd69338be2f17a5229fa1"
        },
        "date": 1765997233335,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 40.4625,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7015000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.524,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "d219a8372743838fc346c7a685dcc03de6eca47e",
          "message": "Use cancellable contexts when possible\n\nFunctionally this shouldn't change much if anything, it just ensures\nthat we are passing meaningful contexts to more function calls. This\nmostly affects our tests where we were very liberal with using\ncontext.Background when we should ensure that all functions terminate by\nthe end of the test case.\n\nThis also includes changes to use log.L instead of log.G with\ncontext.Background, which shouldn't make a difference since log.G with\nan empty context works the same as log.L (I think...)\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2025-12-17T21:32:14-05:00",
          "tree_id": "ca3104d35340897a399752e0ec7372acee0c849c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d219a8372743838fc346c7a685dcc03de6eca47e"
        },
        "date": 1766025753529,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 37.061499999999995,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7255000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.38,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "a4806a43ad88562230f84427360a2948182f7781",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-18T03:19:34-05:00",
          "tree_id": "0b000cd6d38bacdfde9eb1d787e07edf081d6bd8",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a4806a43ad88562230f84427360a2948182f7781"
        },
        "date": 1766046744573,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 31.778,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9314999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.304,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abushwang@tencent.com",
            "name": "abushwang"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "b558f5960fcdcd0253638b76051a270ae4e469e1",
          "message": "fix fscache not cleanup\n\nSigned-off-by: Shubhranshu Mahapatra <shubhum@amazon.com>\nSigned-off-by: abushwang <abushwang@tencent.com>",
          "timestamp": "2025-12-22T17:55:41-05:00",
          "tree_id": "9b493baa65938fef709b511f5a48aa48bc50d4a3",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/b558f5960fcdcd0253638b76051a270ae4e469e1"
        },
        "date": 1766444687701,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 23.045,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.725,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3025,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hudson@cyzhu.com",
            "name": "ChengyuZhu6",
            "username": "ChengyuZhu6"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "5cf1cdebb16ceea78f3a3b7ec8cd7a44e9032a92",
          "message": "integration: add prefetch integration test\n\nSigned-off-by: ChengyuZhu6 <hudson@cyzhu.com>",
          "timestamp": "2025-12-23T14:35:17-08:00",
          "tree_id": "c53d1dfe7889cf31b85c6cbb06a16174673f56b2",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/5cf1cdebb16ceea78f3a3b7ec8cd7a44e9032a92"
        },
        "date": 1766529833606,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.9815,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7595,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.305,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "3cbba4a5cbd5d847d2a874d78d8249fad38174e6",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-24T12:48:05-08:00",
          "tree_id": "d73d929fff9b836be057da3e704d5bd8565ca775",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/3cbba4a5cbd5d847d2a874d78d8249fad38174e6"
        },
        "date": 1766610037181,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 46.0815,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7270000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.485,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "6c574c81801fe981c1db0696dc2121c2845c7c98",
          "message": "Bump actions/download-artifact from 6 to 7\n\nBumps [actions/download-artifact](https://github.com/actions/download-artifact) from 6 to 7.\n- [Release notes](https://github.com/actions/download-artifact/releases)\n- [Commits](https://github.com/actions/download-artifact/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/download-artifact\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-12-24T13:20:21-08:00",
          "tree_id": "68f4368b491af15b865077f26c29ec0c9cedff1c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/6c574c81801fe981c1db0696dc2121c2845c7c98"
        },
        "date": 1766611753232,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 24.16,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7880000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.5625,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "6dc83eb70feab072a46713a9edeca6b503acbc03",
          "message": "Bump actions/upload-artifact from 5 to 6\n\nBumps [actions/upload-artifact](https://github.com/actions/upload-artifact) from 5 to 6.\n- [Release notes](https://github.com/actions/upload-artifact/releases)\n- [Commits](https://github.com/actions/upload-artifact/compare/v5...v6)\n\n---\nupdated-dependencies:\n- dependency-name: actions/upload-artifact\n  dependency-version: '6'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-12-24T21:40:02-05:00",
          "tree_id": "13fccb432a3c36922de6a1c0551fac146822ec99",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/6dc83eb70feab072a46713a9edeca6b503acbc03"
        },
        "date": 1766630876230,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 10.715499999999999,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7535,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.0725,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abushwang@tencent.com",
            "name": "abushwang"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "57d438ae16634ef96a501280ca8bc47c962ca236",
          "message": "fix build error with strict build flag\n\nSigned-off-by: abushwang <abushwang@tencent.com>",
          "timestamp": "2025-12-24T21:41:43-05:00",
          "tree_id": "5ff9b8c03c7a7afcec1ed459d2bd85a64d0e70fe",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/57d438ae16634ef96a501280ca8bc47c962ca236"
        },
        "date": 1766630957203,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 9.756,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.526,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.141,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "b5a4b6af65f258937727db61e84f8c3889bba02a",
          "message": "Bump peter-evans/create-pull-request from 7 to 8\n\nBumps [peter-evans/create-pull-request](https://github.com/peter-evans/create-pull-request) from 7 to 8.\n- [Release notes](https://github.com/peter-evans/create-pull-request/releases)\n- [Commits](https://github.com/peter-evans/create-pull-request/compare/v7...v8)\n\n---\nupdated-dependencies:\n- dependency-name: peter-evans/create-pull-request\n  dependency-version: '8'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-01-06T12:41:22-08:00",
          "tree_id": "9f5c3b7efcf5a9f1ea197dca3f602ba4e8ded409",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/b5a4b6af65f258937727db61e84f8c3889bba02a"
        },
        "date": 1767732678081,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 29.2535,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.77,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.007,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michal@baumgartner.io",
            "name": "Michal Baumgartner",
            "username": "m1so"
          },
          "committer": {
            "email": "swpnlg@amazon.com",
            "name": "Swapnanil Gupta",
            "username": "Swapnanil-Gupta"
          },
          "distinct": true,
          "id": "cf608324a19bae564275b6d3bc9a31917eb9e9e1",
          "message": "Allow setting CLI flags via environment variables\n\nSigned-off-by: Michal Baumgartner <michal@baumgartner.io>",
          "timestamp": "2026-01-12T14:36:39-08:00",
          "tree_id": "1c608214cfecdb2f8a9281412995c0c75bb6ab75",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/cf608324a19bae564275b6d3bc9a31917eb9e9e1"
        },
        "date": 1768257974733,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 29.165,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.708,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.2245,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "a34dc13509e20fb431bef2612986057e32f34298",
          "message": "Add testing for cmd submodule\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-01-16T13:33:29-08:00",
          "tree_id": "f664bbacf2dc977e13060c60edc8c229c7dd70e4",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a34dc13509e20fb431bef2612986057e32f34298"
        },
        "date": 1768599794189,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 25.2425,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7175000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3369999999999997,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "41db48537f4548d4e42b3eaa0af0ffaaadf0317d",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-02-06T13:54:43-08:00",
          "tree_id": "d3b7adb51ed2677abbad46c02fec1ba6239a8a03",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/41db48537f4548d4e42b3eaa0af0ffaaadf0317d"
        },
        "date": 1770415447547,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.803,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.668,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.0835,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arjunry@amazon.com",
            "name": "Arjun Raja Yogidas",
            "username": "coderbirju"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "a6f5d6fd61ead2c03f22b2de3df90c9907b08dc1",
          "message": "chore: upgrade go version to 1.25\n\nSigned-off-by: Arjun Raja Yogidas <arjunry@amazon.com>",
          "timestamp": "2026-02-11T12:49:28-08:00",
          "tree_id": "e89565c78d7ec8c9eb638245b89d9f91907ec048",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a6f5d6fd61ead2c03f22b2de3df90c9907b08dc1"
        },
        "date": 1770843597569,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.467,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8395,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.074,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arjunry@amazon.com",
            "name": "Arjun Raja Yogidas",
            "username": "coderbirju"
          },
          "committer": {
            "email": "47723536+Shubhranshu153@users.noreply.github.com",
            "name": "Subhransu",
            "username": "Shubhranshu153"
          },
          "distinct": true,
          "id": "d9d125ca3a423b53405b4aeeb362d6ec1f133ba9",
          "message": "chore: test multiple go versions in CI\n\nSigned-off-by: Arjun Raja Yogidas <arjunry@amazon.com>",
          "timestamp": "2026-02-11T15:26:06-08:00",
          "tree_id": "b212a72afeedf54340afaebcc1c7640b4558ba59",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d9d125ca3a423b53405b4aeeb362d6ec1f133ba9"
        },
        "date": 1770852952674,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 34.7405,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7605,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "bf86675cc81f4b52c5203dc8f08e539b1e3e6b72",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-02-13T11:29:28-08:00",
          "tree_id": "be2b6196c69708b4b576514fb9e846a3af6b8c3b",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/bf86675cc81f4b52c5203dc8f08e539b1e3e6b72"
        },
        "date": 1771011721710,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 55.867999999999995,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5435,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 4.2835,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hudson@cyzhu.com",
            "name": "ChengyuZhu6",
            "username": "ChengyuZhu6"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "53346dda740518d886735e17a0c17e4c2ba7fd61",
          "message": "Add PrefetchConfig section\n\nAdd PrefetchConfig with enable flag and max_concurrency.\n\nFixes: #1832\n\nSigned-off-by: ChengyuZhu6 <hudson@cyzhu.com>",
          "timestamp": "2026-02-17T11:10:45-08:00",
          "tree_id": "cf0b190cb70c08058cec516c6e2e9eb9031b67dd",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/53346dda740518d886735e17a0c17e4c2ba7fd61"
        },
        "date": 1771355996298,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.139,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.939,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.2745,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "01a89f77e8fcc33e832390f5dc504b31933807f6",
          "message": "Change wrong \"username\" flag to \"user\" for creds lookup\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-02-18T16:27:39-08:00",
          "tree_id": "34bf68f4f3f1d3af9e4369059fdfe9040ca8a5d2",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/01a89f77e8fcc33e832390f5dc504b31933807f6"
        },
        "date": 1771461391123,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 21.544,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7875,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.283,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "47723536+Shubhranshu153@users.noreply.github.com",
            "name": "Subhransu",
            "username": "Shubhranshu153"
          },
          "distinct": true,
          "id": "b4baddbf466ba5b8a520ee7539b0d9fd051563d5",
          "message": "Update push integration tests and Stabilize flakey tests\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-02-20T10:39:29-08:00",
          "tree_id": "41227dde095422cb2311c6f2d7c229fa984d0940",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/b4baddbf466ba5b8a520ee7539b0d9fd051563d5"
        },
        "date": 1771613398470,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 26.204500000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7455,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 5.2915,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "9707eb6967fad4fad1d6676263c029fd3223ac25",
          "message": "Refactor LogMonitor to be threadsafe\n\nAn older iteration of this simply locked the map behind a mutex. This is\na slight overhaul of the entire LogMonitor func. This does the\nfollowing:\n\n- Add explicit Start func\n- Only allow monitorFuncs to be added before Starting\n- Replace Remove with Cleanup\n- Ensure all of our goroutines conclude before cleaning\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-02-24T10:48:04-08:00",
          "tree_id": "03e4548ab70314e7c6953e8cc2cbde1be0908739",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9707eb6967fad4fad1d6676263c029fd3223ac25"
        },
        "date": 1771959498670,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 23.8235,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.1585,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.048,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "291ce10a49766373fae1c5bd7df3a0f00a7cc5c1",
          "message": "Use variables for all SOCI CLI flag names\n\nShould be a no-op in practice, just chores :) This should also help us\nto better identify dead code/flags that are no longer used in the CLI\n(hence the commit before this). There's still quite a few that are\ngangling (e.g. many of the registry flags) but some of these might be\nmore desirable in the future.\n\nAdded a \"global\" package as well so CLI packages can refer to globally\nset variables as needed.\n\nThere's probably other housekeeping to be done here (internal package is\na bit messy IMO) but this is a good start.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-02-24T11:05:47-08:00",
          "tree_id": "a940998fce0cf85d7fbc5b69f214261e7a7e9c56",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/291ce10a49766373fae1c5bd7df3a0f00a7cc5c1"
        },
        "date": 1771960619089,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 53.7495,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7975000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.6355,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kazuyoshi.kato@baseten.co",
            "name": "Kazuyoshi Kato",
            "username": "kzys"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "1619a75b168405b7239bd269a41c91130bebbc13",
          "message": "Fix TestSociCreateWithPrefetchArtifacts\n\nLogMonitor was updated in #1778, but this test was not updated to\nfollow the signatue change.\n\nSigned-off-by: Kazuyoshi Kato <kazuyoshi.kato@baseten.co>",
          "timestamp": "2026-02-25T14:44:54-08:00",
          "tree_id": "6e58af053021c3ea60a335b072c668e17a1b3e52",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/1619a75b168405b7239bd269a41c91130bebbc13"
        },
        "date": 1772060020471,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.658000000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.956,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 4.6215,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "c76cb8b10785e30ea55a534f61478e7510e6c2be",
          "message": "Add retry mechanism for failing integration tests\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-03-02T19:54:48-08:00",
          "tree_id": "9c3432730245ef28afe908932ae7ffddf3a298a1",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/c76cb8b10785e30ea55a534f61478e7510e6c2be"
        },
        "date": 1772510530904,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 10.782499999999999,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.0025,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.2455,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "da566694278d89788e87209fe14770b49630c781",
          "message": "Implement Standalone SOCI Image Convert\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-03-05T14:21:18-08:00",
          "tree_id": "539151e87eaeb46311179e27fcb13dce3446f33d",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/da566694278d89788e87209fe14770b49630c781"
        },
        "date": 1772749839337,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 38.1035,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6574999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.3810000000000002,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "27a6853dfbf9cba5c9c564ba26dd78186c97caa4",
          "message": "Bump actions/upload-artifact from 6 to 7\n\nBumps [actions/upload-artifact](https://github.com/actions/upload-artifact) from 6 to 7.\n- [Release notes](https://github.com/actions/upload-artifact/releases)\n- [Commits](https://github.com/actions/upload-artifact/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/upload-artifact\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-03-11T08:55:30-07:00",
          "tree_id": "5a3b006254a2e23ae72401b1b13de8fb1e2ad35e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/27a6853dfbf9cba5c9c564ba26dd78186c97caa4"
        },
        "date": 1773245013313,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 10.4375,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.564,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.351,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "2660676291ccb19b6455699963b68cea1c87ef41",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-11T08:54:55-07:00",
          "tree_id": "44e246d6788bcfdf6a02f761decf5aa99d68932f",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/2660676291ccb19b6455699963b68cea1c87ef41"
        },
        "date": 1773245077045,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 29.064500000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.752,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.976,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "d9d2dec484d9849fd57f9e5412b36223510bf324",
          "message": "Bump actions/download-artifact from 7 to 8\n\nBumps [actions/download-artifact](https://github.com/actions/download-artifact) from 7 to 8.\n- [Release notes](https://github.com/actions/download-artifact/releases)\n- [Commits](https://github.com/actions/download-artifact/compare/v7...v8)\n\n---\nupdated-dependencies:\n- dependency-name: actions/download-artifact\n  dependency-version: '8'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-03-11T08:55:48-07:00",
          "tree_id": "3496c465401abf129499f02e20ac1ae4e5be0e48",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d9d2dec484d9849fd57f9e5412b36223510bf324"
        },
        "date": 1773245089156,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 25.214,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7205000000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.974,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "d8e1a06e92793bf483a2eac576502137bc533525",
          "message": "Remove containerd 1.6 from testing suite\n\nPer https://containerd.io/releases, 1.6 was EOL in August 2025 thus we\nhave no reason to keep testing against it.\n\n2.0 is also EOL but as it's a little newer it's probably fine to keep\ntesting against it anyway.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-03-12T11:43:31-07:00",
          "tree_id": "a12c9793ad097c5c1f49d462bfcbf37adfd5adb3",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d8e1a06e92793bf483a2eac576502137bc533525"
        },
        "date": 1773341895884,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.1975,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8785,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 17.159,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "dc2ed587e8142b1726e0578dfe21ec4c636e7bc5",
          "message": "Revert \"Skip grpc in bump-deps.sh\"\n\nThis reverts commit fe6994c8f582f2983b11898a41c98e3328f4bbb8.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-03-19T15:03:14-07:00",
          "tree_id": "ae518531f74831ff0f5f7b40577205505c6c65db",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/dc2ed587e8142b1726e0578dfe21ec4c636e7bc5"
        },
        "date": 1773958292026,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 10.79,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9445,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.1879999999999997,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "7b5763f1f76198b45f748e731a27e68f9933042a",
          "message": "Upgrade gRPC to v1.79.3\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-03-23T12:54:14-07:00",
          "tree_id": "24b38e5743fbbc867d12e23d01933a232681b254",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/7b5763f1f76198b45f748e731a27e68f9933042a"
        },
        "date": 1774296450044,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 59.729,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.1215,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.4190000000000005,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "04d909277462dc632a11deac8a89e0ccf55dc3b6",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-24T15:59:53-07:00",
          "tree_id": "a3b63f3def4f7386fa283d725d7b1dae7e26037c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/04d909277462dc632a11deac8a89e0ccf55dc3b6"
        },
        "date": 1774393781548,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 21.1686,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6456,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.4046,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "bffea92ea85b48411c3a9216793e84c3058049a4",
          "message": "Skip snapshotter root path creation for standalone convert mode\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-03-30T11:00:16-07:00",
          "tree_id": "4e645547f31b011fc5b9b9577758c5dd8fdf24cb",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/bffea92ea85b48411c3a9216793e84c3058049a4"
        },
        "date": 1774894249876,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 35.1434,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.98,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.2868000000000004,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "d6eb44b6f0292b3a5d2a8217dd3675d2e810d019",
          "message": "Skip root path creation for standalone convert and use output dir for temp files\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-03-30T11:36:53-07:00",
          "tree_id": "d935b570555527f866d1b87ae9ca1d23ac7de48e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d6eb44b6f0292b3a5d2a8217dd3675d2e810d019"
        },
        "date": 1774896397554,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 24.3062,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6879999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 4.5834,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "8f363ceccda9f00442061e1f307509c3b63a6ee7",
          "message": "Add root testing to unit test workflows\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-03-30T14:10:24-07:00",
          "tree_id": "790601f3586a3bb1de5b770d7c986f5192782b29",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/8f363ceccda9f00442061e1f307509c3b63a6ee7"
        },
        "date": 1774905540413,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 10.947,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8406000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.1102,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "25e237ab25b098ccbe091898c4929b2280a40a42",
          "message": "Add TestRunAfterConvert\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-03-30T14:17:42-07:00",
          "tree_id": "2385eeb9e42b5758e999271a19544ed9e42c2312",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/25e237ab25b098ccbe091898c4929b2280a40a42"
        },
        "date": 1774906051350,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 36.955,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7081999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.423,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "811555cd2ce8828a5ed26eaab07718db254c3627",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-31T10:12:15-07:00",
          "tree_id": "892390c5e6b83d923c733a4c9ae8167bf26b0377",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/811555cd2ce8828a5ed26eaab07718db254c3627"
        },
        "date": 1774977739939,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 24.7512,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4132,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.9634,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arjunry@amazon.com",
            "name": "Arjun Raja Yogidas",
            "username": "coderbirju"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "5c191dac80fbca7839d8af9167d2847161fe2b33",
          "message": "update go toolchain version to 1.25.8\n\nSigned-off-by: Arjun Raja Yogidas <arjunry@amazon.com>",
          "timestamp": "2026-03-31T15:25:04-07:00",
          "tree_id": "69ed9e34856feefaedbc79a64fdcfba2fad9a4d4",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/5c191dac80fbca7839d8af9167d2847161fe2b33"
        },
        "date": 1774996462078,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 23.422200000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9866,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.1912000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "0a1984bb2ffb169a0d11d543a6dde85dfd6ba506",
          "message": "Fast-fail on incorrect MaxSpanID\n\nAn incorrect MaxSpanID should fail much faster since we already have\nthe info we need to make this determination when creating a new\nSpanManager.\n\nThis should cover any failures in accessing the data in\nverifySpanContents, but figured it can't hurt to add an extra sanity\ncheck in the func to be extra sure.\n\nThis change required reworking the SpanManager's New function to handle\nfast fails, so this commit also covers all the changes needed for that.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-04-01T13:14:32-07:00",
          "tree_id": "02c756b5776f6b6b75821798fdddd7c515f8a6c1",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0a1984bb2ffb169a0d11d543a6dde85dfd6ba506"
        },
        "date": 1775075051499,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 28.4786,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7624,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.6548,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arjunry@amazon.com",
            "name": "Arjun Raja Yogidas",
            "username": "coderbirju"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "a164da9f28d02314ea8a3061d703cb535bdcdb8b",
          "message": "update containerd version in CI\n\nSigned-off-by: Arjun Raja Yogidas <arjunry@amazon.com>",
          "timestamp": "2026-04-01T13:13:01-07:00",
          "tree_id": "9b303c7cd2f669b8fb517d293d72136359aa0e21",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a164da9f28d02314ea8a3061d703cb535bdcdb8b"
        },
        "date": 1775075279300,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 65.2378,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7254,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.2352,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "ad6c319baba9bcd99f7d12517aef095e9b6d7696",
          "message": "Bump docker/library/registry from 3.0.0 to 3.1.0\n\nBumps docker/library/registry from 3.0.0 to 3.1.0.\n\n---\nupdated-dependencies:\n- dependency-name: docker/library/registry\n  dependency-version: 3.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-04-10T18:14:03-07:00",
          "tree_id": "a5f792346ccbe957176fbdb8817925f6d85fd1c3",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/ad6c319baba9bcd99f7d12517aef095e9b6d7696"
        },
        "date": 1775870573441,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 23.859400000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7178,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4006,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "13db4af23bd3d7cf612ce02f3661291ba529f35f",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-10T18:13:39-07:00",
          "tree_id": "da461bfa005243defb73288183a9a1a3eeda03a8",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/13db4af23bd3d7cf612ce02f3661291ba529f35f"
        },
        "date": 1775870648150,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 35.9652,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8294,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.9922,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "deeppcs@amazon.com",
            "name": "deeppcs",
            "username": "deeppcs"
          },
          "committer": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "distinct": true,
          "id": "f1fcd05ffd3c99eae1e6d6c69c992c428d54b425",
          "message": "feat: add parallel_pull_as_fallback config option\n\nAdd a new config option parallel_pull_as_fallback under\n[pull_modes.parallel_pull_unpack] that enables parallel-pull as an\nautomatic fallback when lazy-load is the primary mode but no SOCI\nindex is found for an image.\n\nToday, lazy-load and parallel-pull are mutually exclusive at the daemon\nlevel. When lazy-load is enabled and no SOCI index exists, the\nsnapshotter defers to the container runtime's sequential pull, which is\n5-40% slower than Docker. This forces operators to choose between\noptimal performance for indexed images (lazy-load) or non-indexed\nimages (parallel-pull), but not both.\n\nWith parallel_pull_as_fallback = true (and enable = false), the\nsnapshotter first attempts lazy-load for every image. Only when no\nSOCI index is found does it fall back to parallel-pull instead of the\nslow sequential path. This gives optimal performance for both cases:\n- Images WITH a SOCI index: lazy-load (83-96% faster than Docker)\n- Images WITHOUT a SOCI index: parallel-pull (14-50% faster than Docker)\n\nThe option defaults to false, preserving existing behavior for all\ncurrent users. When enable = true, the fallback is a no-op since\nparallel-pull is already the primary mode.\n\nTested on AL2 and AL2023 instances with both small (nginx) and large\n(20GB+) container images. All existing unit tests pass.\n\nSigned-off-by: deeppcs <deeppcs@amazon.com>",
          "timestamp": "2026-04-14T13:54:05-07:00",
          "tree_id": "d3f0dc617f21d099e4f3f9de4980a5d5edf6a9a0",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f1fcd05ffd3c99eae1e6d6c69c992c428d54b425"
        },
        "date": 1776200628505,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 33.463800000000006,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.1024,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.433,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "ccf4c148ae4b46a387ba8093e019102b12a62bf9",
          "message": "Upgrade to go 1.25.9\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-05-01T16:34:29-07:00",
          "tree_id": "d857d78dcdc3f94ee4cedec66b84173e514afb90",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/ccf4c148ae4b46a387ba8093e019102b12a62bf9"
        },
        "date": 1777679212635,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 28.4798,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7358000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.1637999999999997,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "swpnlg@amazon.com",
            "name": "Swapnanil Gupta",
            "username": "Swapnanil-Gupta"
          },
          "distinct": true,
          "id": "c0390692bc20e936c4317df77040bc7e44e90288",
          "message": "Upgrade cri-api for runtimeHandler parameter support\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-05-06T21:48:17-07:00",
          "tree_id": "57f61f61a8a3616df93191eef868fa3ae041459b",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/c0390692bc20e936c4317df77040bc7e44e90288"
        },
        "date": 1778129912853,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 28.683600000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.0442,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.8248,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "swpnlg@amazon.com",
            "name": "Swapnanil Gupta",
            "username": "Swapnanil-Gupta"
          },
          "distinct": true,
          "id": "8b759752a5335f27a998bb09586346f9f6a8580e",
          "message": "Fix multi-platform soci standalone convert\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-05-07T09:20:25-07:00",
          "tree_id": "7a53002445691f31f1b33db282285a5d8f518ece",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/8b759752a5335f27a998bb09586346f9f6a8580e"
        },
        "date": 1778171338970,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.2244,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.841,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.1216,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "9442946e34135f88257209f308328bb33ab10da7",
          "message": "Bump docker/library/registry from 3.1.0 to 3.1.1\n\nBumps docker/library/registry from 3.1.0 to 3.1.1.\n\n---\nupdated-dependencies:\n- dependency-name: docker/library/registry\n  dependency-version: 3.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-05-08T15:07:51-07:00",
          "tree_id": "60fd8f219e4558bc3dd5401006db636d46a10b0e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9442946e34135f88257209f308328bb33ab10da7"
        },
        "date": 1778278727926,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 20.800600000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8018,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6268,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "196090c8257ec569bb8323a294b6fc3f11f64dd6",
          "message": "Add errorlint to golangci-lint\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-05-08T15:07:02-07:00",
          "tree_id": "2ec0cfd9afb3d2bf82a65140b3b2f93d691f6c3d",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/196090c8257ec569bb8323a294b6fc3f11f64dd6"
        },
        "date": 1778278816659,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 38.2884,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.925,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3828,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "498cbfb751b6de621aacc88d004687ac11fad3b4",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-08T15:06:55-07:00",
          "tree_id": "edeb2000a8c098c015074345315ce342423a732e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/498cbfb751b6de621aacc88d004687ac11fad3b4"
        },
        "date": 1778279132657,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 30.725,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.0256000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.3486000000000002,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "77aef7c2e17f7146f4eab4e58d5935a8b264a2ef",
          "message": "Bump softprops/action-gh-release from 2 to 3\n\nBumps [softprops/action-gh-release](https://github.com/softprops/action-gh-release) from 2 to 3.\n- [Release notes](https://github.com/softprops/action-gh-release/releases)\n- [Changelog](https://github.com/softprops/action-gh-release/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/softprops/action-gh-release/compare/v2...v3)\n\n---\nupdated-dependencies:\n- dependency-name: softprops/action-gh-release\n  dependency-version: '3'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-05-08T15:07:11-07:00",
          "tree_id": "70d1c0e5ba34ebf3bc9d582467324818e9f9bc36",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/77aef7c2e17f7146f4eab4e58d5935a8b264a2ef"
        },
        "date": 1778279777792,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 53.0218,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3718,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 5.1966,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "28b990bb3f58a36c66e5f9bc5e7ea342a065e6f0",
          "message": "Add minimal crictl integration test + setup\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-05-13T12:26:36-07:00",
          "tree_id": "7b4b9046f1c9aba768293ec99b610a2a9ab30dc7",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/28b990bb3f58a36c66e5f9bc5e7ea342a065e6f0"
        },
        "date": 1778701475180,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.9144,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6454,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.8324,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "ada2da64b93988d2c7266a0cb33f828b04da10cf",
          "message": "Bump actions/dependency-review-action from 4 to 5\n\nBumps [actions/dependency-review-action](https://github.com/actions/dependency-review-action) from 4 to 5.\n- [Release notes](https://github.com/actions/dependency-review-action/releases)\n- [Commits](https://github.com/actions/dependency-review-action/compare/v4...v5)\n\n---\nupdated-dependencies:\n- dependency-name: actions/dependency-review-action\n  dependency-version: '5'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-05-13T12:30:47-07:00",
          "tree_id": "cf6f0a49b609efbe5b2c6b0e06f3a926dba29364",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/ada2da64b93988d2c7266a0cb33f828b04da10cf"
        },
        "date": 1778701804579,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.715,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8462,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.3778,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "1e63746d23a09c8e76b61eef09ac92c182e5162b",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-13T12:37:07-07:00",
          "tree_id": "7553f096eb3d45f35e46cf83a52bec653aa04500",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/1e63746d23a09c8e76b61eef09ac92c182e5162b"
        },
        "date": 1778701912401,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 32.1194,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7350000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.0392,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "6d0eff350e1e166cdfdb6a3407e158e4393aa9e0",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-26T11:08:33-04:00",
          "tree_id": "659da1cc3a3097a3e4e7d661a10c8e9fbd120d37",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/6d0eff350e1e166cdfdb6a3407e158e4393aa9e0"
        },
        "date": 1779808843102,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 35.1442,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8464,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 4.933000000000001,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "560e2ab6dbfa00b938767ed024de6f06b727f545",
          "message": "Support concatenated gzip (mgzip/pigz) in ztoc generation and extraction\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-05-26T15:31:42-04:00",
          "tree_id": "65e0b074a1db2963ff94f69d2f08a44f99941925",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/560e2ab6dbfa00b938767ed024de6f06b727f545"
        },
        "date": 1779824559130,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 32.3782,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9492000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.8188,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "80e5da43936e684dd75ed9088f58cb6c6bf62d28",
          "message": "Upgrade to Go 1.25.10\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-05-26T18:55:43-04:00",
          "tree_id": "fe4018dcf05743bcf238948743bc42b2cf015341",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/80e5da43936e684dd75ed9088f58cb6c6bf62d28"
        },
        "date": 1779836675706,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 20.331200000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9008,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.1786,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "e0533d1d57c652b6c69bf37a3d623c30e29f59c8",
          "message": "Upgrade containerd versions in CI\n\nMore than a version bump so worth adding details.\n\nPer https://containerd.io/releases/, 2.0 is now LTS and 2.1 is EOL. So\nwe should start to test on 2.0 instead of 2.1. Additionally, 2.3 has\ncome out recently so we should start testing against it.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-05-26T18:56:02-04:00",
          "tree_id": "9fd89bf78ef3e39b7c3e0fdcd6d93b2be85cdfb8",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/e0533d1d57c652b6c69bf37a3d623c30e29f59c8"
        },
        "date": 1779836742482,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 34.7226,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7882000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6846,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "distinct": true,
          "id": "4a5619e18eef0de27194c46410078ecef1f85b1e",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-27T11:20:01-07:00",
          "tree_id": "96e69be60907c25a76d52a6eb4389097469f86b4",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/4a5619e18eef0de27194c46410078ecef1f85b1e"
        },
        "date": 1779906516926,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.2874,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.762,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.0106,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "d547bc687817fb134fbeee5780f9b1b9c8db0ee3",
          "message": "Enforce monotonic checkpoint offsets\n\nOur zTOC logic assumes monotonic checkpoint offsets for its logic to\nchange but never enforced it. This change enforces this logic by forcing\nstrictly increasing start and end of checkpoints.\n\nThere's technically no reason a checkpoint can't be zero length so we\ncan maybe make the change to allow that but it's probably more sensical\nto not allow it to begin with.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-05-27T14:20:59-04:00",
          "tree_id": "fbe3dec3790c0d0bb4a90d5e56d293c56ad1e45c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d547bc687817fb134fbeee5780f9b1b9c8db0ee3"
        },
        "date": 1779906619776,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.5008,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9494,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.559,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "847bc6e4223bbb06d63038bd57a1dac11baaf35b",
          "message": "Properly find preload files with absolute path\n\nfilepath.Clean does not remove the leading slash, so we would previously\nfail to add files to preloading if an absolute path was specified during\nthe index creation process. Removing the leading slash manually should\nfix this behavior.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-05-27T14:20:41-04:00",
          "tree_id": "ad5c6e8cce05d2a7203d5ec26d6c1d2ab4c89a7e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/847bc6e4223bbb06d63038bd57a1dac11baaf35b"
        },
        "date": 1779906666813,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 36.839800000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2680000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.7166,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "238519faff12845e274442e661d6bae3848fabaa",
          "message": "Upgrade Go version in build CI\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-05-27T15:18:03-07:00",
          "tree_id": "8a85246933a7274b012697fc5bd8ec5489155960",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/238519faff12845e274442e661d6bae3848fabaa"
        },
        "date": 1779920865596,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.8004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.1548,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.1936,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "2116e1d1d295556e523306037db16dd78b1f187c",
          "message": "Upgrade to containerd v2.2.4\n\nv2.3.1 (latest as of this commit) requires Go 1.26 which is why we chose\nto use v2.2.4 instead. This should be an easy upgrade to 2.3 anyway\nshould we choose to upgrade it down the line.\n\nThis naturally means we are also upgrading a ton of transitive\ndependencies (as this is an update we have been putting off for a while)\nso hoping this won't break anything too major...\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-06-01T16:00:43-07:00",
          "tree_id": "ba605e9c314d0ee3cbb57428cf5c223ee3e4c2c6",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/2116e1d1d295556e523306037db16dd78b1f187c"
        },
        "date": 1780355428786,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.5276,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9956,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.2123999999999997,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "committer": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "distinct": true,
          "id": "f268898c03a868fc5f6f3494e654765a8aa0a458",
          "message": "fix(http): set Referer header on redirect-cached requests\n\nWhen the AuthClient serves a request from its redirect cache, it\nbypasses the 307 redirect hop and sends directly to the cached target.\nThis causes Go's HTTP client to never set the Referer header, breaking\nregistries that use Referer-based hot-link protection.\n\nThe fix sets Referer to the original registry URL before rewriting the\nrequest, simulating what Go would set during a real redirect. This is\nsafe for all registries: those that don't check Referer simply ignore it.\n\nOnly affects parallel-pull-unpack mode (the only path enabling redirect\ncaching). Lazy SOCI mode and standard containerd pulls are unaffected.\n\nSigned-off-by: ayush-panta <ayushkp@amazon.com>",
          "timestamp": "2026-06-08T18:24:24-07:00",
          "tree_id": "0bd8e2585eb530bcea42b2905dd4279a4ba8ee5e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f268898c03a868fc5f6f3494e654765a8aa0a458"
        },
        "date": 1780968834007,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 27.023400000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5018,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.812,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "distinct": true,
          "id": "66a98bfb417b361e3f0d34e60949263adb2e0287",
          "message": "Add workflow for creating release branches\n\nThis change adds a GitHub Actions workflow for creating release branches\nwith jobs to 1) create the branch and 2) open a pull request with the\ngenerated THIRD_PARTY_LICENSES file and updated getting started guide\nversion.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>\n(cherry picked from commit 916aae96a8ce8738eecc12bf240b318c828f8128)\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-06-10T15:02:44-07:00",
          "tree_id": "8dd960ea2f361afe23800ec20409fd045e745c41",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/66a98bfb417b361e3f0d34e60949263adb2e0287"
        },
        "date": 1781129791070,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.2974,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.1096,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.9466,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "7b9874d992b9522e62c05a70188d313f62bf9e41",
          "message": "Bump golang.org/x/sys from 0.45.0 to 0.46.0 in /cmd\n\nBumps [golang.org/x/sys](https://github.com/golang/sys) from 0.45.0 to 0.46.0.\n- [Commits](https://github.com/golang/sys/compare/v0.45.0...v0.46.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/sys\n  dependency-version: 0.46.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-06-10T15:11:27-07:00",
          "tree_id": "6e0791e5e0d16602d841d4b73de3a5ceb09a1eee",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/7b9874d992b9522e62c05a70188d313f62bf9e41"
        },
        "date": 1781130095868,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 25.4998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.0244,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.2878,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arjunry@amazon.com",
            "name": "Arjun Raja Yogidas",
            "username": "coderbirju"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "814942196b07f2eaa3fb297ae6648c5254bb1bca",
          "message": "update x/net to 0.55.0\n\nSigned-off-by: Arjun Raja Yogidas <arjunry@amazon.com>",
          "timestamp": "2026-06-10T15:11:10-07:00",
          "tree_id": "a34d7bb4f82f5276701d4c241aba16d6b9e70560",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/814942196b07f2eaa3fb297ae6648c5254bb1bca"
        },
        "date": 1781130101392,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 10.1846,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3122000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.8944,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arjunry@amazon.com",
            "name": "Arjun Raja Yogidas",
            "username": "coderbirju"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "0ded922519af44c38cb28303da863fb930510564",
          "message": "run go mod tidy\n\nSigned-off-by: Arjun Raja Yogidas <arjunry@amazon.com>",
          "timestamp": "2026-06-10T15:12:06-07:00",
          "tree_id": "3cdf28a525cf603767c60d9226e42ea9c9a1fd0e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0ded922519af44c38cb28303da863fb930510564"
        },
        "date": 1781130131884,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.5334,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.5408,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.5124,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "2d8ea2bb3c185d80afec1514519f26e39217bbfc",
          "message": "Bump oras.land/oras-go/v2 from 2.6.0 to 2.6.1 in /cmd\n\nBumps [oras.land/oras-go/v2](https://github.com/oras-project/oras-go) from 2.6.0 to 2.6.1.\n- [Release notes](https://github.com/oras-project/oras-go/releases)\n- [Commits](https://github.com/oras-project/oras-go/compare/v2.6.0...v2.6.1)\n\n---\nupdated-dependencies:\n- dependency-name: oras.land/oras-go/v2\n  dependency-version: 2.6.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-06-10T15:10:51-07:00",
          "tree_id": "457d17e2e53c21138b21c93fab82c15e481221c3",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/2d8ea2bb3c185d80afec1514519f26e39217bbfc"
        },
        "date": 1781130138969,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 31.298599999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.1812,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.5747999999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arjunry@amazon.com",
            "name": "Arjun Raja Yogidas",
            "username": "coderbirju"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "b1f378df10f4cd9372ff8409c96248e4e5bcf9b5",
          "message": "run go mod tidy\n\nSigned-off-by: Arjun Raja Yogidas <arjunry@amazon.com>",
          "timestamp": "2026-06-10T15:12:25-07:00",
          "tree_id": "4d25eea2a27387fe805a95ec876d03aa71ad139a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/b1f378df10f4cd9372ff8409c96248e4e5bcf9b5"
        },
        "date": 1781130418894,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 44.921400000000006,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.1752,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 6.7010000000000005,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "d5bfd84e56d6e05e16a2d256da2b7c970de6671c",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-06-11T16:16:13-04:00",
          "tree_id": "82b723239d0d81cebf67a2c8250b98a81dd15b34",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d5bfd84e56d6e05e16a2d256da2b7c970de6671c"
        },
        "date": 1781209748242,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 53.4646,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7912,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.0394,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "distinct": true,
          "id": "62a1bd24096a08f8659e8701d578f3ffcfdac31b",
          "message": "Update to Go 1.25.11\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-06-11T15:15:59-07:00",
          "tree_id": "e51930ed9ed8a31454cdbdb1eda57bf3f737d8bb",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/62a1bd24096a08f8659e8701d578f3ffcfdac31b"
        },
        "date": 1781216715753,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.085,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4286,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.0402,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "328bd089303cdc549a6e12f3937d388b18ba9280",
          "message": "Fix automated doc update workflow\n\nWe were overwriting our PRs to the release branch with the one to main\nbranch. This shouldn't be happening to begin with, but will add a\nsafeguard to guarantee this. Future PRs should add safeguards for\ndisallowing pushes without having the requisite changes merged.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-06-17T15:30:45-04:00",
          "tree_id": "e63c80c6cc60e3c5f27e4cc951594237a913f6e6",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/328bd089303cdc549a6e12f3937d388b18ba9280"
        },
        "date": 1781725348780,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 41.4684,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8628,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.9772000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "committer": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "distinct": true,
          "id": "50f8f8ad7e24ad5e750cfac55248c4c295a2c47b",
          "message": "fix(metrics): Increment SynchronousReadRegistryFetchCount only on registry fetch\n\nMove the metric from reader.go (fired on every ReadAt, including cache\nhits) to span_manager.go's getSpanContent (fired only when a span is in\nunrequested state and an actual network fetch is issued). Pass the layer\ndigest into SpanManager so the metric retains its layer dimension.\n\nSigned-off-by: ayush-panta <ayushkp@amazon.com>",
          "timestamp": "2026-06-19T16:30:41-07:00",
          "tree_id": "57d8cce0308d9bc181ca17c5af408700d5fea7d8",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/50f8f8ad7e24ad5e750cfac55248c4c295a2c47b"
        },
        "date": 1781912422742,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.1836,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.858,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.2628,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "bea655f35ac1755bfdd96ffd1fe6ab93e2560af5",
          "message": "Add checks before generating a release\n\nIdeally we would want to run checks before pushing a tag, however the\ninfra required for the GPG key does not currently exist and would\nrequire a revamp of our existing architecture. So this is the stop-gap\nsolution I've arrived at, which will let maintainers push a tag but not\nallow the release to be created if the requisite checks don't pass.\n\nThis isn't an amazing solution but having a dead tag floating around for\na couple of minutes is definitely better than missing release artifacts.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-06-22T13:29:49-04:00",
          "tree_id": "a4b1672c32612e509c167e83b1ad9863d772a9f9",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/bea655f35ac1755bfdd96ffd1fe6ab93e2560af5"
        },
        "date": 1782149986027,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 22.529000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.0554,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.343,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "arjunry@amazon.com",
            "name": "Arjun",
            "username": "coderbirju"
          },
          "distinct": true,
          "id": "315f8a02a94c6d20bfccc05507ec9d8e246bdfb4",
          "message": "Bump peter-evans/create-pull-request from 6 to 8\n\nBumps [peter-evans/create-pull-request](https://github.com/peter-evans/create-pull-request) from 6 to 8.\n- [Release notes](https://github.com/peter-evans/create-pull-request/releases)\n- [Commits](https://github.com/peter-evans/create-pull-request/compare/v6...v8)\n\n---\nupdated-dependencies:\n- dependency-name: peter-evans/create-pull-request\n  dependency-version: '8'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-06-22T11:16:36-07:00",
          "tree_id": "516abd11cf831725c79f643e26b7f485983d3086",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/315f8a02a94c6d20bfccc05507ec9d8e246bdfb4"
        },
        "date": 1782152871096,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 49.4066,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7812,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.7896,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "cacf6d1b85ba74b417dbde841e552ab60c260ce6",
          "message": "Bump actions/checkout from 4 to 7\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 4 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v4...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-06-22T11:28:04-07:00",
          "tree_id": "cfa43beabd825f0b20ee8b1cfd96c292336f83c6",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/cacf6d1b85ba74b417dbde841e552ab60c260ce6"
        },
        "date": 1782153463277,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.2522,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.041,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.2136,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "65c76c8ccac3e4f308e811ba6a76a93dc5f3048c",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nThis includes a manual change to the config, as go-toml had an update to\nthe TOML output. Very small change but needed for checks to pass.\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-23T14:12:07-07:00",
          "tree_id": "01110549a61d86e97e779274837a9fe64140b7a4",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/65c76c8ccac3e4f308e811ba6a76a93dc5f3048c"
        },
        "date": 1782249765676,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 40.259,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.1014,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.35,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "7e80b16d224dbe4b1025c8d83b13d8948703dee9",
          "message": "Don't preserve tar ownership in standalone extraction\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-07-15T14:35:46-07:00",
          "tree_id": "fbdf15cf309ce3d4f5abd65c3d14c6a2a198690d",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/7e80b16d224dbe4b1025c8d83b13d8948703dee9"
        },
        "date": 1784151842228,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 16.430600000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4194,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4617999999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "733d2755c7aa3fc98921515635c5084b17efcd83",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-15T14:36:19-07:00",
          "tree_id": "2389f4df5022e6f228bae896f033fb31dae8bd5c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/733d2755c7aa3fc98921515635c5084b17efcd83"
        },
        "date": 1784151936404,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 26.150600000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6512,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.8496000000000001,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "erezz@amazon.com",
            "name": "Erez Zarum",
            "username": "erezzarum"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "14d73431216990a18ef967e3ce4839249eb94fde",
          "message": "perf(fs): Drive neighbor pre-resolution from the SOCI index\n\nPre-resolution enqueued neighboring layers from the cri.image-layers\nsnapshot label. That label is populated by containerd's CRI handler and\nis capped at 4KB: for images with many layers (~26+ digests) the deepest\nlayers are silently truncated from the list, and the list content varies\nwith which layer containerd mounts first. Truncated layers were never\npre-resolved, so they still paid their full blob-URL redirect round-trip\nserially on their own Mount.\n\nEnqueue pre-resolves from the SOCI index (imageLayerToSociDesc) instead.\nThe index enumerates every zTOC-indexed layer of the image with no size\ncap, so all lazily loadable layers are pre-resolved concurrently\nregardless of layer count or mount order. Layer descriptors carry only\nthe digest; the resolver falls back to the compressed size in the zTOC.\n\nThe target layer (resolved on the critical path) is skipped. Removes the\nnow-unused neighboringLayers helper.\n\nSigned-off-by: Erez Zarum <erezz@amazon.com>",
          "timestamp": "2026-07-16T11:46:36-07:00",
          "tree_id": "6e295fbde81e736214d35e35ae857ebc9a6c0cb1",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/14d73431216990a18ef967e3ce4839249eb94fde"
        },
        "date": 1784228324087,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.77,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8224,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.947,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "erezz@amazon.com",
            "name": "Erez Zarum",
            "username": "erezzarum"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "bdc9945889e9b14bc76512a3a1bdd556bf4a391b",
          "message": "feat(metrics): Instrument SOCI index and zTOC blob fetch latency\n\nThe SOCI index + zTOC fetch (FetchSociArtifacts) runs once per image in\ngetSociContext and blocks the first Mount, but it was uninstrumented, so\nits contribution to pull latency was invisible. Under parallel pulls of\nmany images this path fans out one concurrent zTOC fetch per indexed\nlayer with no cross-image concurrency bound, making it a prime suspect\nfor the parallel-launch slowdown (serial pulls sub-second, 10-way\nparallel ~4x slower) that the resolve-time metrics (blob_redirect etc.)\ndid not explain.\n\nAdd two operation types:\n  - soci_index_fetch: total time of FetchSociArtifacts, keyed by index\n    digest (once per image, on the pull critical path).\n  - ztoc_fetch: time to fetch+store a single zTOC blob, keyed by the\n    image layer digest it belongs to, so it aligns with the other\n    per-layer metrics.\n\nThis makes the fetch phase measurable so we can confirm whether the\nparallel slowdown lives in zTOC fetch (vs resolve, which we already\nmeasure) before adding a concurrency limiter. No behavior change.\n\nSigned-off-by: Erez Zarum <erezz@amazon.com>",
          "timestamp": "2026-07-16T11:46:51-07:00",
          "tree_id": "3d549d40a805c542c70b8320997058ef7334af79",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/bdc9945889e9b14bc76512a3a1bdd556bf4a391b"
        },
        "date": 1784228369378,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 36.695800000000006,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9026,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.4122000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "2fa9a0389a583d23c54363a39365e660211413c9",
          "message": "Update CODEOWNERS file\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-07-16T12:05:44-07:00",
          "tree_id": "357b4d81b7c0b304a3cefa25c0809954101f0479",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/2fa9a0389a583d23c54363a39365e660211413c9"
        },
        "date": 1784229543229,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 45.9118,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9394,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.3247999999999998,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "erezz@amazon.com",
            "name": "Erez Zarum",
            "username": "erezzarum"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "e6e108150a5ad306c68e99ef1267d0d4d7c94fbf",
          "message": "fix(metrics): Record InitMetadataStoreLatency after initialization completes\n\nThe InitMetadataStoreLatency telemetry hook was invoked before r.init(),\nso the observed latency was always ~0 instead of the actual time spent\ninitializing the metadata store. Move the hook after init() so the\nmetric reports the real initialization duration.\n\nSigned-off-by: Erez Zarum <erezz@amazon.com>",
          "timestamp": "2026-07-17T16:36:32-07:00",
          "tree_id": "02560ff4ebe62e9a5cc7434515b376a08d226f8a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/e6e108150a5ad306c68e99ef1267d0d4d7c94fbf"
        },
        "date": 1784331948869,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.2644,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2392,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.9924,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "d3ea98cf361f8ab5ea65c715e47b2f9e62b95c26",
          "message": "Bump actions/setup-go from 6 to 7\n\nBumps [actions/setup-go](https://github.com/actions/setup-go) from 6 to 7.\n- [Release notes](https://github.com/actions/setup-go/releases)\n- [Commits](https://github.com/actions/setup-go/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-go\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-07-17T16:36:18-07:00",
          "tree_id": "983c6a2ee2daaf2244dd027613c8dd9d32407e6c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d3ea98cf361f8ab5ea65c715e47b2f9e62b95c26"
        },
        "date": 1784332278089,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 85.5416,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.1808,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 4.1576,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nahuml@wix.com",
            "name": "Nahum Litvin",
            "username": "NahumLitvin"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "a9eadaa585904c929942624556f174597eaed851",
          "message": "fs/reader: close span manager reader in file Verify\n\nVerify never closes the reader returned by spanManager.GetContents,\nleaking one spancache file descriptor per verified file (the sibling\ncall site in ReadAt closes its reader via defer). Verify runs on first\naccess of every file in a lazily mounted layer, so pod-startup waves\nthat touch many files leak file descriptors in bursts.\n\nObserved in production: concurrent pod starts across several lazily\nmounted images drove the snapshotter past its 65535 LimitNOFILE\n(\"too many open files\" on spancache blob opens), after which the\nstuck state escalated into the containers-stuck-in-creating symptom\nclass (#1826, #2037). Steady-state fd counts recover afterwards only\nbecause Go's os.File finalizers eventually reclaim the leaked\ndescriptors.\n\nClose the reader when Verify returns.\n\nSigned-off-by: Nahum Litvin <nahuml@wix.com>",
          "timestamp": "2026-07-20T13:58:19-07:00",
          "tree_id": "6385a6e0de7ad932ba26090e494031f1934d028c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a9eadaa585904c929942624556f174597eaed851"
        },
        "date": 1784581647525,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.3808,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.0266,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.5320000000000005,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "distinct": true,
          "id": "adf5ba912dc66b35dba71acb40facb72576040c9",
          "message": "Fix up workflow scripts\n\nAlso fixes an incorrect regex for create-release-branch.yml\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-07-24T09:52:13-07:00",
          "tree_id": "d259d79ab55fa4085f87694ae8c48f0cf7daa93d",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/adf5ba912dc66b35dba71acb40facb72576040c9"
        },
        "date": 1784912435061,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.243599999999999,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8562,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.7724,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "erezz@amazon.com",
            "name": "Erez Zarum",
            "username": "erezzarum"
          },
          "committer": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "distinct": true,
          "id": "b57d1fefbca319ec4293e1b8b3306545ebe12954",
          "message": "feat(metadata): Add metadata_db_no_sync and metadata_insertion_chunk_size config\n\nAdd two configuration options for tuning the bbolt metadata store:\n\n- metadata_db_no_sync (bool, default false): skips bbolt's per-transaction\n  fsync. The metadata DB is derived data rebuilt from zTOCs on every daemon\n  restart, so fsync durability is unnecessary. Removes synchronous disk\n  flushes from layer metadata initialization.\n\n- metadata_insertion_chunk_size (int, default 5000): controls the maximum\n  number of node insertions per bbolt transaction during metadata init.\n  Larger chunks amortize per-commit overhead over more insertions.\n\nSigned-off-by: Erez Zarum <erezz@amazon.com>",
          "timestamp": "2026-07-24T11:18:19-07:00",
          "tree_id": "024c4900fe5f0344a1727eecfe9d198c0c69d780",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/b57d1fefbca319ec4293e1b8b3306545ebe12954"
        },
        "date": 1784917891759,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 32.224399999999996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.4213999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.694,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "erezz@amazon.com",
            "name": "Erez Zarum",
            "username": "erezzarum"
          },
          "committer": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "distinct": true,
          "id": "4d9045ac59328f4916e392fd7e537acecda67979",
          "message": "feat(backgroundfetcher): Add configurable bounded queue with drop policy\n\nMake the background fetcher work queue bounded by eviction instead of\nunbounded. When max_queue_size is reached, the entry selected by\ndrop_policy (\"oldest\" or \"newest\") is evicted and that layer continues\nto serve lazily on demand. Add never blocks layer mounts.\n\n- max_queue_size: positive = hard cap, -1 = unlimited, 0 = invalid\n- drop_policy: \"oldest\" (default) evicts head, \"newest\" drops the add\n- Pre-populate defaults before TOML decode so explicit 0 is detectable\n- Add background_fetch_work_queue_evicted counter (initialized at 0)\n- Debug-level logging on eviction to avoid log spam under load\n\nSigned-off-by: Erez Zarum <erezz@amazon.com>",
          "timestamp": "2026-07-24T14:27:52-07:00",
          "tree_id": "f3342162ad53eb7951193dc865457deaa8b83343",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/4d9045ac59328f4916e392fd7e537acecda67979"
        },
        "date": 1784929189560,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 45.5632,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.111,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.3064,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "erezz@amazon.com",
            "name": "Erez Zarum",
            "username": "erezzarum"
          },
          "committer": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "distinct": true,
          "id": "c8a453056a27acca515d8fab75aeb24fde49928d",
          "message": "fix: Honor [resolver] insecure flag for SOCI index and blob fetch paths\n\nThe existing [resolver.host.<host>.mirrors] insecure = true config only\naffected the layer-blob resolver (service/resolver). The SOCI index\nfetch (FetchSociArtifacts), the zTOC blob fetches, and the parallel-pull\nblob operations all derived their scheme independently via\ndocker.MatchLocalhost (which only treats literal localhost as HTTP) or\nCraftBlobURL (same). Registries configured as insecure mirrors (e.g. an\ninternal zot over plain HTTP on a non-localhost IP) got HTTPS requests\nthat failed with \"http: server gave HTTP response to HTTPS client.\"\n\nThread the resolver config into the filesystem via a new\nWithResolverConfig option, and add an isInsecureHost helper that checks\nwhether any mirror for the image's host is marked insecure. Pass the\nresult as a plainHTTP flag into newRemoteStore, newRemoteBlobStore, and\nCraftBlobURL so all fetch paths use HTTP when the host is configured\ninsecure.\n\nSigned-off-by: Erez Zarum <erezz@amazon.com>",
          "timestamp": "2026-07-24T14:59:17-07:00",
          "tree_id": "3b6a48b77efe0531149cfd913fd91854196d8c0d",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/c8a453056a27acca515d8fab75aeb24fde49928d"
        },
        "date": 1784930895001,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 13.9386,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.862,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.8452,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "distinct": true,
          "id": "cdee6469bb7fcb310124084cfff9d1e157a92890",
          "message": "Dockerfile: skip unnecessary builds\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-07-29T14:47:44-07:00",
          "tree_id": "6fe5e4804a6eb4077f46a96b0d29e698b186109e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/cdee6469bb7fcb310124084cfff9d1e157a92890"
        },
        "date": 1785362332549,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 38.293,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9792,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.746,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "fb259badce85c8a1712235347fa13fca8a7353f2",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-29T15:37:56-07:00",
          "tree_id": "5ad678a3def9e37c9135b5ae9b5e5a6b8ea7e4f0",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/fb259badce85c8a1712235347fa13fca8a7353f2"
        },
        "date": 1785365277227,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 33.400800000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9945999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.433,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "erezz@amazon.com",
            "name": "Erez Zarum",
            "username": "erezzarum"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "e8e603f92da6e4954f496f30435cacb8fc14ae0d",
          "message": "feat(metadata): Add \"db-multi\" per-layer bbolt metadata store\n\nThe default \"db\" store persists all layers' metadata to a single shared\nbbolt database. bbolt allows only one writer at a time, so concurrent\nlayer initializations serialize on that single writer lock during pull.\n\nAdd \"db-multi\", selectable via metadata_store = \"db-multi\". It reuses\nthe exact on-disk format and code path as \"db\" (metadata.NewReader), but\nopens a separate, uniquely-named database file per layer under the\nmetadata/ subdirectory, so concurrent layer inits write to independent\ndatabases and never contend on a shared writer lock.\n\nImplemented as a thin multiReader wrapper (metadata/dbmulti.go) that\nowns its per-layer bolt.DB: it delegates all reads to the standard bbolt\nreader and, on Close, closes the handle and removes the database file.\nClones share the underlying database but do not own it, so closing a\nclone does not remove the shared file (matching the existing reader's\nClone semantics).\n\nWire the \"db-multi\" case into getMetadataStore with the same bbolt\ntuning as \"db\", register it in the shared reader correctness suite\n(TestMultiMetadataReader), and document the store and its trade-off.\n\nSigned-off-by: Erez Zarum <erezz@amazon.com>",
          "timestamp": "2026-07-29T15:47:59-07:00",
          "tree_id": "c6b998c73b870cc9a0dddf738e44239dca2a76d4",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/e8e603f92da6e4954f496f30435cacb8fc14ae0d"
        },
        "date": 1785365856768,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 25.1224,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8942,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4352,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "distinct": true,
          "id": "8fc233d5d9e384a823dfccc6aa12896e00f54db5",
          "message": "Bump actions/labeler from 6 to 7\n\nBumps [actions/labeler](https://github.com/actions/labeler) from 6 to 7.\n- [Release notes](https://github.com/actions/labeler/releases)\n- [Commits](https://github.com/actions/labeler/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/labeler\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-07-29T15:53:18-07:00",
          "tree_id": "962adecc27f134fddc6afd1c4cb82132291aab42",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/8fc233d5d9e384a823dfccc6aa12896e00f54db5"
        },
        "date": 1785366208300,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 30.2552,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.0814,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.352,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "distinct": true,
          "id": "6049a428a59a14c74aa6ed0fcf2ba8525eaa1d42",
          "message": "Propagate Docker Compose errors\n\nThe existing workflow already only outputs errors if we get any, so it's\nfine to just use progress=plain instead of -q as our happy path workflow\nremains unchanged. However this will now make it much easier to debug\nany errors when building the Dockerfile.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-07-29T15:54:20-07:00",
          "tree_id": "652eb8cd5cefcd60e8fd0760b435068d418627fc",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/6049a428a59a14c74aa6ed0fcf2ba8525eaa1d42"
        },
        "date": 1785366463969,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 75.6122,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7046,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.298,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hoshmali@amazon.com",
            "name": "Hoshank Mali"
          },
          "committer": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "distinct": true,
          "id": "8b42dee2951a462050bb58066af13b4c9f97c026",
          "message": "Bump otel to v1.44.0 to fix CVEs\n\nBump go.opentelemetry.io/otel (and metric/trace) from v1.43.0 to v1.44.0\nto remediate GO-2026-5158 (CVE-2026-41178): baggage parsing no longer\ncaps raw header length.\n\nBump applied to the root module and the cmd submodule. Verified\nwith 'make tidy', a clean 'go build' of soci-snapshotter-grpc, and\ngovulncheck (source and binary mode) reporting both CVEs resolved.\n\nSigned-off-by: Hoshank Mali <hoshmali@amazon.com>",
          "timestamp": "2026-07-29T17:02:40-07:00",
          "tree_id": "d8f5f77e9d5dab9b2ae147f4beff67dd940b7510",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/8b42dee2951a462050bb58066af13b4c9f97c026"
        },
        "date": 1785370423651,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 42.1954,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.0906000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.1226,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "erezz@amazon.com",
            "name": "Erez Zarum",
            "username": "erezzarum"
          },
          "committer": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "distinct": true,
          "id": "fb3216de9060ea814aedbb4045be67c522f3db91",
          "message": "fix(resolver): Tie auth client cache sweeper to service context\n\nThe periodic sweeper goroutine started by NewRegistryManager looped\nforever, so it outlived the snapshotter service instead of shutting\ndown with it.\n\nTake a context in NewRegistryManager and select on ctx.Done() alongside\nthe ticker, so the sweeper exits when the service context is cancelled.\nPass the existing service context from NewSociSnapshotterService.\n\nSigned-off-by: Erez Zarum <erezz@amazon.com>",
          "timestamp": "2026-07-30T10:24:30-07:00",
          "tree_id": "cb014bbe18d53594d031480583c5e57bcd83336a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/fb3216de9060ea814aedbb4045be67c522f3db91"
        },
        "date": 1785432889888,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.2228,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.055,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 4.3594,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "committer": {
            "email": "ayushkp@amazon.com",
            "name": "ayush-panta",
            "username": "ayush-panta"
          },
          "distinct": true,
          "id": "1e5ed85adbcaa0bef53ca14f57fcbb8f28298866",
          "message": "fix(workflows): properly write VERSION var to GITHUB_ENV\n\nSigned-off-by: ayush-panta <ayushkp@amazon.com>",
          "timestamp": "2026-07-30T11:05:43-07:00",
          "tree_id": "082f2b2925b9f93bd4cdf7238c963e424a7173d3",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/1e5ed85adbcaa0bef53ca14f57fcbb8f28298866"
        },
        "date": 1785435323228,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 36.955,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7786,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.5704,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "ce493448a37085aca00ec114d4d9e1e1341bb402",
          "message": "Reduce redundant sizes in unit tests to make it faster\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-08-06T14:40:34-07:00",
          "tree_id": "6ccb7498d72bda7196d19ffb7fc3a110514db803",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/ce493448a37085aca00ec114d4d9e1e1341bb402"
        },
        "date": 1786055543088,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 27.0542,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2286,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.1052,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "0c64a3b4b69d58ec90127765b7a5fe1ee0f01bb5",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-07T14:04:54-07:00",
          "tree_id": "0dc72eab2e4b10bb3f9a94582b833d0aa71d3c5d",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0c64a3b4b69d58ec90127765b7a5fe1ee0f01bb5"
        },
        "date": 1786137220081,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.0382,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7285999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 4.994,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "9c4e0f4bf5bade3d44974fb1273f18355649ffc0",
          "message": "Remove timeout and reduce redundant sizes in unit tests to make it faster\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-08-07T14:04:44-07:00",
          "tree_id": "d76db60c91d67b56e2155d32319b6cec7a5b403e",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9c4e0f4bf5bade3d44974fb1273f18355649ffc0"
        },
        "date": 1786137235972,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 19.6748,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.3338,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.7582,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "31b9ac73adbc353f00f529bc1f1aad73e3faaf7d",
          "message": "Upgrade to go 1.25.12\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-08-07T14:04:12-07:00",
          "tree_id": "b212baa741912052b561798db0d936ab98c5d206",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/31b9ac73adbc353f00f529bc1f1aad73e3faaf7d"
        },
        "date": 1786137240463,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 27.425000000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2716,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.3822,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "swpnlg@amazon.com",
            "name": "Swapnanil Gupta",
            "username": "Swapnanil-Gupta"
          },
          "distinct": true,
          "id": "f38822e7f85f8a442bfc8db2ca6baeb4bbaa4d6e",
          "message": "Parallelize tests and reduce redundant sizes\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-08-11T11:08:48-07:00",
          "tree_id": "81affe7c83dd20210bd246396eddc056c7e2a663",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f38822e7f85f8a442bfc8db2ca6baeb4bbaa4d6e"
        },
        "date": 1786473306747,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 26.4434,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.85,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.8260000000000005,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "77fb4266a671d3905ca95fbcaac5a556853b7733",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-11T17:00:10-07:00",
          "tree_id": "ce919cde1aa1b4808c6a462d1bf5089062c6d21a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/77fb4266a671d3905ca95fbcaac5a556853b7733"
        },
        "date": 1786493535086,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 58.254,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9170000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.9282,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "cfae695e36c19fbee8034f2ff008cad7f8d059f9",
          "message": "Ignore license check for go-metrics\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-09-02T13:59:07-07:00",
          "tree_id": "58f3667ca98baaf9f88b082d1f382959f09ac89b",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/cfae695e36c19fbee8034f2ff008cad7f8d059f9"
        },
        "date": 1788383350257,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.7222,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8042000000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.136,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "2292ec7e133885b0a233846fc7b5bf7620c3fd0c",
          "message": "Parallelize more unit tests and reduce redundant spans\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-09-02T14:44:14-07:00",
          "tree_id": "ebe24919e246f24c6224eed903220a409ed7c25a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/2292ec7e133885b0a233846fc7b5bf7620c3fd0c"
        },
        "date": 1788386394642,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 74.0316,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9598,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.7912000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "238af848f32fcb887072c144b09ee65a3a895f9c",
          "message": "Remove Go 1.25, add Go 1.27 in CI\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-09-03T14:44:05-07:00",
          "tree_id": "d6500a983234e65ec33cbf4f1ba0149b21974c7b",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/238af848f32fcb887072c144b09ee65a3a895f9c"
        },
        "date": 1788472936094,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 34.5546,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.0662,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.7984,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "31bfe86b42c96b6d829ad079567666e1a818cb1f",
          "message": "Upgrade golangci-lint to 2.12.2\n\nThe last version of golangci-lint didn't support Go 1.26, so upgrading\nit.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-09-08T13:22:43-07:00",
          "tree_id": "632b63c9cc866db1e86d37929e105e9fdc78c1d7",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/31bfe86b42c96b6d829ad079567666e1a818cb1f"
        },
        "date": 1788899589093,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 28.901200000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8426,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.9186,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "27a4f87e50c3ee6040d798f86b5bce5924f58de4",
          "message": "Use WatchFuncWithContext\n\nThis technically uses a different context from before, but this is\nprobably more correct behavior.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-09-08T16:24:41-07:00",
          "tree_id": "4e0ff5c31e950db6c50e725f06eb50cb3369d776",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/27a4f87e50c3ee6040d798f86b5bce5924f58de4"
        },
        "date": 1788910533363,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 18.481800000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9742,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.1294,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "be07ef0ad13821a33e3b5a830acaf12bfef3e8a3",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-09T11:13:02-07:00",
          "tree_id": "6778d1e19757e16f6dd8090d5361c946739a794b",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/be07ef0ad13821a33e3b5a830acaf12bfef3e8a3"
        },
        "date": 1788978411923,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 46.217,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7611999999999997,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.8074,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "9569b301884a8057db71de75074096201304eae1",
          "message": "Fix daemon crash in parallel pull\n\nThis is a slight redesign of the parallel pull workflow, where the crux\nof the issue lies in a nil dereference between when an image is getting\nready for a pull operation, and when it starts to premount. As there's\nno lock that stays in place between premounting and getting an image\nlayer job, there was a race that would cause it to panic.\n\nThis specific fix is solvable enough via better locking mechanisms,\nwhich this does fix, however there's a lot of messy contention here, in\nparticular with pulling the same image. We operate off the assumption\nthat the same diffID will never be in-flight in SOCI (CRI has an option\nfor this), but it doesn't stop separate requests from being\nde-duplicated, which is why we have a layerJob array instead of just a\nsingular one per image pull. Solving this means separating out contexts\nto each request instead of just the one per image job, which required a\nwhole restructuring. This should hopefully allow concurrent operations\nto both attempt an image pull, instead of one failure killing the whole\nimage operation.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-09-15T11:17:31-07:00",
          "tree_id": "7402f9d01582947e5585243031170b79d7a07a4c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9569b301884a8057db71de75074096201304eae1"
        },
        "date": 1789497336501,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 38.5024,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.117,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.678,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "rdu@amazon.com",
            "name": "Radu Constantinescu"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "7a806678f0b733660bbf0e07b61833b08ff9a26f",
          "message": "feat: Add custom snapshot request headers\n\nAllow snapshot labels to add validated HTTP headers to registry requests. Protect snapshotter-owned headers and propagate caller headers through fetcher creation and request execution.\n\nSigned-off-by: Radu Constantinescu <rdu@amazon.com>",
          "timestamp": "2026-09-15T15:52:13-07:00",
          "tree_id": "643955239e339910dde11b074cb64b49b298b421",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/7a806678f0b733660bbf0e07b61833b08ff9a26f"
        },
        "date": 1789513342398,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.2672,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9838,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.1352,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "0479e9dcfe3ccdb08dac117959d517ec6284cd14",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-15T16:26:43-07:00",
          "tree_id": "fee5419178496e24892237e1ea126428d06c139c",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0479e9dcfe3ccdb08dac117959d517ec6284cd14"
        },
        "date": 1789515368019,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 17.4646,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.0490000000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.2234000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "enzocr@amazon.com",
            "name": "Enzo Crema"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "a39d9b9294bb287b601b9ddcd8021ae4a9f4e861",
          "message": "Allowlist custom request headers for remote snapshots\n\nUse containerd.io/snapshot/remote/soci.header. so custom-header labels\nreach the snapshotter. Require operators to enable header names through\n[resolver] custom_headers, with custom headers disabled by default.\n\nReject invalid and reserved header names during configuration loading,\nand preserve the allowlist when cloning auth clients. Update the generated\ndefault config and docs, with coverage for validation, forwarding, and\nclient cloning.\n\nFixes #2085\n\nCo-authored-by: Radu Constantinescu <rdu@amazon.com>\nSigned-off-by: Enzo Crema <enzocr@amazon.com>",
          "timestamp": "2026-09-21T08:52:37-07:00",
          "tree_id": "0c3cf390b33fbdeddf0fd769f775097d73357c1f",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a39d9b9294bb287b601b9ddcd8021ae4a9f4e861"
        },
        "date": 1790006503664,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 28.7652,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2428,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.822,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "rdu@amazon.com",
            "name": "Radu Constantinescu"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "4c43a9521606aa4f94c0dd296417798faec79090",
          "message": "fix: resolve custom headers before spawning pre-resolve goroutines\n\nThe pre-resolver runs one detached goroutine per indexed layer. Each\ngoroutine called HeadersFromLabels on the snapshot labels map captured\nfrom Mount, while the snapshotter's Prepare path keeps writing to that\nsame map after Mount returns. A goroutine iterating the map during one\nof those writes aborts the process with \"concurrent map iteration and\nmap write\", failing every in-flight pull. Concurrent pulls of images\nwith many layers make the overlap likely.\n\nResolve the headers once before enqueuing pre-resolve work, and let\nthe goroutines capture the resulting immutable http.Header. This also\navoids re-parsing the same labels once per layer.\n\nSigned-off-by: Radu Constantinescu <rdu@amazon.com>",
          "timestamp": "2026-09-30T14:39:19-04:00",
          "tree_id": "552ea4e9468c02d1e403189848c61db53f2142c6",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/4c43a9521606aa4f94c0dd296417798faec79090"
        },
        "date": 1790794451845,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 54.39640000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7732,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 4.0532,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "9913fff44bc1cb3ef46fb7ae0f4708c55b76f730",
          "message": "Check tag commit is same as head of release branch\n\nAn improperly created tag will still pass all the validation steps even\nif the commit is incorrect. This change forces the tag to only be\ncreated from the tip of its associated release branch, which creates\nmore restrictions but I can't imagine a realistic use case where it is\nan issue. Perhaps if we ever overwrote history in tags, but since we\navoid that at basically all costs, I think this is a fine restriction.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-09-30T16:40:08-04:00",
          "tree_id": "1f722f3e8e4afd19815c13cfbeafe645ef5a4843",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/9913fff44bc1cb3ef46fb7ae0f4708c55b76f730"
        },
        "date": 1790801439581,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 20.1766,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.7782,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.371,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "651cd0e07a27e46bfb7b635b117ff746296ac46f",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-30T17:32:10-04:00",
          "tree_id": "add296ff913664972879015a64290a809ec01e71",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/651cd0e07a27e46bfb7b635b117ff746296ac46f"
        },
        "date": 1790804159272,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 0,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 0,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 0,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangov@seatgeek.com",
            "name": "Kiril Angov",
            "username": "komapa"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "e471a8225d1de34d1234912192abf7b3fbd5dd65",
          "message": "Set distribution source labels for all artifact fetchers\n\nMove the labels into newArtifactFetcher so MountLocal and SOCI artifact\nfetches get them too, not only parallel pull.\n\nSigned-off-by: Kiril Angov <kangov@seatgeek.com>",
          "timestamp": "2026-10-09T16:25:21-04:00",
          "tree_id": "21fed0ce11718d5e94c756c445d2e9877d7479b7",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/e471a8225d1de34d1234912192abf7b3fbd5dd65"
        },
        "date": 1791578913435,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 28.694000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.0646,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.604,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "enzocr@amazon.com",
            "name": "Enzo Crema"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "24cedb33645c2c82c3b2478b0d0da116d443cb48",
          "message": "remote: give a refreshed connection the blob config's HTTP settings\n\nResolve builds a blob's fetcher with the timeout and retry settings from\nthe blob config (fetching_timeout_sec, max_retries, min/max_wait_msec).\nRefresh built the replacement fetcher without them, so a connection\nrefreshed to another reference had no timeout and no retries: a single\ntransient error on its first request failed the refresh and the layer\nwas reported unavailable.\n\nBuild both from the same config, so a refreshed connection behaves like\nthe one it replaces.\n\nSigned-off-by: Enzo Crema <enzocr@amazon.com>",
          "timestamp": "2026-10-22T19:06:46-04:00",
          "tree_id": "51ba199d981ad44d40ff5b6c86169e4acb8d9ae4",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/24cedb33645c2c82c3b2478b0d0da116d443cb48"
        },
        "date": 1792710956571,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 37.27420000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 1.5293999999999999,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.8124000000000002,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangov@seatgeek.com",
            "name": "Kiril Angov",
            "username": "komapa"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "7f81a257b9d6be1f4830b66bc72f1ab3d1853b09",
          "message": "Fetch parallel pull layers from configured mirrors\n\nParallel pull built a single remote store for the image registry and only\ntook the HTTP client from the first resolved host, so layers were always\nfetched from the image registry even when [resolver.host] mirrors were\nconfigured.\n\nBuild one blob store per resolved host (mirrors first, then the image\nregistry). For each layer, probe the mirrors in order and fetch from the\nfirst one that has the blob, falling back to the image registry. The probe\nsends a HEAD request, treats a 404 as a miss, and falls back to GetHeader\nfor other statuses so registries that reject HEAD still work. If the\ndownload fails, retry it from the next host; the layer is only unpacked\nand verified after the download completes, so decompression and unpack\nerrors still fail immediately. MountLocal selects its source the same way.\n\nRequests to mirrors carry the ns=<registry> query parameter, as containerd\nsends it. The image registry keeps its own scheme: an insecure mirror no\nlonger makes the image registry plain HTTP, unless the registry is\nconfigured as an insecure mirror of itself. Mirrors with a custom path are\nskipped, since blob URLs are always built under /v2.\n\nAllow [resolver.host.\"*\"] to configure mirrors for every registry without\nits own entry, matching the \"*\" mirror in containerd's CRI registry config.\nRegistry mirrors running on the node, such as Spegel, are usually\nconfigured this way. A mirror host given with an http:// scheme uses plain\nHTTP, and a host without a scheme defaults to https; previously a\nhost:port without a scheme failed to parse and broke host resolution for\nthe image.\n\nSigned-off-by: Kiril Angov <kangov@seatgeek.com>",
          "timestamp": "2026-10-26T15:02:06-04:00",
          "tree_id": "8e97e25b28a9f8321a6d2ad76ee17af11384772a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/7f81a257b9d6be1f4830b66bc72f1ab3d1853b09"
        },
        "date": 1793042084336,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 0,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 0,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 0,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kangov@seatgeek.com",
            "name": "Kiril Angov",
            "username": "komapa"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "022561f3540e563edff4edd3ac4df8218b6b0203",
          "message": "Fail fast in GetHeader when HEAD returns 404\n\nGetHeader falls back from HEAD to a ranged GET and then a plain GET for\nregistries that reject HEAD. A 404 to the HEAD request means the blob is\nnot there, so the fallbacks only repeat the miss and make a missing blob\ncost three requests. Return right after a HEAD 404 and keep the fallbacks\nfor the other statuses, such as 401, 403 and 405.\n\nSigned-off-by: Kiril Angov <kangov@seatgeek.com>",
          "timestamp": "2026-10-26T15:46:43-04:00",
          "tree_id": "de951632a516205449bd292578544749e07a0723",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/022561f3540e563edff4edd3ac4df8218b6b0203"
        },
        "date": 1793044224357,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 0,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 0,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 0,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "f89ce04cedcf2927ccf3cfc1ed91469d6195576e",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-26T15:46:46-04:00",
          "tree_id": "0924cc24e8d6bf8c604e729c66890b8f1bb8c06d",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f89ce04cedcf2927ccf3cfc1ed91469d6195576e"
        },
        "date": 1793044670190,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 34.0246,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.0052,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.545,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "7a0f8572aee88c286cd31e84f15887d6f97c640e",
          "message": "Bump docker/library/registry from 3.1.1 to 3.1.2\n\nBumps docker/library/registry from 3.1.1 to 3.1.2.\n\n---\nupdated-dependencies:\n- dependency-name: docker/library/registry\n  dependency-version: 3.1.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-10-27T10:57:21-04:00",
          "tree_id": "d617cc84332968594d213897fd147e86ee14b856",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/7a0f8572aee88c286cd31e84f15887d6f97c640e"
        },
        "date": 1793114100339,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.5364,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 1.7426000000000001,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.2094,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "dcd6c9a429e9df7a4da6c82f5ee3d5f5c3c3a150",
          "message": "Replace Padding with Flags in fuse.Attr\n\nThis was a result of go-fuse v2.12.0 removing the Padding field with the\n(more semantically correct) flags field. I don't think this should\nchange anything since we set it to 0 regardless, but warranted an extra\nPR + commit for documentation.\n\nref below:\nhttps://github.com/hanwen/go-fuse/commit/0f5c1f5ef0b8069802dfd1c8ef6a8226911683c6\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-11-04T14:41:54-05:00",
          "tree_id": "8d2c571abcc31351471747ffd27d9c89a9171453",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/dcd6c9a429e9df7a4da6c82f5ee3d5f5c3c3a150"
        },
        "date": 1793822933950,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 46.7996,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.1344000000000003,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.5242,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matus.ujhelyi@tind.sk",
            "name": "Matus Ujhelyi"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "d53f9134768dbb316ceaaa864b4ec8d12738a656",
          "message": "Keep shared layer open when unmounting an id-mapped mount\n\nIDMapMount serves a pod's id-mapped view of a lazily loaded layer from a\nnew FUSE mount at \"<snapshot>_<activeLayerID>/fs\", registered in fs.layer\nunder the same layer object as the snapshot mount, without taking a\nreference. Unmount is meant to skip l.Done() and the resolver eviction for\nsuch mounts, but isIDMappedDir looked at the mountpoint's base name, which\nis always \"fs\", so it never matched.\n\nRemoving a user-namespaced pod therefore released and evicted the layer\nstill shared with the snapshot mount. The next id-mapped mount of that\nlayer failed with \"layer is already closed\", and other containers on the\nlayer could no longer read from it until the snapshotter restarted.\n\nisIDMappedDir now checks the parent directory, which carries the marker.\nTests cover the mountpoint naming and that unmounting an id-mapped mount\nleaves the shared layer registered and unreleased.\n\nSigned-off-by: Matus Ujhelyi <ujhelyi.m@gmail.com>",
          "timestamp": "2026-11-04T14:41:27-05:00",
          "tree_id": "053d3df0f2a89c12b6c110400e8595c106c2c6da",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/d53f9134768dbb316ceaaa864b4ec8d12738a656"
        },
        "date": 1793823605083,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 127.4582,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9176,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.9098,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "96a39e04f0c9d87a1eca9e0f9d61b6673a4be18b",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-06T02:02:27-05:00",
          "tree_id": "f73aa66f8d888d852cbcc0d20d16e21bf73b14aa",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/96a39e04f0c9d87a1eca9e0f9d61b6673a4be18b"
        },
        "date": 1793949422211,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 47.6738,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9194,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.3548,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "f7b13bc94a82f841685b80cdb979664d75e7f8f3",
          "message": "Bump moby/sys/user to v0.4.1\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-11-06T15:14:46-05:00",
          "tree_id": "6148994cfa865ae71c0428680b8e686d1823af5f",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f7b13bc94a82f841685b80cdb979664d75e7f8f3"
        },
        "date": 1793996692234,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 27.801400000000005,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.415,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4102,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "8b347fe825312441c5d5b357768727175e352ad5",
          "message": "Bump Go 1.26.11, adjust cgo flags\n\nGo 1.26.11 tightened the syntax for cgo flags. #476's intention was to\nforce the libz library to be statically linked via the flag -l:libz.a.\nThe colon syntax is no longer allowed anymore, so attempting to imitate\nthe same behavior here.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-11-11T14:43:49-05:00",
          "tree_id": "7177343edb97eb2c22c58139573ba3c251d369ee",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/8b347fe825312441c5d5b357768727175e352ad5"
        },
        "date": 1794426645400,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 8.0038,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 1.7169999999999999,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.8426,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "davbson@amazon.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "0f4344c75edff8f7488efcbaa4475fa6e615a202",
          "message": "Ignore containerd api version bumps\n\nRevert once we upgrade to containerd 2.4 or later, or if the API somehow\nsupports containerd 2.3 again.\n\nSigned-off-by: David Son <davbson@amazon.com>",
          "timestamp": "2026-11-19T15:49:19-05:00",
          "tree_id": "ad6bf00a83d31e11d0e05cc49a806c76f472e547",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/0f4344c75edff8f7488efcbaa4475fa6e615a202"
        },
        "date": 1795123355717,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 28.9638,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.1766,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.8028,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "8da31471b589fe4a8663626088e6aee99dcf49d3",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-03T17:57:01-05:00",
          "tree_id": "c27392ea5ddf3c8269747ce00f8f51b5998ce014",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/8da31471b589fe4a8663626088e6aee99dcf49d3"
        },
        "date": 1796340539645,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 14.2088,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 1.8178,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.6902,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michael.zappa@gmail.com",
            "name": "Michael Zappa",
            "username": "MikeZappa87"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "92d3046afce6b473b492b230984fab0e95f54a58",
          "message": "fix deadlock with content store\n\nSigned-off-by: Michael Zappa <michael.zappa@gmail.com>",
          "timestamp": "2026-12-03T18:52:43-05:00",
          "tree_id": "69d9aaa536421c33542818a7534f370ab64e6a32",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/92d3046afce6b473b492b230984fab0e95f54a58"
        },
        "date": 1796345639255,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 20.5812,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8192,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 1.886,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "a7d376a1d76a2b74edc749a6654047f18a604fb3",
          "message": "Include status code in GetContentWithRange error\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-12-04T13:11:07-05:00",
          "tree_id": "54b39579591267967c5e92858f3197d6257355ed",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/a7d376a1d76a2b74edc749a6654047f18a604fb3"
        },
        "date": 1796409270867,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.127,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 3.0462,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.2944,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "prafulgupta6@gmail.com",
            "name": "Praful Gupta",
            "username": "prafgup"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "b0ac13a26c9523189ea9333ed8a84f901bac7094",
          "message": "Retry SOCI index fetch after transient errors\n\nsociContext.Init caches any SOCI index fetch error and the context is\nnever evicted, so one transient failure (401, 5xx, network error) is\nreturned for every later mount of that image until restart.\n\nEvict the context when Init fails with anything other than ErrNotFound\nor ErrAllLazyPullModesDisabled so the next mount retries. A definitive\n\"no index\" result stays cached to avoid refetching the manifest.\n\nSigned-off-by: Praful Gupta <prafulgupta6@gmail.com>",
          "timestamp": "2026-12-04T13:10:49-05:00",
          "tree_id": "efb19df418214b7378539b0d9eb5d3ecdbfe03f9",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/b0ac13a26c9523189ea9333ed8a84f901bac7094"
        },
        "date": 1796409906331,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 30.003000000000004,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9632,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.2030000000000003,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "rsafonseca@gmail.com",
            "name": "Rafael da Fonseca",
            "username": "rsafonseca"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "eb1aa184b4042f8b9b2fc70577ca4b7737e01b0d",
          "message": "snapshot: add an option to mount active snapshots with overlayfs volatile\n\nAdd [snapshotter] enable_overlayfs_volatile (default: false). When it is\non, the overlay mount of an active snapshot gets the overlayfs \"volatile\"\noption, so unmounting a container's rootfs does not sync the whole upper\nfilesystem. On a node that unpacks many images at once, that sync can\nhold a container exit for many seconds while dirty image data is written\nback.\n\nOnly the overlay mount of an active snapshot gets the option. Bind mounts\nand read-only views do not, because a volatile upper directory cannot be\nmounted again.\n\nSigned-off-by: Rafael da Fonseca <rsafonseca@gmail.com>",
          "timestamp": "2026-12-04T13:11:29-05:00",
          "tree_id": "790144e0583a02c3a298ca4acd68099093cafa99",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/eb1aa184b4042f8b9b2fc70577ca4b7737e01b0d"
        },
        "date": 1796410298863,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 38.8748,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2554,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.5436,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kliukovkin@gmail.com",
            "name": "Georgii Kliukovkin",
            "username": "kliukovkin"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "98c5158a65337abad2a5ec599a5dbe4639e1b9b3",
          "message": "fs/span-manager: share setup between span cache failure tests\n\nThe four tests added for the span cache write failure built the same\nlayer, cache and span manager by hand. Move that into a helper that\nalso reads the file back and reports how much the failure metric grew,\nso each test states only what it checks.\n\nSigned-off-by: Georgii Kliukovkin <kliukovkin@gmail.com>",
          "timestamp": "2026-12-04T17:44:50-05:00",
          "tree_id": "22a46f4ac2f7b0da23b3f851c716d86f8559e4dd",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/98c5158a65337abad2a5ec599a5dbe4639e1b9b3"
        },
        "date": 1796426192309,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 17.9122,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.8924,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.0103999999999997,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "f59eaad88126c08bb7237fac21cf04f1c223326f",
          "message": "build(deps): bump docker/library/registry from 3.1.2 to 3.1.3\n\nBumps docker/library/registry from 3.1.2 to 3.1.3.\n\n---\nupdated-dependencies:\n- dependency-name: docker/library/registry\n  dependency-version: 3.1.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-08T14:42:18-05:00",
          "tree_id": "2929ccee13643bc4853469e981c956b9f3882d33",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f59eaad88126c08bb7237fac21cf04f1c223326f"
        },
        "date": 1796759704088,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 63.0838,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.195,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.58,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "4b57300da58995b5780db3bfd80dfb1ee770e185",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-08T15:18:24-05:00",
          "tree_id": "c7199793f233c0f8710f3d89e80537fd306eba2a",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/4b57300da58995b5780db3bfd80dfb1ee770e185"
        },
        "date": 1796761701346,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 31.0992,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 1.7453999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4932,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "69e51f5ea6e579bdc15b760f6551fd2b51a88766",
          "message": "build(deps): bump docker/library/registry from 3.1.3 to 3.1.4\n\nBumps docker/library/registry from 3.1.3 to 3.1.4.\n\n---\nupdated-dependencies:\n- dependency-name: docker/library/registry\n  dependency-version: 3.1.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-12-17T15:36:46-08:00",
          "tree_id": "7d636311742271c824a6131d2465ec81a6fe1653",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/69e51f5ea6e579bdc15b760f6551fd2b51a88766"
        },
        "date": 1797552203269,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 31.366600000000005,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.6738,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.5904,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "no-reply@github.com",
            "name": "GitHub",
            "username": "invalid-email-address"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "726e28d3f136ded5175af5ba52883b5a9569b65e",
          "message": "Bump dependencies using scripts/bump-deps.sh\n\nSigned-off-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-17T15:36:57-08:00",
          "tree_id": "2a8c0bc0031e439a4483aa12ae302dc25dd989c1",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/726e28d3f136ded5175af5ba52883b5a9569b65e"
        },
        "date": 1797552989821,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 28.6122,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2284,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 3.3586,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "0x2b3bfa0+git@googlemail.com",
            "name": "Helio Machado",
            "username": "0x2b3bfa0"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "f70647bcd89958733905ef768cf1dcb7cb410901",
          "message": "fix(http): authorize requests on every redirect hop\n\nWhen a registry redirects to a different host that also requires\nauthentication, pulls fail with \"failed to get header via GET with code\n(range GET=401, GET=401)\", while standard containerd pulls of the same\nimage succeed.\n\nThe AuthClient only authorized the original request and let the inner\nhttp.Client follow redirects on its own. Go strips the Authorization\nheader when a redirect leaves the domain, so the redirected request\narrived unauthenticated. Handling the challenge registered credentials\nfor the redirected host, but the retry started again from the original\nURL and was stripped again on the same hop.\n\nMirror containerd's remotes/docker resolver:\n\n- Authorize every redirect hop. Like containerd, the AuthClient makes\n  a shallow copy of the http.Client it is given and sets CheckRedirect\n  on the copy, unless one is already set. The retryable client is\n  shared by many AuthClients, so it is never modified, and the copy\n  still shares its transport and connection pool.\n- Handle more than one challenge per request, up to containerd's limit\n  of 5, so that a pull works when both the registry and the host it\n  redirects to require authentication. A host is still challenged only\n  once per request.\n- Authorize redirects with the context of the caller, which carries\n  the token scope.\n- Return the response of a redirected host whose challenge can't be\n  answered (e.g. an expired pre-signed URL), as before.\n- Don't retry a redirect that can't be authorized.\n- Deduplicate in-flight challenges per host, so that the challenge of\n  a redirected host isn't dropped as a duplicate of the registry's.\n\nHosts that never issue a challenge, such as pre-signed storage URLs,\nstill receive no credentials. A redirected host that does issue one now\nreceives the credentials configured for that host, as with containerd.\n\nAffects every AuthClient request, in both lazy SOCI and\nparallel-pull-unpack modes. Standard containerd pulls are unaffected.\n\nSigned-off-by: Helio Machado <0x2b3bfa0+git@googlemail.com>",
          "timestamp": "2026-12-17T16:47:53-08:00",
          "tree_id": "3eece7c6c92a7b88c32d619dd9070cba544fad97",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/f70647bcd89958733905ef768cf1dcb7cb410901"
        },
        "date": 1797556078968,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 36.9028,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.2718,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 4.5582,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jamesmt@amazon.com",
            "name": "James Thompson",
            "username": "jamesmthompson"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "07973139b70e1831e7572bf8cedf1def49a178cd",
          "message": "parallel pull: validate range replies\n\nOn main, GetContentWithRange accepts a 200 reply to a ranged GET as if\nit were a 206. When a server ignores Range, it answers every chunk\nrequest with the whole layer, and the downloader writes the first bytes\nof the layer at every chunk offset. The first request in\ndoInitialFetch accepts a 200 that carries Accept-Ranges: bytes in the\nsame way.\n\nWith this change, GetContentWithRange accepts a reply only if the\nstatus is 206 and Content-Range equals the requested range. When\nContent-Length is present, it must equal the length of the requested\nrange. When a reply does not match, the downloader fails the layer\ndownload with an error that names the requested and the received\nrange, and does not retry the chunk request.\n\nA 200 reply to a ranged GET means that the server does not support\nranges, and its body is the whole layer. When the server answers the\nfirst request in doInitialFetch with a 200, the downloader writes that\nbody as the layer. When the server answers a later chunk request with\na 200, the downloader cancels the in-flight chunk requests of the\nlayer, discards the partly written file and downloads the layer with\none plain GET. The downloader falls back for that layer only.\n\nThe downloader drains rejected replies with socihttp.Drain, so that the\nconnection can be reused on HTTP/1.1. parseContentRange accepts a\ncase-insensitive unit and requires the size to be * or a number\ngreater than the last byte. doInitialFetch logs a warning when the\nreply to the first ranged request is not a 206. After downloading a\nchunk fails, multiRequestFetchWrite starts no further chunk requests\nand waits for the running ones. On main, its early return skips\neg.Wait(), which leaks goroutines.\n\nThe first request of a layer takes a download slot, so that a whole\nlayer sent in reply to it does not wait open for a slot. When\nAcquireDownload takes a slot of the image and then fails to take a\nglobal slot, it releases the slot of the image. On main, it keeps that\nslot.\n\nPrepared with GenAI.\n\nSigned-off-by: James Thompson <jamesmt@amazon.com>",
          "timestamp": "2026-12-22T13:11:42-05:00",
          "tree_id": "a33f718d3a764404f3d829e88f4b4b1d07d10c50",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/07973139b70e1831e7572bf8cedf1def49a178cd"
        },
        "date": 1797963783483,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 12.9768,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.237,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4712,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jamesmt@amazon.com",
            "name": "James Thompson",
            "username": "jamesmthompson"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "db8dc0f4cbc12741dada5f58f4cc8ef58e96807d",
          "message": "parallel pull: fail a download when the registry stops sending bytes\n\nParallel pull downloads layers with a client from isolatedClient, which\nclones the retryable client without the configured dial and response\nheader timeouts. The clone also has no timeout for the whole request.\nOn main, when the registry stops sending bytes, before or after the\nresponse headers, the request blocks until the pull is cancelled, or,\nfor a chunk, until downloading another chunk fails.\n\nWith this change, isolatedClient keeps the configured dial and response\nheader timeouts, so an attempt whose response headers do not arrive in\ntime fails and the retrying client retries it. The timeout for the\nwhole request is not kept, because it would also limit how long the\ndownload of a large layer can take. Instead, isolatedClient adds a\ntransport that wraps the body of each response in a reader that\ncancels the attempt when no bytes arrive during a read for 30 seconds.\nThe read then fails with errIdleTimeout. This covers every response of\nparallel pull, including the replies that doInitialFetch drains and the\nauthorization request. The timeout applies to each read, so a download\nin which bytes keep arriving does not time out. A timer that fires as\nits read returns has no effect.\n\nPrepared with GenAI.\n\nSigned-off-by: James Thompson <jamesmt@amazon.com>",
          "timestamp": "2026-12-22T16:05:17-05:00",
          "tree_id": "ed4b610075e7e600d43527867f63f3dc3b26e2ff",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/db8dc0f4cbc12741dada5f58f4cc8ef58e96807d"
        },
        "date": 1797974829730,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 18.021800000000002,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 1.8603999999999998,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.4954,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jamesmt@amazon.com",
            "name": "James Thompson",
            "username": "jamesmthompson"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "41691060b2937ff77ff4b2c31807e73ac1b3b373",
          "message": "fs: start new layer jobs after a failed parallel pull\n\nWith parallel pull, the first Prepare call for an image starts\ndownloading and unpacking every layer of the image in the background.\nsoci-snapshotter keeps an in-memory record for the image, with one job\nfor each layer. Each Prepare call claims its layer's job, waits for the\njob to finish, moves the unpacked files into place, and removes the\njob. When the last job is removed, soci-snapshotter deletes the record.\n\ncontainerd prepares the layers one at a time. On main, if downloading\nor unpacking a layer fails, containerd stops the pull and never calls\nPrepare for the layers after it. Those layers can be left unpacked but\nunclaimed. Their jobs stay until they expire after 2 hours, and so does\nthe record. On the next pull of the image, Prepare finds the record and\nstarts no downloads, and the pull fails with \"layer has no jobs\" until\nsoci-snapshotter is restarted or the jobs expire.\n\nThis change allows parallel pull to handle failure better in two ways.\n\nOn a retry, Prepare starts new jobs when its own layer has no job, or\nonly a cancelled one. On main, Prepare starts jobs only when the image\nhas no record.\n\nWhen downloading or unpacking a layer fails, soci-snapshotter cancels\nthe unclaimed jobs that the same Prepare call started, and removes the\nones that have finished. When a running job stops, its goroutine\nremoves the job.\n\nThe cleanup cancels only the jobs of the preload that the failed job\nbelongs to, and only the ones that no Prepare call has claimed. It does\nnot remove claimed jobs, so it does not cause the crash that 9569b301\nfixed. soci-snapshotter cannot tell which pull a Prepare call belongs\nto, so two overlapping pulls of the same image can claim each other's\njobs. If one of them fails, the other can fail once. On its next retry,\nPrepare starts new jobs.\n\nA preload skips the later layers that still have an active job. When\ncontainerd stops a pull after Prepare of an earlier layer and retries\nit, the retry adds no second job for those layers, which no Prepare\ncall would claim.\n\nThis change also makes rebase return a named error. On main, when the\ndestination directory is not empty, the error is assigned to a shadowed\nvariable, so the deferred cleanup does not run.\n\nTo let tests run the steps of a pull without a containerd client, this\nchange splits MountParallel into a part that resolves the layer from\nlabels and a mountParallel step that preloads the image's layers and\nrebases the layer onto the mountpoint. It splits preloadAllLayers so\nthat a test can call the step that adds a job for each layer, and\ntracks the job goroutines in a WaitGroup. It also returns the error\nfrom adding a layer job. On main, that error is assigned to a shadowed\nvariable, so a failure to add a job does not fail the pull.\n\nPrepared with GenAI.\n\nSigned-off-by: James Thompson <jamesmt@amazon.com>",
          "timestamp": "2026-12-22T18:14:36-05:00",
          "tree_id": "2cb2739ff0858ef97b5bd59b44bd9c33433a3d28",
          "url": "https://github.com/awslabs/soci-snapshotter/commit/41691060b2937ff77ff4b2c31807e73ac1b3b373"
        },
        "date": 1797981873881,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "SociFullECR-public-tensorflow_gpu-lazyTaskDuration",
            "value": 11.1024,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-localTaskDuration",
            "value": 2.9284,
            "unit": "Seconds",
            "extra": "P90"
          },
          {
            "name": "SociFullECR-public-tensorflow_gpu-pullTaskDuration",
            "value": 2.0538,
            "unit": "Seconds",
            "extra": "P90"
          }
        ]
      }
    ]
  }
}