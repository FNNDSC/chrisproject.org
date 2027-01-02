---
title: Run your own ChRIS
description: Which way to run ChRIS fits you. A laptop for trying it, a cloud machine, or a Kubernetes or OpenShift cluster for a hospital.
---

# Run your own _ChRIS_

| You want to | Use | You need |
|---|---|---|
| try _ChRIS_, show it, or test a plugin | [miniChRIS](./minichris.md), with Docker or Podman | A laptop |
| run a _ChRIS_ for a group, in the cloud | [stratus](./stratus.md) | An Oracle Cloud account |
| run a _ChRIS_ on a cluster you already have | [Helm](./helm.md) | Kubernetes or OpenShift, and someone who knows it |

miniChRIS is for trying and testing. Its passwords are public, so it must not hold patient data.

When it runs, [Administer ChRIS](../admin/index.mdx) shows how to add users and plugins.

To change the source code of the _ChRIS_ server itself, see its [repository](https://github.com/FNNDSC/ChRIS_ultron_backEnd).

## Before you put patient data in it

Installing _ChRIS_ is the smaller part. Your institution will also want to know:

- Who can sign in, and who removes the account when a person leaves?
- Where are the files and the database, who can read them, and are they backed up?
- Which plugins are allowed, and who decides?
- Can a plugin reach the internet from where it runs?
- Who installs updates?

Talk to your information security team early.
