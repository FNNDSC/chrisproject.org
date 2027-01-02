---
title: Create a plugin
description: Make a ChRIS plugin in Python. Start it with pf_build or from the template, write your function, test it in your own ChRIS, and release it.
---

# Create a plugin

Every new plugin starts as a copy of the [Python template](https://github.com/FNNDSC/python-chrisapp-template). It is a small plugin that works. You replace its one function with yours.

There are two ways to make the copy. The result is the same:

| | How | Choose it if |
|---|---|---|
| [pf_build](./create/pf_build.mdx) | You fill in a form in your browser | you make several plugins, or want to see first what will change |
| [The template](#template) | You type a few commands | you make one plugin, or share the computer with others |

To see how little a plugin needs, [make a tiny one by hand](../run/minichris/tutorial.md#5-add-a-plugin-of-your-own): three short files. Do not start real work from it. It has no tests and no release. Two more tools, keel and bastions, [are planned](./create/pf_build.mdx#next).

**You need:** a GitHub account, [Docker](../start/install-tools.mdx#docker), [uv](../start/install-tools.mdx#uv), and some Python.

This page is the short version. The [tutorial](./create/tutorial.md) explains every step.

## 1. Start from the template {#template}

If you used pf_build, go to [step 2](#write).

Open the [template](https://github.com/FNNDSC/python-chrisapp-template), press **Use this template**, and give your repository a name that begins with `pl-`, such as `pl-count_word`. Clone it to your computer.

In the new folder, run this once:

```shell
uv run --no-project bootstrap.py \
    --title "Count a word" \
    --description "Counts how often a word appears in each text file"
```

It puts your plugin's name, title and description in all the places that need them.

Then install what the plugin needs:

```shell
uv sync --extra dev
source .venv/bin/activate
ruff check --fix . && ruff format .
```

The last line tidies the code after the renaming. You need it only once.

## 2. Write your code {#write}

Open `count_word/count_word.py`. The function `file_process` receives one input file and writes one output file. Put your work there.

The same file declares the plugin's settings. Each setting becomes something people can fill in when they run your plugin, so give it a name and a help text that they will understand.

## 3. Test it

```shell
uv run pytest
```

Then build the image and try it on real files, the way _ChRIS_ will run it:

```shell
docker build -t localhost/pl-count_word:1.0.0 .
mkdir -p in out
echo "ChRIS runs plugins" > in/hello.txt
docker run --rm -u "$(id -u):$(id -g)" -v "$PWD/in:/in:ro" -v "$PWD/out:/out" localhost/pl-count_word:1.0.0 count_word --word ChRIS /in /out
ls out
```

## 4. Run it in your own ChRIS

[miniChRIS](../run/minichris.md) is a _ChRIS_ on your computer. Add your image at the end of its file `chrisomatic.yml`, lined up with the plugins above it:

```yaml
    - localhost/pl-count_word:1.0.0
```

Run `./minichris.sh` again. Your plugin is in the list it prints, with a check mark. In ARGUS, go to a folder with a text file and type:

```shell
pl-count_word --word ChRIS
```

_ChRIS_ does not replace a version that it has. After you change the code, raise the version in `count_word/__init__.py`, and build and add the image again under the new number.

## 5. Release it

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
