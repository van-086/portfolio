'use client';

import { useEffect, useRef, useState } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/SectionHeading';
import { FACTS } from '@/lib/site';
import { clamp, cn, prefersReducedMotion } from '@/lib/utils';

const STATEMENT = 'I like owning a product from the database schema to the last pixel — and then keeping it fast, secure and online.';
const WORDS = STATEMENT.split(/\s+/);

export function About() {
  const statement = useRef<HTMLHeadingElement>(null);
  const [lit, setLit] = useState(0);

  // the statement's words light up as you scroll past it
  useEffect(() => {
    if (prefersReducedMotion()) { setLit(WORDS.length); return; }
    let ticking = false;
    const update = () => {
      const r = statement.current!.getBoundingClientRect();
      const t = clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35), 0, 1);
      setLit(Math.round(t * WORDS.length));
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="about" className="py-[clamp(90px,12vw,150px)]">
      <div className="container-page">
        <Eyebrow>01 / About</Eyebrow>
        <div className="mt-8 grid grid-cols-[1.4fr_1fr] items-start gap-[clamp(40px,6vw,96px)] max-[960px]:grid-cols-1">
          <h2 ref={statement} aria-label={STATEMENT} className="font-display text-[clamp(30px,3.6vw,50px)] leading-[1.12] font-semibold tracking-[-.03em]">
            {WORDS.map((w, i) => (
              <span key={i} aria-hidden="true">
                <span className={cn('inline-block transition-opacity duration-300', i < lit ? 'opacity-100' : 'opacity-[.14]')}>{w}</span>{' '}
              </span>
            ))}
          </h2>
          <div>
            <Reveal as="p" className="mb-5 text-[17px] text-muted">
              Day to day I work across client-facing web products, platforms and internal tools.
              I write the Laravel APIs and admin panels, build the front ends in Next.js, Remix or Nuxt,
              and deploy everything myself — on aaPanel VPS, Railway, cPanel, behind Nginx and Cloudflare.
            </Reveal>
            <Reveal as="p" index={1} className="mb-5 text-[17px] text-muted">
              Outside of work, I design and build my own software products, including TaskFlow, a comprehensive project and team management platform; Mini Shop, a Telegram-integrated e-commerce system; and HShark VPN, an Android networking application. My personal projects reflect my passion for full-stack development, system architecture, automation, and building scalable solutions that solve real-world problems.
            </Reveal>
            <Reveal as="ul" index={2} className="mt-8 border-t border-line">
              {FACTS.map((f) => (
                <li key={f.label} className="flex justify-between gap-4 border-b border-line py-4">
                  <span className="font-mono text-[13px] text-dim">{f.label}</span>{f.value}
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
