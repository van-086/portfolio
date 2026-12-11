'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { MenuIcon, SearchIcon } from '@/components/ui/icons';
import { iconBtnBase } from '@/components/ui/styles';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { cn, isMacLike } from '@/lib/utils';

export type SideGroup = { tech: string; notes: { slug: string; title: string; text: string }[] };

const sideLink =
  'relative flex justify-between gap-2.5 rounded-[9px] px-3 py-[7px] text-sm leading-[1.4] transition-[background,color,padding] duration-300 ease-soft';

/** Notes top bar + sidebar (search, grouped links). Pages render the middle and right columns. */
export function NotesShell({ groups, total, children }: { groups: SideGroup[]; total: number; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const active = decodeURIComponent(pathname.replace(/^\/notes\/?/, ''));
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [kbd, setKbd] = useState('Ctrl K');
  const sidebar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLInputElement>(null);

  useEffect(() => { setKbd(isMacLike() ? '⌘K' : 'Ctrl K'); }, []);
  // close the mobile sidebar after navigating
  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(true);
        search.current?.focus();
        search.current?.select();
      } else if (e.key === 'Escape') setOpen(false);
    };
    // tap outside the open sidebar to close it
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!sidebar.current?.contains(t) && !toggle.current?.contains(t)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick); };
  }, []);

  const q = query.trim().toLowerCase();
  const filtered = groups
    .map((g) => ({ ...g, notes: g.notes.filter((n) => !q || n.text.includes(q)) }))
    .filter((g) => g.notes.length);
  const first = filtered[0]?.notes[0];

  return (
    <>
      <header className="sticky top-0 z-50 h-16 border-b border-line-soft bg-nav backdrop-blur-[14px]">
        <div className="mx-auto flex h-full max-w-[1440px] items-center gap-3.5 px-pad">
          <Link href="/" className="font-display text-xl font-bold tracking-[-.02em]">sovan<span className="text-accent">.</span>dev</Link>
          <span className="font-mono text-[13px] text-dim max-[880px]:hidden">/ notes</span>
          <div className="ml-auto flex items-center gap-2.5">
            <Link href="/" className="rounded-full border border-line-2 px-3.5 py-2 text-sm text-fg-2 transition-[border-color,color] duration-300 hover:border-accent hover:text-fg max-[560px]:hidden">
              ← Portfolio
            </Link>
            <button
              ref={toggle}
              type="button"
              className={cn(iconBtnBase, 'hidden w-10 max-[880px]:inline-flex')}
              aria-label="Show notes list"
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <MenuIcon />
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] grid-cols-[250px_minmax(0,1fr)_210px] gap-[clamp(32px,4vw,64px)] px-pad max-[1180px]:grid-cols-[240px_minmax(0,1fr)] max-[880px]:grid-cols-1">
        <aside
          ref={sidebar}
          className={cn(
            'sticky top-16 h-[calc(100svh-64px)] self-start overflow-y-auto pt-7 pr-1.5 pb-10 [scrollbar-width:thin]',
            // mobile: a panel that slides in from the left (self-stretch keeps it at screen height so it scrolls)
            'max-[880px]:fixed max-[880px]:bottom-0 max-[880px]:left-0 max-[880px]:z-40 max-[880px]:h-auto max-[880px]:w-[min(320px,86vw)] max-[880px]:self-stretch max-[880px]:overscroll-contain',
            'max-[880px]:border-r max-[880px]:border-line max-[880px]:bg-bg max-[880px]:px-pad max-[880px]:pt-6 max-[880px]:shadow-[30px_0_60px_rgba(0,0,0,.25)] max-[880px]:transition-transform max-[880px]:duration-450 max-[880px]:ease-soft',
            open ? 'max-[880px]:translate-x-0' : 'max-[880px]:-translate-x-[102%]',
          )}
        >
          <label className="mb-6 flex h-[42px] items-center gap-2.5 rounded-xl border border-line-2 bg-surface pr-2.5 pl-3.5 transition-[border-color] duration-300 focus-within:border-accent">
            <SearchIcon className="size-4 flex-none text-dim" />
            <input
              ref={search}
              type="search"
              placeholder="Search notes"
              aria-label="Search notes"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && first) { router.push(`/notes/${first.slug}`); e.currentTarget.blur(); }
                else if (e.key === 'Escape') { setQuery(''); e.currentTarget.blur(); }
              }}
              className="min-w-0 flex-1 border-0 bg-transparent text-sm text-fg outline-0 [&::-webkit-search-cancel-button]:hidden"
            />
            <kbd className="rounded-md bg-chip px-[7px] py-0.5 font-mono text-[10.5px] text-dim">{kbd}</kbd>
          </label>

          <nav aria-label="Notes">
            <Link
              href="/notes"
              aria-current={active === '' ? 'page' : undefined}
              className={cn(sideLink, active === '' ? 'bg-surface-2 font-medium text-fg shadow-[inset_2px_0_0_var(--accent)]' : 'text-fg-2 hover:bg-surface hover:pl-4 hover:text-fg')}
            >
              Overview <span className="font-mono text-[11px] text-dim">{total}</span>
            </Link>
            {filtered.map((g) => (
              <div key={g.tech} className="mt-[22px]">
                <p className="mb-1.5 pl-3 font-mono text-[11px] tracking-[.1em] text-accent uppercase">{g.tech}</p>
                {g.notes.map((n) => (
                  <Link
                    key={n.slug}
                    href={`/notes/${n.slug}`}
                    aria-current={active === n.slug ? 'page' : undefined}
                    className={cn(sideLink, active === n.slug ? 'bg-surface-2 font-medium text-fg shadow-[inset_2px_0_0_var(--accent)]' : 'text-fg-2 hover:bg-surface hover:pl-4 hover:text-fg')}
                  >
                    {n.title}
                  </Link>
                ))}
              </div>
            ))}
            {!filtered.length && <p className="p-3 text-sm text-dim">No notes match.</p>}
          </nav>
        </aside>

        {children}
      </div>
    </>
  );
}
