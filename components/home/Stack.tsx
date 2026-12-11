'use client';

import type { PointerEvent } from 'react';
import { StackIcons } from '@/components/ui/icons';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow, SplitTitle } from '@/components/ui/SectionHeading';
import { tag, tagList } from '@/components/ui/styles';
import { PROCESS, STACK } from '@/lib/site';
import { hasFinePointer, pad2, prefersReducedMotion } from '@/lib/utils';

// cards tilt towards the pointer
function tilt(e: PointerEvent<HTMLElement>) {
  if (!hasFinePointer() || prefersReducedMotion()) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  el.style.transform = `perspective(900px) rotateX(${-py * 8}deg) rotateY(${px * 8}deg) translateY(-4px)`;
}
const untilt = (e: PointerEvent<HTMLElement>) => { e.currentTarget.style.transform = ''; };

export function Stack() {
  return (
    <section id="stack" className="py-[clamp(90px,12vw,150px)]">
      <div className="container-page">
        <Eyebrow>03 / Toolkit</Eyebrow>
        <SplitTitle>From schema to server</SplitTitle>

        <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5">
          {STACK.map((s, i) => {
            const Icon = StackIcons[s.icon];
            return (
              <Reveal
                as="article"
                key={s.title}
                index={i}
                onPointerMove={tilt}
                onPointerLeave={untilt}
                className="stack-card rounded-card border border-line bg-surface p-8 will-change-transform [transform-style:preserve-3d] [transition:border-color_.3s,opacity_1s_var(--ease),transform_.4s_var(--ease)] hover:border-accent [&>svg]:size-[34px] [&>svg]:stroke-[1.7] [&>svg]:text-accent"
              >
                <Icon />
                <h3 className="mt-[22px] mb-1.5 font-display text-2xl font-semibold">{s.title}</h3>
                <p className="mb-5 text-[15px] text-muted">{s.text}</p>
                <ul className={tagList}>{s.tags.map((t) => <li key={t} className={tag}>{t}</li>)}</ul>
              </Reveal>
            );
          })}
        </div>

        {/* process steps */}
        <ol className="mt-20 grid grid-cols-4 border-t border-line max-[960px]:grid-cols-2 max-[960px]:gap-y-8 max-[560px]:grid-cols-1">
          {PROCESS.map((step, i) => (
            <Reveal as="li" key={step.title} index={i} className="process-step relative pt-7 pr-6">
              <span className="font-mono text-[13px] text-accent">{pad2(i + 1)}</span>
              <h4 className="mt-2.5 mb-1.5 font-display text-[22px] font-semibold">{step.title}</h4>
              <p className="text-[15px] text-muted">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
