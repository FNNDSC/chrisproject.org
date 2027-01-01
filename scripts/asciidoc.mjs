/*
 * Turns AsciiDoc into Markdown for Docusaurus. It knows the parts of AsciiDoc that the documents in
 * import-docs.mjs use, and no more. It throws on a block it does not know, rather than guess.
 */

/** The anchor of a heading. AsciiDoc writes "_add_plugins" or "add-plugins": both become the second. */
export function toAnchor(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '');
}

const ADMONITIONS = new Map([
  ['NOTE', 'note'],
  ['TIP', 'tip'],
  ['WARNING', 'warning'],
  ['IMPORTANT', 'info'],
  ['CAUTION', 'danger'],
]);

const plain = (text) => text.replace(/[`*_]/g, '').replace(/\[\[.*?\]\]/g, '');

/**
 * @param {string} source AsciiDoc
 * @param {{link: (target: string) => string, image: (target: string) => string}} resolve
 *   Gives the new address of a linked document and of an image.
 * @returns {{title: string, body: string}}
 */
export function toMarkdown(source, resolve) {
  const lines = source.replace(/^\/{4}\n[\s\S]*?^\/{4}$/gm, '').split('\n');
  const headings = new Map();
  let title = '';

  // Read the headings first, because a reference can point forward.
  let fenced = null;
  let pendingAnchor = null;
  const anchorOfLine = new Map();
  lines.forEach((line, n) => {
    if (/^(-{4,}|\.{4,}|```.*)$/.test(line)) {
      const fence = line.startsWith('```') ? '```' : line;
      if (fenced === null) fenced = fence;
      else if (fenced === fence) fenced = null;
      return;
    }
    if (fenced !== null) return;
    const anchor = line.match(/^\[(?:\[([^\]]+)\]|#([^\],]+))\]$/);
    if (anchor) {
      pendingAnchor = anchor[1] ?? anchor[2];
      return;
    }
    const heading = line.match(/^(={2,6}) (.+)$/);
    if (heading) {
      const id = toAnchor(pendingAnchor ?? plain(heading[2]));
      anchorOfLine.set(n, id);
      headings.set(id, heading[2]);
    } else if (pendingAnchor && line.trim() !== '') {
      const id = toAnchor(pendingAnchor);
      anchorOfLine.set(n, id);
      headings.set(id, null);
    }
    if (line.trim() !== '') pendingAnchor = null;
  });

  function inline(text) {
    const kept = [];
    // Finished parts are kept aside, with a mark in their place: a number between two private characters.
    const keep = (value) => `\uE001${kept.push(value) - 1}\uE002`;
    const label = (value) => value.replace(/\\\]/g, ']');
    let out = text
      .replace(/``(.+?)``/g, (_, code) => keep(`\`${code}\``))
      .replace(/`\+(.+?)\+`/g, (_, code) => keep(`\`${code}\``))
      .replace(/`([^`]+)`/g, (_, code) => keep(`\`${code}\``));
    out = out
      .replace(/<<([^,>]+),?([^>]*)>>/g, (_, id, words) => {
        const anchor = toAnchor(id);
        if (!headings.has(anchor)) throw new Error(`no heading for <<${id}>>`);
        if (!words && !headings.get(anchor)) throw new Error(`no words for <<${id}>>`);
        return `[${words || inline(headings.get(anchor))}](${keep(`#${anchor}`)})`;
      })
      .replace(/(?:xref|link):([^\s[]+)\[((?:\\\]|[^\]])*)\]/g, (_, target, words) => {
        return `[${label(words)}](${keep(resolve.link(target))})`;
      })
      .replace(/(https?:\/\/[^\s[\]<>]+)\[((?:\\\]|[^\]])+)\]/g, (_, target, words) => {
        return `[${label(words)}](${keep(resolve.link(target))})`;
      })
      .replace(/https?:\/\/[^\s[\]<>()\uE001]+[^\s[\]<>()\uE001.,:;]/g, (url) => keep(`<${url}>`))
      .replace(/</g, '&lt;')
      .replace(/(?<![\w*])\*(?!\*)(\S|\S.*?\S)\*(?![\w*])/g, '**$1**');
    while (/\uE001\d+\uE002/.test(out)) {
      out = out.replace(/\uE001(\d+)\uE002/g, (_, index) => kept.at(Number(index)));
    }
    return out;
  }

  const out = [];
  /** The list items we are inside of: their marker, number, and the indentation of their content. */
  let lists = [];
  let attached = false;
  let attributes = '';
  let n = 0;
  const indent = () => (lists.length > 0 ? lists.at(-1).content : '');
  const blank = () => out.length > 0 && out.at(-1) !== '' && out.push('');
  const block = (text) => {
    const pad = attached ? indent() : '';
    if (!attached) lists = [];
    attached = false;
    blank();
    for (const line of text) out.push(line === '' ? '' : pad + line);
    out.push('');
  };
  const isBlockStart = (line) =>
    /^(={2,6} |\*+ |\.+ |- |-{4,}$|\.{4,}$|```|\|===|\[|<\d+> |\+$|image::|(NOTE|TIP|WARNING|IMPORTANT|CAUTION): )/.test(line) ||
    /^\S.*?::( |$)/.test(line);
  const paragraph = () => {
    const start = n;
    n++;
    while (n < lines.length && lines.at(n).trim() !== '' && !isBlockStart(lines.at(n))) n++;
    return lines.slice(start, n).join(' ').trim();
  };
  const startItem = (marker, bullet, text) => {
    const depth = lists.findIndex((list) => list.marker === marker);
    let number = 1;
    if (depth >= 0) {
      number = lists.at(depth).number + 1;
      lists = lists.slice(0, depth);
    } else {
      blank();
    }
    const symbol = bullet ?? `${number}.`;
    const pad = indent();
    out.push(`${pad}${symbol} ${text}`);
    lists.push({ marker, number, content: pad + ' '.repeat(symbol.length + 1) });
  };

  while (n < lines.length) {
    const line = lines.at(n);
    const documentTitle = line.match(/^= (.+)$/);
    const heading = line.match(/^(={2,6}) (.+)$/);
    const fence = line.match(/^(-{4,}|\.{4,}|```(.*))$/);
    const image = line.match(/^image::([^[]+)\[(.*)\]$/);
    const admonition = line.match(/^(NOTE|TIP|WARNING|IMPORTANT|CAUTION): /);
    const item = line.match(/^(\*+|\.+|-) /);
    const term = line.match(/^(\S.*?)::(?: |$)/);
    if (line.trim() === '') {
      n++;
      // A list goes on after a blank line only if another item follows.
      if (!attached && lists.length > 0 && !/^(\*+|\.+|-) |^\S.*?::( |$)/.test(lines.at(n) ?? '')) lists = [];
      else if (lists.length === 0) blank();
    } else if (documentTitle) {
      title = plain(documentTitle[1]);
      n++;
    } else if (/^:[\w-]+:/.test(line)) {
      n++;
    } else if (line === '+') {
      attached = true;
      n++;
    } else if (/^\[.*\]$/.test(line)) {
      attributes = line;
      n++;
    } else if (heading) {
      attached = false;
      block([`${'#'.repeat(heading[1].length)} ${inline(heading[2])} {#${anchorOfLine.get(n)}}`]);
      attributes = '';
      n++;
    } else if (fence) {
      const end = line.startsWith('```') ? '```' : line;
      const language = fence[2] || attributes.match(/^\[source,\s*(\w+)/)?.[1] || (attributes === '' ? '' : 'text');
      const code = [];
      for (n++; lines.at(n) !== end; n++) {
        if (n >= lines.length) throw new Error('a code block does not end');
        // "# <1>" marks a line that a note below explains
        code.push(lines.at(n).replace(/(\s#)\s*<(\d+)>\s*$/, '$1 ($2)'));
      }
      n++;
      attributes = '';
      block([`\`\`\`${language}`, ...code, '```']);
    } else if (line === '|===') {
      const rows = [];
      const cells = [];
      let first = null;
      for (n++; lines.at(n) !== '|==='; n++) {
        if (n >= lines.length) throw new Error('a table does not end');
        if (lines.at(n).trim() === '') {
          first ??= cells.length || null;
          continue;
        }
        const parts = lines.at(n).replace(/\\\|/g, '\uE003').split(/(?:^|\s)(\.\d+\+|)\|/);
        if (parts[0].trim() !== '') cells.at(-1).text += ` ${parts[0].trim()}`;
        for (let i = 1; i < parts.length; i += 2) {
          const span = parts.at(i);
          cells.push({ text: parts.at(i + 1).trim(), rows: span ? Number.parseInt(span.slice(1), 10) : 1 });
        }
      }
      n++;
      const columns = attributes.match(/cols="([^"]+)"/)?.[1].split(',').length ?? first;
      if (!columns) throw new Error('a table without a number of columns');
      /** Column → how many more rows the cell above it covers. */
      const spans = new Map();
      while (cells.length > 0) {
        const row = [];
        for (let c = 0; c < columns; c++) {
          const covered = spans.get(c) ?? 0;
          if (covered > 0) {
            spans.set(c, covered - 1);
            row.push('');
          } else {
            const cell = cells.shift();
            if (!cell) throw new Error('a table row is too short');
            spans.set(c, cell.rows - 1);
            row.push(inline(cell.text).replaceAll('\uE003', '\\|'));
          }
        }
        rows.push(row);
      }
      const hasHeader = attributes.includes('header') || first === columns;
      if (!hasHeader) rows.unshift(new Array(columns).fill(' '));
      rows.splice(1, 0, new Array(columns).fill('---'));
      attributes = '';
      block(rows.map((row) => `| ${row.join(' | ')} |`));
    } else if (image) {
      block([`![${image[2]}](${resolve.image(image[1])})`]);
      n++;
    } else if (admonition) {
      const kind = ADMONITIONS.get(admonition[1]);
      block([`:::${kind}`, '', inline(paragraph().slice(admonition[0].length)), '', ':::']);
    } else if (/^<\d+> /.test(line)) {
      const notes = [];
      while (/^<\d+> /.test(lines.at(n) ?? '')) {
        const [mark, number] = lines.at(n).match(/^<(\d+)> /);
        notes.push(`${number}. ${inline(paragraph().slice(mark.length))}`);
      }
      block(notes);
    } else if (item) {
      const text = inline(paragraph().slice(item[0].length));
      startItem(item[1], item[1].startsWith('.') ? null : '-', text);
      attached = false;
    } else if (term) {
      const text = paragraph();
      const rest = inline(text.slice(term[1].length + 2).trim());
      startItem('::', '-', `**${inline(term[1])}**${/[.!?]$/.test(term[1]) ? '' : ':'} ${rest}`);
      attached = false;
    } else if (/^(={4,}|\*{4,}|_{4,}|--)$/.test(line)) {
      throw new Error(`line ${n + 1}: a block this converter does not know: ${line}`);
    } else {
      const anchor = anchorOfLine.has(n) ? `<a id="${anchorOfLine.get(n)}"></a>` : '';
      block([anchor + inline(paragraph())]);
      attributes = '';
    }
  }
  return { title, body: `${out.join('\n').replace(/\n{3,}/g, '\n\n').trim()}\n` };
}
