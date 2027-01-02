---
title: Share an analysis
description: How to let a colleague, a group or everybody see an analysis in ChRIS, and how to stop sharing it.
---

# Share an analysis

An analysis is private until you share it. You share the whole analysis, with all its steps.

In the console, with the number of your analysis in place of `12`:

| Type | To |
|---|---|
| `setfacl feed_12` | share it, and be asked with whom |
| `setfacl -m u:maria:r feed_12` | share it with the user `maria` |
| `setfacl -m g:lab:r feed_12` | share it with the group `lab` |
| `getfacl feed_12` | see who can read it |
| `setfacl -x u:maria feed_12` | stop sharing it with `maria` |

The other person needs an account on the same _ChRIS_.

## Send a link

Go to a folder in the analysis and type `url .` to get its address. Send that to a person you have shared the analysis with. The link does not open the analysis to anyone else.

## Make it public

```shell
chmod o+r feed_12
```

Now **everybody** can see the analysis, also people who are not signed in. Before you do this, make sure that nothing in it points to a person: not the images, not the file names and not the title. `chmod o-r feed_12` makes it private again. It cannot take back copies that somebody already made.
