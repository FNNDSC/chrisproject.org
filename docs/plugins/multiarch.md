---
title: Images for several processors
description: How to build a ChRIS plugin image that runs on more than one kind of processor, such as Intel and ARM.
---

# Images for several processors

Servers use different kinds of processor, and an image built for one does not run on another. For a plugin from the [Python template](./create.md), follow the template's guide to [other architectures](https://github.com/FNNDSC/python-chrisapp-template/blob/main/docs/how-to.adoc#build-for-other-architectures). The notes below are for plugins that need more.

## Use Micromamba or Pixi

Many common packages, including Python packages, are cross-compiled for conda.

Example: https://github.com/FNNDSC/pl-fetal-surface-extract/blob/5a966810def2f04785bc7aafb1dbb1fe6d4dd6d5/Dockerfile

For PowerPC Power 9 (ppc64le), try out the [Open-CE](https://github.com/open-ce/open-ce) and [RocketCE](https://community.ibm.com/community/user/powerdeveloper/blogs/sebastian-lehrig/2024/02/08/rocketce) conda channels.


