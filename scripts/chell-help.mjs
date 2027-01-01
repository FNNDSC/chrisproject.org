/*
 * Writes the list of chell commands from chell's own help, so that the page says what the program
 * does. It runs the latest @fnndsc/chell from npm, without a login.
 */

import { execFile } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);

// Every section of "help" but the games, and POSIX, which lists commands of the other sections again.
const SECTIONS = [
  'Navigation',
  'Files',
  'Sharing',
  'Connection',
  'Monitoring',
  'Imaging',
  'PACS',
  'Workflows',
  'Resources',
  'Shell',
  'Admin',
  'Settings',
  'General',
];

const MARK = '=-=-=';

/** Ask chell for several pages of help, and return them by topic. */
async function help(topics, home) {
  const line = topics.map((topic) => `echo ${MARK}${topic}; help ${topic}`).join('; ');
  const env = { ...process.env, HOME: home, XDG_CONFIG_HOME: path.join(home, '.config'), NO_COLOR: '1' };
  const { stdout } = await run('npx', ['--yes', '@fnndsc/chell@latest', '-c', line], {
    cwd: home,
    env,
    maxBuffer: 2 ** 26,
  });
  const pages = new Map();
  for (const part of stdout.split(MARK).slice(1)) {
    const end = part.indexOf('\n');
    pages.set(part.slice(0, end).trim(), part.slice(end + 1).replace(/[ \t]+$/gm, '').trim());
  }
  for (const topic of topics) {
    if (!pages.get(topic)) throw new Error(`chell has no help for ${topic}`);
  }
  return pages;
}

export async function chellCommands() {
  const home = await mkdtemp(path.join(tmpdir(), 'chell-help-'));
  try {
    const sections = [];
    for (const [name, text] of await help(SECTIONS, home)) {
      const about = text.match(/^\S+ — (.+)$/m);
      const rows = [...text.matchAll(/^ {2}(\S+) +(\S.*)$/gm)].filter(([, command]) => command !== '!');
      if (!about || rows.length === 0) throw new Error(`cannot read chell's help for ${name}`);
      // Names with the same summary are one command: feed and feeds.
      const commands = new Map();
      for (const [, command, summary] of rows) {
        commands.set(summary, [...(commands.get(summary) ?? []), command]);
      }
      sections.push({ name, about: about[1], commands });
    }

    const topics = new Set(sections.flatMap(({ commands }) => [...commands.values()].map((names) => names[0])));
    const pages = await help([...topics], home);

    const escape = (text) => text.replace(/</g, '&lt;').replace(/([|*_])/g, '\\$1');
    const seen = new Set();
    const out = [
      'This is what `chell` says about itself when you type `help`. The same commands work in the console of ARGUS. To read about one command there, type `help` and its name, such as `help upload`. `apropos` finds a command by a word.',
      '',
    ];
    for (const { name, about, commands } of sections) {
      const title = name === 'Shell' ? 'Typing a line' : name;
      out.push(`## ${title} {#section-${name.toLowerCase()}}`, '', escape(about), '');
      out.push('| Command | What it does |', '| --- | --- |');
      for (const [summary, names] of commands) {
        out.push(`| ${names.map((n) => `[\`${n}\`](#${names[0]})`).join(', ')} | ${escape(summary)} |`);
      }
      out.push('');
      for (const names of commands.values()) {
        if (seen.has(names[0])) continue;
        seen.add(names[0]);
        // the first two lines repeat the name
        const text = pages.get(names[0]).replace(/^[^\n]*\n─+\n+/, '');
        out.push(`### ${names.map((n) => `\`${n}\``).join(', ')} {#${names[0]}}`, '', '```text', text, '```', '');
      }
    }
    return `${out.join('\n').trim()}\n`;
  } finally {
    await rm(home, { recursive: true, force: true });
  }
}
