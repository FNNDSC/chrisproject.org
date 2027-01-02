---
unlisted: true
---

# Web Analytics (Ackee)

:::warning[Archived on 1 January 2027]

This page is kept for reference and is not maintained. These were notes for the people who ran the project's servers on the New England Research Cloud, which the project no longer uses.

:::

[Ackee](https://ackee.electerious.com/) is a privacy-friendly Google Analytics alternative.
We have an instance deployed on the NERC at https://ackee.chrisproject.org

The username is "fnndsc". The password can be obtained from
https://console.apps.shift.nerc.mghpcc.org/k8s/ns/hosting-of-medical-image-analysis-platform-dcb83b/secrets/ackee-password

The configuration is found here --> https://github.com/FNNDSC/NERC/tree/master/ackee

## How to Add Analytics to a Website

1. Create a new domain here --> https://ackee.chrisproject.org/#/settings
2. Add the "Embed code" to the HTML of the website
3. Add the website's domain to `ackee.corsHeaders` in the [Helm release's `values.yaml`](https://github.com/FNNDSC/NERC/blob/master/ackee/values.yaml), then run `./apply.sh`
