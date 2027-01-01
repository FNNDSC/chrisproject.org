---
title: Create a plugin
description: Make a ChRIS plugin in Python from the official template. Create the repository, write your function, test it, and release it.
---

# Create a plugin

The quickest way to a new plugin is the [Python template](https://github.com/FNNDSC/python-chrisapp-template). It is a small plugin that works. You replace its one function with yours.

**You need:** a GitHub account, [Docker](https://docs.docker.com/get-started/get-docker/), [uv](https://docs.astral.sh/uv/getting-started/installation/), and some Python.

This page is the short version. The [tutorial](./create/tutorial.md) explains every step.

## 1. Make your repository

Open the [template](https://github.com/FNNDSC/python-chrisapp-template), press **Use this template**, and give your repository a name that begins with `pl-`, such as `pl-count_word`. Clone it to your computer.

## 2. Fill in the names

In the new folder, run this once:

```shell
uv run --no-project bootstrap.py \
    --title "Count a word" \
    --description "Counts how often a word appears in each text file"
```

It puts your plugin's name, title and description in all the places that need them.

## 3. Prepare

```shell
uv sync --extra dev
source .venv/bin/activate
ruff check --fix . && ruff format .
```

The last line tidies the code after the renaming. You need it only once.

## 4. Write your code

Open `count_word/count_word.py`. The function `file_process` receives one input file and writes one output file. Put your work there.

The same file declares the plugin's settings. Each setting becomes something people can fill in when they run your plugin, so give it a name and a help text that they will understand.

## 5. Test it

```shell
pytest
```

Then build the image and try it on real files, the way _ChRIS_ will run it:

```shell
docker build -t localhost/pl-count_word .
mkdir -p in out
echo "ChRIS runs plugins" > in/hello.txt
docker run --rm -u "$(id -u):$(id -g)" -v "$PWD/in:/in:ro" -v "$PWD/out:/out" localhost/pl-count_word count_word /in /out
ls out
```

## 6. Release it

Set the version in `count_word/__init__.py`, merge your work into `main`, and push a tag with the same number:

```shell
git tag -a v1.0.0 -m "pl-count_word 1.0.0"
git push origin v1.0.0
```

GitHub builds the image and publishes it. [GitHub Actions](./github_actions.md) explains how, and [Register a plugin](./register/index.md) shows how it gets into a _ChRIS_.

A released version cannot be changed. If you find a mistake, fix it and release the next version.

## Good plugins

- **Process every file you understand, and say what you skipped.** People will give your plugin a folder that also has other things in it.
- **Fail loudly.** If something goes wrong, print why and exit with an error. _ChRIS_ then marks the step as failed, and nobody builds on a bad result.
- **Ask for the memory you need.** The template has a setting for it. A plugin that needs more than it asked for is stopped without much explanation.
- **Keep patient details out of the log.** Other people may read it.

The [recipes](./create/how-to.md) cover adding settings, dependencies, data files, a GPU and programs that are not written in Python.

If something goes wrong, look in [plugin troubleshooting](./create/troubleshooting.md). [What ChRIS does with a plugin](./create/concepts.md) explains the rules.

## Older templates

`cookiecutter-chrisapp` and the `chrisapp` library are no longer used for new plugins. Plugins made with them still run.
