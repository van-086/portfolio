'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from '@/components/ui/icons';
import { Eyebrow } from '@/components/ui/SectionHeading';
import { btnPrimary } from '@/components/ui/styles';
import { useReveal } from '@/lib/hooks';
import { EMAIL, SOCIALS } from '@/lib/site';
import { cn } from '@/lib/utils';

const FIELDS = [
  { name: 'name', type: 'text', label: 'Souern Sovan', autoComplete: 'name' },
  { name: 'email', type: 'email', label: 'souernsovan7@gmail.com', autoComplete: 'email' },
  { name: 'message', type: 'textarea', label: 'Tell me about your project' },
] as const;

type FieldName = (typeof FIELDS)[number]['name'];

const fieldCls =
  'peer w-full resize-y rounded-[14px] border bg-surface px-[18px] pt-[26px] pb-2.5 text-base text-fg transition-[border-color,background] duration-300 focus:border-accent focus:bg-surface-2 focus:outline-none';
const labelCls =
  'pointer-events-none absolute top-[18px] left-[18px] origin-top-left text-dim transition-[transform,color] duration-300 ease-soft ' +
  'peer-focus:-translate-y-[11px] peer-focus:scale-[.78] peer-focus:text-accent peer-[:not(:placeholder-shown)]:-translate-y-[11px] peer-[:not(:placeholder-shown)]:scale-[.78] peer-[:not(:placeholder-shown)]:text-accent';
const rowCls =
  'relative grid w-full grid-cols-[90px_1fr_auto] items-center gap-4 rounded-2xl border border-line bg-surface px-6 py-[22px] text-left transition-[border-color,translate,background] duration-400 ease-soft hover:translate-x-1.5 hover:border-accent hover:bg-surface-2 max-[560px]:grid-cols-[1fr_auto]';

function TitleLine({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const [ref, inView] = useReveal<HTMLSpanElement>({ threshold: 0.4 });
  return (
    <span ref={ref} className="line mb-[-.08em] pb-[.14em]">
      <span className={cn('transition-transform duration-1100 ease-soft', inView && 'transform-none')} style={{ transitionDelay: `${delay}s` }}>
        {children}
      </span>
    </span>
  );
}

export function Contact() {
  const [errors, setErrors] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<{ text: string; error: boolean }>({ text: '', error: false });
  const [copied, setCopied] = useState(false);

  // the form opens the visitor's mail app; swap for a real API route when ready
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Partial<Record<FieldName, boolean>> = {};
    for (const f of FIELDS) {
      const v = String(data.get(f.name) || '').trim();
      next[f.name] = !v || (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
    }
    setErrors(next);
    if (Object.values(next).some(Boolean)) { setStatus({ text: 'Please fill in every field with a valid email.', error: true }); return; }
    const subject = encodeURIComponent(`Project enquiry from ${data.get('name')}`);
    const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setStatus({ text: 'Opening your email app…', error: false });
    form.reset();
  };

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); }
    catch { window.location.href = `mailto:${EMAIL}`; return; }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section id="contact" className="border-t border-line-soft py-[clamp(90px,12vw,150px)]">
      <div className="container-page">
        <Eyebrow className="text-center">07 / Contact</Eyebrow>
        <h2 className="mt-6 text-center font-display text-[clamp(56px,11vw,168px)] leading-[.92] font-bold tracking-[-.05em]">
          <TitleLine>Let&apos;s build</TitleLine>
          <TitleLine delay={0.12}><em>something.</em></TitleLine>
        </h2>

        <div className="mt-20 grid grid-cols-[1.2fr_1fr] gap-[clamp(32px,5vw,72px)] max-[960px]:grid-cols-1">
          <form className="grid gap-[18px]" onSubmit={onSubmit} noValidate>
            {FIELDS.map((f) => (
              <div key={f.name} className="relative">
                {f.type === 'textarea' ? (
                  <textarea
                    id={f.name} name={f.name} rows={5} placeholder=" " required
                    className={cn(fieldCls, errors[f.name] ? 'border-[#FF7A6B]' : 'border-line-2')}
                    onInput={() => setErrors((e) => ({ ...e, [f.name]: false }))}
                  />
                ) : (
                  <input
                    id={f.name} name={f.name} type={f.type} placeholder=" " required autoComplete={f.autoComplete}
                    className={cn(fieldCls, errors[f.name] ? 'border-[#FF7A6B]' : 'border-line-2')}
                    onInput={() => setErrors((e) => ({ ...e, [f.name]: false }))}
                  />
                )}
                <label htmlFor={f.name} className={labelCls}>{f.label}</label>
              </div>
            ))}
            <button type="submit" className={cn(btnPrimary, 'w-full')} data-magnetic="">
              Send message <ArrowRight />
            </button>
            <p role="status" className={cn('min-h-6 text-sm', status.error ? 'text-[#FF9A8E]' : 'text-accent')}>{status.text}</p>
          </form>

          <div className="grid content-start gap-3">
            <button type="button" className={rowCls} data-cursor="Copy" onClick={copyEmail}>
              <span className="font-mono text-[13px] text-dim max-[560px]:col-span-full">Email</span>
              <strong className="text-[17px] font-medium [overflow-wrap:anywhere]">{EMAIL}</strong>
              <span className={cn('font-mono text-xs text-accent transition-[opacity,translate] duration-300', copied ? 'opacity-100' : 'translate-y-1.5 opacity-0')}>Copied!</span>
            </button>
            {SOCIALS.map((s) => (
              <a key={s.label} className={cn(rowCls, 'group/row')} href={s.url} target="_blank" rel="noopener" data-cursor="Open">
                <span className="font-mono text-[13px] text-dim max-[560px]:col-span-full">{s.label}</span>
                <strong className="text-[17px] font-medium [overflow-wrap:anywhere]">{s.value}</strong>
                <ArrowUpRight className="size-[18px] text-dim transition-[translate,color] duration-400 ease-soft group-hover/row:translate-x-[3px] group-hover/row:-translate-y-[3px] group-hover/row:text-accent" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
