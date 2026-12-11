'use client';

import { useEffect, useRef, useState } from 'react';
import { useHome } from './HomeProvider';
import { SearchIcon } from '@/components/ui/icons';
import { iconBtn } from '@/components/ui/styles';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { NAV_LINKS } from '@/lib/site';
import { cn, isMacLike } from '@/lib/utils';

const clockFmt = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Bangkok' });

export function Nav() {
  const { menuOpen, setMenuOpen, openSearch } = useHome();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState('');
  const [clock, setClock] = useState('--:--');
  const [kbd, setKbd] = useState('Ctrl K');
  const menuRef = useRef(menuOpen);
  menuRef.current = menuOpen;

  // solid background once scrolled; hides while scrolling down
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setScrolled(y > 20);
      setHidden(!menuRef.current && y > last && y > 400);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { if (menuOpen) setHidden(false); }, [menuOpen]);

  // highlight the link of the section in the middle of the screen
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // local time (UTC+7) and the shortcut label for this OS
  useEffect(() => {
    const fmt = clockFmt();
    const tick = () => setClock(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    setKbd(isMacLike() ? '⌘K' : 'Ctrl K');
    return () => clearInterval(id);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b border-transparent transition-[translate,background,border-color] duration-500 ease-soft',
        scrolled && 'border-line-soft bg-nav backdrop-blur-[14px]',
        hidden && '-translate-y-full',
      )}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <a href="#top" className="inline-block font-display text-xl font-bold tracking-[-.02em]" data-magnetic="">
          sovan<span className="text-accent">.</span>dev
        </a>

        <nav className="flex gap-8 text-sm max-[960px]:hidden" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={cn(
                'relative py-1.5 transition-colors duration-250 hover:text-fg',
                'after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-400 after:ease-soft after:content-[""]',
                'hover:after:origin-left hover:after:scale-x-100',
                active === l.id ? 'text-fg after:origin-left after:scale-x-100' : 'text-fg-2',
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5 max-[960px]:gap-2.5">
          <span className="font-mono text-xs text-dim max-[960px]:hidden" title="My local time">{clock} · UTC+7</span>
          <button type="button" onClick={openSearch} className={cn(iconBtn, 'pr-2 pl-3.5 max-[960px]:w-10 max-[960px]:p-0')} aria-label="Search the site" title="Search">
            <SearchIcon />
            <kbd className="rounded-full bg-chip px-2 py-[3px] font-mono text-[11px] text-dim max-[960px]:hidden">{kbd}</kbd>
          </button>
          <ThemeToggle />
          <button
            type="button"
            className="relative hidden size-11 max-[960px]:block"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={cn('absolute inset-x-[11px] h-0.5 bg-fg transition-[transform,top] duration-400 ease-soft', menuOpen ? 'top-[21px] rotate-45' : 'top-[17px]')} />
            <span className={cn('absolute inset-x-[11px] h-0.5 bg-fg transition-[transform,top] duration-400 ease-soft', menuOpen ? 'top-[21px] -rotate-45' : 'top-[25px]')} />
          </button>
        </div>
      </div>
    </header>
  );
}

export function MobileMenu() {
  const { menuOpen, setMenuOpen } = useHome();
  return (
    <div
      aria-hidden={!menuOpen}
      inert={!menuOpen}
      className={cn(
        'fixed inset-0 z-[45] flex items-center bg-bg px-pad pt-24 pb-10',
        '[transition:clip-path_.8s_var(--ease-in-out),visibility_.8s]',
        menuOpen ? 'visible [clip-path:circle(150%_at_calc(100%-44px)_36px)]' : 'invisible [clip-path:circle(0%_at_calc(100%-44px)_36px)]',
      )}
    >
      <nav className="grid gap-2" aria-label="Mobile">
        {NAV_LINKS.map((l, i) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            onClick={() => setMenuOpen(false)}
            className={cn(
              'flex items-baseline gap-3.5 font-display text-[clamp(40px,11vw,72px)] leading-[1.05] font-bold tracking-[-.04em] hover:text-accent',
              '[transition:opacity_.5s,transform_.6s_var(--ease),color_.2s]',
              menuOpen ? 'opacity-100 [transform:none]' : 'opacity-0 [transform:translateY(40px)]',
            )}
            style={{ transitionDelay: menuOpen ? `${0.25 + i * 0.05}s` : '0s' }}
          >
            <small className="font-mono text-[13px] font-normal tracking-normal text-accent">{String(i + 1).padStart(2, '0')}</small>
            {l.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
