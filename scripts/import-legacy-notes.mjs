// One-time import: turns the <script type="text/markdown" data-note> blocks
// in legacy/notes.html into content/notes/NN-slug.md files with frontmatter.
// Run with: npm run notes:import
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// drop HTML comments first: the guide comment at the top mentions the tag itself
const html = readFileSync(join(root, 'legacy', 'notes.html'), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
const outDir = join(root, 'content', 'notes');
mkdirSync(outDir, { recursive: true });
if (readdirSync(outDir).some((f) => f.endsWith('.md'))) {
  console.error('content/notes already has notes; delete them first to re-import.');
  process.exit(1);
}

const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function dedent(text) {
  const lines = text.replace(/\r/g, '').replace(/\t/g, '  ').split('\n');
  while (lines.length && !lines[0].trim()) lines.shift();
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
  const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
  const cut = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(cut)).join('\n');
}

const re = /<script type="text\/markdown" data-note([^>]*)>([\s\S]*?)<\/script>/g;
let m;
let n = 0;
while ((m = re.exec(html))) {
  const attrs = {};
  for (const a of m[1].matchAll(/data-([a-z]+)="([^"]*)"/g)) attrs[a[1]] = decode(a[2]);
  if (!attrs.slug) continue;
  n++;
  const body = dedent(m[2])
    .replace(/<\\\/(script|body|head|html)>/gi, '</$1>')
    .replace(/<\\!--/g, '<!--');
  const tags = (attrs.tags || '').split(',').map((t) => t.trim()).filter(Boolean);
  const front = [
    '---',
    `title: ${JSON.stringify(attrs.title || attrs.slug)}`,
    `slug: ${JSON.stringify(attrs.slug)}`,
    `tech: ${JSON.stringify(attrs.tech || 'Other')}`,
    attrs.level ? `level: ${JSON.stringify(attrs.level)}` : null,
    attrs.date ? `date: ${JSON.stringify(attrs.date)}` : null,
    `tags: [${tags.map((t) => JSON.stringify(t)).join(', ')}]`,
    `summary: ${JSON.stringify(attrs.summary || '')}`,
    '---',
  ].filter(Boolean).join('\n');
  const file = join(outDir, `${String(n).padStart(2, '0')}-${attrs.slug}.md`);
  if (existsSync(file)) throw new Error(`duplicate ${file}`);
  writeFileSync(file, `${front}\n\n${body}\n`);
}
console.log(`Imported ${n} notes into content/notes`);
