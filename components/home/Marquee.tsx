'use client';

import { Fragment, useEffect, useRef } from 'react';
import { MARQUEE } from '@/lib/site';
import { clamp, lerp, prefersReducedMotion } from '@/lib/utils';

/** Endless row of technologies that speeds up and reverses with scroll. */
export function Marquee() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || prefersReducedMotion()) return;
    let x = 0, dir = -1, boost = 0, half = el.scrollWidth / 2, lastY = scrollY, hovering = false, raf = 0;
    const onResize = () => { half = el.scrollWidth / 2; };
    const onScroll = () => {
      const dy = scrollY - lastY; lastY = scrollY;
      dir = dy > 0 ? -1 : dy < 0 ? 1 : dir;
      boost = clamp(Math.abs(dy) * 0.4, 0, 18);
    };
    const enter = () => { hovering = true; };
    const leave = () => { hovering = false; };
    const move = () => {
      boost = lerp(boost, 0, 0.06);
      x += dir * (hovering ? 0.25 : 1 + boost);
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      el.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(move);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(move);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      el.removeEventListener('pointerenter', enter);
      el.removeEventListener('pointerleave', leave);
    };
  }, []);

  // the list is written twice so the loop is seamless
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <section aria-label="Technologies" className="overflow-hidden border-y border-line-soft py-[26px]">
      <div ref={track} className="flex w-max items-center gap-12 font-display text-[clamp(26px,3vw,38px)] font-medium whitespace-nowrap text-faint will-change-transform">
        {items.map((t, i) => (
          <Fragment key={i}>
            <span className="transition-colors duration-300 hover:text-fg" aria-hidden={i >= MARQUEE.length || undefined}>{t}</span>
            <i className="text-[.55em] text-accent not-italic" aria-hidden="true">✦</i>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
