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

## Before you start

A pipeline starts from a step of an analysis, so you need an analysis first. If your images are only uploaded so far, [run any plugin on them](./run-a-plugin.mdx#buttons), or type this in the console:

```shell
feed create ~/uploads/brain01
```

## Run it with buttons {#buttons}

1. Press **RUNS**, and **OPEN** the analysis.
2. Click the step you want to start from. To start from your original images, choose the first step, `pl-dircopy`.
3. In the box that appears, press **PROCESS**. The **CATALOGUE** opens.
4. Click the pipeline. Its type is `pipeline`, and it has a number at the end of its name.
5. Press **RUN**.

![ARGUS with the first step of an analysis selected on the left, and a pipeline selected in the catalogue on the right](/img/argus/process-pipeline.png)

To look inside the pipeline first, click the round gear in front of its name. You see its steps as a small graph. Double-click a step to see its settings and change them. Then press **CLOSE**, click the pipeline again and press **RUN**.

When it has finished, a button with the number of the analysis, such as **FEED 1**, appears above the catalogue. It opens the analysis with its new steps.

## Run it by typing {#typing}

Go to the step you want to start from, and run the pipeline by its name:

```shell
cd ~/feeds/feed_1/pl-dircopy_1
pipeline run PHI_detection
```

Put quotes around a name that has spaces. To change a setting of one step, write the step and the setting, joined by a dot:

```shell
pipeline run PHI_detection --segmentation.threshold 0.5
```

## Afterwards

The steps appear in the analysis like any others. You can [follow them](./run-a-plugin.mdx#follow-a-run), look at each result and run more plugins on any of them.

To make one of your own, see [Build a pipeline](../plugins/build-a-pipeline.md).
