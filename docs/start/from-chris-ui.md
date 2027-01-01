---
title: Moving from ChRIS_ui
description: Where the things you knew in ChRIS_ui are in ARGUS, the current web interface for ChRIS.
---

# Moving from _ChRIS\_ui_

_ChRIS\_ui_ is the earlier web interface. Some servers still offer it. The current interface is **ARGUS**, and these pages describe ARGUS.

Both show the same _ChRIS_. Your files, your analyses and your password are the same, so there is nothing to move.

| In _ChRIS\_ui_ | In ARGUS |
|---|---|
| New and Existing Analyses | The **ANALYSES** tile on the dashboard |
| Create Analysis, then a wizard | Go to the folder with your data and [run a plugin](../use/run-a-plugin.mdx). The analysis is made for you. |
| Upload New Data | **FILES**, then the **UPLOAD** button. See [Upload images](../use/upload.md). |
| Right-click a circle, *Add a Child Node* | Go to that step's folder and run a plugin there |
| Right-click a circle, *Add a Pipeline* | Go to that step's folder and use `pipeline run`. See [Pipelines](../use/pipelines.md). |
| The PACS tab | The **PACS** tile. See [Images from a PACS](../use/pacs.mdx). |
| The package or plugin list | `ls /bin` in the console, or [Plugins by purpose](../use/catalog.md) |
| Share or make public | `setfacl` and `chmod` in the console. See [Share](../use/share.md). |

The largest change is that ARGUS has a console in the page. You can press most things, and you can also type. What you type is the same as in [chell](../use/chell.md), so a line that works in one place works in the other.
