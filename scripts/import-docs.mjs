/*
 * Brings documents from other repositories onto this site, so that readers do not have to leave it.
 *
 *   pnpm run docs:import    write the pages again from their sources
 *   pnpm run docs:check     say which pages no longer match their sources, and fail if any do not
 *
 * Do not edit the pages that this writes. Change the source, or the settings below, and run it again.
 * It reads public files from GitHub. Set GITHUB_TOKEN if GitHub says "rate limit exceeded".
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { toAnchor, toMarkdown } from './asciidoc.mjs';
import { chellCommands } from './chell-help.mjs';

const ROOT = path.join(import.meta.dirname, '..');

/*
 * repo, branch, dir   where the sources are
 * pages               source file → page on this site. "edits" are words that make sense in the
 *                     repository and not here. Each must occur exactly once, or the import fails.
 *                     "until" is the heading at which to stop.
 * links               other files that the sources link to → the page that stands in for them here
 */
// Addresses that have a page on this site, whichever document links to them.
const HERE = new Map(Object.entries({
  'https://chrisproject.org/docs/plugins/create': 'docs/plugins/create.md',
  'https://chrisproject.org/docs/plugins/create/pf_build': 'docs/plugins/create/pf_build.mdx',
  'https://nodejs.org': 'docs/start/install-tools.mdx#node',
  'https://cli.github.com': 'docs/start/install-tools.mdx#gh',
  'https://docs.docker.com/compose/install/standalone/': 'docs/start/install-tools.mdx#podman',
  'https://github.com/FNNDSC/miniChRIS-docker': 'docs/run/minichris.md',
  'https://chrisproject.org/docs/run/helm': 'docs/run/helm.md',
  'https://github.com/HARBOR-Medical-AI/mise/blob/main/packages/chell/docs/plugins.adoc':
    'docs/use/chell/commands.md#plugin',
}));

