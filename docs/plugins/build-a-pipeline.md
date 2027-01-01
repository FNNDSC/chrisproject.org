---
title: Build a pipeline
description: Join ChRIS plugins into a pipeline with a short YAML file, and add it to a ChRIS server.
---

# Build a pipeline

A pipeline is a list of plugins and a statement of which one follows which. You write it in a small text file.

Work it out by hand first. [Run the plugins](../use/run-a-plugin.mdx) one after the other on a sample scan until the result is right. Then write down what you did.

## Write the file

This pipeline converts a DICOM scan to NIfTI and then runs FreeSurfer on it:

```yaml title="dicom-to-freesurfer.yml"
name: DICOM to FreeSurfer
authors: Your Name <you@example.org>
category: MRI
description: Converts a DICOM scan to NIfTI and runs FreeSurfer on it
locked: false
plugin_tree:
  - title: convert
    plugin: pl-dcm2niix v2.0.0
    previous: ~
    plugin_parameter_defaults:
      z: y
  - title: freesurfer
    plugin: pl-freesurfer v1.1.0
    previous: convert
```

- `title` is your name for the step. Each one must be different.
- `plugin` is the plugin and its version. Always give the version, so that the pipeline does the same next year.
- `previous` is the step whose output this one reads. The first step has `~`, which means none. Two steps may have the same `previous`; the pipeline then branches.
- `plugin_parameter_defaults` are the settings that differ from the plugin's own. If a plugin has a setting with no default, you must give it here.
- `locked: false` lets other people change the settings when they run it.

:::info[Draft: not yet run]

This example follows the format of the pipelines in the public index. It still has to be loaded into a _ChRIS_ and run.

:::

## Add it to a _ChRIS_

Every plugin in the file must be on that _ChRIS_ already. Then send the file:

```shell
curl -u you https://cube.example.org/api/v1/pipelines/sourcefiles/ \
    -H 'Accept: application/json' \
    -F fname=@dicom-to-freesurfer.yml \
    -F type=yaml
```

## Try it

```shell
pipeline list FreeSurfer
pipeline diagram "DICOM to FreeSurfer"
cd ~/feeds/feed_1/pl-dircopy_1
pipeline run "DICOM to FreeSurfer"
```

The folder is the step of an analysis that holds your DICOM files. See [Use a pipeline](../use/pipelines.md#run-it).

For more examples, see the [pipelines in the public index](https://github.com/FNNDSC/chris-plugins/tree/main/pipelines). To share yours, open a pull request there.
