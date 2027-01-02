---
title: Glossary
description: The words used in ChRIS, explained in plain English.
---

# Glossary

### ARGUS

The web interface of _ChRIS_. See [A tour of ARGUS](./use/argus.mdx).

### Analysis

See [feed](#feed).

### chell

The command line of _ChRIS_. See [chell](./use/chell.md).

### Compute resource

A computer, or a group of them, where _ChRIS_ runs plugins. One _ChRIS_ can have several.

### Container

A program packed together with everything it needs, so that it runs the same way everywhere. The package is called a *container image*.

### CUBE {#CUBE}

The _ChRIS_ server. It keeps the files, the accounts and the record of every analysis. The name is short for "_ChRIS_ Ultron Back End". You meet it in web addresses such as `cube.chrisproject.org`.

### De-identification

Removing what could point to a person. See the [tutorial](./tutorials/deidentify.md).

### DICOM

The file format that medical scanners write. A scan is often hundreds of files, one for each slice. Each file also carries details about the patient.

### Feed

One analysis, from the first images to the last result. It is a tree of steps, where each step is one run of a plugin. ARGUS calls it an *analysis*.

### NIfTI

A file format for research images. One file holds a whole scan. The names end in `.nii` or `.nii.gz`.

### PACS

The archive where a hospital keeps its medical images. The letters stand for *picture archiving and communication system*. See [Images from a PACS](./use/pacs.mdx).

### pfcon

The service that runs plugins on a compute resource, when the _ChRIS_ server asks it to. See [How a plugin runs](./about/architecture.mdx#plugins).

### Pipeline

Several plugins joined together and saved under a name. See [Use a pipeline](./use/pipelines.md).

### Plugin

A program that _ChRIS_ can run. See [Run a plugin](./use/run-a-plugin.mdx).

### Plugin instance {#plugin-instance}

One run of a plugin: one step in a feed. Also called a *job*.

### porter

The sign-in page of _ChRIS_, and the service behind it.

### Study and series

One visit to the scanner is a *study*. A study has one or more *series*. Each series is one set of pictures, made with one setting of the scanner.

### Superuser

An administrator of a _ChRIS_. A superuser can add people and plugins.
