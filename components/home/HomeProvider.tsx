'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Category } from '@/lib/projects';

type Filter = Category | 'all';

type HomeState = {
  /** true once the preloader has finished: starts the hero intro */
  ready: boolean;
  setReady: () => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  searchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  /** index of the project shown in the case-study popup, or null */
  project: number | null;
  openProject: (i: number) => void;
  closeProject: () => void;
  filter: Filter;
  setFilter: (f: Filter) => void;
};

const HomeContext = createContext<HomeState | null>(null);

export function useHome() {
  const ctx = useContext(HomeContext);
  if (!ctx) throw new Error('useHome must be used inside <HomeProvider>');
  return ctx;
}

/** Shared state for the homepage: preloader, mobile menu, search, project popup and filter. */
export function HomeProvider({ children }: { children: ReactNode }) {
  const [ready, setReadyState] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [project, setProject] = useState<number | null>(null);
  const [filter, setFilter] = useState<Filter>('all');

  const setReady = useCallback(() => setReadyState(true), []);
  const openProject = useCallback((i: number) => { setSearchOpen(false); setProject(i); }, []);
  const closeProject = useCallback(() => setProject(null), []);
  const openSearch = useCallback(() => { setProject(null); setMenuOpen(false); setSearchOpen(true); }, []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  // stop the page scrolling behind any open overlay
  useEffect(() => {
    document.body.classList.toggle('is-locked', menuOpen || searchOpen || project !== null);
  }, [menuOpen, searchOpen, project]);

  // Ctrl / Cmd + K toggles search; Escape closes the top-most overlay
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (searchOpen) setSearchOpen(false); else openSearch();
        return;
      }
      if (e.key !== 'Escape') return;
      if (searchOpen) setSearchOpen(false);
      else if (project !== null) setProject(null);
      else if (menuOpen) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [searchOpen, project, menuOpen, openSearch]);

  const value = useMemo(
    () => ({ ready, setReady, menuOpen, setMenuOpen, searchOpen, openSearch, closeSearch, project, openProject, closeProject, filter, setFilter }),
    [ready, setReady, menuOpen, searchOpen, openSearch, closeSearch, project, openProject, closeProject, filter],
  );
  return <HomeContext.Provider value={value}>{children}</HomeContext.Provider>;
}
