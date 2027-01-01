---
title: Register a plugin
description: Add a plugin to a ChRIS server so that people can run it, from the public index, from a file, or automatically at each release.
---

# Register a plugin

A plugin has to be registered with a _ChRIS_ before anyone can run it there. Registering tells _ChRIS_ the plugin's name, its settings and where its image is.

**You need:** an administrator's account on that _ChRIS_. If you do not have one, send the name of the plugin to someone who does.

| Your situation | Do this |
|---|---|
| You released a plugin from the template | Nothing, if the repository has the [secrets](../github_actions.md) for it. It is registered at each release. |
| The plugin is in the public index | [Install it from the index](#from-the-index) |
| You have your own image | [Register it from its description](#from-a-file) |
| You run miniChRIS | Add a line to [`chrisomatic.yml`](https://github.com/FNNDSC/miniChRIS-docker/blob/master/docs/how-to.adoc#add-plugins) |

## From the public index {#from-the-index}

[FNNDSC/chris-plugins](https://github.com/FNNDSC/chris-plugins) has a description of each public plugin. Download the one you want and register it with [chell](../../use/chell.md):

```shell
curl -LO https://raw.githubusercontent.com/FNNDSC/chris-plugins/main/plugins/pl-dcm2niix.json
chell you@https://cube.example.org/api/v1/
```

Then, inside `chell`:

```shell
sudo plugin add --json ./pl-dcm2niix.json
```

`sudo` asks for the administrator's name and password, and uses them for that one command. The file stays on your computer; you do not upload it first.

## From a plugin's own image {#from-a-file}

A plugin made with the template can describe itself:

```shell
docker run --rm ghcr.io/you/pl-count_word:1.0.0 \
    chris_plugin_info --dock-image ghcr.io/you/pl-count_word:1.0.0 > pl-count_word.json
```

Register the file with `sudo plugin add --json`, as above. Without `chell`, use `curl`. `-u` with only the user name makes it ask for the password:

```shell
curl -u admin https://cube.example.org/chris-admin/api/v1/ \
    -H 'Accept: application/json' \
    -F fname=@pl-count_word.json \
    -F compute_names=host
```

`compute_names` says where the plugin may run. Put the name of a compute resource of your _ChRIS_ there.

## On the administration page

Open `https://cube.example.org/chris-admin/`, with your server's address, and press **Add** beside **Plugins**.

![The administration page, with an Add button beside Plugins](./admin_dashboard_home.png)

Choose the compute resources. Then type the address of the plugin on another _ChRIS_ in the **Url** box, such as `https://cube.chrisproject.org/api/v1/plugins/19/`.

![The Add plugin form](./admin_dashboard_add_plugin.png)

## Add your plugin to the public index

Open a pull request on [FNNDSC/chris-plugins](https://github.com/FNNDSC/chris-plugins) with your plugin's description as `plugins/pl-yourplugin.json`. Its README has the rules. Any _ChRIS_ can then install it.
