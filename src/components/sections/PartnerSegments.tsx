"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/motion/Reveal";
import type { Dictionary } from "@/types";

type Props = { dict: Dictionary };

export function PartnerSegments({ dict }: Props) {
  const t = dict.segments;
  const [active, setActive] = useState(0);
  const seg = t.items[active];

  return (
    <section id="segments" data-nav-theme="light" className="bg-[#F4F8FB] px-6 py-24 text-[#0F172A] sm:px-8 sm:py-32">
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

        <Reveal delay={120}>
          <div className="mt-10 flex flex-wrap gap-3">
            {t.items.map((item, i) => {
              const isActive = i === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(i)}
                  className={cn(
                    "rounded-full px-5 py-3 text-[15px] font-semibold transition-all duration-300 ease-out",
                    isActive
                      ? "bg-[#0A192F] text-[#F8FAFC] shadow-[0_10px_24px_rgba(10,25,47,0.16)]"
                      : "bg-white text-[#0F172A] ring-1 ring-[#0F172A]/10 hover:bg-[#0EA5A4]/10 hover:text-[#0F766E] hover:ring-[#0EA5A4]/20",
                  )}
                  aria-pressed={isActive}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal delay={140}>
            <div className="relative overflow-hidden rounded-[2rem] bg-[#0A192F] p-8 text-[#F8FAFC] sm:p-10">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#38BDF8]/10 blur-2xl" />
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#7DD3FC]">Persona</p>
              <h3 className="mt-4 font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.01em] text-[#F8FAFC] sm:text-[38px]">
                {seg.label}
              </h3>
              <p className="mt-5 text-[17px] leading-[1.8] text-[#E2E8F0]">{seg.audience}</p>
              <div className="mt-10 border-t border-white/10 pt-6">
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#CBD5E1]">{seg.outcomeTitle}</p>
                <p className="mt-3 text-[16px] leading-[1.8] text-[#F8FAFC]">{seg.outcome}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="grid gap-8 sm:grid-cols-2">
              <div className="rounded-[1.75rem] bg-white/75 p-7 ring-1 ring-[#0F172A]/[0.06]">
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{seg.focusTitle}</p>
                <ul className="mt-5 space-y-4">
                  {seg.focus.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[16px] leading-[1.75] text-[#1E293B]">
                      <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[#0EA5A4]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[1.75rem] bg-[#E0F2FE]/55 p-7 ring-1 ring-[#38BDF8]/10">
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{seg.approachTitle}</p>
                <p className="mt-5 text-[16px] leading-[1.85] text-[#1E293B]">{seg.approach}</p>
                <div className="mt-8 inline-flex items-center gap-3 rounded-full bg-white/80 px-4 py-2.5 ring-1 ring-[#0F172A]/[0.06]">
                  <span className="h-2 w-2 rounded-full bg-[#0EA5A4]" />
                  <span className="font-mono text-[13px] font-semibold tracking-[0.04em] text-[#0F172A]">Pendekatan adaptif</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
