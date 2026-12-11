import Link from 'next/link';
import type { NoteMeta } from '@/lib/notes';
import { cn } from '@/lib/utils';

/** Card that links to a note. Used on the homepage and the notes overview. */
export function NoteCard({ note, foot, className }: { note: NoteMeta; foot: string; className?: string }) {
  return (
    <Link
      href={`/notes/${note.slug}`}
      className={cn(
        'note-card group/note relative flex min-h-60 flex-col gap-3 rounded-card border border-line bg-surface p-[26px]',
        'transition-[border-color,background,transform,opacity] duration-500 ease-soft hover:-translate-y-1 hover:border-accent hover:bg-surface-2',
        className,
      )}
    >
      <span className="font-mono text-[11.5px] tracking-[.1em] text-accent uppercase">
        {note.tech}{note.level ? ` · ${note.level}` : ''}
      </span>
      {/* small arrow that slides in on hover */}
      <span aria-hidden="true" className="absolute top-[22px] right-6 -translate-x-2 font-mono text-accent opacity-0 transition-[opacity,translate] duration-400 ease-soft group-hover/note:translate-x-0 group-hover/note:opacity-100">→</span>
      <h3 className="font-display text-[22px] leading-[1.2] font-semibold tracking-[-.015em]">{note.title}</h3>
      <p className="flex-1 text-[15px] text-muted">{note.summary}</p>
      <span className="flex justify-between gap-3 border-t border-line pt-3.5 font-mono text-xs text-dim">
        <span>{foot}</span><span>{note.minutes} min read</span>
      </span>
    </Link>
  );
}
