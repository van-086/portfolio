import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement>;
const base = { viewBox: '0 0 24 24', 'aria-hidden': true } as const;

export const ArrowRight = (p: P) => <svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export const ArrowUpRight = (p: P) => <svg {...base} {...p}><path d="M7 17 17 7M8 7h9v9" /></svg>;
export const ArrowUp = (p: P) => <svg {...base} {...p}><path d="M12 19V5M6 11l6-6 6 6" /></svg>;
export const SearchIcon = (p: P) => <svg {...base} {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>;
export const CloseIcon = (p: P) => <svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>;
export const MenuIcon = (p: P) => <svg {...base} {...p}><path d="M4 7h16M4 12h16M4 17h10" /></svg>;
export const SunIcon = (p: P) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
);
export const MoonIcon = (p: P) => <svg {...base} {...p}><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" /></svg>;

/* stack card icons; pathLength="1" lets CSS draw any shape */
export const StackIcons = {
  database: () => (
    <svg {...base}><ellipse pathLength={1} cx="12" cy="5" rx="8" ry="3" /><path pathLength={1} d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></svg>
  ),
  screen: () => (
    <svg {...base}><rect pathLength={1} x="3" y="4" width="18" height="14" rx="2" /><path pathLength={1} d="M8 21h8M9 9l-2 2 2 2M15 9l2 2-2 2" /></svg>
  ),
  server: () => (
    <svg {...base}><rect pathLength={1} x="3" y="3" width="18" height="7" rx="1.5" /><rect pathLength={1} x="3" y="14" width="18" height="7" rx="1.5" /><path pathLength={1} d="M7 6.5h.01M7 17.5h.01" /></svg>
  ),
};
