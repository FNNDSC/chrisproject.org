---
description: Every setting of oxidicom, how to make it faster, and how it behaves when something fails.
title: Settings
sidebar_position: 2
---

# Settings of oxidicom

_oxidicom_ takes its settings from environment variables. The [Helm chart](../run/helm.md) and [miniChRIS](../run/minichris.md) set them for you. Read this page if you start _oxidicom_ yourself, or want to change something.

## Which version {#version}

The setting for the queue has a different name in version 4, so check which version you have:

| Version | Who uses it | The address of the queue |
|---|---|---|
| `3.1.0` | The Helm chart and miniChRIS | `OXIDICOM_AMQP_ADDRESS`, for RabbitMQ |
| `4.0.0-alpha.1` | The newest CUBE for developers | `OXIDICOM_CELERY_BROKER`, for RabbitMQ or a server that speaks Redis |

With the wrong name, _oxidicom_ stops at once and says `missing field`.

## Environment variables {#environment-variables}

These you must set:

| Name | What it is |
|---|---|
| `OXIDICOM_CELERY_BROKER`, or `OXIDICOM_AMQP_ADDRESS` in version 3 | The address of CUBE's queue. It starts with `amqp://` or, in version 4 only, `redis://`. |
| `OXIDICOM_FILES_ROOT` | The folder where the storage of CUBE is mounted |
| `OXIDICOM_SCP_AET` | The name (AE title) of this receiver, usually `ChRIS` |
| `OXIDICOM_QUEUE_NAME` | The name of the queue. For CUBE 6.12, set it to `pacs`. If you leave it out it is `main2`, which CUBE no longer reads, and no series is ever added. |

These you may set:

| Name | What it is | If you leave it out |
|---|---|---|
| `OXIDICOM_NATS_ADDRESS` | The address of NATS, which carries the count to the screen | No count is sent |
| `OXIDICOM_PROGRESS_INTERVAL` | The shortest time between two counts for a series, [such as](https://docs.rs/humantime/2.1.0/humantime/fn.parse_duration.html) `100ms` | `500ms` |
| `OXIDICOM_LISTENER_PORT` | The port to listen on | `11111` |
| `OXIDICOM_LISTENER_THREADS` | How many connections to serve at once | `8` |
| `OXIDICOM_SCP_PROMISCUOUS` | `true` accepts kinds of DICOM object that _oxidicom_ does not know | `false` |
| `OXIDICOM_SCP_UNCOMPRESSED_ONLY` | `true` accepts only images that are not compressed | `false` |
| `OXIDICOM_SCP_MAX_PDU_LENGTH` | The largest piece of data to receive at once, in bytes | `16384` |
| `OXIDICOM_SCP_STRICT` | `true` refuses pieces that are larger than was agreed | `false` |
| `RUST_LOG` | How much to write in the log, such as `oxidicom=info` | Only errors |
| `TOKIO_WORKER_THREADS` | How many threads to use for the work between receiving and writing | One for each processor |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | Where to send traces | [See below](#observability) |
| `OTEL_RESOURCE_ATTRIBUTES` | Labels for the traces, such as `service.name=oxidicom` | None |
| `OXIDICOM_DEV_SLEEP` | Makes _oxidicom_ slow on purpose, so that a developer can watch the count. Do not use it in production. | No delay |

The source of this table is [src/settings.rs](https://github.com/FNNDSC/oxidicom/blob/master/src/settings.rs).

## An example {#example}

This starts version 3.1.0 beside a CUBE that runs in Docker. Change the network, the addresses, the volume and the user to those of your CUBE:

```shell
docker run -d --name oxidicom --network chris --user 1001:0 \
  -p 11111:11111 -v chris_files:/data \
  -e OXIDICOM_FILES_ROOT=/data \
  -e OXIDICOM_AMQP_ADDRESS=amqp://queue:5672 \
  -e OXIDICOM_QUEUE_NAME=pacs \
  -e OXIDICOM_NATS_ADDRESS=nats:4222 \
  -e OXIDICOM_SCP_AET=ChRIS \
  -e RUST_LOG=oxidicom=warn \
  ghcr.io/fnndsc/oxidicom:3.1.0
```

Start the queue and NATS first. _oxidicom_ stops if it cannot find NATS.

## Performance tuning {#performance-tuning}

[Inside oxidicom](./architecture.mdx) shows the parts that these settings change.

- **The archive waits to connect.** Increase `OXIDICOM_LISTENER_THREADS`. Each listener serves one connection, for as long as it lasts.
- **The disk is slow.** Images wait in memory. Give the container more, or use a faster disk.

### Message frequency {#message-frequency}

To send the count less often, increase `OXIDICOM_PROGRESS_INTERVAL`. CUBE and the screens that are watching then have less to do.

## Scaling {#scaling}

You can run several copies of _oxidicom_. In the Helm chart, this is `pfdcm.listener.replicas`. The next limit is then CUBE, which has to record everything that they receive. More workers for the `pacs` queue help, until the database has as much as it can do.

## Failure modes {#failure-modes}

| What happens | What _oxidicom_ does |
|---|---|
| One image is bad, or cannot be written | Reports it, and goes on with the others |
| The archive sends more or fewer images than it said | Accepts what comes |
| The connection breaks | Keeps what has arrived, and sends it to CUBE as a series |
| The same image comes again | Writes over the first. CUBE then refuses to add the series a second time. |
| The queue stops while _oxidicom_ runs | Still receives and writes images, but may never tell CUBE. **Restart _oxidicom_ when the queue is back**, and send again what was missed. |

[If something goes wrong](./index.mdx#trouble) tells how to recognise these.

### Observability {#observability}

_oxidicom_ sends traces to an OpenTelemetry collector, if there is one. There is one span for each connection from an archive, with the archive's name and address.
