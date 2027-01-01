---
title: Plugins by purpose
description: A guide to ChRIS plugins by what they do. Convert files, remove patient details, label a brain, run a trained model, make a report.
---

# Plugins by purpose

These are some of the plugins for _ChRIS_, sorted by what you might want to do. The [public index](https://github.com/FNNDSC/chris-plugins/tree/main/plugins) has all of them.

Not every _ChRIS_ has every plugin. `ls /bin` shows what is on yours. An administrator can [add others](../plugins/register/index.md).

**Memory** is what the plugin asks for. If your server has less, the plugin cannot run there.

## Convert files

| Plugin | What it does | Memory |
|---|---|---|
| [`pl-dcm2niix`](https://github.com/FNNDSC/pl-dcm2niix) | DICOM to NIfTI | 2 GB |
| [`pl-nii2mnc`](https://github.com/FNNDSC/pl-nii2mnc) | NIfTI to MINC | 4 GB |
| [`pl-med2img`](https://github.com/FNNDSC/pl-med2img) | DICOM or NIfTI to ordinary pictures (PNG, JPEG) | not stated |
| [`pl-mgz2imageslices`](https://github.com/FNNDSC/pl-mgz2imageslices) | FreeSurfer volumes to pictures | not stated |
| [`pl-img2dcm`](https://github.com/FNNDSC/pl-img2dcm) | A picture to DICOM | 8 GB |
| [`pl-pdf2img`](https://github.com/FNNDSC/pl-pdf2img) | PDF pages to pictures | under 1 GB |
| [`pl-ffmpeg`](https://github.com/FNNDSC/pl-ffmpeg) | Recordings to plain audio | 2 GB |

## Remove patient details

| Plugin | What it does | Memory |
|---|---|---|
| [`pl-dicom_anonymize`](https://github.com/FNNDSC/pl-dicom_anonymize) | Cleans the header of DICOM files, and checks the result | under 1 GB |
| [`pl-dicom_audit`](https://github.com/FNNDSC/pl-dicom_audit) | Reports what was changed, and looks for what was missed | under 1 GB |
| [`pl-dicom_pixel_redact`](https://github.com/FNNDSC/pl-dicom_pixel_redact) | Finds and covers text printed into the picture | 2 GB |
| [`pl-image_textremove`](https://github.com/FNNDSC/pl-image_textRemove) | Removes text from ordinary pictures | 4 GB |

## Label or measure a brain

| Plugin | What it does | Memory |
|---|---|---|
| [`pl-freesurfer`](https://github.com/FNNDSC/pl-freesurfer) | FreeSurfer 8.2: labels a brain and measures it | 32 GB |
| [`pl-fastsurfer_inference`](https://github.com/FNNDSC/pl-fastsurfer_inference) | FastSurfer: a faster program for brain labels | 16 GB |
| [`pl-civet`](https://github.com/FNNDSC/pl-civet) | CIVET: volumes and the thickness of the cortex | 4 GB |
| [`pl-malpem`](https://github.com/FNNDSC/pl-malpem) | MALPEM: brain extraction and labels | 12 GB |

## Work with fetal MRI

| Plugin | What it does | Memory |
|---|---|---|
| [`pl-fetal-brain-mask`](https://github.com/FNNDSC/pl-fetal-brain-mask) | Finds the brain in a fetal scan | not stated |
| [`pl-emerald`](https://github.com/FNNDSC/pl-emerald) | Finds the brain in a fetal scan, with another model | 6 GB |
| [`pl-fetal-brain-assessment`](https://github.com/FNNDSC/pl-fetal-brain-assessment) | Crops fetal scans and scores their quality | 8 GB |
| [`pl-NeSVoR-reconstruct`](https://github.com/FNNDSC/pl-NeSVoR) | Builds one 3D volume from several fetal scans | 12 GB |

## Run a trained model

| Plugin | What it does | Memory |
|---|---|---|
| [`pl-lld_inference`](https://github.com/FNNDSC/pl-lld_inference) | Finds the landmarks for measuring leg length | 8 GB |
| [`pl-covidnet`](https://github.com/FNNDSC/pl-covidnet) | COVID-Net on a chest X-ray | 1 GB |
| [`pl-monai_spleenseg`](https://github.com/FNNDSC/pl-monai_spleenseg) | Labels the spleen in a CT scan | 24 GB |
| [`pl-whisper`](https://github.com/FNNDSC/pl-whisper) | Turns speech into text | 8 GB |

## Prepare images for comparison

| Plugin | What it does | Memory |
|---|---|---|
| [`pl-n4biasfieldcorrection`](https://github.com/FNNDSC/pl-N4BiasFieldCorrection) | Evens out brightness across an MRI | 8 GB |
| [`pl-images-register`](https://github.com/FNNDSC/pl-images-register) | Lines up several images | under 1 GB |
| [`pl-zerobg`](https://github.com/FNNDSC/pl-zerobg) | Sets the background to zero | 4 GB |

## Make a report

| Plugin | What it does | Memory |
|---|---|---|
| [`pl-freesurfer_simplereport`](https://github.com/FNNDSC/pl-freesurfer_simplereport) | Tables from a FreeSurfer result | 8 GB |
| [`pl-dicom_info`](https://github.com/FNNDSC/pl-dicom_info) | Tables and reports from DICOM headers | 2 GB |
| [`pl-surfigures`](https://github.com/FNNDSC/pl-surfigures) | Pictures of brain surfaces | under 1 GB |
| [`pl-tablify`](https://github.com/FNNDSC/pl-tablify) | An interactive table from data files | under 1 GB |

## Send to a PACS

| Plugin | What it does | Memory |
|---|---|---|
| [`pl-dicom_dirsend`](https://github.com/FNNDSC/pl-dicom_dirSend) | Sends DICOM files to a PACS | under 1 GB |
| [`pl-orthanc_push`](https://github.com/FNNDSC/pl-orthanc_push) | Sends DICOM files to an Orthanc server | 2 GB |

## Train across several sites

| Plugin | What it does | Memory |
|---|---|---|
| [`pl-superlink`](https://github.com/FNNDSC/pl-superlink) | The coordinator of a federated training run | 8 GB |
| [`pl-supernode`](https://github.com/FNNDSC/pl-supernode) | One site that takes part in it | 4 GB |

## Is a plugin right for my work?

Being in this list does not mean that a plugin was tested for your kind of scan. Before you rely on one:

- read its page on GitHub, and the paper behind the program if there is one
- try it on a scan where you know the answer
- see what ages and what kinds of scan it was made for

If nothing fits, you can [make a plugin](../plugins/index.mdx).
