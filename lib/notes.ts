/* =========================================================
   Learning notes: Markdown files in content/notes.
   To add a note, create content/notes/NN-your-slug.md:

     ---
     title: "Note title"
     slug: "your-slug"          (the link: /notes/your-slug)
     tech: "Laravel"            (notes with the same tech are grouped)
     level: "Beginner"          (optional)
     date: "2026-12-11"         (newest first on the overview)
     tags: ["setup", "mysql"]   (optional)
     summary: "One sentence shown on cards and under the title."
     ---

     ## Your first heading
     ...

   The NN- prefix sets the order in the sidebar and for
   the previous / next links.
   ========================================================= */
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export type NoteMeta = {
  slug: string;
  title: string;
  tech: string;
  level: string;
  date: string;
  tags: string[];
  summary: string;
  minutes: number;
};

export type Note = NoteMeta & { content: string };

const DIR = path.join(process.cwd(), 'content', 'notes');

let cache: Note[] | null = null;

const asDate = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : v ? String(v) : '');

export function getAllNotes(): Note[] {
  if (cache && process.env.NODE_ENV === 'production') return cache;
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.md')).sort();
  const notes = files.map((file) => {
    const { data, content } = matter(fs.readFileSync(path.join(DIR, file), 'utf8'));
    const slug = String(data.slug || file.replace(/^\d+-/, '').replace(/\.md$/, ''));
    return {
      slug,
      title: String(data.title || slug),
      tech: String(data.tech || 'Other'),
      level: data.level ? String(data.level) : '',
      date: asDate(data.date),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : String(data.tags || '').split(',').map((t) => t.trim()).filter(Boolean),
      summary: String(data.summary || ''),
      minutes: Math.max(1, Math.round(content.split(/\s+/).length / 200)),
      content: content.trim(),
    };
  });
  cache = notes;
  return notes;
}

export const getNote = (slug: string) => getAllNotes().find((n) => n.slug === slug);

export const toMeta = ({ content: _content, ...meta }: Note): NoteMeta => meta;

/** Topics in the order they first appear. */
export const getTechs = (notes: NoteMeta[]) => [...new Set(notes.map((n) => n.tech))];

export const byNewest = <T extends NoteMeta>(notes: T[]) => [...notes].sort((a, b) => b.date.localeCompare(a.date));
