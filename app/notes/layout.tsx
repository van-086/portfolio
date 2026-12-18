import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { NotesShell } from '@/components/notes/NotesShell';
import { ScrollProgress } from '@/components/ScrollProgress';
import { getAllNotes, getTechs } from '@/lib/notes';

export const metadata: Metadata = {
  title: 'Notes · Sovan Souern',
  description: 'Sovan Souern’s learning notes: setup guides, notes and Q&A for Laravel, Next.js, Nginx, Docker and more.',
  alternates: { canonical: '/notes' },
  openGraph: { url: '/notes', title: 'Notes · Sovan Souern' },
};

export default function NotesLayout({ children }: { children: ReactNode }) {
  const notes = getAllNotes();
  const groups = getTechs(notes).map((tech) => ({
    tech,
    notes: notes
      .filter((n) => n.tech === tech)
      // what the sidebar search looks through
      .map((n) => ({ slug: n.slug, title: n.title, text: [n.title, n.tech, n.summary, n.tags.join(' '), n.content].join(' ').toLowerCase() })),
  }));

  return (
    <div className="overflow-x-clip">
      <ScrollProgress />
      <NotesShell groups={groups} total={notes.length}>{children}</NotesShell>
    </div>
  );
}
