'use client';

import { useEffect, useState } from 'react';
import { MoonIcon, SunIcon } from './icons';
import { iconBtn } from './styles';
import { cn } from '@/lib/utils';

type Theme = 'light' | 'dark';

function applyTheme(theme: Theme, save: boolean) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#F5F5F0' : '#0A0A0C');
  if (save) { try { localStorage.setItem('theme', theme); } catch { /* storage blocked */ } }
  // the hero canvas re-reads its colors on this event
  document.dispatchEvent(new Event('themechange'));
}

/** Sun / moon button. The saved theme is applied before paint by the script in app/layout.tsx. */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('dark');
  useEffect(() => { setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'); }, []);
  const light = theme === 'light';
  return (
    <button
      type="button"
      className={cn(iconBtn, 'w-10')}
      aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}
      title={light ? 'Dark theme' : 'Light theme'}
      onClick={() => { const next: Theme = light ? 'dark' : 'light'; applyTheme(next, true); setTheme(next); }}
    >
      {/* icons follow the html attribute, so they are right even before React loads */}
      <SunIcon className="block light:hidden" />
      <MoonIcon className="hidden light:block" />
    </button>
  );
}
