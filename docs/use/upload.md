---
title: Upload images
description: How to put images and other files into ChRIS, from the browser or from a terminal.
---

# Upload images

:::danger[No patient data on the public _ChRIS_]

Read [What you may upload](../start/your-data.md) first. To practise, use one of the [sample scans](../start/your-data.md#samples).

:::

Give each scan its own folder. A plugin works on a whole folder, so files that do not belong together should not share one.

## In the browser

1. On the dashboard, press **uploads** in the **FILES** tile.
2. In the console, make a folder and go into it:

   ```shell
   mkdir ~/uploads/brain01
   cd ~/uploads/brain01
   ```

3. Click the narrow bright bar at the right edge of the listing, and press **UPLOAD**.
4. Choose your files. If your scan came as a ZIP file, unpack it on your computer first.

The console says when each file has arrived, and the files appear in the listing.

## From a terminal

For a folder with many files, [chell](./chell.md) is quicker. It sends the whole folder, several files at a time:

```shell
upload ./brain01 ~/uploads/
```

The first path is on your computer. The second is in _ChRIS_.

Next: [Run a plugin](./run-a-plugin.mdx).
