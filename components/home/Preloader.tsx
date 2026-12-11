'use client';

import { useEffect, useState } from 'react';
import { useHome } from './HomeProvider';
import { clamp, cn, prefersReducedMotion } from '@/lib/utils';

/** Full-screen 0–100% counter shown while the page loads. */
export function Preloader() {
  const { setReady } = useHome();
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (prefersReducedMotion()) { setGone(true); setReady(); return; }

    document.body.classList.add('is-loading');
    const start = performance.now();
    const DURATION = 1400;
    let loaded = document.readyState === 'complete';
    const onLoad = () => { loaded = true; };
    window.addEventListener('load', onLoad);
    // safety net: never block the page for more than 4s
    const safety = setTimeout(() => { loaded = true; }, 4000);
    const timers: ReturnType<typeof setTimeout>[] = [];
    let raf = 0;

    const tick = (now: number) => {
      // runs to 90% on time, the last 10% waits for the page to finish loading
      const t = clamp((now - start) / DURATION, 0, 1);
      let p = Math.round((1 - Math.pow(1 - t, 3)) * 90);
      if (t >= 1 && loaded) p = 100;
      setPct(p);
      if (p < 100) { raf = requestAnimationFrame(tick); return; }
      timers.push(setTimeout(() => {
        setDone(true);
        document.body.classList.remove('is-loading');
        setReady();
        timers.push(setTimeout(() => setGone(true), 1100));
      }, 250));
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(safety);
      timers.forEach(clearTimeout);
      window.removeEventListener('load', onLoad);
      document.body.classList.remove('is-loading');
    };
  }, [setReady]);

  if (gone) return null;
  return (
    <div
      aria-hidden="true"
      className={cn(
        'fixed inset-0 z-[200] grid place-items-center bg-bg transition-transform duration-1000 ease-strong motion-reduce:hidden',
        done && '-translate-y-full',
      )}
    >
      <div className="grid w-[min(320px,70vw)] gap-3.5">
        <span className="font-display text-[clamp(64px,12vw,120px)] leading-none font-bold tracking-[-.05em]">
          {pct}
          <span className="ml-1 text-[.4em] text-accent">%</span>
        </span>
        <div className="h-0.5 overflow-hidden bg-line">
          <span className="block h-full bg-accent" style={{ width: `${pct}%` }} />
        </div>
        <span className="font-mono text-xs tracking-[.12em] text-dim uppercase">loading portfolio</span>
      </div>
    </div>
  );
}
