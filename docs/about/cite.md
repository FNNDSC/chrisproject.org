---
title: Cite ChRIS
description: How to cite ChRIS and its plugins in a paper.
---

# Cite _ChRIS_

If _ChRIS_ helped with your work, please say so. It helps the project to continue.

## The platform

Cite this paper. It describes _ChRIS_ as it is today:

> Zhang J, Pienaar R. Bridging Science and Medicine with the ChRIS Research Integration System. *Proceedings of the 59th Hawaii International Conference on System Sciences*. 2026. [doi:10.24251/HICSS.2026.414](https://doi.org/10.24251/HICSS.2026.414)

```bibtex
@inproceedings{zhang2026chris,
  author    = {Zhang, Jennings and Pienaar, Rudolph},
  title     = {Bridging Science and Medicine with the {ChRIS} Research Integration System},
  booktitle = {Proceedings of the 59th Hawaii International Conference on System Sciences},
  year      = {2026},
  doi       = {10.24251/HICSS.2026.414}
}
```

## Clinical use

If you write about _ChRIS_ in the care of patients, cite this study as well:

> Tsai A, Samal S, Lamonica P, Morris N, McNeil J, Pienaar R. Clinical deployment and prospective validation of an AI model for limb-length discrepancy measurements using an open-source platform. *European Radiology*. 2026;36:1698-1708. Published online 24 September 2025. [doi:10.1007/s00330-025-12022-0](https://doi.org/10.1007/s00330-025-12022-0)

```bibtex
@article{tsai2026clinical,
  author  = {Tsai, Andy and Samal, Sandip and Lamonica, Paul and Morris, Nicole and McNeil, John and Pienaar, Rudolph},
  title   = {Clinical deployment and prospective validation of an {AI} model for limb-length discrepancy measurements using an open-source platform},
  journal = {European Radiology},
  volume  = {36},
  pages   = {1698--1708},
  year    = {2026},
  doi     = {10.1007/s00330-025-12022-0}
}
```

## Earlier papers

These describe earlier versions of _ChRIS_:

- Pienaar R, Turk A, Bernal-Rusiel J, Rannou N, Haehn D, Grant PE, Krieger O. CHIPS: A Service for Collecting, Organizing, Processing, and Sharing Medical Image Data in the Cloud. *Lecture Notes in Computer Science*. 2017;10494:29-35. [doi:10.1007/978-3-319-67186-4_3](https://doi.org/10.1007/978-3-319-67186-4_3). CHIPS was a name for _ChRIS_ at the time.
- Pienaar R, Rannou N, Bernal J, Hahn D, Grant PE. ChRIS: A web-based neuroimaging and informatics system for collecting, organizing, processing, visualizing and sharing of medical data. *37th Annual International Conference of the IEEE Engineering in Medicine and Biology Society*. 2015:206-209. [doi:10.1109/EMBC.2015.7318336](https://doi.org/10.1109/EMBC.2015.7318336)

## The plugins

**Cite the program inside the plugin too.** If you ran `pl-freesurfer`, cite FreeSurfer. Its authors did that work. The plugin's page on GitHub links to the original program.

## In your methods section

Give the version of _ChRIS_, and the name and version of each plugin with the settings you changed. The analysis has all of these. For example:

> Images were converted from DICOM to NIfTI with pl-dcm2niix 2.0.0 (setting `-z y`) and processed with pl-freesurfer 1.1.0 (FreeSurfer 8.2.0), both run on ChRIS 6.12.0.
