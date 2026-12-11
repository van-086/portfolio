'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { useReveal } from '@/lib/hooks';
import { cn, prefersReducedMotion } from '@/lib/utils';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#$%&_';

/** Small accent label ("02 / Selected work") that scrambles in like a terminal. */
export function Eyebrow({ children, className, index = 0 }: { children: string; className?: string; index?: number }) {
  const [ref, inView] = useReveal<HTMLDivElement>();
  const [text, setText] = useState(children);

  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    const start = performance.now();
    const DURATION = 750;
    let raf = 0;
    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      const shown = Math.floor(t * children.length);
      setText(t < 1
        ? [...children].map((ch, i) => (i < shown || ch === ' ' ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('')
        : children);
      if (t < 1) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [inView, children]);

  return (
    <div
      ref={ref}
      data-reveal=""
      className={cn('font-mono text-[13px] tracking-[.08em] text-accent uppercase', inView && 'is-in', className)}
      style={{ '--d': `${Math.min(index, 6) * 0.08}s` } as CSSProperties}
    >
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">{text}</span>
    </div>
  );
}

/** Big section title whose words slide up one after another. */
export function SplitTitle({ children, className, index = 1 }: { children: string; className?: string; index?: number }) {
  const [ref, inView] = useReveal<HTMLHeadingElement>();
  const words = children.trim().split(/\s+/);
  return (
    <h2
      ref={ref}
      data-reveal=""
      aria-label={words.join(' ')}
      className={cn(
        'split-title mt-3.5 font-display text-[clamp(40px,5.5vw,72px)] leading-none font-bold tracking-[-.035em]',
        inView && 'is-in',
        className,
      )}
      style={{ '--d': `${Math.min(index, 6) * 0.08}s` } as CSSProperties}
    >
      {words.map((w, i) => (
        <span key={i}>
          <span className="w" aria-hidden="true"><span style={{ '--i': i } as CSSProperties}>{w}</span></span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </h2>
  );
}
