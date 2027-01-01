---
title: See and download results
description: Where ChRIS keeps the output of an analysis, how to look at images in the browser and how to download files.
---

# See and download results

## Where they are

Each step keeps its output in a folder of its own, inside the folder of the step before it:

```
~/feeds/feed_1/
└── pl-dircopy_1/
    ├── data/                  the images you started with
    └── pl-dcm2niix_2/
        └── data/              what pl-dcm2niix made
```

Press **ANALYSES** on the dashboard, open the analysis and choose a step. Or go there in the console with `cd`.

## Look at an image

Double-click a file to open it. From the console:

```shell
image brain.nii.gz
```

`image` opens a DICOM series or a NIfTI or MGZ volume. When you give it a folder of DICOM files, it opens the whole series. In ARGUS you can then change the view:

| Type | To |
|---|---|
| `image layout mpr` | see three linked planes |
| `image layout 3d` | see it in 3D |
| `image layout single` | go back to one plane |
| `image slice 40` | go to slice 40 |

To read the header of a DICOM file, use `dcm tags`, followed by the file name.

The viewer is for checking your work. It is not meant for diagnosis.

## Download

**In the browser:** double-click the file and press **DOWNLOAD**.

**In a terminal**, with [chell](./chell.md), you can take a whole folder:

```shell
download ~/feeds/feed_1/pl-dircopy_1/pl-dcm2niix_2/data ./brain01-nifti
```

The first path is in _ChRIS_. The second is on your computer.

Next: [Share](./share.md).
