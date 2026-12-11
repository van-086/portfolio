'use client';

import { useEffect, useRef, type MouseEvent } from 'react';
import { animateDetails, prefersReducedMotion } from '@/lib/utils';

/** Rendered note HTML with copy buttons, smooth Q&A and blocks that fade in on scroll. */
export function NoteBody({ html }: { html: string }) {
  const prose = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = prose.current;
    if (!el || prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    el.classList.add('reveal-ready');
    [...el.children].forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [html]);

  const onClick = async (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;

    const summary = target.closest('summary');
    if (summary?.parentElement?.classList.contains('qa__item')) {
      animateDetails(summary.parentElement as HTMLDetailsElement, e, 420);
      return;
    }

    const btn = target.closest<HTMLButtonElement>('[data-copy-code]');
    if (!btn) return;
    const code = btn.closest('.code')?.querySelector('code')?.textContent || '';
    try {
      await navigator.clipboard.writeText(code);
      btn.textContent = 'Copied';
    } catch {
      btn.textContent = 'Select & copy';
    }
    setTimeout(() => { btn.textContent = 'Copy'; }, 1600);
  };

  return <div ref={prose} className="note-prose" onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />;
}