const SOURCES = [
  {
    repo: 'FNNDSC/miniChRIS-docker',
    branch: 'master',
    dir: 'docs',
    images: 'static/img/minichris',
    links: { '../README.md': 'docs/run/minichris.md' },
    pages: {
      'tutorial.adoc': {
        to: 'docs/run/minichris/tutorial.md',
        title: 'Tutorial: run a plugin in your own ChRIS',
        label: 'Tutorial',
        description: 'Upload a file to miniChRIS, run a plugin on it, find the result, and add a small plugin of your own.',
        edits: [
          ['link:../README.md#how-to-use-it[README] shows', 'link:../README.md[first page] shows'],
          [
            'For real work, start from the https://github.com/FNNDSC/python-chrisapp-template[plugin template], which sets up tests and releases too.',
            'Its purpose is to show how little a plugin needs. For real work, start with https://chrisproject.org/docs/plugins/create/pf_build[pf_build] or https://chrisproject.org/docs/plugins/create[the template], which set up tests and releases too.',
          ],
          [
            '* The https://github.com/FNNDSC/python-chrisapp-template[plugin template] is the place to start a real plugin.',
            '* https://chrisproject.org/docs/plugins/create[Create a plugin] is the place to start a real one.',
          ],
        ],
      },
      'how-to.adoc': {
        to: 'docs/run/minichris/how-to.md',
        title: 'miniChRIS: how to',
        label: 'How to',
        description: 'Add plugins to miniChRIS, start a practice PACS, use Podman, use it in GitHub Actions, upgrade it, and more.',
        edits: [
          ['Add this repository as a step.', 'Add miniChRIS as a step.'],
          ['so they change when you update this repository.', 'so they change when you update your copy of miniChRIS.'],
        ],
      },
      'concepts.adoc': {
        to: 'docs/run/minichris/concepts.md',
        title: 'What is inside miniChRIS',
        label: 'What is inside',
        description: 'What the services of miniChRIS do, what happens when a plugin runs, and where files are kept.',
        edits: [
          ['are in this repository, for anyone to read.', 'are published, for anyone to read.'],
        ],
      },
      'troubleshooting.adoc': {
        to: 'docs/run/minichris/troubleshooting.md',
        title: 'miniChRIS: troubleshooting',
        label: 'Troubleshooting',
        description: 'Messages you may see when you start or use miniChRIS, with the cause and the fix of each.',
        edits: [['go back to the version of this repository that made it', 'go back to the version of miniChRIS that made it']],
      },
    },
  },
  {
    repo: 'FNNDSC/python-chrisapp-template',
    branch: 'main',
    dir: 'docs',
    links: {},
    pages: {
      'tutorial.adoc': {
        to: 'docs/plugins/create/tutorial.md',
        title: 'Tutorial: your first plugin',
        label: 'Tutorial',
        description: 'Build a small ChRIS plugin step by step: write it, test it, put it in a container and release it.',
      },
      'how-to.adoc': {
        to: 'docs/plugins/create/how-to.md',
        title: 'Plugin recipes',
        label: 'Recipes',
        description: 'Short answers for plugin authors: add a flag, a library, a data file or a GPU, debug in the container, release and register.',
        edits: [
          ['The examples use the plugin from the README, `pl-count_word`,', 'The examples use a plugin named `pl-count_word`,'],
          ['This kit is tested on Linux only.', 'The template is tested on Linux only.'],
          ['Commands that come with this development kit.', 'Commands that come with the template.'],
        ],
        until: '== Work on the template itself',
      },
      'concepts.adoc': {
        to: 'docs/plugins/create/concepts.md',
        title: 'What ChRIS does with a plugin',
        label: 'How plugins work',
        description: 'What happens around your program when ChRIS runs it, and where the rules for plugins come from.',
        edits: [
          ['including the one in this repository.', 'including the one in the template.'],
          ['The `Dockerfile` in this repository does this.', 'The `Dockerfile` in the template does this.'],
          ['A plugin written with this kit uses', 'A plugin made from the template uses'],
          ['ChRIS_ui:: The web interface in which a user builds a feed.', 'ARGUS:: The web interface in which a user builds a feed.'],
          [' The tests of this repository use it.', ''],
        ],
      },
      'troubleshooting.adoc': {
        to: 'docs/plugins/create/troubleshooting.md',
        title: 'Plugin troubleshooting',
        label: 'Troubleshooting',
        description: 'Error messages that plugin authors meet, with the cause and the fix of each.',
      },
    },
  },
  {
    repo: 'HARBOR-Medical-AI/charts',
    branch: 'master',
    dir: 'charts/chris',
    links: {},
    pages: {
      'README.md': {
        to: 'docs/run/helm/upgrade.md',
        title: 'Upgrade the Helm chart',
        label: 'Upgrade',
        description: 'What to change in your settings when you move to a newer version of the ChRIS Helm chart.',
        edits: [
          ['the other queues have workers of their own (above).', 'the other queues have workers of their own.'],
        ],
        // the part of the file to take
        section: ['### Upgrading from', '## Notes on Development'],
      },
    },
  },
];

const CHELL = {
  to: 'docs/use/chell/commands.md',
  title: 'chell commands',
  label: 'Commands',
  description: 'Every chell command, with its options and examples, from the help of chell itself.',
};

