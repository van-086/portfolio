/* =========================================================
   Small Markdown renderer for the notes (runs on the server
   at build time). Supports: ## headings, paragraphs, **bold**,
   *italic*, `code`, [links](url), - lists, 1. lists, > quotes
   and > **Tip:** callouts, | tables |, --- rules and
   ``` code blocks ``` (```lang title).
   A "## Questions & answers" section turns every "### question"
   under it into an item that opens and closes.
   ========================================================= */

export type Heading = { id: string; text: string };

const esc = (str: string) =>
  str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const decode = (s: string) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

const stripTags = (s: string) => decode(s.replace(/<[^>]+>/g, ''));

const slugify = (s: string) =>
  s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function inline(raw: string) {
  return raw.split(/(`[^`]+`)/g).map((part, i) => {
    if (i % 2) return `<code>${esc(part.slice(1, -1))}</code>`;
    let s = esc(part);
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, text: string, url: string) => {
      const ok = /^(https?:|mailto:|#|\.{0,2}\/)/i.test(url);
      const ext = /^https?:/i.test(url);
      return `<a href="${ok ? url : '#'}"${ext ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
    });
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>');
    return s;
  }).join('');
}

// light highlighting: dim comments in code blocks
function highlight(escaped: string, lang: string) {
  const hash = /^(bash|sh|shell|zsh|env|dotenv|ini|yaml|yml|nginx|dockerfile|conf|toml|python|py)$/i.test(lang);
  const slash = /^(js|jsx|ts|tsx|javascript|typescript|php|css|scss|json|go|java|c|cpp)$/i.test(lang);
  if (!hash && !slash) return escaped;
  const re = hash ? /(^|\s)(#.*)$/ : /(^|\s)(\/\/.*)$/;
  return escaped.split('\n').map((line) => line.replace(re, '$1<span class="tok-c">$2</span>')).join('\n');
}

function codeBlock(code: string, lang: string, title: string) {
  return `<div class="code"><div class="code__bar"><span>${esc(title || lang || 'code')}</span><button class="code__copy" type="button" data-copy-code>Copy</button></div>` +
    `<pre><code${lang ? ` class="lang-${esc(lang)}"` : ''}>${highlight(esc(code), lang)}</code></pre></div>`;
}

const splitRow = (row: string) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

type Block = { html: string; heading?: { level: number; id: string; inner: string } };

function parse(md: string): Block[] {
  const lines = md.replace(/\r/g, '').split('\n');
  const startsBlock = (l: string) => /^(#{1,4}\s|```|~~~|>|[-*]\s+|\d+\.\s+|\||---\s*$)/.test(l);
  const out: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    let m: RegExpMatchArray | null;
    if (!line.trim()) { i++; continue; }

    // code block
    if ((m = line.match(/^(```|~~~)\s*([\w+#.-]*)\s*(.*)$/))) {
      const fence = m[1];
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith(fence)) buf.push(lines[i++]);
      i++;
      out.push({ html: codeBlock(buf.join('\n'), m[2], m[3]) });
      continue;
    }
    // heading (# and ## are h2, ### h3, #### h4)
    if ((m = line.match(/^(#{1,4})\s+(.*)$/))) {
      const level = Math.max(2, m[1].length);
      const inner = inline(m[2]);
      const id = slugify(inner);
      out.push({ html: `<h${level} id="${id}">${inner}</h${level}>`, heading: { level, id, inner } });
      i++;
      continue;
    }
    // rule
    if (/^---\s*$/.test(line)) { out.push({ html: '<hr>' }); i++; continue; }
    // quote / callout
    if (/^>/.test(line)) {
      const buf: string[] = [];
      while (i < lines.length && /^>/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
      let text = buf.join('\n');
      const c = text.match(/^\*\*(Tip|Note|Warning|Important):?\*\*:?\s*/i);
      if (c) text = text.slice(c[0].length);
      const kind = c ? c[1].toLowerCase() : '';
      out.push({
        html: `<blockquote class="callout${kind ? ` callout--${kind}` : ''}">${c ? `<span class="callout__label">${c[1]}</span>` : ''}${parse(text).map((b) => b.html).join('')}</blockquote>`,
      });
      continue;
    }
    // table
    if (/^\|/.test(line)) {
      const rows: string[] = [];
      while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
      const hasHead = !!rows[1] && /^\|?\s*:?-{2,}/.test(rows[1]);
      const head = hasHead ? splitRow(rows[0]) : null;
      const body = rows.slice(hasHead ? 2 : 0).map(splitRow);
      out.push({
        html: `<div class="table"><table>${head ? `<thead><tr>${head.map((h) => `<th>${inline(h)}</th>`).join('')}</tr></thead>` : ''}` +
          `<tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
      });
      continue;
    }
    // list
    if (/^([-*]|\d+\.)\s+/.test(line)) {
      const ordered = /^\d+\./.test(line);
      const itemRe = ordered ? /^\d+\.\s+/ : /^[-*]\s+/;
      const items: string[] = [];
      while (i < lines.length && itemRe.test(lines[i])) {
        let item = lines[i].replace(itemRe, '');
        i++;
        while (i < lines.length && /^\s{2,}\S/.test(lines[i])) item += ' ' + lines[i++].trim();
        items.push(item);
      }
      const tag = ordered ? 'ol' : 'ul';
      out.push({ html: `<${tag}>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</${tag}>` });
      continue;
    }
    // paragraph
    const buf: string[] = [];
    while (i < lines.length && lines[i].trim() && !(buf.length && startsBlock(lines[i]))) buf.push(lines[i++].trim());
    out.push({ html: `<p>${inline(buf.join(' '))}</p>` });
  }
  return out;
}

const QA_TITLE = /^(questions|q\s*&amp;\s*a|q&a|faq)/i;

export function renderMarkdown(md: string): { html: string; headings: Heading[] } {
  const blocks = parse(md);
  const parts: string[] = [];

  for (let i = 0; i < blocks.length; ) {
    const b = blocks[i];
    if (b.heading?.level === 2 && QA_TITLE.test(b.heading.inner.trim())) {
      parts.push(`<h2 id="${b.heading.id}" class="qa__title">${b.heading.inner}</h2>`);
      i++;
      let qa = '<div class="qa">';
      let itemOpen = false;
      while (i < blocks.length && blocks[i].heading?.level !== 2) {
        const c = blocks[i];
        if (c.heading?.level === 3) {
          if (itemOpen) qa += '</div></details>';
          qa += `<details class="qa__item"><summary><span>${c.heading.inner}</span><span class="qa__icon" aria-hidden="true"></span></summary><div class="qa__a details-body">`;
          itemOpen = true;
        } else qa += c.html;
        i++;
      }
      if (itemOpen) qa += '</div></details>';
      parts.push(qa + '</div>');
      continue;
    }
    parts.push(b.html);
    i++;
  }

  const headings = blocks
    .filter((b) => b.heading?.level === 2)
    .map((b) => ({ id: b.heading!.id, text: stripTags(b.heading!.inner) }));

  return { html: parts.join('\n'), headings };
}
