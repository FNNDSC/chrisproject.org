---
title: Groups and access
description: How to make a group in ChRIS, add people to it, and decide who can use the PACS.
---

# Groups and access

Everything in _ChRIS_ belongs to one person and is private until that person [shares it](../use/share.md). Groups make sharing easier: share with the group `lab`, and everyone in it can look.

Two groups are there from the start:

| Group | What it is for |
|---|---|
| `all_users` | Everyone. New accounts need it to see the folder of things shared with all. |
| `pacs_users` | People who may search the PACS, and read **every** image that anyone has brought in from it. |

Do not delete or rename these two.

## Make a group {#make}

There is [no command for this in `chell` yet](./chell.md#missing-in-chell). On [the administration page](./index.mdx#where), press **Add** beside **Groups**. Type a name and press **Save**. You do not need to choose any permissions.

With `curl`:

```shell
curl -u admin https://cube.example.org/api/v1/groups/ \
    -H 'Content-Type: application/json' \
    -d '{"name": "lab"}'
```

## Add and remove people {#members}

In the console of ARGUS or in `chell`:

```shell
group list
group members lab
sudo group adduser lab maria tomas
sudo group removeuser lab tomas
```

Anyone who is signed in can see the groups and who is in them. Only an administrator can change them.

If your _ChRIS_ takes its groups from [LDAP](./authentik-ldap.md), change them there. A change that you make in _ChRIS_ is undone the next time the person signs in. This includes `pacs_users`: make a group with that name in LDAP, and put the people in it who may use the PACS.

## Decide who can use the PACS {#pacs}

Take a person out of `pacs_users`, and they can no longer search the PACS or read the images that came from it:

```shell
sudo group removeuser pacs_users tomas
```

An account made through the API is in `pacs_users` from the start. If not everyone on your server may see patient images, check this for each new account.

It is all or nothing: a person sees the images from every PACS, or from none. Copies that somebody already put in their own analysis stay where they are.

The list of PACS servers does not come from the administration page. It comes from the configuration of `pfdcm`, the program that talks to them. See the example for [miniChRIS](../run/minichris/how-to.md#use-the-pacs-services).
