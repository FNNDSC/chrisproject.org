---
title: Troubleshooting
description: What to do when you cannot sign in to ChRIS, an upload stops, a plugin fails or a result is missing.
---

# Troubleshooting

## I cannot sign in

- Check the address. The public _ChRIS_ is at https://porter.chrisproject.org. Older addresses that begin with `app.` no longer work.
- Accounts belong to one server. An account for the public _ChRIS_ does not work at your institution, or the other way around.
- If you forgot your password, [write to the team](../about/help.md). You cannot reset it yourself.

## My plugin failed {#failed}

Read what the program printed. Open the analysis, choose the step that failed and open its log. Or, in the console:

```shell
cat /proc/jobs/feed_1/pl-dcm2niix_2/log
```

The reason is usually in the last lines. Common ones:

| The log says | What it usually means |
|---|---|
| no files found, nothing to do | The plugin was run in the wrong folder, or the files are of a type it does not read |
| `Killed`, or nothing at all | It ran out of memory. Ask an administrator to [give the plugin more memory](../admin/plugins.mdx#limits), or use a larger server. |
| unrecognized arguments | A setting is misspelled. Check with `--parameters`. |
| `ImportError`, `Traceback` | A fault in the plugin. Report it on the plugin's GitHub page. |

Only the first failed step matters. Steps after it are cancelled because their input never came.

## My plugin does not start

It may be in line behind other work. On the public _ChRIS_, two processors serve everyone. A plugin that asks for more memory than the server has cannot run there. FreeSurfer asks for 32 GB, and the public server has 8.

## I do not see my plugin

`ls /bin` shows the plugins on your server. If the one you want is in the [catalog](./catalog.md) and not in that list, an administrator has to [add it](../plugins/register/index.md).

## It finished, and there are no results

Look in the `data` folder of the last step, and not in the folder above it. If `data` is empty, the program ended without finding anything to do. Its log says why.

## My upload stopped

Keep the browser page open until the last file has arrived. For many files, use [chell](./chell.md), which sends several at a time. If an upload stopped, compare the number of files with `ls -1 | wc -l`, and upload again what is missing.

## The image does not open

ARGUS opens DICOM, NIfTI (`.nii`, `.nii.gz`) and MGZ files. A DICOM file whose name has no ending may not be recognized; open its folder instead with `image .`.

## Still stuck

[Get help](../about/help.md). Say which server you use, the number of the analysis and the last lines of the log. Leave out anything that points to a patient.
