---
title: Workarounds
description: Workarounds for ChRIS administrators. Acting as another user to find a fault, and what to do when a plugin runs out of memory.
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

## A plugin runs out of memory

Raise its minimum, as in [Give a plugin more memory](./plugins.mdx#limits). Do not delete the plugin and add it again: that deletes everybody's results from it.
