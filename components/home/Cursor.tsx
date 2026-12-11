'use client';

import { useEffect, useRef } from 'react';
import { hasFinePointer, lerp, prefersReducedMotion } from '@/lib/utils';

const TARGETS = 'a, button, [data-cursor], input, textarea';

/**
 * Custom cursor (dot + trailing ring that shows a label over [data-cursor])
 * and the magnetic pull on [data-magnetic] elements. Desktop only.
 */
export function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const ring = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    const cursor = root.current!;
    document.body.classList.add('has-cursor');
    const pos = { x: innerWidth / 2, y: innerHeight / 2 };
    const ringPos = { ...pos };
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX; pos.y = e.clientY;
      dot.current!.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
    };
    const loop = () => {
      ringPos.x = lerp(ringPos.x, pos.x, 0.18);
      ringPos.y = lerp(ringPos.y, pos.y, 0.18);
      ring.current!.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onOver = (e: PointerEvent) => {
      const target = (e.target as Element).closest?.(TARGETS);
      if (!target) return;
      const text = target.getAttribute('data-cursor');
      if (text) { label.current!.textContent = text; cursor.classList.add('is-label'); }
      else cursor.classList.add('is-hover');
    };
    const onOut = (e: PointerEvent) => {
      const target = (e.target as Element).closest?.(TARGETS);
      if (target && !target.contains(e.relatedTarget as Node)) cursor.classList.remove('is-hover', 'is-label');
    };
    const hide = () => { cursor.style.opacity = '0'; };
    const show = () => { cursor.style.opacity = '1'; };

    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerover', onOver);
    document.addEventListener('pointerout', onOut);
    document.documentElement.addEventListener('pointerleave', hide);
    document.documentElement.addEventListener('pointerenter', show);

    // magnetic pull
    const magnets = [...document.querySelectorAll<HTMLElement>('[data-magnetic]')];
    const offs = magnets.map((el) => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
      };
      const leave = () => {
        el.animate([{ transform: el.style.transform || 'none' }, { transform: 'translate(0,0)' }], { duration: 600, easing: 'cubic-bezier(.3,1.6,.4,1)' });
        el.style.transform = '';
      };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); el.style.transform = ''; };
    });

    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerout', onOut);
      document.documentElement.removeEventListener('pointerleave', hide);
      document.documentElement.removeEventListener('pointerenter', show);
      offs.forEach((off) => off());
    };
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="cursor pointer-events-none fixed inset-0 z-[150] hidden [.has-cursor_&]:block">
      <span ref={dot} className="cursor__dot fixed top-0 left-0 -mt-[3px] -ml-[3px] size-1.5 rounded-full bg-accent will-change-transform" />
      <span
        ref={ring}
        className="cursor__ring fixed top-0 left-0 -mt-5 -ml-5 grid size-10 place-items-center rounded-full border border-[var(--cursor-ring)] will-change-transform"
      >
        <span ref={label} className="cursor__label font-mono text-[11px] tracking-[.06em] text-bg uppercase opacity-0 transition-opacity duration-200" />
      </span>
    </div>
  );
}
