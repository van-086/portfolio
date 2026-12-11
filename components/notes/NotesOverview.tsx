'use client';

import { useEffect, useRef, useState } from 'react';
import { NoteCard } from '@/components/NoteCard';
import { chip } from '@/components/ui/styles';
import type { NoteMeta } from '@/lib/notes';
import { EASE, formatDate, prefersReducedMotion } from '@/lib/utils';

/** Topic filter + grid of note cards; cards rise in one after another. */
export function NotesOverview({ notes, techs }: { notes: NoteMeta[]; techs: string[] }) {
  const [tech, setTech] = useState('all');
  const grid = useRef<HTMLDivElement>(null);
  const shown = notes.filter((n) => tech === 'all' || n.tech === tech);

  useEffect(() => {
    if (prefersReducedMotion() || !grid.current) return;
    [...grid.current.children].forEach((c, i) => (c as HTMLElement).animate(
      [{ opacity: 0, transform: 'translateY(24px) scale(.98)' }, { opacity: 1, transform: 'none' }],
      { duration: 600, delay: Math.min(i, 10) * 50, easing: EASE, fill: 'backwards' },
    ));
  }, [tech]);

  return (
    <>
      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter notes">
        {['all', ...techs].map((t) => (
          <button key={t} type="button" className={chip(tech === t)} aria-pressed={tech === t} onClick={() => setTech(t)}>
            {t === 'all' ? 'All' : t}
          </button>
        ))}
      </div>
      <div ref={grid} className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-4">
        {shown.map((n) => <NoteCard key={n.slug} note={n} foot={formatDate(n.date)} />)}
      </div>
    </>
  );
}
