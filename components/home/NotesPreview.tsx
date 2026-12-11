import Link from 'next/link';
import { NoteCard } from '@/components/NoteCard';
import { ArrowRight } from '@/components/ui/icons';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow, SplitTitle } from '@/components/ui/SectionHeading';
import { btnGhost } from '@/components/ui/styles';
import type { NoteMeta } from '@/lib/notes';

/** The three newest notes, with a link to all of them. */
export function NotesPreview({ notes }: { notes: NoteMeta[] }) {
  return (
    <section id="notes" className="border-t border-line-soft py-[clamp(90px,12vw,150px)]">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-7">
          <div>
            <Eyebrow>05 / Learning notes</Eyebrow>
            <SplitTitle>Things I&apos;ve learned</SplitTitle>
            <Reveal as="p" index={2} className="mt-[18px] max-w-[46ch] text-[17px] text-muted">
              Setup guides, notes and questions &amp; answers from learning each part of my stack.
            </Reveal>
          </div>
          <Reveal index={1}>
            <Link href="/notes" className={btnGhost} data-magnetic="">
              Read all notes <ArrowRight />
            </Link>
          </Reveal>
        </div>
        <div className="mt-14 grid grid-cols-[repeat(auto-fill,minmax(min(100%,320px),1fr))] gap-5">
          {notes.map((n, i) => (
            <Reveal key={n.slug} index={i}>
              <NoteCard note={n} foot="Setup guide + Q&A" className="h-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
