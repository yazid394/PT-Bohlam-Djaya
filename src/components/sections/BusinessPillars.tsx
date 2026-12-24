"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/motion/Reveal";
import type { Dictionary } from "@/types";

type Props = { dict: Dictionary };

const blobPaths = [
  "M420,210 C430,300 390,390 300,420 C210,450 120,400 90,320 C60,240 90,150 170,110 C250,70 410,120 420,210 Z",
  "M430,250 C420,340 360,420 270,430 C180,440 100,380 80,290 C60,200 110,110 200,90 C290,70 440,160 430,250 Z",
  "M410,190 C450,280 420,380 330,430 C240,480 130,420 90,330 C50,240 90,140 180,100 C270,60 370,100 410,190 Z",
  "M440,230 C430,330 370,400 280,430 C190,460 100,400 80,300 C60,200 120,110 210,90 C300,70 450,130 440,230 Z",
];

const accentColors = ["#0EA5A4", "#38BDF8", "#0F766E", "#2DD4BF"];

export function BusinessPillars({ dict }: Props) {
  const t = dict.pillars;
  const [active, setActive] = useState(0);
  const pillar = t.items[active];
  const path = blobPaths[active % blobPaths.length];
  const accent = accentColors[active % accentColors.length];

  return (
    <section id="pillars" data-nav-theme="light" className="bg-[#F4F8FB] px-6 py-24 text-[#0F172A] sm:px-8 sm:py-32">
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

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <Reveal delay={100}>
            <div className="divide-y divide-[#0F172A]/10 border-y border-[#0F172A]/10">
              {t.items.map((item, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(i)}
                    className={cn(
                      "group flex w-full items-start gap-5 py-6 text-left transition-all duration-300 ease-out",
                      isActive ? "opacity-100" : "opacity-70 hover:opacity-100",
                    )}
                    aria-pressed={isActive}
                  >
                    <span className={cn(
                      "mt-1 font-mono text-[13px] font-semibold tracking-[0.08em] transition-colors duration-300",
                      isActive ? "text-[#0F766E]" : "text-[#475569]",
                    )}>
                      0{i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-4">
                        <span className={cn(
                          "font-display text-[24px] font-semibold leading-[1.25] tracking-[-0.01em] transition-colors duration-300 sm:text-[28px]",
                          isActive ? "text-[#0F172A]" : "text-[#475569] group-hover:text-[#0F172A]",
                        )}>
                          {item.label}
                        </span>
                        <span className={cn(
                          "inline-flex h-9 w-9 flex-none items-center justify-center rounded-full border transition-all duration-300",
                          isActive ? "border-[#0EA5A4]/30 bg-[#0EA5A4]/10 text-[#0F766E] rotate-45" : "border-[#0F172A]/10 text-[#475569]",
                        )}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
                        </span>
                      </span>
                      <span className={cn(
                        "mt-3 block overflow-hidden text-[16px] leading-[1.75] text-[#1E293B] transition-all duration-300",
                        isActive ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
                      )}>
                        <span className="block pb-1">{item.description}</span>
                        <span className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                          {item.points.map((pt) => (
                            <span key={pt} className="inline-flex items-center gap-2 font-mono text-[13px] font-semibold tracking-[0.02em] text-[#475569]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5A4]" />
                              {pt}
                            </span>
                          ))}
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="relative mx-auto w-full max-w-[560px]">
              <div className="relative aspect-square">
                <svg viewBox="0 0 500 500" className="h-full w-full" role="img" aria-label={pillar.title}>
                  <defs>
                    <linearGradient id="pillarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={accent} stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.10" />
                    </linearGradient>
                  </defs>
                  <g>
                    <path d={path} fill="url(#pillarGrad)" style={{ transition: "d 700ms cubic-bezier(0.22, 1, 0.36, 1), fill 500ms ease" }} />
                    <path d={path} fill="none" stroke={accent} strokeOpacity="0.35" strokeWidth="1.5" style={{ transition: "d 700ms cubic-bezier(0.22, 1, 0.36, 1), stroke 500ms ease" }} />
                  </g>
                  {/* inner orbit */}
                  <circle cx="250" cy="250" r="130" fill="none" stroke="#0F172A" strokeOpacity="0.06" strokeWidth="1" strokeDasharray="5 10">
                    <animateTransform attributeName="transform" type="rotate" from="0 250 250" to="360 250 250" dur="28s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="250" cy="250" r="88" fill="#FFFFFF" fillOpacity="0.72" stroke="#0F172A" strokeOpacity="0.06" />
                  <text x="250" y="238" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600" letterSpacing="2" style={{ fontFamily: "var(--font-mono), monospace" }}>
                    FOKUS PILAR
                  </text>
                  <text x="250" y="268" textAnchor="middle" fill="#0F172A" fontSize="24" fontWeight="600" style={{ fontFamily: "var(--font-display), serif" }}>
                    {pillar.label}
                  </text>
                  <text x="250" y="292" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="600" letterSpacing="1.5" style={{ fontFamily: "var(--font-mono), monospace" }}>
                    PT BOHLAM DJAYA
                  </text>

                  {/* floating dots */}
                  <circle cx="120" cy="150" r="5" fill="#0EA5A4" fillOpacity="0.6">
                    <animate attributeName="cy" values="150;142;150" dur="5s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="390" cy="340" r="7" fill="#38BDF8" fillOpacity="0.45">
                    <animate attributeName="cy" values="340;332;340" dur="6s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="350" cy="130" r="4" fill="#0F172A" fillOpacity="0.12">
                    <animate attributeName="cy" values="130;136;130" dur="4.5s" repeatCount="indefinite" />
                  </circle>
                </svg>

                <div className="mt-2 rounded-[1.75rem] bg-white/75 p-6 ring-1 ring-[#0F172A]/[0.06]">
                  <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">Pilar aktif</p>
                  <h3 className="mt-3 font-display text-[26px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#0F172A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.8] text-[#1E293B]">{pillar.description}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
