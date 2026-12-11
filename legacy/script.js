/* =========================================================
   Sovan — Portfolio scripts
   No libraries. Edit PROJECTS below to change your work.
   ========================================================= */
(() => {
  'use strict';

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const EASE = 'cubic-bezier(.2,.8,.2,1)';

  /* ------------------------------------------------------
     1. Project data: edit freely
     kind:     short type label shown on the card ("01 / Internal tool")
     cats:     used by the filter buttons (laravel, ai, frontend, tooling)
     mock:     HTML/CSS mockup from mockups.js (pastehub, formule, chatbot,
               duskdash, cloner, video, sales, desk)
     tint/hi:  card background tint and the mockup's highlight color
     caption:  small label over the visual (default "Illustrative UI")
     image:    optional real screenshot, e.g. 'images/projects/my-app.png'
               (used instead of the mockup; 4:3 fits the card best)
     visual:   fallback line pattern if there is no mock or image
     role, status, challenge, approach, outcome: case-study popup
     links:    [{ label, url }]: buttons in the popup (empty = hidden)
     ------------------------------------------------------ */
  const PROJECTS = [
    {
      title: 'PasteHub',
      kind: 'Internal tool',
      cats: ['laravel', 'tooling'],
      mock: 'pastehub', tint: '#2B2346', hi: '#B29AFF',
      visual: 'lines',
      desc: 'A private paste site for sharing plain text inside the team, with access locked down.',
      role: 'Full-stack developer',
      status: 'Internal tool',
      challenge: 'The team needed a private place to share plain text such as configs, notes and snippets, without putting it on public paste sites.',
      approach: 'A small Laravel app where every paste can carry a password, an admin panel manages content, and a global IP whitelist turns away anyone outside the allowed networks before they reach a page.',
      features: [
        'Password-protected share links',
        'Admin panel to manage pastes',
        'Global IP whitelist for access control'
      ],
      outcome: 'A simple, self-hosted place to share text that stays inside the team.',
      stack: ['Laravel', 'MySQL', 'Nginx'],
      links: []
    },
    {
      title: 'Formule',
      kind: 'Platform',
      cats: ['laravel', 'ai'],
      mock: 'formule', tint: '#3D2A10', hi: '#F5B84A',
      caption: 'Illustrative UI / sample data',
      visual: 'nodes',
      desc: 'An AI prompt sharing platform where creators publish prompts and earn from them.',
      role: 'Full-stack developer',
      status: 'Personal product',
      challenge: 'People who write good AI prompts had no simple place to publish them and get paid for their work.',
      approach: 'Creators publish prompts to a shared library. Display ads fund the platform, and rewarded-ad revenue is split 60/40 between the platform and the creator.',
      features: [
        'Creators share prompts with the community',
        'Monetised with display ads',
        'Rewarded-ad revenue split 60/40 between platform and creator'
      ],
      outcome: 'A revenue model that lets creators earn from the prompts they share.',
      stack: ['Laravel', 'MySQL', 'Ads'],
      links: []
    },
    {
      title: 'Support chatbot widget',
      kind: 'SaaS',
      cats: ['laravel', 'ai'],
      mock: 'chatbot', tint: '#0F3550', hi: '#4CC9F0',
      visual: 'rings',
      desc: 'An embeddable chat bubble that answers a website’s visitors using that site’s own content.',
      role: 'Full-stack developer',
      status: 'Personal product',
      challenge: 'Visitors keep asking questions that the website already answers somewhere in its own pages.',
      approach: 'Index the site’s content and answer with retrieval-augmented generation (RAG), served through a drop-in chat bubble that any website can embed.',
      features: [
        'Retrieval-augmented answers (RAG) over the site’s content',
        'Drop-in chat bubble for any website',
        'Built entirely in Laravel'
      ],
      outcome: 'Site owners get a support assistant that answers from their own content.',
      stack: ['Laravel', 'RAG', 'JavaScript widget'],
      links: []
    },
    {
      title: 'Dusk Dash',
      kind: 'Mobile game',
      cats: ['frontend'],
      mock: 'duskdash', tint: '#2A2352', hi: '#C8F65D',
      caption: 'Illustrative mobile UI',
      visual: 'waves',
      desc: 'A 3D endless runner made for the browser and wrapped as an Android app.',
      role: 'Developer',
      status: 'Personal project',
      challenge: 'Build a smooth 3D game that runs in the browser and also ships as an Android app from the same code.',
      approach: 'Real-time rendering with Three.js, quick iteration with Vite, then packaged as a native Android app with Capacitor.',
      features: [
        'Real-time 3D rendering with Three.js',
        'Fast dev builds with Vite',
        'Packaged for Android with Capacitor'
      ],
      outcome: 'One codebase that runs on the web and on Android.',
      stack: ['Three.js', 'Vite', 'Capacitor'],
      links: []
    },
    {
      title: 'Site cloner',
      kind: 'Dev tool',
      cats: ['frontend', 'tooling'],
      mock: 'cloner', tint: '#262D16', hi: '#C8F65D',
      visual: 'grid',
      desc: 'Give it a domain and it captures the site’s HTML, CSS and JavaScript for UI reference.',
      role: 'Full-stack developer',
      status: 'Personal tool',
      challenge: 'Studying how other sites build their UI means digging through browser dev tools one file at a time.',
      approach: 'A Next.js interface takes a domain and hands it to a Python worker that captures the HTML, CSS and JavaScript. Docker Compose runs both together.',
      features: [
        'Pass a domain, get its front-end files',
        'Next.js interface with a Python worker',
        'Runs with Docker Compose'
      ],
      outcome: 'A site’s front-end files for UI reference in one step.',
      stack: ['Next.js', 'Python', 'Docker'],
      links: []
    },
    {
      title: 'AI video generator',
      kind: 'Web app',
      cats: ['laravel', 'ai'],
      mock: 'video', tint: '#44163A', hi: '#FF7AC0',
      visual: 'orbit',
      desc: 'Text-to-video generation in the browser, paid for with credits.',
      role: 'Full-stack developer',
      status: 'Personal product',
      challenge: 'Offer text-to-video generation to users without handing them direct access to a paid provider API.',
      approach: 'Laravel handles accounts and a credit balance. Each generation spends credits and is sent to the Luma provider.',
      features: [
        'Generate video from a text prompt',
        'Credit-based billing',
        'Powered by the Luma provider'
      ],
      outcome: 'Pay-as-you-go video generation in the browser.',
      stack: ['Laravel', 'Luma API', 'Credits'],
      links: []
    },
    {
      title: 'Sales manager',
      kind: 'POS system',
      cats: ['laravel'],
      mock: 'sales', tint: '#17463A', hi: '#3DDC97',
      caption: 'Illustrative UI / sample data',
      visual: 'bars',
      desc: 'Point-of-sale and inventory for a small shop.',
      role: 'Full-stack developer',
      status: 'Shop system',
      challenge: 'A small shop needed faster checkout and an accurate view of its stock.',
      approach: 'Laravel Blade screens with barcode scan-to-cart checkout, product and stock management, and every sale recorded in MySQL.',
      features: [
        'Barcode scan-to-cart checkout',
        'Product and stock management',
        'Sales records in MySQL'
      ],
      outcome: 'Checkout and inventory in one system.',
      stack: ['Laravel Blade', 'MySQL', 'Barcode'],
      links: []
    },
    {
      title: 'Task & ticket desk',
      kind: 'Internal tool',
      cats: ['laravel', 'tooling'],
      mock: 'desk', tint: '#1E2756', hi: '#8FA2FF',
      visual: 'blocks',
      desc: 'One place to track team tasks and client request tickets.',
      role: 'Full-stack developer',
      status: 'Personal project',
      challenge: 'Team tasks and client requests were tracked in different places, so it was hard to see everything in progress.',
      approach: 'One Laravel app that tracks company tasks and client tickets side by side.',
      features: [
        'Company task tracking',
        'Client request tickets',
        'Built as a personal project'
      ],
      outcome: 'A single place to see what the team is working on.',
      stack: ['Laravel', 'MySQL'],
      links: []
    }
  ];

  /* ------------------------------------------------------
     2. Generated SVG art for each project card
     ------------------------------------------------------ */
  const A = '#C8F65D', L = '#2E2E36', T = '#5E5E68';
  const VISUALS = {
    grid: () => {
      let s = '';
      for (let x = 0; x <= 400; x += 25) s += `<path d="M${x} 0V200" stroke="${L}"/>`;
      for (let y = 0; y <= 200; y += 25) s += `<path d="M0 ${y}H400" stroke="${L}"/>`;
      s += `<rect x="100" y="50" width="125" height="75" stroke="${A}" stroke-width="1.6"/><rect x="225" y="100" width="75" height="50" stroke="${T}"/>`;
      return s;
    },
    nodes: () => {
      const p = [[60, 60], [150, 40], [240, 90], [330, 50], [110, 140], [210, 160], [310, 140]];
      const e = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 2], [5, 6], [6, 3], [1, 4]];
      let s = e.map(([a, b]) => `<path d="M${p[a][0]} ${p[a][1]}L${p[b][0]} ${p[b][1]}" stroke="${L}"/>`).join('');
      s += p.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === 2 ? 7 : 4}" fill="${i === 2 ? A : '#0D0D10'}" stroke="${i === 2 ? A : T}"/>`).join('');
      return s;
    },
    waves: () => {
      let s = '';
      for (let i = 0; i < 9; i++) {
        const y = 40 + i * 16;
        s += `<path d="M0 ${y} C 80 ${y - 30}, 160 ${y + 30}, 240 ${y} S 360 ${y - 24}, 400 ${y}" stroke="${i === 4 ? A : L}" ${i === 4 ? 'stroke-width="1.8"' : ''}/>`;
      }
      return s;
    },
    bars: () => {
      const h = [40, 70, 55, 95, 80, 120, 100, 140, 115];
      return h.map((v, i) => `<rect x="${50 + i * 34}" y="${170 - v}" width="18" height="${v}" stroke="${i === 7 ? A : L}" ${i === 7 ? `fill="rgba(200,246,93,.12)"` : ''}/>`).join('') + `<path d="M30 170H380" stroke="${T}"/>`;
    },
    rings: () => [20, 40, 60, 80, 100, 120].map((r, i) => `<circle cx="200" cy="100" r="${r}" stroke="${i === 2 ? A : L}" ${i === 2 ? 'stroke-width="1.6"' : ''}/>`).join('') +
      `<rect x="255" y="40" width="70" height="34" rx="17" stroke="${A}"/><circle cx="200" cy="100" r="5" fill="${A}" stroke="none"/>`,
    lines: () => {
      let s = '';
      const w = [220, 160, 260, 120, 200, 90, 240];
      w.forEach((v, i) => { s += `<path d="M70 ${40 + i * 19}H${70 + v}" stroke="${i === 3 ? A : L}" stroke-width="${i === 3 ? 2.4 : 1.4}"/>`; });
      s += `<rect x="290" y="70" width="44" height="54" rx="6" stroke="${T}"/><path d="M302 70v-10a10 10 0 0 1 20 0v10" stroke="${T}"/>`;
      return s;
    },
    orbit: () => `<ellipse cx="200" cy="100" rx="150" ry="50" stroke="${L}"/><ellipse cx="200" cy="100" rx="100" ry="80" stroke="${L}" transform="rotate(30 200 100)"/>` +
      `<path d="M182 80v40l34-20z" stroke="${A}" stroke-width="1.8"/><circle cx="350" cy="100" r="5" fill="${A}" stroke="none"/>`,
    blocks: () => {
      let s = '';
      [[50, 'To do', 3], [160, 'Doing', 2], [270, 'Done', 4]].forEach(([x, , n], c) => {
        for (let i = 0; i < n; i++) s += `<rect x="${x}" y="${30 + i * 36}" width="88" height="26" rx="6" stroke="${c === 1 && i === 0 ? A : L}"/>`;
      });
      return s;
    }
  };
  const art = (name) => `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(VISUALS[name] || VISUALS.grid)()}</svg>`;
  // what fills a project's visual: real screenshot > HTML mockup > line pattern
  const MOCKUPS = window.MOCKUPS || {};
  const visual = (p) => {
    const caption = `<span class="visual-caption">${esc(p.caption || (p.image ? 'Screenshot' : 'Illustrative UI'))}</span>`;
    if (p.image) return `<img class="visual-img" src="${esc(p.image)}" alt="${esc(p.title)} preview" loading="lazy">${caption}`;
    if (MOCKUPS[p.mock]) return `<div class="mk-stage" aria-hidden="true">${MOCKUPS[p.mock]()}</div>${caption}`;
    return art(p.visual);
  };
  const tintStyle = (p) => `--tint:${p.tint || '#1A1A22'};--hi:${p.hi || '#C8F65D'}`;
  const CAT_LABELS = { laravel: 'Laravel', ai: 'AI', frontend: 'Frontend', tooling: 'Tooling' };
  const pad2 = (n) => String(n).padStart(2, '0');

  const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const esc = (str) => String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ------------------------------------------------------
     3. Render project cards
     ------------------------------------------------------ */
  const projectsEl = $('[data-projects]');
  projectsEl.innerHTML = PROJECTS.map((p, i) => `
    <article class="project" role="button" tabindex="0" data-reveal data-index="${i}" data-cats="${p.cats.join(' ')}" data-cursor="Open" aria-label="Open ${esc(p.title)} case study" style="${tintStyle(p)}">
      <div class="project__visual">
        <span class="project__tag">${pad2(i + 1)} / ${esc(p.kind)}</span>
        <span class="project__arrow">${ARROW}</span>
        ${visual(p)}
      </div>
      <div class="project__body">
        <div class="project__meta">
          <span class="mono">${p.cats.map((c) => CAT_LABELS[c] || c).join(' / ')}</span>
          <ul class="tags">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        </div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.desc)}</p>
      </div>
    </article>`).join('');

  /* ------------------------------------------------------
     4. Preloader + hero intro
     ------------------------------------------------------ */
  const preloader = $('.preloader');
  const countEl = $('[data-preloader-count]');
  const barEl = $('[data-preloader-bar]');

  function heroIntro() {
    document.body.classList.remove('is-loading');
    if (reduceMotion) return;
    $$('[data-hero-line]').forEach((el, i) => {
      el.animate([{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }],
        { duration: 1100, delay: 150 + i * 140, easing: EASE, fill: 'forwards' });
    });
    $$('[data-hero-in]').forEach((el, i) => {
      el.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }],
        { duration: 1000, delay: 450 + i * 120, easing: EASE, fill: 'forwards' });
    });
  }

  if (reduceMotion) {
    preloader.remove();
    heroIntro();
  } else {
    const start = performance.now();
    const DURATION = 1400;
    let loaded = document.readyState === 'complete';
    window.addEventListener('load', () => { loaded = true; });
    (function tick(now) {
      // runs to 90% on time, the last 10% waits for the page to finish loading
      let t = clamp((now - start) / DURATION, 0, 1);
      let pct = Math.round((1 - Math.pow(1 - t, 3)) * 90);
      if (t >= 1 && loaded) pct = 100;
      countEl.textContent = pct;
      barEl.style.width = pct + '%';
      if (pct < 100) requestAnimationFrame(tick);
      else setTimeout(() => {
        preloader.classList.add('is-done');
        heroIntro();
        setTimeout(() => preloader.remove(), 1100);
      }, 250);
    })(start);
    // safety net: never block the page for more than 4s
    setTimeout(() => { loaded = true; }, 4000);
  }

  /* ------------------------------------------------------
     5. Custom cursor + magnetic elements
     ------------------------------------------------------ */
  if (finePointer && !reduceMotion) {
    document.body.classList.add('has-cursor');
    const cursor = $('.cursor');
    const dot = $('.cursor__dot');
    const ring = $('.cursor__ring');
    const label = $('.cursor__label');
    const pos = { x: innerWidth / 2, y: innerHeight / 2 };
    const ringPos = { ...pos };

    window.addEventListener('pointermove', (e) => {
      pos.x = e.clientX; pos.y = e.clientY;
      dot.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
    });
    (function loop() {
      ringPos.x = lerp(ringPos.x, pos.x, 0.18);
      ringPos.y = lerp(ringPos.y, pos.y, 0.18);
      ring.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px)`;
      requestAnimationFrame(loop);
    })();

    document.addEventListener('pointerover', (e) => {
      const target = e.target.closest('a, button, [data-cursor], input, textarea');
      if (!target) return;
      const text = target.getAttribute('data-cursor');
      if (text) { label.textContent = text; cursor.classList.add('is-label'); }
      else cursor.classList.add('is-hover');
    });
    document.addEventListener('pointerout', (e) => {
      const target = e.target.closest('a, button, [data-cursor], input, textarea');
      if (target && !target.contains(e.relatedTarget)) cursor.classList.remove('is-hover', 'is-label');
    });
    document.addEventListener('pointerleave', () => { cursor.style.opacity = 0; });
    document.addEventListener('pointerenter', () => { cursor.style.opacity = 1; });

    // magnetic pull
    $$('[data-magnetic]').forEach((el) => {
      const strength = 0.3;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * strength;
        const y = (e.clientY - r.top - r.height / 2) * strength;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener('pointerleave', () => {
        el.animate([{ transform: el.style.transform || 'none' }, { transform: 'translate(0,0)' }], { duration: 600, easing: 'cubic-bezier(.3,1.6,.4,1)' });
        el.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------
     6. Hero particle network (canvas)
     ------------------------------------------------------ */
  const canvas = $('[data-hero-canvas]');
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    const mouse = { x: -9999, y: -9999 };
    let w = 0, h = 0, dpr = 1, points = [], running = true;
    // colors follow the theme (set in style.css as --canvas-line / --accent)
    let lineRGB = '237,237,239', accent = '#C8F65D';
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      lineRGB = cs.getPropertyValue('--canvas-line').trim() || lineRGB;
      accent = cs.getPropertyValue('--accent').trim() || accent;
    };
    readColors();
    document.addEventListener('themechange', readColors);

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(clamp((w * h) / 18000, 30, 90));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3
      }));
    }
    resize();
    window.addEventListener('resize', resize);
    canvas.parentElement.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    canvas.parentElement.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });

    // pause when hero is off-screen
    new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      if (running) requestAnimationFrame(draw);
    }).observe(canvas);

    const LINK = 130;
    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of points) {
        // gentle push away from the pointer
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 140 && d > 0) { p.vx += (dx / d) * 0.06; p.vy += (dy / d) * 0.06; }
        p.vx *= 0.98; p.vy *= 0.98;
        p.vx += (Math.random() - 0.5) * 0.02; p.vy += (Math.random() - 0.5) * 0.02;
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      }
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(${lineRGB},${(1 - d / LINK) * 0.14})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        const near = Math.hypot(a.x - mouse.x, a.y - mouse.y) < 160;
        ctx.fillStyle = near ? accent : `rgba(${lineRGB},.38)`;
        ctx.beginPath(); ctx.arc(a.x, a.y, near ? 2.2 : 1.4, 0, Math.PI * 2); ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------
     7. Typing role rotator
     ------------------------------------------------------ */
  const typer = $('[data-typer]');
  const ROLES = ['Laravel developer', 'Next.js & Remix builder', 'Nuxt front-end dev', 'server wrangler (Nginx, PM2, Docker)', 'full-stack engineer'];
  if (typer && !reduceMotion) {
    let r = 0, c = ROLES[0].length, deleting = true;
    const step = () => {
      const word = ROLES[r];
      if (deleting) {
        c--;
        if (c === 0) { deleting = false; r = (r + 1) % ROLES.length; }
      } else {
        c++;
        if (c === ROLES[r].length) { deleting = true; typer.textContent = ROLES[r]; return setTimeout(step, 2000); }
      }
      typer.textContent = (deleting ? word : ROLES[r]).slice(0, c);
      setTimeout(step, deleting ? 35 : 70);
    };
    setTimeout(step, 3200);
  }

  /* ------------------------------------------------------
     8. Marquee — speeds up and reverses with scroll
     ------------------------------------------------------ */
  const track = $('[data-marquee]');
  if (track) {
    track.innerHTML += track.innerHTML; // duplicate for seamless loop
    if (!reduceMotion) {
      let x = 0, dir = -1, boost = 0, half = track.scrollWidth / 2;
      window.addEventListener('resize', () => { half = track.scrollWidth / 2; });
      let lastY = scrollY;
      window.addEventListener('scroll', () => {
        const dy = scrollY - lastY; lastY = scrollY;
        dir = dy > 0 ? -1 : dy < 0 ? 1 : dir;
        boost = clamp(Math.abs(dy) * 0.4, 0, 18);
      }, { passive: true });
      let hovering = false;
      track.addEventListener('pointerenter', () => { hovering = true; });
      track.addEventListener('pointerleave', () => { hovering = false; });
      (function move() {
        boost = lerp(boost, 0, 0.06);
        x += dir * (hovering ? 0.25 : 1 + boost);
        if (x <= -half) x += half;
        if (x > 0) x -= half;
        track.style.transform = `translate3d(${x}px,0,0)`;
        requestAnimationFrame(move);
      })();
    }
  }

  /* ------------------------------------------------------
     9. Reveal on scroll (with sibling stagger)
     ------------------------------------------------------ */
  // section titles: wrap each word so they can slide up one after another
  $$('.section__title').forEach((title) => {
    const words = title.textContent.trim().split(/\s+/);
    title.setAttribute('aria-label', words.join(' '));
    title.innerHTML = words.map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${esc(w)}</span></span>`).join(' ');
    title.classList.add('split-title');
  });

  // stack icons draw themselves: pathLength="1" lets CSS animate any shape
  $$('.stack__card > svg *').forEach((el) => el.setAttribute('pathLength', '1'));

  // eyebrow labels ("02 / Selected work") scramble in like a terminal
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#$%&_';
  function scramble(el) {
    if (reduceMotion) return;
    const text = el.textContent;
    const start = performance.now();
    const DURATION = 750;
    (function frame(now) {
      const t = Math.min(1, (now - start) / DURATION);
      const shown = Math.floor(t * text.length);
      el.textContent = [...text].map((ch, i) => (i < shown || ch === ' ' ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('');
      if (t < 1) requestAnimationFrame(frame);
      else el.textContent = text;
    })(start);
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      if (entry.target.classList.contains('eyebrow')) scramble(entry.target);
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  function observeReveal(root = document) {
    $$('[data-reveal]:not(.is-in)', root).forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) => c.hasAttribute('data-reveal'));
      el.style.setProperty('--d', `${Math.min(siblings.indexOf(el), 6) * 0.08}s`);
      revealObserver.observe(el);
    });
  }
  observeReveal();

  // big contact headline
  const lineObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.querySelector('[data-reveal-line]').classList.add('is-in');
      lineObserver.unobserve(e.target);
    });
  }, { threshold: 0.4 });
  // observe the clipping .line wrapper — the inner span starts outside it
  $$('[data-reveal-line]').forEach((el) => lineObserver.observe(el.parentElement));

  /* ------------------------------------------------------
     10. About — words light up as you scroll
     ------------------------------------------------------ */
  const statement = $('[data-split]');
  let words = [];
  if (statement) {
    statement.innerHTML = statement.textContent.trim().split(/\s+/).map((w) => `<span class="word">${esc(w)}</span>`).join(' ');
    words = $$('.word', statement);
  }

  /* ------------------------------------------------------
     11. Scroll-driven bits: progress, nav, words, timeline
     ------------------------------------------------------ */
  const progress = $('[data-progress]');
  const nav = $('[data-nav]');
  const timeline = $('[data-timeline]');
  const timelineFill = $('[data-timeline-fill]');
  let lastScroll = 0, ticking = false;

  function onScroll() {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    nav.classList.toggle('is-scrolled', y > 20);
    const menuOpen = document.body.classList.contains('is-locked');
    nav.classList.toggle('is-hidden', !menuOpen && y > lastScroll && y > 400);
    lastScroll = y;

    if (words.length) {
      const r = statement.getBoundingClientRect();
      const t = clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35), 0, 1);
      const lit = reduceMotion ? words.length : Math.round(t * words.length);
      words.forEach((w, i) => w.classList.toggle('is-lit', i < lit));
    }

    if (timeline) {
      const r = timeline.getBoundingClientRect();
      const t = clamp((innerHeight * 0.6 - r.top) / r.height, 0, 1);
      timelineFill.style.transform = `scaleY(${t})`;
    }
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  // active nav link
  const links = $$('[data-link]');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${e.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => sectionObserver.observe(s));

  /* ------------------------------------------------------
     12. Mobile menu
     ------------------------------------------------------ */
  const burger = $('[data-burger]');
  const menu = $('[data-menu]');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('is-locked', open);
    nav.classList.remove('is-hidden');
  }
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('[data-menu-link]').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* ------------------------------------------------------
     13. Project filter (animated)
     ------------------------------------------------------ */
  const filterBtns = $$('[data-filter]');
  const cards = $$('.project', projectsEl);
  const projCountEl = $('[data-count]');
  const setCount = (n) => { if (projCountEl) projCountEl.textContent = `${pad2(n)} ${n === 1 ? 'project' : 'projects'}`; };
  setCount(cards.length);
  function applyFilter(f) {
    filterBtns.forEach((b) => {
      const on = b.dataset.filter === f;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    let n = 0;
    cards.forEach((card) => {
      const match = f === 'all' || card.dataset.cats.split(' ').includes(f);
      if (!match) { card.classList.add('is-hidden'); return; }
      card.classList.remove('is-hidden');
      card.classList.add('is-in');
      if (!reduceMotion) {
        card.animate(
          [{ opacity: 0, transform: 'translateY(30px) scale(.97)' }, { opacity: 1, transform: 'none' }],
          { duration: 600, delay: n * 60, easing: EASE, fill: 'backwards' }
        );
      }
      n++;
    });
    setCount(n);
  }
  filterBtns.forEach((btn) => btn.addEventListener('click', () => applyFilter(btn.dataset.filter)));

  /* ------------------------------------------------------
     14. Card spotlight + 3D tilt
     ------------------------------------------------------ */
  if (finePointer && !reduceMotion) {
    cards.forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
        // -1..1 from the card's center: the mockup drifts with the pointer
        card.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        card.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--px', 0);
        card.style.setProperty('--py', 0);
      });
    });
    // hero: orbit rings and headline drift slightly with the pointer
    const hero = $('.hero');
    if (hero) {
      hero.addEventListener('pointermove', (e) => {
        hero.style.setProperty('--hx', ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
        hero.style.setProperty('--hy', ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
      });
      hero.addEventListener('pointerleave', () => {
        hero.style.setProperty('--hx', 0);
        hero.style.setProperty('--hy', 0);
      });
    }
    $$('[data-tilt]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${-py * 8}deg) rotateY(${px * 8}deg) translateY(-4px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  /* ------------------------------------------------------
     15. Overlays: project case study + quick search
     ------------------------------------------------------ */
  const modal = $('[data-modal]');
  const search = $('[data-search]');
  const returnFocus = new Map();
  const isOpen = (el) => el.classList.contains('is-open');

  function openOverlay(el, focusEl) {
    returnFocus.set(el, document.activeElement);
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    (focusEl || el).focus();
  }
  function closeOverlay(el) {
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    if (!$$('.modal.is-open').length && !menu.classList.contains('is-open')) document.body.classList.remove('is-locked');
    const back = returnFocus.get(el);
    if (back && document.contains(back)) back.focus({ preventScroll: true });
  }
  // keep Tab inside whichever overlay is open
  $$('.modal').forEach((m) => m.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = $$('a[href], button:not([disabled]):not([tabindex="-1"]), input', m).filter((el) => el.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }));

  // fill a text slot; hide its whole block when the project has no text for it
  function fill(name, text) {
    const el = $(`[data-modal-${name}]`);
    el.textContent = text || '';
    const block = el.closest('[data-block]');
    if (block) block.hidden = !text;
  }
  function openModal(i) {
    const p = PROJECTS[i];
    const vis = $('[data-modal-visual]');
    vis.innerHTML = visual(p);
    vis.setAttribute('style', tintStyle(p));
    $('[data-modal-kind]').textContent = `${pad2(i + 1)} / ${p.kind}`;
    $('[data-modal-title]').textContent = p.title;
    $('[data-modal-desc]').textContent = p.desc;
    ['role', 'status', 'challenge', 'approach', 'outcome'].forEach((k) => fill(k, p[k]));
    $('[data-modal-features]').innerHTML = p.features.map((f) => `<li>${esc(f)}</li>`).join('');
    $('[data-modal-stack]').innerHTML = p.stack.map((s) => `<li>${esc(s)}</li>`).join('');
    $('[data-modal-links]').innerHTML = (p.links || []).map((l) =>
      `<a class="btn btn--primary" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ${ARROW}</a>`).join('');
    $('.modal__panel', modal).scrollTop = 0;
    openOverlay(modal, $('.modal__close', modal));
  }
  const closeModal = () => closeOverlay(modal);
  cards.forEach((card) => {
    const open = () => openModal(Number(card.dataset.index));
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });
  $$('[data-modal-close]').forEach((el) => el.addEventListener('click', closeModal));

  /* ---------- Quick search (Ctrl / Cmd + K) ---------- */
  const searchInput = $('[data-search-input]');
  const resultsEl = $('[data-search-results]');
  const isMac = /Mac|iPhone|iPad/i.test(navigator.userAgentData?.platform || navigator.platform || '');
  $$('[data-kbd]').forEach((el) => { el.textContent = isMac ? '⌘K' : 'Ctrl K'; });

  const goTo = (el) => el && el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  const SECTION_ITEMS = $$('.nav__links a').map((a) => {
    const sec = $(a.getAttribute('href'));
    return { type: 'Section', title: a.textContent.trim(), text: sec ? sec.textContent.replace(/\s+/g, ' ') : '', go: () => goTo(sec) };
  });
  const PROJECT_ITEMS = PROJECTS.map((p, i) => ({
    type: 'Project', title: p.title, sub: p.kind,
    text: [p.kind, p.desc, p.challenge, p.approach, ...p.stack, ...p.features, ...p.cats].join(' '),
    go: () => { if (cards[i].classList.contains('is-hidden')) applyFilter('all'); openModal(i); }
  }));
  const FAQ_ITEMS = $$('.faq details').map((d) => ({
    type: 'FAQ', title: $('summary', d).textContent.trim(), text: d.textContent,
    go: () => { d.open = true; d.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }); }
  }));
  const ITEMS = [...SECTION_ITEMS, ...PROJECT_ITEMS, ...FAQ_ITEMS];

  /* Learning notes: when the site is served over http(s), read notes.html
     to show the newest notes on the homepage and add them to search.
     Opened straight from a file, the cards written in index.html stay. */
  const notesHome = $('[data-notes-home]');
  if (notesHome && location.protocol.startsWith('http')) {
    fetch('notes.html')
      .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
      .then((html) => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const notes = [...doc.querySelectorAll('script[type="text/markdown"][data-note]')]
          .map((el) => ({ ...el.dataset, minutes: Math.max(1, Math.round(el.textContent.split(/\s+/).length / 200)) }))
          .filter((n) => n.slug)
          .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
        if (!notes.length) return;
        notes.forEach((n) => ITEMS.push({
          type: 'Note', title: n.title || n.slug, sub: n.tech,
          text: [n.tech, n.summary, n.tags].join(' '),
          go: () => { location.href = `notes.html#/${encodeURIComponent(n.slug)}`; }
        }));
        notesHome.innerHTML = notes.slice(0, 3).map((n) => `
          <a class="note-card" href="notes.html#/${encodeURIComponent(n.slug)}">
            <span class="note-card__meta">${esc(n.tech || 'Note')}${n.level ? ` · ${esc(n.level)}` : ''}</span>
            <h3>${esc(n.title || n.slug)}</h3>
            <p>${esc(n.summary || '')}</p>
            <span class="note-card__foot"><span>Setup guide + Q&amp;A</span><span>${n.minutes} min read</span></span>
          </a>`).join('');
      })
      .catch(() => { /* keep the cards written in index.html */ });
  }
  let results = [], active = 0;

  function renderResults() {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) results = [...SECTION_ITEMS, ...PROJECT_ITEMS];
    else {
      results = ITEMS.map((it) => {
        const t = it.title.toLowerCase();
        const score = t.startsWith(q) ? 3 : t.includes(q) ? 2 : it.text.toLowerCase().includes(q) ? 1 : 0;
        // on equal scores, list projects first, then FAQ, then sections
        return { it, score: score && score + ({ Project: 0.2, Note: 0.15, FAQ: 0.1 }[it.type] || 0) };
      }).filter((r) => r.score).sort((a, b) => b.score - a.score).map((r) => r.it).slice(0, 10);
    }
    resultsEl.innerHTML = results.length
      ? results.map((it, i) => `
        <li role="option" id="sr-${i}" aria-selected="false">
          <button type="button" tabindex="-1" data-i="${i}">
            <span class="search__type">${it.type}</span>
            <span class="search__title">${esc(it.title)}</span>
            ${it.sub ? `<span class="search__sub">${esc(it.sub)}</span>` : ''}
            ${ARROW}
          </button>
        </li>`).join('')
      : `<li class="search__empty">No results for “${esc(q)}”.</li>`;
    setActive(0);
  }
  function setActive(i) {
    if (!results.length) { searchInput.removeAttribute('aria-activedescendant'); return; }
    active = (i + results.length) % results.length;
    $$('[role="option"]', resultsEl).forEach((li, n) => li.setAttribute('aria-selected', String(n === active)));
    searchInput.setAttribute('aria-activedescendant', `sr-${active}`);
    $(`#sr-${active}`)?.scrollIntoView({ block: 'nearest' });
  }
  function runResult(i) {
    const it = results[i];
    if (!it) return;
    closeOverlay(search);
    it.go();
  }
  function openSearch() {
    if (isOpen(modal)) closeModal();
    if (menu.classList.contains('is-open')) setMenu(false);
    searchInput.value = '';
    renderResults();
    openOverlay(search, searchInput);
  }
  searchInput.addEventListener('input', renderResults);
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); runResult(active); }
  });
  resultsEl.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-i]');
    if (b) runResult(Number(b.dataset.i));
  });
  resultsEl.addEventListener('pointermove', (e) => {
    const b = e.target.closest('button[data-i]');
    if (b && Number(b.dataset.i) !== active) setActive(Number(b.dataset.i));
  });
  $$('[data-search-open]').forEach((b) => b.addEventListener('click', openSearch));
  $$('[data-search-close]').forEach((b) => b.addEventListener('click', () => closeOverlay(search)));

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isOpen(search)) closeOverlay(search); else openSearch();
      return;
    }
    if (e.key !== 'Escape') return;
    if (isOpen(search)) closeOverlay(search);
    else if (isOpen(modal)) closeModal();
    else if (menu.classList.contains('is-open')) setMenu(false);
  });

  /* ------------------------------------------------------
     16. Light / dark theme (choice saved in localStorage;
     the <head> script applies it before the page paints)
     ------------------------------------------------------ */
  const themeBtn = $('[data-theme-toggle]');
  const metaTheme = $('meta[name="theme-color"]');
  function applyTheme(theme, save) {
    document.documentElement.dataset.theme = theme;
    const light = theme === 'light';
    themeBtn.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    themeBtn.title = light ? 'Dark theme' : 'Light theme';
    metaTheme.content = light ? '#F5F5F0' : '#0A0A0C';
    if (save) { try { localStorage.setItem('theme', theme); } catch (err) { /* storage blocked */ } }
    document.dispatchEvent(new Event('themechange'));
  }
  applyTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark', false);
  themeBtn.addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light', true));

  /* ------------------------------------------------------
     17. Contact form (opens the visitor's mail app)
     Replace with a real endpoint (e.g. a Laravel route) when ready.
     ------------------------------------------------------ */
  const form = $('[data-form]');
  const status = $('[data-form-status]');
  const MY_EMAIL = 'you@example.com'; // <-- your email
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    $$('input, textarea', form).forEach((field) => {
      const valid = field.value.trim() !== '' && (field.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value));
      field.parentElement.classList.toggle('is-error', !valid);
      if (!valid) ok = false;
    });
    status.classList.toggle('is-error', !ok);
    if (!ok) { status.textContent = 'Please fill in every field with a valid email.'; return; }
    const data = new FormData(form);
    const subject = encodeURIComponent(`Project enquiry from ${data.get('name')}`);
    const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`);
    window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
    status.textContent = 'Opening your email app…';
    form.reset();
  });
  $$('input, textarea', form).forEach((f) => f.addEventListener('input', () => f.parentElement.classList.remove('is-error')));

  // copy email
  $$('[data-copy]').forEach((btn) => btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(btn.dataset.copy); }
    catch { window.location.href = `mailto:${btn.dataset.copy}`; return; }
    btn.classList.add('is-copied');
    setTimeout(() => btn.classList.remove('is-copied'), 1600);
  }));

  /* ------------------------------------------------------
     FAQ answers open and close with a smooth height animation
     ------------------------------------------------------ */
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
      d.animate({ height: [`${from}px`, `${to}px`] }, { duration: 450, easing: EASE }).onfinish = () => {
        if (!opening) d.open = false;
        d.style.overflow = '';
        delete d.dataset.animating;
      };
    });
  }
  $$('.faq details').forEach(smoothDetails);

  /* ------------------------------------------------------
     18. Clock (UTC+7) + year
     ------------------------------------------------------ */
  const clock = $('[data-clock]');
  const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Bangkok' });
  const updateClock = () => { clock.textContent = fmt.format(new Date()); };
  updateClock();
  setInterval(updateClock, 15000);
  $('[data-year]').textContent = new Date().getFullYear();
})();
