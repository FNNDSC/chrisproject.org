---
title: Workarounds
description: Workarounds for ChRIS administrators. Acting as another user to find a fault, and raising a plugin's memory limit.
---

# Workarounds

These are for administrators. They go around the normal way of doing things, so use them only when that does not work.

## Impersonating a User

Suppose you want to troubleshoot an account-specific problem for a _ChRIS_ user,
without having to ask for their password. You can obtain an authorization token
for a given username from the Django admin shell. In a terminal, run

```shell
kubectl exec -it -n chris deploy/chris-server -- python manage.py shell
```

And execute the Python code:

```python
user = User.objects.get(username='foo.bar')
Token.objects.get_or_create(user=user)
```

The console will print out a token which you can copy-paste and use to
authenticate with [_CUBE_](/docs/glossary#CUBE).

You can see everything that the user can see. Ask for their permission first, and remove the token when you have finished:

```python
Token.objects.filter(user=user).delete()
```

This also signs the user out wherever they used that token.

## Modifying Read-Only Plugin Properties

OOMKilled is a frustrating problem in _ChRIS_. Setting `memory_limit` for plugin
instances can be tedious, furthermore it can't even be set for plugin instances
created by a workflow.

The proper way to fix these problems is to delete the plugin then re-upload it.
Alternatively, plugin properties can be modified in-place using the Django shell.

The `min_memory_limit` of a plugin can be increased using the Django shell.
First, open a Django Python shell, e.g.

```shell
kubectl exec -it -n chris deploy/chris-server -- python manage.py shell
```

Then find your plugin and customize it to your heart's content, though be mindful
of how modification can break things for your users, and can violate reproducibility.

```python
from plugins.models import Plugin
p = Plugin.objects.get(dock_image='fnndsc/pl-nii2mnc:1.1.0')
p.min_memory_limit = 2048
p.save()
```

