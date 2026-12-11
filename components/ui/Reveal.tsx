'use client';

import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from 'react';
import { useReveal } from '@/lib/hooks';
import { cn } from '@/lib/utils';

type RevealProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  /** position among its siblings: each step waits 80ms more (max 6) */
  index?: number;
  /** show it now, without waiting to be scrolled to */
  forceIn?: boolean;
  children?: ReactNode;
  [key: `data-${string}`]: string | undefined;
};

/** Fades and slides its content up the first time it scrolls into view. */
export function Reveal({ as: Tag = 'div', index = 0, forceIn = false, className, style, children, ...rest }: RevealProps) {
  const [ref, inView] = useReveal<HTMLElement>();
  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={cn(className, (inView || forceIn) && 'is-in')}
      style={{ '--d': `${Math.min(index, 6) * 0.08}s`, ...style } as CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  );
}
