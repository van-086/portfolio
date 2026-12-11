'use client';

import { useEffect, useRef, type ElementType, type ReactNode } from 'react';
import { EASE, prefersReducedMotion } from '@/lib/utils';

/** Slides its content in when the page opens. */
export function Enter({ as: Tag = 'div', className, children }: { as?: ElementType; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    ref.current?.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: EASE });
  }, []);
  return <Tag ref={ref} className={className}>{children}</Tag>;
}
