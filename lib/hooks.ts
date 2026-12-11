'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Returns a ref and whether the element has scrolled into view.
 * Once true it stays true (the element reveals once).
 */
export function useReveal<T extends Element>(options: IntersectionObserverInit = { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  const { threshold, rootMargin } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (!('IntersectionObserver' in window)) { setInView(true); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold, rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [inView, threshold, rootMargin]);

  return [ref, inView] as const;
}
