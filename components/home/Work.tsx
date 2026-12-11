'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { useHome } from './HomeProvider';
import { ProjectVisual, tintStyle } from './ProjectVisual';
import { ArrowRight } from '@/components/ui/icons';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow, SplitTitle } from '@/components/ui/SectionHeading';
import { chip, tagList, tagSm } from '@/components/ui/styles';
import { CAT_LABELS, CATEGORIES, PROJECTS, type Project } from '@/lib/projects';
import { cn, EASE, hasFinePointer, pad2, prefersReducedMotion } from '@/lib/utils';

export function Work() {
  const { filter, setFilter } = useHome();
  const grid = useRef<HTMLDivElement>(null);
  const [filtered, setFiltered] = useState(false);
  const first = useRef(true);
  const visible = PROJECTS.filter((p) => filter === 'all' || p.cats.includes(filter));

  // shown cards rise in one after another when the filter changes
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    setFiltered(true);
    if (prefersReducedMotion() || !grid.current) return;
    [...grid.current.querySelectorAll<HTMLElement>('.project:not(.hidden)')].forEach((card, n) => {
      card.animate(
        [{ opacity: 0, transform: 'translateY(30px) scale(.97)' }, { opacity: 1, transform: 'none' }],
        { duration: 600, delay: n * 60, easing: EASE, fill: 'backwards' },
      );
    });
  }, [filter]);

  return (
    <section id="work" className="py-[clamp(90px,12vw,150px)]">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-7">
          <div>
            <Eyebrow>02 / Selected work</Eyebrow>
            <SplitTitle>Things I&apos;ve built</SplitTitle>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
              {CATEGORIES.map((c) => (
                <button key={c.key} type="button" className={chip(filter === c.key)} aria-pressed={filter === c.key} onClick={() => setFilter(c.key)}>
                  {c.label}
                </button>
              ))}
            </div>
            <span className="font-mono text-[13px] whitespace-nowrap text-dim" aria-live="polite">
              {pad2(visible.length)} {visible.length === 1 ? 'project' : 'projects'}
            </span>
          </div>
        </div>

        <div ref={grid} className="mt-14 grid grid-cols-[repeat(auto-fill,minmax(min(100%,480px),1fr))] gap-x-7 gap-y-14">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} hidden={!visible.includes(p)} forceIn={filtered} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project: p, index, hidden, forceIn }: { project: Project; index: number; hidden: boolean; forceIn: boolean }) {
  const { openProject } = useHome();

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
    // -1..1 from the card's center: the mockup drifts with the pointer
    card.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    card.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };
  const onLeave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--px', '0');
    e.currentTarget.style.setProperty('--py', '0');
  };
  const onKey = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProject(index); }
  };

  return (
    <Reveal
      as="article"
      index={index % 2}
      forceIn={forceIn}
      role="button"
      tabIndex={0}
      aria-label={`Open ${p.title} case study`}
      data-cursor="Open"
      onClick={() => openProject(index)}
      onKeyDown={onKey}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={tintStyle(p)}
      className={cn('project group/card relative cursor-pointer flex-col gap-[22px] rounded-card text-left outline-offset-8', hidden ? 'hidden' : 'flex')}
    >
      <div
        className={cn(
          'project__visual relative isolate aspect-[4/3] overflow-hidden rounded-card border border-[#26262E] [container-type:size]',
          'bg-[radial-gradient(115%_90%_at_50%_62%,var(--tint,#1A1A22)_0%,#0B0B0E_80%)]',
          'group-hover/card:border-[color-mix(in_srgb,var(--hi)_60%,transparent)] group-hover/card:shadow-[0_40px_90px_-50px_var(--hi)]',
          'group-focus-visible/card:border-[color-mix(in_srgb,var(--hi)_60%,transparent)]',
          // pointer spotlight
          'after:pointer-events-none after:absolute after:inset-0 after:z-[2] after:opacity-0 after:transition-opacity after:duration-300 after:content-[""] group-hover/card:after:opacity-100',
          'after:bg-[radial-gradient(380px_circle_at_var(--mx,50%)_var(--my,50%),rgba(255,255,255,.07),transparent_60%)]',
        )}
      >
        <span className="project__float pointer-events-none absolute top-[22px] left-[22px] z-[3] font-mono text-[11.5px] tracking-[.1em] text-[rgba(237,237,239,.72)] uppercase">
          {pad2(index + 1)} / {p.kind}
        </span>
        <span className="project__float absolute top-4 right-[18px] z-[3] grid size-11 place-items-center rounded-full border border-white/20 bg-[rgba(10,10,12,.35)] text-[#EDEDEF] backdrop-blur-[6px] group-hover/card:scale-[1.08] group-hover/card:bg-[#EDEDEF] group-hover/card:text-[#0A0A0C]">
          <ArrowRight className="size-[18px] -rotate-45" />
        </span>
        <ProjectVisual project={p} />
      </div>

      <div className="grid gap-2.5 px-1">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
          <span className="font-mono text-xs tracking-[.1em] text-accent uppercase">{p.cats.map((c) => CAT_LABELS[c]).join(' / ')}</span>
          <ul className={tagList}>
            {p.stack.map((s) => <li key={s} className={tagSm}>{s}</li>)}
          </ul>
        </div>
        <h3 className="mt-1 font-display text-[clamp(26px,2.4vw,32px)] leading-[1.1] font-semibold tracking-[-.025em] transition-colors duration-300 group-hover/card:text-accent">
          {p.title}
        </h3>
        <p className="max-w-[54ch] text-base text-muted">{p.desc}</p>
      </div>
    </Reveal>
  );
}
