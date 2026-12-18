import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Enter } from '@/components/notes/Enter';
import { NoteBody } from '@/components/notes/NoteBody';
import { Toc } from '@/components/notes/Toc';
import { tagList, tagXs } from '@/components/ui/styles';
import { renderMarkdown } from '@/lib/markdown';
import { getAllNotes, getNote } from '@/lib/notes';
import { formatDate } from '@/lib/utils';

type Props = { params: Promise<{ slug: string }> };

// every note is built to a static page
export const dynamicParams = false;
export function generateStaticParams() {
  return getAllNotes().map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = getNote((await params).slug);
  if (!note) return {};
  const url = `/notes/${note.slug}`;
  return {
    title: `${note.title} · Notes · Sovan Souern`,
    description: note.summary,
    keywords: note.tags,
    alternates: { canonical: url },
    openGraph: { type: 'article', url, title: note.title, description: note.summary, publishedTime: note.date || undefined, authors: ['Sovan Souern'] },
  };
}

const metaLabel = 'block font-mono text-[10.5px] tracking-[.1em] text-dim uppercase';
const pager = 'grid gap-1 rounded-2xl border border-line bg-surface px-5 py-[18px] transition-[border-color,translate] duration-400 ease-soft hover:-translate-y-0.5 hover:border-accent';

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  const notes = getAllNotes();
  const i = notes.findIndex((n) => n.slug === slug);
  const prev = notes[i - 1], next = notes[i + 1];
  const { html, headings } = renderMarkdown(note.content);

  return (
    <>
      <main className="min-w-0 pt-12 pb-[120px] max-[880px]:pt-9">
        <Enter key={slug} as="article" className="max-w-[780px]">
          <nav aria-label="Breadcrumb" className="flex gap-2 font-mono text-xs tracking-[.08em] text-dim uppercase">
            <Link href="/notes" className="text-accent">Notes</Link><span>/</span><span>{note.tech}</span>
          </nav>
          <h1 className="mt-4 font-display text-[clamp(36px,4.6vw,56px)] leading-[1.05] font-bold tracking-[-.035em]">{note.title}</h1>
          {note.summary && <p className="mt-[18px] text-[19px] text-muted">{note.summary}</p>}

          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3.5 border-y border-line py-[18px] text-sm">
            {note.level && <span><small className={metaLabel}>Level</small>{note.level}</span>}
            {note.date && <span><small className={metaLabel}>Updated</small>{formatDate(note.date)}</span>}
            <span><small className={metaLabel}>Reading</small>{note.minutes} min</span>
            {note.tags.length > 0 && (
              <ul className={`${tagList} ml-auto max-[560px]:ml-0`}>{note.tags.map((t) => <li key={t} className={tagXs}>{t}</li>)}</ul>
            )}
          </div>

          <NoteBody key={`body-${slug}`} html={html} />

          <nav aria-label="More notes" className="mt-[72px] grid grid-cols-2 gap-4 max-[560px]:grid-cols-1">
            {prev ? (
              <Link href={`/notes/${prev.slug}`} className={pager}>
                <small className="font-mono text-[11px] tracking-[.1em] text-dim uppercase">Previous</small>
                <span className="font-medium text-fg">{prev.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link href={`/notes/${next.slug}`} className={`${pager} col-start-2 text-right max-[560px]:col-start-auto`}>
                <small className="font-mono text-[11px] tracking-[.1em] text-dim uppercase">Next</small>
                <span className="font-medium text-fg">{next.title}</span>
              </Link>
            )}
          </nav>
        </Enter>
      </main>
      <Toc key={`toc-${slug}`} headings={headings} />
    </>
  );
}
