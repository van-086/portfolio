import type { CSSProperties } from 'react';
import { MOCKUPS } from '@/components/mockups';
import type { Project } from '@/lib/projects';

/** Card / popup backdrop colors for a project. */
export const tintStyle = (p: Project) => ({ '--tint': p.tint || '#1A1A22', '--hi': p.hi || '#C8F65D' }) as CSSProperties;

const captionCls = 'pointer-events-none absolute bottom-5 left-[22px] z-[3] font-mono text-[11.5px] tracking-[.1em] text-[rgba(237,237,239,.55)] uppercase';

/** What fills a project's visual: real screenshot > HTML mockup > grid pattern. */
export function ProjectVisual({ project: p }: { project: Project }) {
  const caption = <span className={captionCls}>{p.caption || (p.image ? 'Screenshot' : 'Illustrative UI')}</span>;
  if (p.image) {
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.image}
          alt={`${p.title} preview`}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-800 ease-soft group-hover/card:scale-[1.04]"
        />
        {caption}
      </>
    );
  }
  const Mock = p.mock ? MOCKUPS[p.mock] : null;
  if (Mock) {
    return (
      <>
        <div className="mk-stage" aria-hidden="true"><Mock /></div>
        {caption}
      </>
    );
  }
  return (
    <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 size-full stroke-[1.2]">
      {Array.from({ length: 17 }, (_, i) => <path key={`x${i}`} d={`M${i * 25} 0V200`} stroke="#2E2E36" />)}
      {Array.from({ length: 9 }, (_, i) => <path key={`y${i}`} d={`M0 ${i * 25}H400`} stroke="#2E2E36" />)}
      <rect x="100" y="50" width="125" height="75" stroke="#C8F65D" strokeWidth="1.6" />
    </svg>
  );
}
