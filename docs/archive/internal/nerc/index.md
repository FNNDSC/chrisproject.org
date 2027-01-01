---
unlisted: true
---

# NERC

:::warning[Archived on 1 January 2027]

This page is kept for reference and is not maintained. These were notes for the people who ran the project's servers on the New England Research Cloud, which the project no longer uses.

:::

The [New England Research Cloud](https://nerc.mghpcc.org/) (NERC) is a regional public cloud.
We pay for it.

## Quick Links

| Platform                | URL                                                                     |
|-------------------------|-------------------------------------------------------------------------|
| OpenShift               | https://console.apps.shift.nerc.mghpcc.org/                             |
| OpenStack               | https://stack.nerc.mghpcc.org/                                          |
| List of OpenShift Nodes | https://github.com/OCP-on-NERC/docs/blob/main/architecture/hardware.csv |

## FIGlet

```shell
# using cURL
curl 'https://figlet.chrisproject.org/?message=YOUR+TEXT'

# using xhs
xhs figlet.chrisproject.org message=='YOUR TEXT'
```
