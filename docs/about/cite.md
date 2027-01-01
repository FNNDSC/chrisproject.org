---
title: Cite ChRIS
description: How to cite ChRIS and its plugins in a paper.
---

# Cite _ChRIS_

If _ChRIS_ helped with your work, please say so. It helps the project to continue.

## The platform

For _ChRIS_ in clinical use, cite:

> Tsai A, Samal S, Lamonica P, Morris N, McNeil J, Pienaar R. Clinical deployment and prospective validation of an AI model for limb-length discrepancy measurements using an open-source platform. *European Radiology*. 2025. doi:10.1007/s00330-025-12022-0

```bibtex
@article{tsai2025chris,
  author  = {Tsai, Andy and Samal, Sandip and Lamonica, Paul and Morris, Nicole and McNeil, John and Pienaar, Rudolph},
  title   = {Clinical deployment and prospective validation of an {AI} model for limb-length discrepancy measurements using an open-source platform},
  journal = {European Radiology},
  year    = {2025},
  doi     = {10.1007/s00330-025-12022-0}
}
```

:::info[Draft: needs an answer]

Is there an earlier paper about the _ChRIS_ platform itself that people should cite as well?

:::

## The plugins

**Cite the program inside the plugin too.** If you ran `pl-freesurfer`, cite FreeSurfer. Its authors did that work. The plugin's page on GitHub links to the original program.

## In your methods section

Give the version of _ChRIS_, and the name and version of each plugin with the settings you changed. The analysis has all of these. For example:

> Images were converted from DICOM to NIfTI with pl-dcm2niix 2.0.0 (setting `-z y`) and processed with pl-freesurfer 1.1.0 (FreeSurfer 8.2.0), both run on ChRIS 6.12.0.
