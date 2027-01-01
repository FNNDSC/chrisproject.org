---
title: "Upgrade the Helm chart"
sidebar_label: "Upgrade"
description: "What to change in your settings when you move to a newer version of the ChRIS Helm chart."
custom_edit_url: https://github.com/HARBOR-Medical-AI/charts/blob/master/charts/chris/README.md
mdx:
  format: md
---

<!-- Written by scripts/import-docs.mjs from https://github.com/HARBOR-Medical-AI/charts/blob/master/charts/chris/README.md. Do not edit it here. -->

# Upgrade the Helm chart

## Upgrading from 1.2.x

1.3.0 moves to pfcon 7.0.0 (the pfcon chart 4.0.0) and Orthanc 1.12.9 (the orthanc chart 4.1.0), and makes `pfdcm.enabled` with `orthanc.enabled` work as installed.

- pfcon 6.0.7 wrote each job's environment to its log, a user's CUBE token among it. Logs kept from before the upgrade still hold them.
- pfcon runs its copy, upload and delete jobs with resources of their own, and asks a whole core for each. `OP_JOB_CPU_LIMIT` (millicores) under `pfcon.pfcon.extraEnv` lowers it.
- A `pfcon.pfcon.extraEnv.GUNICORN_CMD_ARGS` of your own should gain `--no-control-socket` and lose `--timeout`, which has another meaning with pfcon's ASGI worker.
- PFDCM names this release's Orthanc after `orthanc.config.DicomAet`, `ORTHANC` unless set, and reaches it at the Service the orthanc chart makes. Remove `orthanc.config.dicomAet` and an `orthanc.fullnameOverride` set only to work around the old address.
- oxidicom registers its series through the queue `pfdcm.listener.config.queueName`, `pacs` unless set. Remove an `OXIDICOM_QUEUE_NAME` from `pfdcm.listener.env`: a variable named twice is refused by Helm 4.
- The Route of `pfdcm.route.enabled` is `<release>-chris-pfdcm`; the second one, `<release>-pfdcm`, which led nowhere, is gone.
- CUBE's pods restart when `cube.config` changes, and PFDCM's when its PACS change. A changed value under `cube.secrets` still needs a `kubectl rollout restart`.

## Upgrading from 1.1.x

1.2.0 moves to CUBE 6.12.0 and pfcon 6.0.7 (the pfcon chart 3.0.0). The pair goes together: pfcon 6 renamed its jobs API, which CUBE 6.11 still calls, and CUBE 6.12 calls the new one.

- `cube.workerMains.command` consumed `main1,main2`, queues CUBE 6.12 no longer has. A values file that sets it must name `submit,status`; the other queues have workers of their own.
- CUBE needs `CACHE_URL`; the chart runs a cache unless `cache.enabled=false`.
- Download tokens are signed with HS512 from CUBE 6.12, so a link made before the upgrade (10 minutes long) stops working at it. Nothing else is asked of the upgrade: the key is derived from the same `DJANGO_SECRET_KEY`.

## Upgrading from 1.0.x

1.1.0 replaces pfcon 5.2.3 and pman 6.1.0 with pfcon 5.3.1, which merged pman.
There is no `pfcon.pman` any more; the chart refuses an install that still sets it. Move:

| 1.0.x | 1.1.0 |
|-------|-------|
| `pfcon.pman.extraEnv.NODE_SELECTOR` (`key=value`) | `pfcon.jobs.nodeSelector` (a map) |
| `pfcon.pman.extraEnv.JOB_LABELS` | `pfcon.jobs.labels` (a map) |
| `pfcon.pman.extraEnv.REMOVE_JOBS` | `pfcon.jobs.removeJobs` |
| `pfcon.pman.extraEnv.ENABLE_HOME_WORKAROUND` | `pfcon.jobs.enableHomeWorkaround` |
| `pfcon.pman.extraEnv.CONTAINER_USER` | `pfcon.jobs.containerUser` |
| `pfcon.pman.setSecurityContext` | `pfcon.jobs.setSecurityContext` |
| `pfcon.pman.image`, `.resources`, `.secretKey`, `.podman`, `.containerPort`, `.hostPort`, `.securityContext` | removed |
| `pfcon.pman.extraEnv.IGNORE_LIMITS` | removed (pfcon ignores it on Kubernetes) |
