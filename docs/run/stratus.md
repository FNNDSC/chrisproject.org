---
title: "In the cloud: stratus"
description: Use stratus to build a virtual machine in Oracle Cloud and install ChRIS on it, with a web address and a certificate.
---

# In the cloud: stratus

`stratus` builds a virtual machine in the cloud and installs _ChRIS_ on it. It works with Oracle Cloud. Before it builds anything that costs money, it shows the price and asks.

**You need:**

- an Oracle Cloud account, with its credentials in `~/.oci/config` on the computer where you run `stratus`
- [Node.js](https://nodejs.org) 20.12 or later
- a domain name, if other people should reach your _ChRIS_

## Start stratus

```shell
npx @fnndsc/stratus --host-control tasks
```

`--host-control tasks` lets this session build things. Without it, you can only look.

It prints an address. Open it in a browser, or connect to it from a terminal with `chell --remote`. To look around first without a cloud account, add `--fake`. That gives you a pretend cloud where nothing is real and nothing costs money.

## Build a machine and install _ChRIS_

```shell
net new my-network --cidr 10.20.0.0/16
net build my-network
vm new my-chris --net my-network --open 80,443 --vcpu 4 --memory 16 --disk 50 --data 200 --data-backup daily --os ubuntu-26.04
vm build my-chris
chris deploy my-chris --profile minimal --host cube.example.org --porter porter.example.org
```

| Line | What it does |
|---|---|
| `net new`, `net build` | Describe a private network, then build it |
| `vm new` | Describe a machine: 4 processors, 16 GB of memory, 200 GB for data, and a backup every day |
| `vm build` | Show the cost, ask, and build it |
| `chris deploy` | Install _ChRIS_ and its sign-in page under your own addresses, with certificates |

`--profile minimal` is _ChRIS_ with its web interface. `--profile complete` adds the services that talk to a PACS, and needs a larger machine.

If your domain is managed somewhere else, `stratus` tells you which records to add there, and waits until they work.

## Add people and plugins

```shell
chris user add maria --email maria@example.org --on my-chris
chris plugin sync --on my-chris
```

The second line installs plugins from the [public index](https://github.com/FNNDSC/chris-plugins). `chris status` shows what is running.

The [stratus documentation](https://github.com/HARBOR-Medical-AI/mise/blob/main/docs/stratus.adoc) has the details, and describes how `stratus` builds an OpenShift cluster.

:::info[Draft: not yet run from start to finish]

These lines follow the `stratus` documentation and the script that built the public _ChRIS_. Somebody has to try them as a new user, with a new Oracle account.

:::
