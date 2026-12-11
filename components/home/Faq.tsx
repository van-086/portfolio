'use client';

import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow, SplitTitle } from '@/components/ui/SectionHeading';
import { FAQS } from '@/lib/site';
import { animateDetails } from '@/lib/utils';

export function Faq() {
  return (
    <section id="faq" className="border-t border-line-soft py-[clamp(90px,12vw,150px)]">
      <div className="container-page grid grid-cols-[1fr_1.4fr] items-start gap-[clamp(40px,6vw,96px)] max-[960px]:grid-cols-1">
        <div>
          <Eyebrow>06 / FAQ</Eyebrow>
          <SplitTitle>Good questions</SplitTitle>
          <Reveal as="p" index={2} className="mt-5 max-w-[34ch] text-[17px] text-muted">
            Quick answers about how I work. Anything else? Ask me below.
          </Reveal>
        </div>
        <div className="border-t border-line">
          {FAQS.map((f, i) => (
            <Reveal as="details" key={f.q} index={i} id={`faq-${i}`} className="group/faq border-b border-line">
              <summary
                onClick={(e) => animateDetails(e.currentTarget.parentElement as HTMLDetailsElement, e)}
                className="flex cursor-pointer list-none items-center justify-between gap-6 py-[26px] font-display text-[clamp(19px,1.8vw,23px)] font-semibold tracking-[-.01em] transition-colors duration-300 hover:text-accent [&::-webkit-details-marker]:hidden"
              >
                {f.q}
                <span
                  aria-hidden="true"
                  className="relative size-9 flex-none rounded-full border border-line-2 transition-[transform,background,border-color] duration-500 ease-soft group-open/faq:rotate-45 group-open/faq:border-accent group-open/faq:bg-accent group-open/faq:text-bg before:absolute before:top-1/2 before:left-1/2 before:-mt-[.75px] before:-ml-1.5 before:h-[1.5px] before:w-3 before:bg-current before:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-mt-[.75px] after:-ml-1.5 after:h-[1.5px] after:w-3 after:rotate-90 after:bg-current after:content-['']"
                />
              </summary>
              <p className="details-body pr-14 pb-[26px] text-base text-muted max-[560px]:pr-0">{f.a}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
