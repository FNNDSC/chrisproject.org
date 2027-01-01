---
title: GitHub Actions
description: How a ChRIS plugin is tested, built and published automatically when you push to GitHub, and which secrets the repository needs.
---

# GitHub Actions

**GitHub Actions** provides *continuous integration*, which can
automatically test, build, and publish your _ChRIS_ plugin.

<details>
<summary>What is <em>continuous integration</em>?</summary>

Continuous integration is the practice of automating development
and operations (_devops_) by testing, building, and redeploying
your code whenever you push to GitHub.

</details>

## General Background

[*DockerHub*](https://hub.docker.com/) (`docker.io`) and the [*GitHub Container Registry*](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry)
(`ghcr.io`) are container registries, which is where built container images are saved.

_ChRIS_ plugins are uploaded to a container registry, while their metadata
are uploaded to a _ChRIS_ backend. When you run a plugin on _ChRIS_,
the backend pulls the plugin image from the container registry.

## Developer's Workflow

The developer's workflow using CI looks like:

1.  Write code.
2.  `git push`
3.  `git tag -a vX.Y.Z -m "pl-example X.Y.Z" && git push origin vX.Y.Z`

After that, automatic steps build, test and publish your software.
Additionally, pull requests can be automatically tested too
(however pull requests do _not_ get published until they are merged and tagged).

## What the template sets up

The [Python template](./create.md) has a workflow in `.github/workflows/ci.yml`. It always tests your plugin and pushes the image to the GitHub registry, `ghcr.io`. That needs no setting up.

Two more steps run if the repository has the passwords for them, stored as *secrets*:

| Secrets | What they allow |
|---|---|
| `DOCKERHUB_USERNAME`, `DOCKERHUB_PASSWORD` | Push the image to Docker Hub as well. Use an access token as the password. |
| `CHRISPROJECT_USERNAME`, `CHRISPROJECT_PASSWORD` | Register each released version with the public _ChRIS_. The account must be an administrator there. |

If a secret is missing, its step is skipped and the rest still works. Repositories in the [FNNDSC organization](https://github.com/FNNDSC) have all four already.

To store them, run `ci_setup` in your plugin's folder. It asks for each one and sends it only to GitHub. The [template's how-to](https://github.com/FNNDSC/python-chrisapp-template/blob/main/docs/how-to.adoc#store-the-secrets) has the details.

## Use _ChRIS_ itself in a test

[miniChRIS](../run/minichris.md) can run inside GitHub Actions, so you can test your plugin in a real _ChRIS_:

```yaml
- run: docker build -t localhost/me/pl-hello:0.0.1 .
- uses: FNNDSC/miniChRIS-docker@master
  with:
    plugins: |
      localhost/me/pl-hello:0.0.1
```
