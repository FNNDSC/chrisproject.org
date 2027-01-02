---
title: Use the API
description: An introduction to the ChRIS REST API. Get a token, list plugins, upload a file, run a plugin and read its status with curl.
---

# Use the API

Everything in _ChRIS_ can be done over the web by another program. This page shows the idea with `curl`.

For a script, [chell](../use/chell.md) is usually easier: `chell -c "…"` does in one line what takes several calls here. Use the API when you build _ChRIS_ into software of your own.

:::info[Draft: not yet run from start to finish]

The calls were written from the server's source code. They still have to be tried in order on a fresh miniChRIS.

:::

The examples use [miniChRIS](../run/minichris.md), with the user `chris` and the password `chris1234`. For another _ChRIS_, change the address and the account.

## Get a token

Send your password once and use a token from then on:

```shell
CUBE=http://localhost:8000/api/v1
TOKEN=$(curl -s $CUBE/auth-token/ -H 'Accept: application/json' \
    -d username=chris -d password=chris1234 | jq -r .token)
```

`jq` is a small program for reading JSON. Keep the token as safe as the password.

## Look around

```shell
curl -s $CUBE/ -H 'Accept: application/json' -H "Authorization: Token $TOKEN" | jq .collection_links
```

The answer lists the addresses of everything else: feeds, plugins, pipelines, files and so on. Each answer contains links to the next things, so a program can follow links and does not have to build addresses.

Ask for `application/json` to get plain JSON. Without it you get [Collection+JSON](https://github.com/collection-json/spec), which also describes the forms you can send.

## Find a plugin

```shell
curl -s "$CUBE/plugins/search/?name_exact=pl-simpledsapp" \
    -H 'Accept: application/json' -H "Authorization: Token $TOKEN" \
    | jq '.results[] | {id, name, version}'
```

You can search for plugins on the public _ChRIS_ without a token.

## Upload a file

```shell
echo "hello ChRIS" > hello.txt
curl -s $CUBE/userfiles/ -H 'Accept: application/json' -H "Authorization: Token $TOKEN" \
    -F upload_path=home/chris/uploads/api/hello.txt -F fname=@hello.txt
```

## Run a plugin on it

First bring the folder into a new feed with `pl-dircopy`. Use the `id` that the search gives you for it, here `1`:

```shell
curl -s $CUBE/plugins/1/instances/ -H 'Accept: application/json' -H "Authorization: Token $TOKEN" \
    -d dir=home/chris/uploads/api | jq '{id, feed_id, status}'
```

Then run the next plugin on its output. `previous_id` is the `id` from the last answer, here `1`, and the plugin's own `id` is `2`:

```shell
curl -s $CUBE/plugins/2/instances/ -H 'Accept: application/json' -H "Authorization: Token $TOKEN" \
    -d previous_id=1 -d prefix=demo- | jq '{id, status}'
```

## Wait for it

```shell
curl -s $CUBE/plugins/instances/2/ -H 'Accept: application/json' -H "Authorization: Token $TOKEN" | jq .status
```

Ask every few seconds until the status is `finishedSuccessfully`, `finishedWithError` or `cancelled`.

## Libraries

| Language | Library |
|---|---|
| JavaScript, TypeScript | [`@fnndsc/chrisapi`](https://www.npmjs.com/package/@fnndsc/chrisapi) |
| Python | [`python-chrisclient`](https://github.com/FNNDSC/python-chrisclient) |