/** A file of a source, as it is on GitHub now. */
async function raw(source, file) {
  const url = new URL('https://raw.githubusercontent.com');
  url.pathname = path.posix.join(source.repo, source.branch, source.dir, file);
  const headers = { accept: '*/*', 'user-agent': 'docs-import' };
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  // The host is fixed above, and the path comes from SOURCES.
  const response = await fetch(url, { headers }); // nosemgrep
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}: ${url}`);
  return response;
}

/** The address of another page, written relative to the page that links to it. */
function relative(from, to) {
  const link = path.posix.relative(path.posix.dirname(from), to);
  return link.startsWith('.') ? link : `./${link}`;
}

function resolver(source, page, images) {
  const pages = new Map(Object.entries(source.pages).map(([file, { to }]) => [file, to]));
  const links = new Map(Object.entries(source.links));
  return {
    link(target) {
      if (HERE.has(target)) return relative(page.to, HERE.get(target));
      if (/^[a-z]+:/.test(target)) return target;
      const [file, anchor] = target.split('#');
      const to = pages.get(file) ?? links.get(file);
      const hash = anchor ? `#${toAnchor(anchor)}` : '';
      if (to) return relative(page.to, to) + hash;
      return `https://github.com/${source.repo}/blob/${source.branch}/${path.posix.join(source.dir, file)}${hash}`;
    },
    image(target) {
      images.add(target);
      return `/${path.posix.join(source.images.replace(/^static\//, ''), path.posix.basename(target))}`;
    },
  };
}

function fromMarkdown(text, [start, end]) {
  const from = text.indexOf(start);
  const to = text.indexOf(end, from);
  if (from < 0 || to < 0) throw new Error(`no section from "${start}" to "${end}"`);
  return text.slice(from, to).trim().replace(/^##(#+) /gm, '#$1 ').concat('\n');
}

function pageText(page, from, editUrl, body) {
  return [
    '---',
    `title: ${JSON.stringify(page.title)}`,
    `sidebar_label: ${JSON.stringify(page.label)}`,
    `description: ${JSON.stringify(page.description)}`,
    `custom_edit_url: ${editUrl}`,
    'mdx:',
    '  format: md',
    '---',
    '',
    `<!-- Written by scripts/import-docs.mjs from ${from}. Do not edit it here. -->`,
    '',
    `# ${page.title}`,
    '',
    body,
  ].join('\n');
}

async function makeChellPage() {
  const body = await chellCommands();
  return [[CHELL.to, Buffer.from(pageText(CHELL, 'the help of @fnndsc/chell', 'null', body))]];
}

async function makePage(source, file, page) {
  let text = await (await raw(source, file)).text();
  for (const [before, after] of page.edits ?? []) {
    if (text.split(before).length !== 2) throw new Error(`${source.repo} ${file}: expected once: "${before}"`);
    text = text.replace(before, () => after);
  }
  if (page.until) {
    const end = text.indexOf(`\n${page.until}\n`);
    if (end < 0) throw new Error(`${source.repo} ${file}: no heading "${page.until}"`);
    text = text.slice(0, end);
  }
  const images = new Set();
  const body = page.section ? fromMarkdown(text, page.section) : toMarkdown(text, resolver(source, page, images)).body;
  const where = `https://github.com/${source.repo}/blob/${source.branch}/${path.posix.join(source.dir, file)}`;
  const content = pageText(page, where, where, body);
  const files = [[page.to, Buffer.from(content)]];
  for (const image of images) {
    const bytes = Buffer.from(await (await raw(source, image)).arrayBuffer());
    files.push([path.posix.join(source.images, path.posix.basename(image)), bytes]);
  }
  return files;
}

const checkOnly = process.argv.includes('--check');
const jobs = SOURCES.flatMap((source) =>
  Object.entries(source.pages).map(([file, page]) => makePage(source, file, page)),
);
jobs.push(makeChellPage());
let changed = 0;
for (const [name, bytes] of (await Promise.all(jobs)).flat()) {
  const target = path.join(ROOT, name);
  // The names below come from SOURCES and CHELL above, and not from anything downloaded.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  const present = await readFile(target).catch(() => null);
  if (present?.equals(bytes)) continue;
  changed++;
  console.log(`${checkOnly ? 'out of date' : 'wrote'}: ${name}`);
  if (!checkOnly) {
    // eslint-disable-next-line security/detect-non-literal-fs-filename
    await mkdir(path.dirname(target), { recursive: true });
    // eslint-disable-next-line security/detect-non-literal-fs-filename
    await writeFile(target, bytes);
  }
}
if (changed === 0) console.log('All imported pages match their sources.');
if (checkOnly && changed > 0) process.exitCode = 1;
