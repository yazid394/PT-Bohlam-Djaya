"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/motion/Reveal";
import { Sheet } from "@/components/ui/Sheet";
import type { CaseStudy, Dictionary } from "@/types";

type Props = { dict: Dictionary };

export function CaseStudies({ dict }: Props) {
  const t = dict.caseStudies;
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  return (
    <section id="work" data-nav-theme="light" className="bg-[#F4F8FB] px-6 py-24 text-[#0F172A] sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <Reveal><Badge>{t.eyebrow}</Badge></Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-[clamp(2.25rem,4.8vw,3.4rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F172A]">
                {t.title}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <p className="max-w-2xl text-base leading-[1.8] text-[#1E293B] sm:text-[17px]">{t.description}</p>
          </Reveal>
        </div>

        <div className="mt-14">
          <div className="hairline" />
          {t.items.map((item, i) => (
            <Reveal key={item.slug} delay={i * 70}>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="group grid w-full gap-4 border-b border-[#0F172A]/10 py-8 text-left transition-colors duration-300 hover:bg-white/50 sm:grid-cols-[90px_1fr_auto] sm:items-start sm:gap-8 sm:py-10"
              >
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">
                  {String(i + 1).padStart(2, "0")} / {item.industry}
                </p>
                <div>
                  <p className="font-mono text-[13px] font-semibold tracking-[0.04em] text-[#475569]">{item.client}</p>
                  <h3 className="mt-3 font-display text-[28px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#0F172A] transition-colors duration-300 group-hover:text-[#0F766E] sm:text-[34px]">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-3xl text-[16px] leading-[1.8] text-[#1E293B] sm:text-[17px]">{item.summary}</p>
                </div>
                <span className="inline-flex items-center gap-2 self-center font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#475569] transition-all duration-300 group-hover:text-[#0F766E]">
                  {t.viewLabel}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                    <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Sheet
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
        eyebrow={selected ? `${selected.client} — ${selected.industry}` : undefined}
        closeLabel={t.closeLabel}
      >
        {selected && (
          <div className="space-y-8">
            <p className="text-[17px] leading-[1.85] text-[#1E293B]">{selected.summary}</p>
            <div className="hairline" />
            <div className="grid gap-8 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{t.challengeLabel}</p>
                <p className="mt-3 text-[16px] leading-[1.8] text-[#1E293B]">{selected.challenge}</p>
              </div>
              <div>
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{t.solutionLabel}</p>
                <p className="mt-3 text-[16px] leading-[1.8] text-[#1E293B]">{selected.solution}</p>
              </div>
              <div>
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{t.resultLabel}</p>
                <p className="mt-3 text-[16px] leading-[1.8] text-[#1E293B]">{selected.result}</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-[1.75rem] bg-[#F4F8FB] ring-1 ring-[#0F172A]/[0.06]">
              <div className="flex aspect-[16/9] items-center justify-center bg-[linear-gradient(135deg,#E0F2FE,#F4F8FB)] p-8">
                <div className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0F766E] ring-1 ring-[#0F172A]/10">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16v10H4V7Z" stroke="currentColor" strokeWidth="1.5"/><path d="M8 11h8M8 14h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </div>
                  <p className="mt-4 font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#475569]">{selected.imageAlt}</p>
                  <p className="mt-2 text-[14px] text-[#64748B]">{selected.image}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </Sheet>
    </section>
  );
}
