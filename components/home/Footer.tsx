'use client';

import { ArrowUp } from '@/components/ui/icons';

export function Footer() {
  return (
    <footer className="border-t border-line-soft py-7 text-[13px] text-dim">
      <div className="container-page flex flex-wrap items-center justify-between gap-4">
        <span>
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Sovan. Built with Next.js &amp; Tailwind CSS.
        </span>
        <a
          href="#top"
          aria-label="Back to top"
          data-magnetic=""
          className="grid size-12 place-items-center rounded-full border border-line-2 text-fg transition-[background,color,border-color] duration-300 hover:border-accent hover:bg-accent hover:text-bg [&_svg]:size-[18px]"
        >
          <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
