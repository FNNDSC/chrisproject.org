---
title: What you may upload
description: Never upload patient data to the public ChRIS. What counts as patient data, where open data can be found, and sample scans to practise with.
---

# What you may upload

## The public _ChRIS_: open data only

The public _ChRIS_ is a shared demonstration server. **Never upload patient data to it**, not even for a moment and not even in a private analysis.

Patient data is anything that could point to a person. In medical images it hides in three places:

- **In the header.** A DICOM file carries the name, birth date, record number, hospital and dates next to the picture.
- **In the picture.** Ultrasound and scanned images often have the name printed into the pixels.
- **In the anatomy.** A head scan shows a face, and a face can be recognized.

File and folder names count as well.

If you plan to remove these first, do it **before** you upload, on your own computer or in the _ChRIS_ at your institution. The [de-identification tutorial](../tutorials/deidentify.md) shows how, with a made-up patient.

:::info[Draft: needs an answer]

The public server needs its terms here: how long files are kept, how much space each person has, who can see what, and how to have an account deleted.

:::

## The _ChRIS_ at your institution

Your institution decides. Ask the people who run it which data it is approved for, and under which study or protocol.

## Scans to practise with {#samples}

| Scan | What it is | Terms |
|---|---|---|
| [SAG-anon](https://github.com/FNNDSC/SAG-anon) | A real brain MRI of a healthy three-year-old, anonymous, 192 DICOM files | MIT license |
| [jane-example.zip](pathname:///samples/jane-example.zip) | A computer-made sphere with a made-up patient, Jane Example, 48 DICOM files | No restrictions. There is no real person in it. |

To download SAG-anon, open its page, press **Code**, then **Download ZIP**, and unpack it.

More open data: [OpenNeuro](https://openneuro.org) has brain imaging studies, and [The Cancer Imaging Archive](https://www.cancerimagingarchive.net) has cancer imaging. Each dataset there states its own terms.
