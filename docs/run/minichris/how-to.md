---
title: "miniChRIS: how to"
sidebar_label: "How to"
description: "Add plugins to miniChRIS, start a practice PACS, use Podman, use it in GitHub Actions, upgrade it, and more."
custom_edit_url: https://github.com/FNNDSC/miniChRIS-docker/blob/master/docs/how-to.adoc
mdx:
  format: md
---

<!-- Written by scripts/import-docs.mjs from https://github.com/FNNDSC/miniChRIS-docker/blob/master/docs/how-to.adoc. Do not edit it here. -->

# miniChRIS: how to

Each section is one task, and you can read it on its own. Commands are typed in a terminal on your computer, in the `miniChRIS-docker` directory, unless the text says otherwise.

## Log in from a terminal {#log-in-from-a-terminal}

`chell` is the command line of _ChRIS_. The `ARGUS` console shows it in the browser, and it also runs by itself on your computer. It needs [Node.js](../../start/install-tools.mdx#node) 20.12 or later:

```shell
npm install -g @fnndsc/chell
chell chris@http://localhost:8000/api/v1/
```

It asks for the password, `chris1234`, and then shows a prompt. Type `help` for the commands, and `exit` to leave.

`chell` remembers the login, so the next time `chell` alone is enough. To forget it, type `logout`. After `./unmake.sh` the old login is no longer valid: log in again with the full command.

To run commands without a prompt, as in a script, use `-c`. The quotes keep your own shell from changing the `~`:

```shell
chell -u chris -p chris1234 -c "ls ~/uploads" http://localhost:8000/api/v1/
chell -c "upload hello.txt ~/uploads; ls ~/uploads"
```

The same works for any _ChRIS_: use its address, your user name and your password. Outside a demonstration, leave out `-p`, so that the password does not stay in your shell's history.

## Add plugins {#add-plugins}

The plugins that miniChRIS installs are listed at the end of `chrisomatic.yml`. Add a line for each one you want, lined up with the others:

```yaml
  plugins:
    - name: pl-dircopy
      version: 3.0.0
    # ...
    - pl-mri-preview                     # (1)
    - ghcr.io/fnndsc/pl-re-sub:1.1.1     # (2)
    - localhost/me/pl-hello:0.0.1        # (3)
```

1. The name of a published plugin.
2. A container image in a registry.
3. An image you built on this computer.

Then apply the change:

```shell
./minichris.sh
```

The [`chrisomatic` documentation](https://github.com/FNNDSC/chrisomatic#plugins-and-pipelines) describes every form a line can take.

If you rebuild an image, give it a new version. _ChRIS_ keeps the description of a version that is already registered.

## Use the PACS services {#use-the-pacs-services}

A PACS is the server a hospital keeps its medical images on. miniChRIS can start a small one, Orthanc, with the services that move images from it into _ChRIS_:

```shell
docker compose --profile pacs up -d
```

1. **Put images in Orthanc.** Open <http://localhost:8042>, which has no login, and upload DICOM files there. From a terminal:

   ```shell
   curl http://localhost:8042/instances -H 'Content-Type: application/dicom' --data-binary @image.dcm
   ```

2. **Look for them from ChRIS.** In the `ARGUS` console, search by patient ID:

   ```shell
   pacs query PatientID:DEMO001
   ```

   ```
   @PAT1  Demo^Synthetic (ID: DEMO001)
     @STD1  Synthetic   20260101   MR   acc ACC001
       @SER1  Noise [MR] 1 files
   ```

3. **Bring them into ChRIS.** The query ends by printing a line that starts with `pull`. Type that line. The images are then in _ChRIS_ storage, under `/SERVICES/PACS/MINICHRISORTHANC`.

To query a different PACS, describe it in `pfdcm-services/pacs.json`. That PACS must also be told to send images to this computer on port 11111, with the name (AE title) `ChRIS`.

## Use miniChRIS in GitHub Actions {#use-minichris-in-github-actions}

Add miniChRIS as a step. When the step ends, _ChRIS_ is running and the plugins are registered. When the job ends, everything is removed.

```yaml
- uses: FNNDSC/miniChRIS-docker@master
```

`@master` gives you every change as soon as it is merged. To decide yourself when to upgrade, use a commit in place of `master`.

The API is at `http://localhost:8000/api/v1/`, with the user `chris` and the password `chris1234`. The web interface is not started.

- **`plugins`**: Plugins to add to the default ones, one on each line, in any form that [Add plugins](#add-plugins) shows. An image that an earlier step built with `docker build` works too:

  ```yaml
  - run: docker build -t localhost/me/pl-hello:0.0.1 .
  - uses: FNNDSC/miniChRIS-docker@master
    with:
      plugins: |
        localhost/me/pl-hello:0.0.1
  ```

- **`services`**: The Compose services to start, separated by spaces. Without it, the default ones are started. Naming fewer is faster. The services that the named ones depend on are started too. For example, a test that needs the API but runs no plugins can use:

  ```yaml
  - uses: FNNDSC/miniChRIS-docker@master
    with:
      services: chris
  ```

## Use Podman {#use-podman}

miniChRIS uses Docker if it is installed, and Podman if it is not. On a computer that has both, ask for Podman the first time:

```shell
CONTAINER_ENGINE=podman ./minichris.sh
```

The choice is kept in the file `.env`, so later `./minichris.sh` and `./unmake.sh` use Podman too. Run `./unmake.sh` before you change to the other one: each has its own containers and data. `CONTAINER_ENGINE=docker ./minichris.sh` changes back.

Podman needs two things:

- The program `docker-compose`, version 2.6 or later. `podman compose` runs it. [Install it](../../start/install-tools.mdx#podman), or use the one that comes with Docker. `podman-compose`, a different program, is not enough.
- Its socket, through which miniChRIS starts plugins. `./minichris.sh` starts it for you on Linux. To do it yourself:

  ```shell
  systemctl --user start podman.socket
  ```

You do not need to be `root`. Wherever this documentation says `docker`, type `podman`. In GitHub Actions, set `CONTAINER_ENGINE: podman` under `env` of the job.

## Run without the web interface {#run-without-the-web-interface}

```shell
CI=true ./minichris.sh
```

This starts what GitHub Actions gets: the API, and no `ARGUS`.

## Reach it from another computer {#reach-it-from-another-computer}

The web interface accepts connections only from the computer it runs on, because it includes a terminal and its password is public. To use it from another computer, forward the port over SSH. On the computer with the browser:

```shell
ssh -L 4180:localhost:4180 you@server
```

`server` is the computer that runs miniChRIS. While this connection is open, <http://localhost:4180> in your browser reaches it.

## Stop without losing data {#stop-without-losing-data}

```shell
docker compose --profile '*' stop
```

`./minichris.sh` starts it again, with everything as you left it. `./unmake.sh` is different: it deletes the data.

## Upgrade {#upgrade}

The versions of the services are fixed in `docker-compose.yml`, so they change when you update your copy of miniChRIS. The web interface is the exception: it follows the latest release.

Upgrade by starting over. **This deletes everything in your miniChRIS**, so download any results you want to keep first:

```shell
./unmake.sh
git pull
docker compose --profile ui pull
./minichris.sh
```

To move only the web interface to the latest release, and keep your data:

```shell
docker compose pull porter
./minichris.sh
```

## Use Hasura {#use-hasura}

[Hasura](https://hasura.io) is a GraphQL server. This one is connected to `CUBE`'s database.

```shell
docker compose --profile hasura up -d
```

Its console is at <http://localhost:8090>. No tables are published at first: choose them in the console, under **Data**.

## Turn the sound on {#turn-the-sound-on}

`ARGUS` can play a sound when you press a button. In miniChRIS the sound is off at first. To hear it, press **uploads** in the **FILES** tile, click the thin bar at the very top of the page to open the header, and press **AUDIO OFF** there. Your browser remembers the choice.

## See the logs {#see-the-logs}

```shell
docker compose logs -f chris worker pfcon
```

These three have most of what matters when a plugin does not run. [Concepts](./concepts.md) says what each service does. The output of a plugin itself is in `ARGUS`, under **RUNS**.

## Test that it works {#test-that-it-works}

`test.sh` uploads a file, runs a plugin on it, and compares the result. It needs `curl` and `jq`.

```shell
./test.sh && echo works
```

To test a _ChRIS_ at another address, set `CUBE_URL`, for example `CUBE_URL=http://server:8000/api/v1`.
