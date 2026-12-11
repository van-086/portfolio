import { Enter } from '@/components/notes/Enter';
import { NotesOverview } from '@/components/notes/NotesOverview';
import { byNewest, getAllNotes, getTechs, toMeta } from '@/lib/notes';

export default function NotesPage() {
  const notes = getAllNotes();
  const techs = getTechs(notes);
  const minutes = notes.reduce((s, n) => s + n.minutes, 0);

  return (
    <>
      <main className="min-w-0 pt-12 pb-[120px] max-[880px]:pt-9">
        <Enter as="header">
          <span className="font-mono text-[13px] tracking-[.08em] text-accent uppercase">Notes / learning log</span>
          <h1 className="mt-3.5 font-display text-[clamp(44px,6vw,76px)] leading-none font-bold tracking-[-.04em]">What I&apos;ve learned</h1>
          <p className="mt-5 max-w-[620px] text-lg text-muted">
            Setup guides, notes and answers to the questions I ran into while learning each part of my stack. Written so I can follow them again, and so you can too.
          </p>
          <div className="mt-7 flex flex-wrap gap-x-7 gap-y-2.5 font-mono text-[13px] text-dim [&_b]:font-medium [&_b]:text-fg">
            <span><b>{notes.length}</b> notes</span>
            <span><b>{techs.length}</b> topics</span>
            <span><b>{minutes}</b> min of reading</span>
          </div>
        </Enter>
        <NotesOverview notes={byNewest(notes).map(toMeta)} techs={techs} />
      </main>
      {/* empty right column keeps the layout the same as a note */}
      <aside className="max-[1180px]:hidden" aria-hidden="true" />
    </>
  );
}
