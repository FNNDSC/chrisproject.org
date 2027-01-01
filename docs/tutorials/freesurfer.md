---
title: Measure a brain with FreeSurfer
description: Run FreeSurfer on a brain MRI in your own ChRIS. What computer you need, how long it takes, and where to find the measurements.
---

# Measure a brain with FreeSurfer

[FreeSurfer](https://surfer.nmr.mgh.harvard.edu) labels the parts of a brain in an MRI and measures them. It is widely used in research, and it is large and slow. In this tutorial you run it on one scan.

**You need:** a _ChRIS_ on a computer with room for it. The plugin asks for 32 GB of memory. The public _ChRIS_ is too small. **Time:** a few minutes of your work, and then several hours of waiting.

:::info[Draft: not yet run from start to finish]

The steps below come from the plugin's own documentation. They still have to be tried on a real server, and the running time measured.

:::

## 1. Find a _ChRIS_ that is large enough

- **Your institution's _ChRIS_.** Ask whether `pl-freesurfer` is installed. `ls /bin` also tells you.
- **Your own computer**, if it has more than 32 GB of memory. Start [miniChRIS](../run/minichris.md) and add `pl-freesurfer` to its list of plugins. Its documentation shows [how to add a plugin](https://github.com/FNNDSC/miniChRIS-docker/blob/master/docs/how-to.adoc#add-plugins). The download is large.

If you have 16 GB and not 32, consider [FastSurfer](https://github.com/Deep-MI/FastSurfer), a faster program for the same task. Its plugin is `pl-fastsurfer_inference`.

## 2. Start from a NIfTI file

Do [the first tutorial](./dicom-to-nifti.md) on this _ChRIS_. It leaves you with a brain scan as a `.nii.gz` file.

## 3. Run FreeSurfer on it

Go to the output of the conversion, and run the plugin there:

```shell
cd ~/feeds/feed_1/pl-dircopy_1/pl-dcm2niix_2/data
pl-freesurfer
```

Your numbers will be different. Press **ANALYSES** on the dashboard to find the right folder.

With no settings, the plugin runs FreeSurfer's complete procedure, `recon-all`, on every scan in the folder. You have one scan, so it runs once.

## 4. Wait

You can close the browser. To see how far it is, read the log:

```shell
cat /proc/jobs/feed_1/pl-freesurfer_3/log
```

## 5. Find the measurements

The output has FreeSurfer's usual folders. Two are good places to begin:

| Folder | What is in it |
|---|---|
| `mri` | 3D images. `aparc+aseg.mgz` is the brain with every part labelled. Double-click it to open it. |
| `stats` | Measurements as text. `aseg.stats` has the volume of each structure, in cubic millimetres. |

## The FreeSurfer license

FreeSurfer is free, and it has its own license. The plugin includes a license key that FNNDSC registered, for research use. If you use it for anything else, [get your own key](https://surfer.nmr.mgh.harvard.edu/registration.html) and read [the license](https://surfer.nmr.mgh.harvard.edu/fswiki/FreeSurferSoftwareLicense). The [plugin's documentation](https://github.com/FNNDSC/pl-freesurfer) says where to put the key.

FreeSurfer is made for research. Do not use its numbers to diagnose or treat a patient. It was also built for adult brains, so results for small children need special care.
