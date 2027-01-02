---
title: Convert DICOM to NIfTI
description: A first ChRIS tutorial. Upload an open brain MRI, convert it from DICOM to NIfTI with one plugin, look at it and download it.
---

# Convert DICOM to NIfTI

Scanners write DICOM: often hundreds of files, one for each slice. Most research programs want NIfTI, which is one file for the whole scan. In this tutorial you convert one to the other.

**You need:** access to a [_ChRIS_](../start/get-access.mdx). **Time:** about ten minutes, most of it uploading.

## 1. Get the scan

Open [SAG-anon](https://github.com/FNNDSC/SAG-anon). Press **Code**, then **Download ZIP**, and unpack the file. You now have a folder with 192 files that end in `.dcm`. They are the slices of one brain MRI of a healthy three-year-old. The scan is anonymous and open.

## 2. Upload it

1. Sign in, and press **uploads** in the **FILES** tile.
2. In the console, make a folder and go into it:

   ```shell
   mkdir ~/uploads/brain01
   cd ~/uploads/brain01
   ```

3. Click the narrow bright bar at the right edge of the listing, press **UPLOAD**, and choose all the `.dcm` files.

In a terminal with [chell](../use/chell.md), this does the same:

```shell
mkdir ~/uploads/brain01
upload ./SAG-anon-master/*.dcm ~/uploads/brain01/
cd ~/uploads/brain01
```

Check that all of them arrived:

```shell
ls -1 | wc -l
```

The answer should be 192. (The option is the number one: one file on each line.)

## 3. Look at it first

```shell
image .
```

The dot means "this folder". The scan opens as a stack of slices that you can scroll through.

## 4. Convert it

```shell
pl-dcm2niix -z y -- feed_title="Brain 01"
```

You can also [do this with buttons](../use/run-a-plugin.mdx#buttons).

`pl-dcm2niix` is the converter. `-z y` makes the result a compressed file, which is smaller. The last part gives the analysis a title.

The conversion takes a few seconds. Starting it and storing the result take longer, so allow a minute or two. The console then shows two finished steps: `pl-dircopy`, which brought the scan in, and `pl-dcm2niix`.

## 5. Open the result

Press **ANALYSES** on the dashboard, open **Brain 01**, and choose the `pl-dcm2niix` step. It made two files:

| File | What it is |
|---|---|
| `SAG_MPRAGE_220_FOV_20130308074224_5.nii.gz` | The scan, as one 3D image of 256 × 256 × 192 points |
| `SAG_MPRAGE_220_FOV_20130308074224_5.json` | The scanner settings, as text |

Double-click the `.nii.gz` file to open it.

## 6. Download it

Press **DOWNLOAD** in the open file. Most imaging programs can read it.

## What you did

You ran a program without installing it. The analysis now holds the scan you started with, the converter and its exact version, the setting `-z y`, and the result. If someone asks how the file was made, [share the analysis](../use/share.md).

**Next:** [Remove patient details from a scan](./deidentify.md).
