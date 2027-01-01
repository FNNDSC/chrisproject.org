---
title: Use a pipeline
description: A pipeline runs several ChRIS plugins as one step. How to find one, look inside it and run it.
---

# Use a pipeline

A pipeline is a chain of plugins saved under a name. You run it once, and each plugin starts when the one before it has finished.

## Find one

```shell
pipeline list                     # every pipeline on this server
pipeline list anonymization       # those with this word in the name
```

If the list is empty, nobody has added pipelines to your server. Ready-made ones are in the [public index](https://github.com/FNNDSC/chris-plugins/tree/main/pipelines), and an administrator can add them.

## Look inside before you run it

```shell
pipeline info PHI_detection
pipeline diagram PHI_detection
```

`info` describes it, and `diagram` draws its steps.

## Run it

A pipeline runs on a step of an analysis. If your images are only uploaded so far, make an analysis of them first:

```shell
feed create ~/uploads/brain01
```

Then go to the step you want to start from, and run the pipeline by its name:

```shell
cd ~/feeds/feed_1/pl-dircopy_1
pipeline run PHI_detection
```

Put quotes around a name that has spaces. To change a setting of one step, write the step and the setting, joined by a dot:

```shell
pipeline run PHI_detection --segmentation.threshold 0.5
```

The steps appear in the analysis like any others. You can [follow them](./run-a-plugin.mdx#follow-a-run), look at each result and run more plugins on any of them.

To make one of your own, see [Build a pipeline](../plugins/build-a-pipeline.md).
