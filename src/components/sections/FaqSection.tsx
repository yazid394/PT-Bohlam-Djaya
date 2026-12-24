"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/motion/Reveal";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/types";

type Props = {
  dict: Dictionary;
  onOpenPdf: () => void;
};

export function FaqSection({ dict, onOpenPdf }: Props) {
  const t = dict.faq;
  const [open, setOpen] = useState<number>(0);
  const waHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(dict.contact.whatsappMessage)}`;

  return (
    <section id="faq" data-nav-theme="light" className="bg-[#F4F8FB] px-6 py-24 text-[#0F172A] sm:px-8 sm:py-32">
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

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <Reveal delay={100}>
            <div className="divide-y divide-[#0F172A]/10 border-y border-[#0F172A]/10">
              {t.items.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={item.question} className="py-2">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex w-full items-start justify-between gap-6 py-5 text-left"
                      aria-expanded={isOpen}
                    >
                      <span className="flex items-start gap-4">
                        <span className="mt-1 font-mono text-[13px] font-semibold tracking-[0.06em] text-[#0F766E]">0{i + 1}</span>
                        <span className="font-display text-[22px] font-semibold leading-[1.3] text-[#0F172A] sm:text-[24px]">{item.question}</span>
                      </span>
                      <span className={cn("mt-1 inline-flex h-9 w-9 flex-none items-center justify-center rounded-full border border-[#0F172A]/10 text-[#0F172A] transition-transform duration-300", isOpen && "rotate-45 bg-[#0EA5A4]/10 text-[#0F766E]")}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
                      </span>
                    </button>
                    <div className={cn("grid transition-all duration-300 ease-out", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                      <div className="overflow-hidden">
                        <p className="pb-6 pl-10 pr-12 text-[16px] leading-[1.85] text-[#1E293B] sm:text-[17px]">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="rounded-[2rem] bg-white/75 p-8 ring-1 ring-[#0F172A]/[0.06] shadow-[0_10px_40px_rgba(10,25,47,0.05)] sm:p-10">
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{t.stillTitle}</p>
              <h3 className="mt-4 font-display text-[30px] font-semibold leading-[1.2] text-[#0F172A]">{t.stillDescription}</h3>
              <div className="mt-8 space-y-4">
                <a href={waHref} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 rounded-[1.25rem] bg-[#F4F8FB] px-5 py-4 ring-1 ring-[#0F172A]/[0.06] transition-all duration-300 hover:bg-[#0EA5A4]/8 hover:ring-[#0EA5A4]/20">
                  <span>
                    <span className="block text-[15px] font-semibold text-[#0F172A]">{t.whatsappLabel}</span>
                    <span className="mt-1 block text-[14px] text-[#475569]">{siteConfig.contact.whatsappDisplay}</span>
                  </span>
                  <span className="font-mono text-[13px] font-semibold text-[#0F766E]">WA</span>
                </a>
                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center justify-between gap-4 rounded-[1.25rem] bg-[#F4F8FB] px-5 py-4 ring-1 ring-[#0F172A]/[0.06] transition-all duration-300 hover:bg-[#0EA5A4]/8 hover:ring-[#0EA5A4]/20">
                  <span>
                    <span className="block text-[15px] font-semibold text-[#0F172A]">{t.emailLabel}</span>
                    <span className="mt-1 block text-[14px] text-[#475569]">{siteConfig.contact.email}</span>
                  </span>
                  <span className="font-mono text-[13px] font-semibold text-[#0F766E]">@</span>
                </a>
                <button type="button" onClick={onOpenPdf} className="flex w-full items-center justify-between gap-4 rounded-[1.25rem] bg-[#0A192F] px-5 py-4 text-left transition-all duration-300 hover:bg-[#112240]">
                  <span>
                    <span className="block text-[15px] font-semibold text-[#F8FAFC]">{t.pdfLabel}</span>
                    <span className="mt-1 block text-[14px] text-[#CBD5E1]">Company Profile</span>
                  </span>
                  <span className="font-mono text-[13px] font-semibold text-[#7DD3FC]">PDF</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
