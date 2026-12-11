/* Shared Tailwind class strings, so buttons and chips look the same everywhere. */

/** Pill button with a fill that sweeps up from below on hover. */
const btnBase =
  'group/btn relative isolate inline-flex min-h-[54px] items-center justify-center gap-2.5 overflow-hidden rounded-full px-[30px] text-[15px] font-semibold ' +
  'transition-[color,border-color] duration-400 ease-soft ' +
  'before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:translate-y-[101%] before:transition-transform before:duration-500 before:ease-soft before:content-[""] hover:before:translate-y-0 ' +
  '[&_svg]:size-4 [&_svg]:stroke-[2.2] [&_svg]:transition-transform [&_svg]:duration-400 [&_svg]:ease-soft hover:[&_svg]:translate-x-1';

export const btnPrimary = `${btnBase} bg-accent text-bg before:bg-fg`;
export const btnGhost = `${btnBase} border border-line-2 text-fg before:bg-fg hover:border-fg hover:text-bg`;

/** Filter chip; pass `active` to highlight it. */
export const chip = (active: boolean) =>
  'min-h-11 rounded-full border px-5 text-sm font-medium transition-[background,color,border-color] duration-300 ' +
  (active ? 'border-accent bg-accent font-semibold text-bg' : 'border-line-2 text-fg-2 hover:border-accent');

/** Round 40px icon button used in the top bars. */
export const iconBtnBase =
  'h-10 items-center justify-center gap-2.5 rounded-full border border-line-2 text-fg-2 transition-[border-color,color,background] duration-300 hover:border-accent hover:text-fg [&_svg]:size-[17px]';
export const iconBtn = `inline-flex ${iconBtnBase}`;

export const tagList = 'flex flex-wrap gap-2';
export const tag = 'rounded-full bg-chip px-3 py-1.5 font-mono text-xs text-fg-2';
export const tagSm = 'rounded-full bg-chip px-[11px] py-[5px] font-mono text-[11px] text-fg-2';
export const tagXs = 'rounded-full bg-chip px-2.5 py-1 font-mono text-[11px] text-fg-2';
