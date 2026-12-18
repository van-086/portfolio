'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useHome } from './HomeProvider';
import { ArrowRight } from '@/components/ui/icons';
import { btnGhost, btnPrimary } from '@/components/ui/styles';
import { ROLES } from '@/lib/site';
import { clamp, cn, hasFinePointer, prefersReducedMotion } from '@/lib/utils';

/* items that fade up after the preloader, one after another */
const heroIn = 'opacity-0 translate-y-6 transition-[opacity,translate] duration-1000 ease-soft group-[.is-intro]/hero:opacity-100 group-[.is-intro]/hero:translate-y-0';
const inDelay = (i: number): CSSProperties => ({ transitionDelay: `${450 + i * 120}ms` });
/* headline lines slide up out of their clipping .line wrapper */
const lineIn = 'transition-transform duration-1100 ease-soft group-[.is-intro]/hero:transform-none';
const lineDelay = (i: number): CSSProperties => ({ transitionDelay: `${150 + i * 140}ms` });

export function Hero() {
  const { ready } = useHome();
  const hero = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [role, setRole] = useState(ROLES[0]);

  // particle network that drifts away from the pointer
  useEffect(() => {
    const cv = canvas.current;
    if (!cv || prefersReducedMotion()) return;
    const ctx = cv.getContext('2d')!;
    const parent = cv.parentElement!;
    const mouse = { x: -9999, y: -9999 };
    let w = 0, h = 0, raf = 0, running = true;
    let points: { x: number; y: number; vx: number; vy: number }[] = [];
    let lineRGB = '237,237,239', accent = '#C8F65D';
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      lineRGB = cs.getPropertyValue('--canvas-line').trim() || lineRGB;
      accent = cs.getPropertyValue('--accent').trim() || accent;
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(clamp((w * h) / 18000, 30, 90));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      }));
    };
    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = mouse.y = -9999; };

    const LINK = 130;
    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of points) {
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
      raf = requestAnimationFrame(draw);
    };

    readColors();
    resize();
    document.addEventListener('themechange', readColors);
    window.addEventListener('resize', resize);
    parent.addEventListener('pointermove', onMove);
    parent.addEventListener('pointerleave', onLeave);
    // pause while the hero is off-screen
    const io = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(draw);
    });
    io.observe(cv);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener('themechange', readColors);
      window.removeEventListener('resize', resize);
      parent.removeEventListener('pointermove', onMove);
      parent.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // typing role rotator
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let r = 0, c = ROLES[0].length, deleting = true;
    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      const word = ROLES[r];
      if (deleting) {
        c--;
        if (c === 0) { deleting = false; r = (r + 1) % ROLES.length; }
      } else {
        c++;
        if (c === ROLES[r].length) { deleting = true; setRole(ROLES[r]); timer = setTimeout(step, 2000); return; }
      }
      setRole((deleting ? word : ROLES[r]).slice(0, c));
      timer = setTimeout(step, deleting ? 35 : 70);
    };
    timer = setTimeout(step, 3200);
    return () => clearTimeout(timer);
  }, []);

  // orbit rings and headline drift slightly with the pointer
  useEffect(() => {
    const el = hero.current;
    if (!el || !hasFinePointer() || prefersReducedMotion()) return;
    const move = (e: PointerEvent) => {
      el.style.setProperty('--hx', ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
      el.style.setProperty('--hy', ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
    };
    const leave = () => { el.style.setProperty('--hx', '0'); el.style.setProperty('--hy', '0'); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, []);

  return (
    <section ref={hero} className={cn('group/hero relative flex min-h-svh items-center overflow-hidden pt-[140px] pb-[120px]', ready && 'is-intro')}>
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full opacity-70" />

      {/* orbit rings */}
      <div
        aria-hidden="true"
        data-drift=""
        className="pointer-events-none absolute top-[calc(50%-min(340px,40vw))] -right-[8vw] aspect-square w-[min(680px,80vw)] transition-[translate] duration-1200 ease-soft [translate:calc(var(--hx,0)*-26px)_calc(var(--hy,0)*-26px)] max-[960px]:opacity-45"
      >
        <div className="absolute inset-0 m-auto size-full animate-[spin_50s_linear_infinite] rounded-full border border-dashed border-line-2">
          <span className="absolute -top-[5px] left-1/2 -ml-[5px] size-2.5 rounded-full bg-accent shadow-[0_0_24px_var(--accent)]" />
        </div>
        <div className="absolute inset-0 m-auto size-[70%] animate-[spin_30s_linear_infinite_reverse] rounded-full border border-line-2">
          <span className="absolute -top-[3px] left-1/2 -ml-[3px] size-1.5 rounded-full bg-fg" />
        </div>
        <div className="absolute inset-0 m-auto size-[40%] animate-[spin_18s_linear_infinite] rounded-full border border-dotted border-line-2">
          <span className="absolute -top-1.5 left-1/2 -ml-1.5 size-3 rounded-[2px] border-[1.5px] border-accent" />
        </div>
      </div>

      <div data-drift="" className="container-page relative w-full transition-[translate] duration-1200 ease-soft [translate:calc(var(--hx,0)*8px)_calc(var(--hy,0)*6px)]">
        <div data-hero-in="" className={cn(heroIn, 'inline-flex items-center gap-2.5 rounded-full border border-line-2 bg-pill px-4 py-2 font-mono text-[13px] text-fg-2 backdrop-blur-[6px]')} style={inDelay(0)}>
          <span className="size-2 animate-[pulse-dot_1.8s_ease-out_infinite] rounded-full bg-accent" /> Available for freelance &amp; collaborations
        </div>

        <h1 className="mt-9 font-display text-[clamp(48px,9.2vw,136px)] leading-[.95] font-bold tracking-[-.045em]">
          <span className="line"><span className={lineIn} style={lineDelay(0)}>I build the web,</span></span>
          <span className="line">
            <span className={lineIn} style={lineDelay(1)}>
              front to <em>back</em><i className="animate-[blink_1s_steps(1)_infinite] text-accent not-italic">_</i>
            </span>
          </span>
        </h1>

        <p data-hero-in="" className={cn(heroIn, 'mt-8 flex items-center gap-2.5 font-mono text-base')} style={inDelay(1)}>
          <span className="text-accent">~/sovan $</span>
          <span>{role}</span>
          <span className="-ml-1.5 animate-[blink_.9s_steps(1)_infinite] text-accent">|</span>
        </p>

        <p
          data-hero-in=""
          className={cn(heroIn, 'mt-5 max-w-[600px] text-[clamp(17px,1.6vw,19px)] text-muted')}
          style={inDelay(2)}
        >
          Hi, I&apos;m Sovan Souern — a full-stack web developer in Phnom Penh, Cambodia,
          working at Caltech Innovation Work.
          I design, develop, and deploy Laravel backends and modern frontends
          using Next.js, Remix, and Nuxt. I also manage server infrastructure,
          configure production environments, and handle application deployments,
          ensuring reliable, secure, and scalable web applications.
        </p>

        <div data-hero-in="" className={cn(heroIn, 'mt-11 flex flex-wrap gap-3.5')} style={inDelay(3)}>
          <a href="#work" className={btnPrimary} data-magnetic="" data-cursor="View">
            See my work <ArrowRight />
          </a>
          <a href="#contact" className={btnGhost} data-magnetic="">Get in touch</a>
        </div>
      </div>

      <a href="#about" aria-label="Scroll to about" className="absolute bottom-8 left-1/2 grid -translate-x-1/2 justify-items-center gap-2.5 text-dim max-[560px]:hidden">
        <span className="flex h-[38px] w-6 justify-center rounded-[14px] border-[1.5px] border-line-2 pt-[7px]">
          <span className="h-[7px] w-[3px] animate-[wheel_1.8s_var(--ease)_infinite] rounded-sm bg-accent" />
        </span>
        <span className="font-mono text-[13px]">scroll</span>
      </a>
    </section>
  );
}
