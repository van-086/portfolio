'use client';

import { useEffect, useRef } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow, SplitTitle } from '@/components/ui/SectionHeading';
import { EXPERIENCE } from '@/lib/site';
import { clamp } from '@/lib/utils';

export function Experience() {
  const timeline = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  // the accent line fills down the timeline as you scroll
  useEffect(() => {
    let ticking = false;
    const update = () => {
      const r = timeline.current!.getBoundingClientRect();
      const t = clamp((innerHeight * 0.6 - r.top) / r.height, 0, 1);
      fill.current!.style.transform = `scaleY(${t})`;
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="experience" className="py-[clamp(90px,12vw,150px)]">
      <div className="container-page">
        <Eyebrow>04 / Experience</Eyebrow>
        <SplitTitle>Where I work</SplitTitle>

        <div ref={timeline} className="relative mt-14 pl-10">
          <span className="absolute top-2 bottom-2 left-[7px] w-px bg-line">
            <span ref={fill} className="absolute inset-0 origin-top bg-accent" style={{ transform: 'scaleY(0)' }} />
          </span>

          {EXPERIENCE.map((job) => (
            <Reveal as="article" key={job.date} className="timeline-item relative grid grid-cols-[200px_1fr] gap-8 pb-14 max-[960px]:grid-cols-1 max-[960px]:gap-2">
              <div className="pt-1 font-mono text-[13px] text-dim">{job.date}</div>
              <div>
                <h3 className="font-display text-[30px] font-semibold tracking-[-.02em]">{job.role}</h3>
                <div className="mt-1 text-accent">{job.org}</div>
                <ul className="mt-[18px] list-disc pl-[18px] text-muted marker:text-accent">
                  {job.points.map((pt) => <li key={pt} className="mb-2">{pt}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
