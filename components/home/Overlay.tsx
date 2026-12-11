'use client';

import { useEffect, useRef, type KeyboardEvent, type ReactNode, type RefObject } from 'react';
import { cn } from '@/lib/utils';

type OverlayProps = {
  open: boolean;
  onClose: () => void;
  /** element that gets focus when the overlay opens */
  initialFocus: RefObject<HTMLElement | null>;
  className?: string;
  panelClassName?: string;
  panelRef?: RefObject<HTMLDivElement | null>;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  children: ReactNode;
};

/** Popup shell: blurred backdrop, animated panel, focus kept inside, focus returned on close. */
export function Overlay({ open, onClose, initialFocus, className, panelClassName, panelRef, children, ...aria }: OverlayProps) {
  const root = useRef<HTMLDivElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      returnTo.current = document.activeElement as HTMLElement | null;
      // wait a frame so the panel is visible and can take focus
      const id = requestAnimationFrame(() => initialFocus.current?.focus());
      return () => cancelAnimationFrame(id);
    }
    const back = returnTo.current;
    if (back && document.contains(back)) back.focus({ preventScroll: true });
    returnTo.current = null;
  }, [open, initialFocus]);

  // keep Tab inside the open overlay
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab' || !root.current) return;
    const f = [...root.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]):not([tabindex="-1"]), input')].filter((el) => el.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  };

  return (
    <div
      ref={root}
      aria-hidden={!open}
      inert={!open}
      onKeyDown={onKeyDown}
      className={cn(
        'fixed inset-0 z-[120] grid p-5 transition-[visibility] duration-600',
        open ? 'visible' : 'invisible',
        className,
      )}
    >
      <div
        onClick={onClose}
        className={cn('absolute inset-0 bg-backdrop backdrop-blur-[8px] transition-opacity duration-400', open ? 'opacity-100' : 'opacity-0')}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        {...aria}
        className={cn(
          'no-scrollbar relative rounded-[26px] border border-line-2 bg-surface transition-[opacity,translate,scale] duration-600 ease-soft',
          open ? 'translate-y-0 scale-100 opacity-100' : 'opacity-0',
          panelClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
