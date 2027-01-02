---
title: "What is inside miniChRIS"
sidebar_label: "What is inside"
description: "What the services of miniChRIS do, what happens when a plugin runs, and where files are kept."
custom_edit_url: https://github.com/FNNDSC/miniChRIS-docker/blob/master/docs/concepts.adoc
mdx:
  format: md
---

<!-- Written by scripts/import-docs.mjs from https://github.com/FNNDSC/miniChRIS-docker/blob/master/docs/concepts.adoc. Do not edit it here. -->

# What is inside miniChRIS

You do not need this page to use miniChRIS. It explains what the containers do, what happens when a plugin runs, and where files are kept.

## The services {#the-services}

Every service is a container, declared in `docker-compose.yml`. `docker compose ps` lists the ones that are running.

### Always started {#always-started}

| Service | What it does |
| --- | --- |
| `chris` | The _ChRIS_ server, also called `CUBE`. It answers the API on port 8000. Everything else, the web interface included, works through this API. |
| `worker`, `worker_periodic`, `scheduler` | Do the server's slow work in the background: they submit plugin runs, check on them, and register results. They run the same image as `chris`. |
| `pfcon` | Runs plugins. The workers ask it to start a run, and it starts containers through your computer's Docker or Podman. |
| `db` | The PostgreSQL database: users, feeds, plugins, and the record of every file. |
| `queue` | RabbitMQ. It holds the tasks that `chris` hands to the workers. |
| `cache` | Dragonfly, a server compatible with Redis. `CUBE` keeps short-lived shared values in it. |

A few services run once and exit, which is normal: `db_migrate` prepares the database, and the two named `…-volume-fix` set permissions on the storage.

### Started for people, not in CI {#started-for-people-not-in-ci}

- **`porter`**: The web interface, on port 4180. `porter` logs you in and starts your session, and `ARGUS` is what you see in the browser. The same session has `chell`, the command line in the console. All three belong to the [`mise`](https://github.com/HARBOR-Medical-AI/mise) project.

### Optional {#optional}

These belong to Compose _profiles_, and start only when you ask for them.

| Profile | Service | What it does |
| --- | --- | --- |
| `pacs` | `orthanc` | A small PACS, the kind of server a hospital keeps its images on. It stands in for a real one. |
|  | `pfdcm` | Asks a PACS what it has, and asks it to send images. |
|  | `oxidicom` | Receives the images a PACS sends and stores them in _ChRIS_. |
|  | `nats` | Carries progress messages from `oxidicom` to `CUBE`. |
| `hasura` | `graphql-engine` and helpers | Hasura, a GraphQL server connected to `CUBE`'s database. |

### Used at start {#used-at-start}

- **`chrisomatic`**: Reads `chrisomatic.yml` and makes `CUBE` match it: the user `chris`, the connection to `pfcon`, and the plugins. `minichris.sh` runs it after the services are up. It adds what is missing and leaves the rest, so running it again is safe.

## What happens when a plugin runs {#what-happens-when-a-plugin-runs}

1. You type a plugin's name in the console, or a program sends the request to the API. `chris` records the run in the database and puts a task in `queue`.
2. `worker` takes the task and sends it to `pfcon`.
3. `pfcon` starts a container that makes the input files available to the run. Then it starts the plugin's own container.
4. The plugin reads its input directory, writes to its output directory, and exits.
5. `worker` sees that it is done, and registers the output files in the database. Now you can see them.
6. `pfcon` removes the containers of the run.

The plugin containers run beside the miniChRIS containers, in the same Docker. `docker ps` shows them while they run, with names such as `chris-jid-2`. The number is the number of the run.

## Where files are {#where-files-are}

It helps to keep three places apart:

- **Your computer**: Your own files. _ChRIS_ does not see them until you upload them.
- **_ChRIS_ storage**: A Docker volume named `minichris-files`. Uploads are in `/home/chris/uploads` and results are in `/home/chris/feeds`. `ARGUS`, the console and the API all show this storage.
- **Inside a plugin's container**: Two directories, one for input and one for output. The plugin sees only these.

For this reason a path typed in the `ARGUS` console is never a path on your computer.

The database is in a second volume. `./unmake.sh` deletes both.

## Why it is not for production {#why-it-is-not-for-production}

- The passwords and keys are published, for anyone to read.
- `pfcon` controls your computer's Docker. Whoever controls Docker controls the computer. With Podman, they control what your own user can reach, or the whole computer if you run it as `root`.
- The web interface has a terminal, and everyone who logs in shares the same system user.

For this reason `ARGUS` and `pfcon` accept connections only from the computer they run on. The _ChRIS_ API on port 8000, the queue on port 5672 and the optional services accept connections from your network. Use miniChRIS on a network you trust.

## Other ways to run ChRIS {#other-ways-to-run-chris}

- **[Helm chart](../helm.md)**: For production, on Kubernetes or OpenShift.
- **[`ChRIS_ultron_backEnd`](https://github.com/FNNDSC/ChRIS_ultron_backEnd)**: The source of `CUBE`, with a development setup for people who change `CUBE` itself.
- **[`ChRIS-tug`](https://github.com/HARBOR-Medical-AI/ChRIS-tug)**: The planned successor to miniChRIS. It is not ready to use yet.
