---
title: What chell can do
description: Which administration tasks work in chell and ARGUS today, which do not yet, and what to use for those.
---

# What chell can do, and what it cannot do yet

_ChRIS_ is to be administered from [chell](../use/chell.md). Whatever works in `chell` also works in the console of [ARGUS](../use/argus.mdx). The administration page at `/chris-admin/` came first, and `chell` is meant to replace it.

It has not replaced it yet. You still need the administration page, above all for users. The lists below were checked with `chell` 5.21.5 on _ChRIS_ 6.12.0, on 2 January 2027.

## Works today {#works}

| Task | Command |
|---|---|
| [Add a plugin](./plugins.mdx#add) | `sudo plugin add` |
| [Add many plugins](./plugins.mdx#many) | `sudo plugin sync` |
| [See the groups, and who is in them](./groups.md#members) | `group list`, `group members` |
| [Put a person in a group, or take them out](./groups.md#members) | `sudo group adduser`, `sudo group removeuser` |
| [See the compute resources](./compute.mdx) | `compute list`, `compute inspect` |

## Missing in chell {#missing-in-chell}

The _ChRIS_ server can do these through its API, but `chell` has no command for them that works.

| Task | Use this until then |
|---|---|
| [Add a user](./users.mdx#add), on a server where people can make their own accounts | The API or the administration page |
| [Set a person's password](./users.mdx#password) | The API, as `chris`, or the administration page |
| [Make a group](./groups.md#make), or delete one | The API or the administration page |
| [Change the limits of a plugin](./plugins.mdx#limits), or [where it may run](./compute.mdx#plugins) | The API or the administration page |
| [Remove a plugin](./plugins.mdx#remove) | The administration page, because it shows first what will be lost |
| [Add a pipeline](../plugins/build-a-pipeline.md), which anyone with an account may do | The API |
| [Remove a pipeline](./pipelines.md#remove) | The API |
| Delete a series of images that came from the PACS | The API, as `chris` |
| [Add a compute resource](./compute.mdx#add), or [delete one](./compute.mdx#change) | The administration page |

## Missing in the server {#missing-in-server}

The API of _ChRIS_ 6.12.0 has no way to do these. The server has to change before `chell` can offer them.

| Task | Use this until then |
|---|---|
| List all users | The administration page. `group members all_users` comes close, but leaves out anyone who is not in that group. |
| [Add a user](./users.mdx#add), on a server where people cannot make their own accounts | The administration page |
| [Switch an account off](./users.mdx#disable), or on again | The administration page |
| [Delete an account](./users.mdx#delete) | The administration page |
| [Make somebody an administrator](./users.mdx#administrator) | The administration page |
| Rename a group | The administration page |
| Cancel another person's token | The administration page |
| [Change a compute resource](./compute.mdx#change), such as its time limit or password | The administration page |
| See what a deletion will take with it, before you delete | The administration page |

A server made with [stratus](../run/stratus.md) has its own commands to add and remove users and to set a password. They run on the server, not in `chell`.

## What you see when a task is missing {#errors}

- **`sudo user`** is in the help of `chell`, but none of its commands work with _ChRIS_ 6.12.0. `sudo user add` asks for the email address and the password, and then ends with `CUBE refused POST … (HTTP 403)`. The others end with `CUBE answered the administrative request with a redirect (HTTP 302)`. Nothing has been changed.
- **A command that does not exist**, such as `sudo group add`, ends with `unknown subcommand`, after it has asked for the administrator's password.

In a script, both end with the exit code 1, the same as any other failure.

The plan is one command in `chell` for each task on this page. A command that cannot work yet is to say what is missing and what to use instead, and to end with an error code that means "not available here".
