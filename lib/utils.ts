export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(' ');

export const pad2 = (n: number) => String(n).padStart(2, '0');

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const EASE = 'cubic-bezier(.2,.8,.2,1)';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const hasFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export const isMacLike = () => {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  return /Mac|iPhone|iPad/i.test(nav.userAgentData?.platform || navigator.platform || '');
};

/** Formats YYYY-MM-DD as "11 Dec 2026" (UTC, so server and browser agree). */
export const formatDate = (d: string) => {
  const date = new Date(`${d}T00:00:00Z`);
  return isNaN(date.getTime()) ? '' : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
};

/** Smooth open/close height animation for a <details> element's summary click. */
export function animateDetails(d: HTMLDetailsElement, e: { preventDefault(): void }, duration = 450) {
  if (prefersReducedMotion()) return;
  const summary = d.querySelector('summary');
  if (!summary) return;
  e.preventDefault();
  if (d.dataset.animating) return;
  d.dataset.animating = '1';
  const from = d.offsetHeight;
  const borders = d.offsetHeight - d.clientHeight;
  const opening = !d.open;
  if (opening) d.open = true;
  const to = opening ? d.offsetHeight : summary.offsetHeight + borders;
  d.style.overflow = 'hidden';
  d.animate({ height: [`${from}px`, `${to}px`] }, { duration, easing: EASE }).onfinish = () => {
    if (!opening) d.open = false;
    d.style.overflow = '';
    delete d.dataset.animating;
  };
}
