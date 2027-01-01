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
    const keep = (value) => `\u0001${kept.push(value) - 1}\u0002`;
    const label = (value) => value.replace(/\\\]/g, ']');
    let out = text
      .replace(/``(.+?)``/g, (_, code) => keep(`\`${code}\``))
      .replace(/`\+(.+?)\+`/g, (_, code) => keep(`\`${code}\``))
      .replace(/`([^`]+)`/g, (_, code) => keep(`\`${code}\``));
    out = out
      .replace(/<<([^,>]+)(?:,([^>]+))?>>/g, (_, id, words) => {
        const anchor = toAnchor(id);
        if (!headings.has(anchor)) throw new Error(`no heading for <<${id}>>`);
        if (!words && !headings.get(anchor)) throw new Error(`no words for <<${id}>>`);
        return `[${words ?? inline(headings.get(anchor))}](${keep(`#${anchor}`)})`;
      })
      .replace(/(?:xref|link):([^\s[]+)\[((?:\\\]|[^\]])*)\]/g, (_, target, words) => {
        return `[${label(words)}](${keep(resolve.link(target))})`;
      })
      .replace(/(https?:\/\/[^\s[\]<>]+)\[((?:\\\]|[^\]])+)\]/g, (_, target, words) => {
        return `[${label(words)}](${keep(resolve.link(target))})`;
      })
      .replace(/https?:\/\/[^\s[\]<>()\u0001]+[^\s[\]<>()\u0001.,:;]/g, (url) => keep(`<${url}>`))
      .replace(/</g, '&lt;')
      .replace(/(?<![\w*])\*(?!\*)(\S|\S.*?\S)\*(?![\w*])/g, '**$1**');
    while (/\u0001\d+\u0002/.test(out)) {
      out = out.replace(/\u0001(\d+)\u0002/g, (_, index) => kept[Number(index)]);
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
    const text = [lines[n++]];
    while (n < lines.length && lines[n].trim() !== '' && !isBlockStart(lines[n])) text.push(lines[n++]);
    return text.join(' ').trim();
  };
  const startItem = (marker, bullet, text) => {
    const depth = lists.findIndex((list) => list.marker === marker);
    let number = 1;
    if (depth >= 0) {
      number = lists[depth].number + 1;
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
    const line = lines[n];
    let match;
    if (line.trim() === '') {
      n++;
      // A list goes on after a blank line only if another item follows.
      if (!attached && lists.length > 0 && !/^(\*+|\.+|-) |^\S.*?::( |$)/.test(lines[n] ?? '')) lists = [];
      else if (lists.length === 0) blank();
    } else if ((match = line.match(/^= (.+)$/))) {
      title = plain(match[1]);
      n++;
    } else if (/^:[\w-]+:/.test(line)) {
      n++;
    } else if (line === '+') {
      attached = true;
      n++;
    } else if (/^\[.*\]$/.test(line)) {
      attributes = line;
      n++;
    } else if ((match = line.match(/^(={2,6}) (.+)$/))) {
      attached = false;
      block([`${'#'.repeat(match[1].length)} ${inline(match[2])} {#${anchorOfLine.get(n)}}`]);
      attributes = '';
      n++;
    } else if ((match = line.match(/^(-{4,}|\.{4,}|```(.*))$/))) {
      const end = line.startsWith('```') ? '```' : line;
      const language = match[2] || attributes.match(/^\[source,\s*(\w+)/)?.[1] || (attributes === '' ? '' : 'text');
      const code = [];
      for (n++; lines[n] !== end; n++) {
        if (n >= lines.length) throw new Error('a code block does not end');
        // "# <1>" marks a line that a note below explains
        code.push(lines[n].replace(/(\s#)\s*<(\d+)>\s*$/, '$1 ($2)'));
      }
      n++;
      attributes = '';
      block([`\`\`\`${language}`, ...code, '```']);
    } else if (line === '|===') {
      const rows = [];
      let cells = [];
      let first = null;
      for (n++; lines[n] !== '|==='; n++) {
        if (n >= lines.length) throw new Error('a table does not end');
        if (lines[n].trim() === '') {
          first ??= cells.length || null;
          continue;
        }
        const parts = lines[n].replace(/\\\|/g, '\u0003').split(/(?:^|\s)(\.\d+\+)?\|/);
        if (parts[0].trim() !== '') cells.at(-1).text += ` ${parts[0].trim()}`;
        for (let i = 1; i < parts.length; i += 2) {
          cells.push({ text: parts[i + 1].trim(), rows: parts[i] ? Number.parseInt(parts[i].slice(1), 10) : 1 });
        }
      }
      n++;
      const columns = attributes.match(/cols="([^"]+)"/)?.[1].split(',').length ?? first;
      if (!columns) throw new Error('a table without a number of columns');
      const spans = new Array(columns).fill(0);
      while (cells.length > 0) {
        const row = [];
        for (let c = 0; c < columns; c++) {
          if (spans[c] > 0) {
            spans[c]--;
            row.push('');
          } else {
            const cell = cells.shift();
            if (!cell) throw new Error('a table row is too short');
            spans[c] = cell.rows - 1;
            row.push(inline(cell.text).replaceAll('\u0003', '\\|'));
          }
        }
        rows.push(row);
      }
      const hasHeader = attributes.includes('header') || first === columns;
      if (!hasHeader) rows.unshift(new Array(columns).fill(' '));
      rows.splice(1, 0, new Array(columns).fill('---'));
      attributes = '';
      block(rows.map((row) => `| ${row.join(' | ')} |`));
    } else if ((match = line.match(/^image::([^[]+)\[(.*)\]$/))) {
      block([`![${match[2]}](${resolve.image(match[1])})`]);
      n++;
    } else if ((match = line.match(/^(NOTE|TIP|WARNING|IMPORTANT|CAUTION): /))) {
      const kind = { NOTE: 'note', TIP: 'tip', WARNING: 'warning', IMPORTANT: 'info', CAUTION: 'danger' }[match[1]];
      block([`:::${kind}`, '', inline(paragraph().slice(match[0].length)), '', ':::']);
    } else if ((match = line.match(/^<(\d+)> /))) {
      const notes = [];
      while ((match = lines[n]?.match(/^<(\d+)> /))) notes.push(`${match[1]}. ${inline(paragraph().slice(match[0].length))}`);
      block(notes);
    } else if ((match = line.match(/^(\*+|\.+|-) /))) {
      const text = inline(paragraph().slice(match[0].length));
      startItem(match[1], match[1].startsWith('.') ? null : '-', text);
      attached = false;
    } else if ((match = line.match(/^(\S.*?)::(?: |$)/))) {
      const text = paragraph();
      const term = inline(match[1]);
      const rest = inline(text.slice(match[1].length + 2).trim());
      startItem('::', '-', `**${term}**${/[.!?]$/.test(match[1]) ? '' : ':'} ${rest}`);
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
