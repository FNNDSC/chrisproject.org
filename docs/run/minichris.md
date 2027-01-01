---
title: "On a laptop: miniChRIS"
description: Start a complete ChRIS on your own computer with one command, using Docker or Podman. For trying ChRIS, demonstrations and testing plugins.
---

# On a laptop: miniChRIS

miniChRIS is a complete _ChRIS_ on one computer: the server, the web interface and a few small plugins. One command starts it.

**You need:** [Docker](https://docs.docker.com/get-started/get-docker/) with Compose 2.6 or later, and [git](https://git-scm.com/downloads). Podman works in place of Docker: see [Use Podman](https://github.com/FNNDSC/miniChRIS-docker/blob/master/docs/how-to.adoc#use-podman).

:::warning

miniChRIS is for trying and testing. Its passwords are public. Do not put patient data in it.

:::

## Start it

```shell
git clone https://github.com/FNNDSC/miniChRIS-docker.git
cd miniChRIS-docker
./minichris.sh
```

The first time, it downloads several large files. When it is ready it says so:

```
miniChRIS is ready: open http://localhost:4180 and log in as chris, password chris1234
```

Open that address. You are now in [ARGUS](../use/argus.mdx), and every page under [Use ChRIS](../use/index.md) applies.

## Stop it

To stop it and keep your files:

```shell
docker compose --profile '*' stop
```

`./minichris.sh` starts it again.

To remove it **with everything you put in it**:

```shell
./unmake.sh
```

## Go further

The miniChRIS documentation has more:

- [Tutorial](https://github.com/FNNDSC/miniChRIS-docker/blob/master/docs/tutorial.adoc): run a plugin, and then add one of your own
- [Add plugins](https://github.com/FNNDSC/miniChRIS-docker/blob/master/docs/how-to.adoc#add-plugins)
- [Start a practice PACS](https://github.com/FNNDSC/miniChRIS-docker/blob/master/docs/how-to.adoc#use-the-pacs-services)
- [Reach it from another computer](https://github.com/FNNDSC/miniChRIS-docker/blob/master/docs/how-to.adoc#reach-it-from-another-computer)
- [Troubleshooting](https://github.com/FNNDSC/miniChRIS-docker/blob/master/docs/troubleshooting.adoc)
