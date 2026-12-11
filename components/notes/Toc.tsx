'use client';

import { useEffect, useState } from 'react';
import type { Heading } from '@/lib/markdown';
import { cn, prefersReducedMotion } from '@/lib/utils';

/** "On this page" list that follows the section you're reading. */
export function Toc({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-80px 0px -70% 0px' });
    headings.forEach((h) => { const el = document.getElementById(h.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [headings]);

  return (
    <aside aria-label="On this page" className="sticky top-16 max-h-[calc(100svh-64px)] self-start overflow-y-auto pt-12 pb-10 max-[1180px]:hidden">
      {headings.length > 0 && (
        <>
          <p className="mb-3 font-mono text-[11px] tracking-[.1em] text-dim uppercase">On this page</p>
          {headings.map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => document.getElementById(h.id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })}
              className={cn(
                'block w-full border-l py-1.5 text-left text-[13.5px] leading-[1.4] transition-[color,border-color,padding] duration-300 ease-soft hover:text-fg',
                active === h.id ? 'border-accent pl-[18px] text-accent' : 'border-line-2 pl-3.5 text-dim',
              )}
            >
              {h.text}
            </button>
          ))}
        </>
      )}
    </aside>
  );
}
