/* =========================================================
   Notes page: reads the Markdown notes written in notes.html,
   renders them, and handles the sidebar, search, contents
   list, Q&A, copy buttons and theme. No libraries.
   ========================================================= */
(() => {
  'use strict';

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const esc = (str) => String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------
     1. Read the notes from <script type="text/markdown" data-note>
     ------------------------------------------------------ */
  // remove the shared indentation so notes can be indented in the HTML
  function dedent(text) {
    const lines = text.replace(/\r/g, '').replace(/\t/g, '  ').split('\n');
    while (lines.length && !lines[0].trim()) lines.shift();
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
    const cut = indents.length ? Math.min(...indents) : 0;
    return lines.map((l) => l.slice(cut)).join('\n');
  }

  const NOTES = $$('script[type="text/markdown"][data-note]').map((el) => {
    // notes write <\/script>, <\/body>, <\/head>, <\/html> and <\!-- so the block
    // can't end early (and dev servers can't inject code into it); undo that here
    const md = dedent(el.textContent)
      .replace(/<\\\/(script|body|head|html)>/gi, '</$1>')
      .replace(/<\\!--/g, '<!--');
    return {
      slug: el.dataset.slug,
      title: el.dataset.title || el.dataset.slug,
      tech: el.dataset.tech || 'Other',
      level: el.dataset.level || '',
      date: el.dataset.date || '',
      summary: el.dataset.summary || '',
      tags: (el.dataset.tags || '').split(',').map((t) => t.trim()).filter(Boolean),
      md,
      minutes: Math.max(1, Math.round(md.split(/\s+/).length / 200))
    };
  }).filter((n) => n.slug);

  const TECHS = [...new Set(NOTES.map((n) => n.tech))];
  const byDate = [...NOTES].sort((a, b) => b.date.localeCompare(a.date));
  const formatDate = (d) => {
    const date = new Date(`${d}T00:00:00`);
    return isNaN(date) ? '' : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };
  const slugify = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  /* ------------------------------------------------------
     2. Small Markdown renderer
     Supports: ## headings, paragraphs, **bold**, *italic*, `code`,
     [links](url), - lists, 1. lists, > quotes and > **Tip:** callouts,
     | tables |, --- rules and ``` code blocks ``` (```lang title).
     ------------------------------------------------------ */
  function inline(raw) {
    return raw.split(/(`[^`]+`)/g).map((part, i) => {
      if (i % 2) return `<code>${esc(part.slice(1, -1))}</code>`;
      let s = esc(part);
      s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, text, url) => {
        const ok = /^(https?:|mailto:|#|\.{0,2}\/|[\w-]+\.html)/i.test(url);
        const ext = /^https?:/i.test(url);
        return `<a href="${ok ? url : '#'}"${ext ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
      });
      s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      s = s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>');
      return s;
    }).join('');
  }

  // light highlighting: dim comments in code blocks
  function highlight(escaped, lang) {
    const hash = /^(bash|sh|shell|zsh|env|dotenv|ini|yaml|yml|nginx|dockerfile|conf|toml|python|py)$/i.test(lang);
    const slash = /^(js|jsx|ts|tsx|javascript|typescript|php|css|scss|json|go|java|c|cpp)$/i.test(lang);
    if (!hash && !slash) return escaped;
    return escaped.split('\n').map((line) => {
      const re = hash ? /(^|\s)(#.*)$/ : /(^|\s)(\/\/.*)$/;
      return line.replace(re, '$1<span class="tok-c">$2</span>');
    }).join('\n');
  }

  function codeBlock(code, lang, title) {
    return `<div class="code">
      <div class="code__bar"><span>${esc(title || lang || 'code')}</span><button class="code__copy" type="button" data-copy-code>Copy</button></div>
      <pre><code${lang ? ` class="lang-${esc(lang)}"` : ''}>${highlight(esc(code), lang)}</code></pre>
    </div>`;
  }

  const splitRow = (row) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

  function render(md) {
    const lines = md.split('\n');
    const startsBlock = (l) => /^(#{1,4}\s|```|~~~|>|[-*]\s+|\d+\.\s+|\||---\s*$)/.test(l);
    let html = '';
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      let m;
      if (!line.trim()) { i++; continue; }

      // code block
      if ((m = line.match(/^(```|~~~)\s*([\w+#.-]*)\s*(.*)$/))) {
        const fence = m[1];
        const buf = [];
        i++;
        while (i < lines.length && !lines[i].startsWith(fence)) buf.push(lines[i++]);
        i++;
        html += codeBlock(buf.join('\n'), m[2], m[3]);
        continue;
      }
      // heading (# and ## are h2, ### h3, #### h4)
      if ((m = line.match(/^(#{1,4})\s+(.*)$/))) {
        const level = Math.max(2, m[1].length);
        const content = inline(m[2]);
        html += `<h${level} id="${slugify(content)}">${content}</h${level}>`;
        i++;
        continue;
      }
      // rule
      if (/^---\s*$/.test(line)) { html += '<hr>'; i++; continue; }
      // quote / callout
      if (/^>/.test(line)) {
        const buf = [];
        while (i < lines.length && /^>/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
        let text = buf.join('\n');
        const c = text.match(/^\*\*(Tip|Note|Warning|Important):?\*\*:?\s*/i);
        if (c) text = text.slice(c[0].length);
        const kind = c ? c[1].toLowerCase() : '';
        html += `<blockquote class="callout${kind ? ` callout--${kind}` : ''}">${c ? `<span class="callout__label">${c[1]}</span>` : ''}${render(text)}</blockquote>`;
        continue;
      }
      // table
      if (/^\|/.test(line)) {
        const rows = [];
        while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
        const hasHead = rows[1] && /^\|?\s*:?-{2,}/.test(rows[1]);
        const head = hasHead ? splitRow(rows[0]) : null;
        const body = rows.slice(hasHead ? 2 : 0).map(splitRow);
        html += `<div class="table"><table>${head ? `<thead><tr>${head.map((h) => `<th>${inline(h)}</th>`).join('')}</tr></thead>` : ''}<tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
        continue;
      }
      // list
      if (/^([-*]|\d+\.)\s+/.test(line)) {
        const ordered = /^\d+\./.test(line);
        const itemRe = ordered ? /^\d+\.\s+/ : /^[-*]\s+/;
        const items = [];
        while (i < lines.length && itemRe.test(lines[i])) {
          let item = lines[i].replace(itemRe, '');
          i++;
          while (i < lines.length && /^\s{2,}\S/.test(lines[i])) item += ' ' + lines[i++].trim();
          items.push(item);
        }
        const tag = ordered ? 'ol' : 'ul';
        html += `<${tag}>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</${tag}>`;
        continue;
      }
      // paragraph
      const buf = [];
      while (i < lines.length && lines[i].trim() && !(buf.length && startsBlock(lines[i]))) buf.push(lines[i++].trim());
      html += `<p>${inline(buf.join(' '))}</p>`;
    }
    return html;
  }

  // turn the "## Questions & answers" section into open/close items
  function buildQA(root) {
    const h2 = $$('h2', root).find((h) => /^(questions|q\s*&amp;\s*a|q&a|faq)/i.test(h.innerHTML.trim()));
    if (!h2) return;
    h2.classList.add('qa__title');
    const wrap = document.createElement('div');
    wrap.className = 'qa';
    let node = h2.nextElementSibling;
    let body = null;
    while (node && node.tagName !== 'H2') {
      const next = node.nextElementSibling;
      if (node.tagName === 'H3') {
        const item = document.createElement('details');
        item.className = 'qa__item';
        item.innerHTML = `<summary>${node.innerHTML}<span class="qa__icon" aria-hidden="true"></span></summary><div class="qa__a"></div>`;
        body = item.lastElementChild;
        wrap.append(item);
        node.remove();
      } else if (body) body.append(node);
      else wrap.append(node);
      node = next;
    }
    h2.after(wrap);
  }

  /* ------------------------------------------------------
     3. Sidebar
     ------------------------------------------------------ */
  const nav = $('[data-note-nav]');
  nav.innerHTML = `<a href="#/" class="side-link side-link--home" data-slug="">Overview <span>${NOTES.length}</span></a>` +
    TECHS.map((t) => `
      <div class="side-group" data-group>
        <p class="side-group__title">${esc(t)}</p>
        ${NOTES.filter((n) => n.tech === t).map((n) => `<a href="#/${esc(n.slug)}" class="side-link" data-slug="${esc(n.slug)}">${esc(n.title)}</a>`).join('')}
      </div>`).join('') +
    '<p class="side-empty" data-side-empty hidden>No notes match.</p>';

  const searchInput = $('[data-note-search]');
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    $$('.side-link[data-slug]:not(.side-link--home)', nav).forEach((a) => {
      const n = NOTES.find((x) => x.slug === a.dataset.slug);
      const hit = !q || [n.title, n.tech, n.summary, n.tags.join(' '), n.md].join(' ').toLowerCase().includes(q);
      a.hidden = !hit;
    });
    $$('[data-group]', nav).forEach((g) => { g.hidden = !$$('.side-link:not([hidden])', g).length; });
    $('[data-side-empty]', nav).hidden = !!$('.side-link:not(.side-link--home):not([hidden])', nav);
  });
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const first = $('.side-link:not(.side-link--home):not([hidden])', nav);
      if (first) { location.hash = first.getAttribute('href'); searchInput.blur(); }
    } else if (e.key === 'Escape') { searchInput.value = ''; searchInput.dispatchEvent(new Event('input')); searchInput.blur(); }
  });
  const isMac = /Mac|iPhone|iPad/i.test(navigator.userAgentData?.platform || navigator.platform || '');
  $$('[data-kbd]').forEach((el) => { el.textContent = isMac ? '⌘K' : 'Ctrl K'; });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      setSidebar(true);
      searchInput.focus();
      searchInput.select();
    }
  });

  // mobile: sidebar slides in
  const sidebar = $('[data-sidebar]');
  const sideBtn = $('[data-sidebar-toggle]');
  function setSidebar(open) {
    sidebar.classList.toggle('is-open', open);
    sideBtn.setAttribute('aria-expanded', String(open));
  }
  sideBtn.addEventListener('click', () => setSidebar(!sidebar.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setSidebar(false); });
  // tap outside the open menu, or press Escape, to close it
  document.addEventListener('click', (e) => {
    if (sidebar.classList.contains('is-open') && !sidebar.contains(e.target) && !sideBtn.contains(e.target)) setSidebar(false);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sidebar.classList.contains('is-open')) setSidebar(false); });

  /* ------------------------------------------------------
     Motion helpers (skipped when reduced motion is on)
     ------------------------------------------------------ */
  const EASE = 'cubic-bezier(.2,.8,.2,1)';
  function smoothDetails(d) {
    const summary = $('summary', d);
    summary.addEventListener('click', (e) => {
      if (reduceMotion) return;
      e.preventDefault();
      if (d.dataset.animating) return;
      d.dataset.animating = '1';
      const from = d.offsetHeight;
      const borders = d.offsetHeight - d.clientHeight;
      const opening = !d.open;
      if (opening) d.open = true;
      const to = opening ? d.offsetHeight : summary.offsetHeight + borders;
      d.style.overflow = 'hidden';
      d.animate({ height: [`${from}px`, `${to}px`] }, { duration: 420, easing: EASE }).onfinish = () => {
        if (!opening) d.open = false;
        d.style.overflow = '';
        delete d.dataset.animating;
      };
    });
  }
  // blocks of a note fade up as they scroll into view
  const blockObserver = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      blockObserver.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' }) : null;
  function revealBlocks(prose) {
    if (reduceMotion || !blockObserver) return;
    prose.classList.add('reveal-ready');
    [...prose.children].forEach((el) => blockObserver.observe(el));
  }
  // page content slides in on every route change
  function enter(el) {
    if (reduceMotion) return;
    el.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: EASE });
  }
  function staggerCards(root) {
    if (reduceMotion) return;
    $$('.note-card', root).forEach((c, i) => c.animate(
      [{ opacity: 0, transform: 'translateY(24px) scale(.98)' }, { opacity: 1, transform: 'none' }],
      { duration: 600, delay: Math.min(i, 10) * 50, easing: EASE, fill: 'backwards' }
    ));
  }

  /* ------------------------------------------------------
     4. Views: overview and single note
     ------------------------------------------------------ */
  const main = $('[data-docs-main]');
  const toc = $('[data-toc]');
  let tocObserver = null;

  const card = (n) => `
    <a class="note-card" href="#/${esc(n.slug)}">
      <span class="note-card__meta">${esc(n.tech)}${n.level ? ` · ${esc(n.level)}` : ''}</span>
      <h3>${esc(n.title)}</h3>
      <p>${esc(n.summary)}</p>
      <span class="note-card__foot"><span>${formatDate(n.date)}</span><span>${n.minutes} min read</span></span>
    </a>`;

  function showOverview() {
    document.title = 'Notes · Sovan';
    main.innerHTML = `
      <header class="docs-hero">
        <span class="eyebrow">Notes / learning log</span>
        <h1>What I've learned</h1>
        <p>Setup guides, notes and answers to the questions I ran into while learning each part of my stack. Written so I can follow them again, and so you can too.</p>
        <div class="docs-stats"><span><b>${NOTES.length}</b> notes</span><span><b>${TECHS.length}</b> topics</span><span><b>${NOTES.reduce((s, n) => s + n.minutes, 0)}</b> min of reading</span></div>
      </header>
      <div class="filters docs-filters" role="group" aria-label="Filter notes">
        <button class="chip is-active" data-tech="all" aria-pressed="true">All</button>
        ${TECHS.map((t) => `<button class="chip" data-tech="${esc(t)}" aria-pressed="false">${esc(t)}</button>`).join('')}
      </div>
      <div class="note-grid" data-note-grid>${byDate.map(card).join('')}</div>`;
    $$('[data-tech]', main).forEach((b) => b.addEventListener('click', () => {
      const t = b.dataset.tech;
      $$('[data-tech]', main).forEach((x) => { const on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', String(on)); });
      $('[data-note-grid]', main).innerHTML = byDate.filter((n) => t === 'all' || n.tech === t).map(card).join('');
      staggerCards(main);
    }));
    enter($('.docs-hero', main));
    staggerCards(main);
    toc.innerHTML = '';
    setActive('');
  }

  function showNote(n) {
    document.title = `${n.title} · Notes · Sovan`;
    const i = NOTES.indexOf(n);
    const prev = NOTES[i - 1], next = NOTES[i + 1];
    main.innerHTML = `
      <article class="note">
        <nav class="note__crumb" aria-label="Breadcrumb"><a href="#/">Notes</a><span>/</span><span>${esc(n.tech)}</span></nav>
        <h1>${esc(n.title)}</h1>
        ${n.summary ? `<p class="note__summary">${esc(n.summary)}</p>` : ''}
        <div class="note__meta">
          ${n.level ? `<span><small>Level</small>${esc(n.level)}</span>` : ''}
          ${n.date ? `<span><small>Updated</small>${formatDate(n.date)}</span>` : ''}
          <span><small>Reading</small>${n.minutes} min</span>
          ${n.tags.length ? `<ul class="tags">${n.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        </div>
        <div class="prose" data-prose>${render(n.md)}</div>
        <nav class="note__pager" aria-label="More notes">
          ${prev ? `<a href="#/${esc(prev.slug)}" class="pager pager--prev"><small>Previous</small><span>${esc(prev.title)}</span></a>` : '<span></span>'}
          ${next ? `<a href="#/${esc(next.slug)}" class="pager pager--next"><small>Next</small><span>${esc(next.title)}</span></a>` : ''}
        </nav>
      </article>`;
    const prose = $('[data-prose]', main);
    buildQA(prose);
    buildToc(prose);
    $$('.qa__item', prose).forEach(smoothDetails);
    enter($('.note', main));
    revealBlocks(prose);
    setActive(n.slug);
  }

  function buildToc(prose) {
    if (tocObserver) tocObserver.disconnect();
    const heads = $$('h2', prose);
    if (!heads.length) { toc.innerHTML = ''; return; }
    toc.innerHTML = `<p class="toc__title">On this page</p>${heads.map((h) => `<button type="button" data-target="${h.id}">${h.textContent}</button>`).join('')}`;
    $$('button', toc).forEach((b) => b.addEventListener('click', () => {
      document.getElementById(b.dataset.target)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }));
    tocObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        $$('button', toc).forEach((b) => b.classList.toggle('is-active', b.dataset.target === e.target.id));
      });
    }, { rootMargin: '-80px 0px -70% 0px' });
    heads.forEach((h) => tocObserver.observe(h));
  }

  function setActive(slug) {
    $$('.side-link', nav).forEach((a) => {
      const on = a.dataset.slug === slug;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function route() {
    const slug = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    const note = NOTES.find((n) => n.slug === slug);
    if (note) showNote(note); else showOverview();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();

  /* ------------------------------------------------------
     5. Copy buttons, reading progress, theme
     ------------------------------------------------------ */
  main.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy-code]');
    if (!btn) return;
    const code = btn.closest('.code').querySelector('code').textContent;
    try {
      await navigator.clipboard.writeText(code);
      btn.textContent = 'Copied';
    } catch (err) {
      btn.textContent = 'Select & copy';
    }
    setTimeout(() => { btn.textContent = 'Copy'; }, 1600);
  });

  const progress = $('[data-progress]');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const themeBtn = $('[data-theme-toggle]');
  const metaTheme = $('meta[name="theme-color"]');
  function applyTheme(theme, save) {
    document.documentElement.dataset.theme = theme;
    const light = theme === 'light';
    themeBtn.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    themeBtn.title = light ? 'Dark theme' : 'Light theme';
    metaTheme.content = light ? '#F5F5F0' : '#0A0A0C';
    if (save) { try { localStorage.setItem('theme', theme); } catch (err) { /* storage blocked */ } }
  }
  applyTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark', false);
  themeBtn.addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light', true));
})();
