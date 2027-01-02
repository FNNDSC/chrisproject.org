---
title: Remove patient details from a scan
description: De-identify a DICOM scan in ChRIS. Remove the patient's details from the header, check the result, and learn what a header tool cannot see.
---

# Remove patient details from a scan

A DICOM file carries more than a picture. Its header holds the patient's name, birth date and record number. Before a scan leaves the hospital for research, these have to go. In this tutorial you remove them and check the result.

**You need:** access to a [_ChRIS_](../start/get-access.mdx). **Time:** about ten minutes.

:::danger

Use the made-up scan below. **Never upload a real patient's scan to the public _ChRIS_**, not even to remove the details there. By then it has already left your hospital. Work with real scans on the _ChRIS_ at your own institution.

:::

## 1. Get the scan

Download [jane-example.zip](pathname:///samples/jane-example.zip) and unpack it. It has 48 files. The picture is a computer-made sphere, and the patient, Jane Example, does not exist.

## 2. Upload it

Make a folder and upload the 48 files into it, as in [the first tutorial](./dicom-to-nifti.md#2-upload-it):

```shell
mkdir ~/uploads/jane
cd ~/uploads/jane
```

## 3. See what the header says

```shell
dcm tags slice-001.dcm
```

Among the lines are these:

| Field | Value |
|---|---|
| PatientName | `Example^Jane` |
| PatientID | `MRN0012345` |
| PatientBirthDate | `20190412` |
| StudyDate | `20260302` |
| InstitutionName | `Sample Hospital` |

Each one could help to find a real person.

## 4. Remove them

```shell
pl-dicom_anonymize -- feed_title="Jane, without the name"
```

The plugin follows the DICOM standard's own list of fields to remove. It then reads each new file again, and fails the file if any of the old details are still there.

## 5. Check the result

Do not skip this step. Go to the `data` folder of the `pl-dicom_anonymize` step and read the header again:

```shell
dcm tags slice-001.dcm
```

| Field | Before | After |
|---|---|---|
| PatientName | `Example^Jane` | empty |
| PatientID | `MRN0012345` | empty |
| PatientBirthDate | `20190412` | `00010101` |
| StudyDate | `20260302` | `00010101` |
| InstitutionName | `Sample Hospital` | `ANONYMIZED` |

Then open `deidentification_summary.json`. It should say that 48 files were processed and that none failed.

## What this does not remove

This plugin cleans the header. It does not look at the picture:

- **Text in the picture.** Ultrasound, X-ray and scanned images can have the name printed into the pixels. [pl-dicom_pixel_redact](https://github.com/HARBOR-Medical-AI/pl-dicom_pixel_redact) looks for it and covers it.
- **The face.** A head scan can show a recognizable face. Removing it is a separate step.
- **File and folder names.** They are kept. Check that they do not contain a name or a record number.

No program finds everything. Look at the result yourself, and follow your institution's rules before you share it.

## If the plugin refuses a file

The plugin stops when it still finds an old value in the new file. This is meant to protect you. It can also happen with a scan that was made anonymous before, because that scan already contains stand-in words such as "anonymized". The SAG-anon sample is one of these. It does not need this step.

**Next:** [Measure a brain with FreeSurfer](./freesurfer.md).
