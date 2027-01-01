---
title: "miniChRIS: troubleshooting"
sidebar_label: "Troubleshooting"
description: "Messages you may see when you start or use miniChRIS, with the cause and the fix of each."
custom_edit_url: https://github.com/FNNDSC/miniChRIS-docker/blob/master/docs/troubleshooting.adoc
mdx:
  format: md
---

<!-- Written by scripts/import-docs.mjs from https://github.com/FNNDSC/miniChRIS-docker/blob/master/docs/troubleshooting.adoc. Do not edit it here. -->

# miniChRIS: troubleshooting

This page lists messages you may see, with the cause and the fix of each. If yours is not here, [look at the logs](./how-to.md#see-the-logs).

## Starting {#starting}

### `docker: unknown command: docker compose` {#docker-unknown-command-docker-compose}

**Cause:** Docker is installed without its Compose plugin. The older program `docker-compose`, with a hyphen, is not enough.

**Fix:** [Install the Compose plugin](https://docs.docker.com/compose/install/linux/). `docker compose version` must then print 2.6 or later.

### `miniChRIS: Podman needs the program docker-compose` {#minichris-podman-needs-the-program-docker-compose}

**Cause:** Podman has no Compose of its own. It runs another program for that, and found none, or found `podman-compose`, which lacks features that miniChRIS needs.

**Fix:** [Install `docker-compose`](https://docs.docker.com/compose/install/standalone/). `podman compose version` must then print `Docker Compose version`.

### `miniChRIS: Podman is not listening on …` {#minichris-podman-is-not-listening-on}

**Cause:** miniChRIS starts plugins through Podman's socket, and it could not start the socket for you. This happens where `systemd` does not manage your session, for example after `su`.

**Fix:** Log in as yourself, and run the command that the message shows.

### `dependency failed to start: container …-db-1 is unhealthy` {#dependency-failed-to-start-container-db-1-is-unhealthy}

**Cause:** Usually, data from an older miniChRIS. `docker compose logs db` then says `database files are incompatible with server`. Each major version of PostgreSQL has its own file format, and it refuses to open another's. It does not change the old files.

**Fix:** If you do not need the old data, delete it and start again:

```shell
./unmake.sh
./minichris.sh
```

If you do need it, go back to the version of miniChRIS that made it, and download your files from there first.

### `Bind for 0.0.0.0:8000 failed: port is already allocated`, or `address already in use` {#bind-for-0-0-0-0-8000-failed-port-is-already-allocated-or-address-already-in-use}

**Cause:** Another program uses a port that miniChRIS needs.

**Fix:** Stop the other program. miniChRIS uses ports 4180, 5005, 5672 and 8000. The `pacs` profile adds 4005, 4222, 4242, 8042 and 11111. The `hasura` profile adds 8081 and 8090.

### `error while creating mount source path '…': permission denied` {#error-while-creating-mount-source-path-permission-denied}

**Cause:** Docker cannot read the directory you cloned into. This happens in home directories on a network drive (NFS): Docker runs as `root`, and the file server does not let another computer's `root` in.

**Fix:** Clone the repository onto a local disk of this computer, and start it from there.

### `pull access denied` or `denied` for `ghcr.io/fnndsc/minichris-porter` {#pull-access-denied-or-denied-for-ghcr-io-fnndsc-minichris-porter}

**Cause:** The image of the web interface could not be downloaded. Compose then builds it on your computer, which takes a minute or two.

**Fix:** None is needed, if the build that follows succeeds.

## Using the web interface {#using-the-web-interface}

### The PACS tile says `NO ANSWER` {#the-pacs-tile-says-no-answer}

**Cause:** The PACS services are optional and are not running.

**Fix:** [Start them](./how-to.md#use-the-pacs-services), if you want them. Everything else works without.

### `No such file or directory` for a file that is on your computer {#no-such-file-or-directory-for-a-file-that-is-on-your-computer}

**Cause:** The `ARGUS` console shows _ChRIS_ storage, not your computer's files.

**Fix:** Upload the file first. The [tutorial](./tutorial.md) shows how.

### There is no **UPLOAD** button {#there-is-no-upload-button}

**Cause:** The buttons for the listing are in a drawer, which is closed at first.

**Fix:** Press **FILES**, and then click the narrow bright bar at the right edge of the listing.

### `chell` says `Invalid token` {#chell-says-invalid-token}

**Cause:** `chell` remembers a login from a miniChRIS that you have since deleted with `./unmake.sh`.

**Fix:** Log in again with the full command, `chell chris@http://localhost:8000/api/v1/`.

### The page does not open from another computer {#the-page-does-not-open-from-another-computer}

**Cause:** The web interface accepts connections only from the computer it runs on.

**Fix:** [Forward the port over SSH](./how-to.md#reach-it-from-another-computer).

## Running plugins {#running-plugins}

### A plugin stays at `scheduled` or `started` {#a-plugin-stays-at-scheduled-or-started}

**Cause:** The first run of a plugin downloads its image, which can take minutes. If it lasts longer, `pfcon` may be unable to start the container.

**Fix:** Look for errors with `docker compose logs worker pfcon`.

### A rebuilt plugin still has its old parameters {#a-rebuilt-plugin-still-has-its-old-parameters}

**Cause:** _ChRIS_ stores a plugin's description when it is registered, and does not read it again for the same version.

**Fix:** Give the image a new version, change the line in `chrisomatic.yml`, and run `./minichris.sh`.

## Starting over {#starting-over}

`./unmake.sh` followed by `./minichris.sh` gives you a new, empty miniChRIS. **It deletes all data in the old one.**
