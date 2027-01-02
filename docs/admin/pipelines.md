---
title: Pipelines
description: Who can add a pipeline to a ChRIS server, who can see it, and how to remove one.
---

# Pipelines

You do not have to be an administrator to add a pipeline. Anyone with an account can, and the pipeline then belongs to them. [Build a pipeline](../plugins/build-a-pipeline.md) shows the file and the command.

As an administrator, you make sure that the plugins are there. A pipeline is refused if one of its plugins, in the version it names, is not [registered](../plugins/register/index.md).

## Who can see a pipeline {#locked}

| In the file | Who can see it and run it |
|---|---|
| `locked: false` | Everyone on the server |
| `locked: true` | Only its owner and `chris` |

## Remove a pipeline {#remove}

Neither `chell` nor the administration page can remove a pipeline [yet](./chell.md#missing-in-chell). Its owner removes one with `curl`, and so can `chris`. Other administrators cannot.

Find the number of the pipeline with `pipeline list` in the console. For number 12:

```shell
curl -u chris -X DELETE https://cube.example.org/api/v1/pipelines/12/
```

The results that people made with it stay. The record that those steps were one run of this pipeline goes.

## If a plugin is removed {#broken}

When you [delete a plugin](./plugins.mdx#remove), each pipeline that uses it loses that step and all the steps after it. The pipeline stays in the list, shorter than it was or empty. Nobody is told. Before you delete a plugin, look for the pipelines that use it.
