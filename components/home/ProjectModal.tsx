'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useHome } from './HomeProvider';
import { Overlay } from './Overlay';
import { ProjectVisual, tintStyle } from './ProjectVisual';
import { ArrowRight, CloseIcon } from '@/components/ui/icons';
import { btnPrimary, tagList, tagXs } from '@/components/ui/styles';
import { PROJECTS } from '@/lib/projects';
import { cn, pad2 } from '@/lib/utils';

const metaLabel = 'font-mono text-[11px] tracking-[.1em] text-dim uppercase';

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="mt-[30px] mb-2.5 font-mono text-[13px] font-medium tracking-[.08em] text-dim uppercase">{title}</h4>
      {children}
    </div>
  );
}

/** Case-study popup for the project picked on a card or in search. */
export function ProjectModal() {
  const { project, closeProject } = useHome();
  // keep showing the last project while the popup fades out
  const [shown, setShown] = useState(0);
  const close = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (project === null) return;
    setShown(project);
    if (panel.current) panel.current.scrollTop = 0;
  }, [project]);

  const p = PROJECTS[shown];
  return (
    <Overlay
      open={project !== null}
      onClose={closeProject}
      initialFocus={close}
      panelRef={panel}
      aria-labelledby="modal-title"
      className="place-items-center"
      panelClassName={cn('max-h-[calc(100svh-40px)] w-[min(820px,100%)] overflow-auto', project === null && 'translate-y-10 scale-[.96]')}
    >
      <button
        ref={close}
        type="button"
        onClick={closeProject}
        aria-label="Close"
        className="absolute top-4 right-4 z-[2] grid size-11 place-items-center rounded-full bg-close transition-[background,color,rotate] duration-400 ease-soft hover:rotate-90 hover:bg-accent hover:text-bg [&_svg]:size-[18px]"
      >
        <CloseIcon />
      </button>

      <div
        style={tintStyle(p)}
        className="relative aspect-video overflow-hidden border-b border-line bg-[radial-gradient(110%_95%_at_50%_60%,var(--tint,#1A1A22)_0%,#0B0B0E_80%)] [container-type:size] [&_.mk-stage]:w-[min(92cqw,122cqh)]"
      >
        <ProjectVisual project={p} />
      </div>

      <div className="px-[clamp(24px,4vw,40px)] pt-8 pb-10">
        <span className="font-mono text-[13px] text-accent">{pad2(shown + 1)} / {p.kind}</span>
        <h3 id="modal-title" className="mt-2 mb-3 font-display text-[clamp(32px,4vw,44px)] leading-[1.05] font-bold tracking-[-.03em]">{p.title}</h3>
        <p className="text-lg">{p.desc}</p>

        <div className="mt-7 grid grid-cols-[1fr_1fr_1.6fr] gap-px overflow-hidden rounded-2xl border border-line bg-line max-[560px]:grid-cols-2">
          {p.role && <div className="grid content-start gap-2 bg-surface-2 px-[18px] py-4"><span className={metaLabel}>Role</span><strong className="font-medium">{p.role}</strong></div>}
          {p.status && <div className="grid content-start gap-2 bg-surface-2 px-[18px] py-4"><span className={metaLabel}>Status</span><strong className="font-medium">{p.status}</strong></div>}
          <div className="grid content-start gap-2 bg-surface-2 px-[18px] py-4 max-[560px]:col-span-full">
            <span className={metaLabel}>Stack</span>
            <ul className={tagList}>{p.stack.map((s) => <li key={s} className={tagXs}>{s}</li>)}</ul>
          </div>
        </div>

        {p.challenge && <Block title="The challenge"><p className="text-muted">{p.challenge}</p></Block>}
        {p.approach && <Block title="The approach"><p className="text-muted">{p.approach}</p></Block>}
        <Block title="Highlights">
          <ul className="list-disc pl-[18px] text-muted marker:text-accent">
            {p.features.map((f) => <li key={f} className="mb-2">{f}</li>)}
          </ul>
        </Block>
        {p.outcome && <Block title="Outcome"><p className="text-muted">{p.outcome}</p></Block>}

        {p.links.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-3">
            {p.links.map((l) => (
              <a key={l.url} className={btnPrimary} href={l.url} target="_blank" rel="noopener">{l.label} <ArrowRight /></a>
            ))}
          </div>
        )}
      </div>
    </Overlay>
  );
}
