'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useHome } from './HomeProvider';
import { Overlay } from './Overlay';
import { ArrowRight, SearchIcon } from '@/components/ui/icons';
import { PROJECTS } from '@/lib/projects';
import { FAQS, NAV_LINKS } from '@/lib/site';
import { cn, prefersReducedMotion } from '@/lib/utils';

export type SearchNote = { slug: string; title: string; tech: string; text: string };

type Item = { type: 'Section' | 'Project' | 'FAQ' | 'Note'; title: string; sub?: string; text: string; go: () => void };

const BONUS: Record<Item['type'], number> = { Project: 0.2, Note: 0.15, FAQ: 0.1, Section: 0 };

/** Ctrl / Cmd + K search over sections, projects, FAQ and notes. */
export function SearchDialog({ notes }: { notes: SearchNote[] }) {
  const { searchOpen, closeSearch, openProject, filter, setFilter } = useHome();
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [sectionText, setSectionText] = useState<Record<string, string>>({});

  // read each section's text when search opens, so it can be searched too
  useEffect(() => {
    if (!searchOpen) return;
    setQuery('');
    setActive(0);
    const text: Record<string, string> = {};
    NAV_LINKS.forEach((l) => { text[l.id] = document.getElementById(l.id)?.textContent?.replace(/\s+/g, ' ') || ''; });
    setSectionText(text);
  }, [searchOpen]);

  const smooth = () => (prefersReducedMotion() ? 'auto' : 'smooth') as ScrollBehavior;

  const items = useMemo(() => {
    const sections: Item[] = NAV_LINKS.map((l) => ({
      type: 'Section', title: l.label, text: sectionText[l.id] || '',
      go: () => document.getElementById(l.id)?.scrollIntoView({ behavior: smooth(), block: 'start' }),
    }));
    const projects: Item[] = PROJECTS.map((p, i) => ({
      type: 'Project', title: p.title, sub: p.kind,
      text: [p.kind, p.desc, p.challenge, p.approach, ...p.stack, ...p.features, ...p.cats].join(' '),
      go: () => { if (filter !== 'all' && !p.cats.includes(filter)) setFilter('all'); openProject(i); },
    }));
    const faqs: Item[] = FAQS.map((f, i) => ({
      type: 'FAQ', title: f.q, text: `${f.q} ${f.a}`,
      go: () => {
        const d = document.getElementById(`faq-${i}`) as HTMLDetailsElement | null;
        if (!d) return;
        d.open = true;
        d.scrollIntoView({ behavior: smooth(), block: 'center' });
      },
    }));
    const noteItems: Item[] = notes.map((n) => ({
      type: 'Note', title: n.title, sub: n.tech, text: n.text,
      go: () => router.push(`/notes/${n.slug}`),
    }));
    return { sections, projects, all: [...sections, ...projects, ...faqs, ...noteItems] };
  }, [sectionText, notes, filter, setFilter, openProject, router]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [...items.sections, ...items.projects];
    return items.all
      .map((it) => {
        const t = it.title.toLowerCase();
        const score = t.startsWith(q) ? 3 : t.includes(q) ? 2 : it.text.toLowerCase().includes(q) ? 1 : 0;
        // on equal scores, list projects first, then notes, then FAQ, then sections
        return { it, score: score && score + BONUS[it.type] };
      })
      .filter((r) => r.score)
      .sort((a, b) => b.score - a.score)
      .map((r) => r.it)
      .slice(0, 10);
  }, [query, items]);

  useEffect(() => { setActive(0); }, [query]);
  useEffect(() => {
    list.current?.querySelector(`#sr-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const run = (i: number) => {
    const it = results[i];
    if (!it) return;
    closeSearch();
    it.go();
  };
  const move = (d: number) => results.length && setActive((a) => (a + d + results.length) % results.length);

  return (
    <Overlay
      open={searchOpen}
      onClose={closeSearch}
      initialFocus={input}
      aria-label="Search the site"
      className="items-start justify-items-center pt-[12vh]"
      panelClassName={cn('flex max-h-[72vh] w-[min(620px,100%)] flex-col overflow-hidden', !searchOpen && '-translate-y-4 scale-[.98]')}
    >
      <div className="flex items-center gap-3 border-b border-line px-5 py-[18px]">
        <SearchIcon className="size-5 flex-none text-dim" />
        <input
          ref={input}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
            else if (e.key === 'Enter') { e.preventDefault(); run(active); }
          }}
          placeholder="Search projects, skills, sections…"
          autoComplete="off"
          spellCheck={false}
          role="combobox"
          aria-expanded="true"
          aria-controls="search-results"
          aria-activedescendant={results.length ? `sr-${active}` : undefined}
          aria-label="Search"
          className="min-w-0 flex-1 border-0 bg-transparent text-lg text-fg outline-0 placeholder:text-dim"
        />
        <button type="button" onClick={closeSearch} aria-label="Close search" className="rounded-lg border border-line-2 px-2.5 py-1 font-mono text-[11px] text-dim hover:border-accent hover:text-fg">
          Esc
        </button>
      </div>

      <ul ref={list} id="search-results" role="listbox" className="no-scrollbar overflow-y-auto p-2">
        {results.length ? results.map((it, i) => (
          <li key={`${it.type}-${it.title}`} id={`sr-${i}`} role="option" aria-selected={i === active}>
            <button
              type="button"
              tabIndex={-1}
              onClick={() => run(i)}
              onPointerMove={() => i !== active && setActive(i)}
              className={cn(
                'group/res grid w-full grid-cols-[76px_1fr_auto_18px] items-center gap-3 rounded-xl px-3.5 py-3 text-left transition-colors duration-200 max-[560px]:grid-cols-[1fr_18px]',
                i === active && 'bg-surface-2 shadow-[inset_0_0_0_1px_var(--line-2)]',
              )}
            >
              <span className="font-mono text-[11px] tracking-[.08em] text-accent uppercase max-[560px]:hidden">{it.type}</span>
              <span className="truncate font-medium">{it.title}</span>
              <span className="text-[13px] text-dim max-[560px]:hidden">{it.sub}</span>
              <ArrowRight className={cn('size-4 transition-opacity duration-200', i === active ? 'text-accent opacity-100' : 'text-dim opacity-0')} />
            </button>
          </li>
        )) : (
          <li className="px-3.5 py-7 text-center text-dim">No results for “{query.trim()}”.</li>
        )}
      </ul>
      <div className="flex gap-5 border-t border-line px-5 py-3 font-mono text-[11px] text-dim">
        <span>↑ ↓ to move</span><span>Enter to open</span>
      </div>
    </Overlay>
  );
}
