---
title: chell, in a terminal
description: chell is the command line of ChRIS. Install it, sign in, and work with your files and analyses from a terminal or a script.
---

# chell, in a terminal

`chell` is the command line of _ChRIS_. It is the same console that ARGUS shows in the browser, on your own computer. Use it to send large folders, to write scripts, or because you like terminals.

## Install

You need [Node.js](https://nodejs.org) 20.12 or later.

```shell
npm install -g @fnndsc/chell
```

## Sign in

To the public _ChRIS_, through its sign-in page:

```shell
chell auth login --door https://porter.chrisproject.org
```

`chell` prints a short code. Open the page it names in a browser, sign in there and confirm the code. After that, `chell` alone is enough.

To a _ChRIS_ that you reach directly, such as [miniChRIS](../run/minichris.md):

```shell
chell chris@http://localhost:8000/api/v1/
```

## Look around

`chell` shows _ChRIS_ as folders:

| Folder | What is in it |
|---|---|
| `~` | Your home folder |
| `~/uploads` | What you uploaded |
| `~/feeds` | Your analyses and their results |
| `/bin` | The plugins you can run |
| `/proc/jobs` | Every run, with its state and its log |
| `/SHARED`, `/PUBLIC` | What others shared with you, and with everybody |
| `/net/pacs` | Your PACS searches |

`ls`, `cd`, `cat`, `cp`, `mv`, `rm`, `mkdir` and `grep` work as they do on Linux or a Mac. Type `help` for everything else.

## Move files

Only two commands touch the files on your computer:

```shell
upload ./brain01 ~/uploads/               # from your computer to ChRIS
download ~/feeds/feed_1 ./results         # from ChRIS to your computer
```

Every other path is in _ChRIS_. `rm` deletes files in _ChRIS_, and never on your computer.

## In a script

```shell
chell -c "ls ~/uploads"
```

`-c` runs one line and leaves. Put several commands in one line with `;`, and add `-e` to stop at the first error.

The full reference is in the [mise repository](https://github.com/HARBOR-Medical-AI/mise/blob/main/packages/chell/docs/commands.adoc).
