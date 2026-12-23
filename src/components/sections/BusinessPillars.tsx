"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import type { Dictionary } from "@/types";

type Props = {
  dict: Dictionary;
};

const shapes = [
  "M220 40 C 320 20, 390 90, 380 180 C 370 280, 290 360, 200 350 C 100 340, 40 270, 50 180 C 60 90, 130 60, 220 40 Z",
  "M210 30 C 330 50, 400 140, 360 230 C 320 320, 240 370, 150 340 C 70 310, 30 220, 60 140 C 90 60, 130 20, 210 30 Z",
  "M240 50 C 340 70, 390 150, 370 240 C 350 330, 260 360, 170 340 C 80 320, 40 240, 70 150 C 100 70, 150 30, 240 50 Z",
  "M200 35 C 300 25, 385 100, 375 200 C 365 300, 280 365, 190 350 C 90 335, 35 255, 55 165 C 75 75, 120 45, 200 35 Z",
];

export function BusinessPillars({ dict }: Props) {
  const t = dict.pillars;
  const [active, setActive] = useState(0);
  const pillar = t.items[active];

  return (
    <section id="pillars" className="bg-mist px-6 py-24 text-text-dark sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <Badge>{t.eyebrow}</Badge>
        </Reveal>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <Reveal delay={80}>
            <h2 className="font-display text-4xl font-semibold leading-tight tracking-[-0.02em] sm:text-5xl">{t.title}</h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="max-w-xl text-base leading-8 text-text-dark-muted">{t.description}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          {/* Pillar list */}
          <div className="border-t border-midnight/10">
            {t.items.map((item, i) => {
              const isActive = i === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(i)}
                  className="group flex w-full items-start gap-5 border-b border-midnight/10 py-6 text-left"
                >
                  <span className={`font-mono text-[11px] font-semibold tracking-[0.16em] transition-colors ${isActive ? "text-teal" : "text-text-dark-muted"}`}>
                    0{i + 1}
                  </span>
                  <div className="flex-1">
                    <p className={`font-display text-2xl font-semibold transition-colors sm:text-[1.7rem] ${isActive ? "text-text-dark" : "text-text-dark-muted group-hover:text-text-dark"}`}>
                      {item.label}
                    </p>
                  </div>
                  <span className={`mt-2 h-2.5 w-2.5 rounded-full transition-all ${isActive ? "scale-100 bg-teal" : "scale-75 bg-midnight/15 group-hover:bg-midnight/30"}`} />
                </button>
              );
            })}
          </div>

          {/* Detail + organic shape */}
          <Reveal delay={120} className="relative overflow-hidden rounded-[2.5rem] bg-white/55 p-8 ring-1 ring-midnight/5 sm:p-10">
            <div className="pointer-events-none absolute -right-10 -top-10 h-64 w-64">
              <svg viewBox="0 0 420 420" className="h-full w-full" aria-hidden="true">
                <defs>
                  <linearGradient id="pillarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0EA5A4" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.25" />
                  </linearGradient>
                </defs>
                {shapes.map((d, i) => (
                  <path
                    key={i}
                    d={d}
                    fill={i === active ? "url(#pillarGrad)" : "transparent"}
                    stroke={i === active ? "rgba(14,165,164,0.45)" : "transparent"}
                    strokeWidth="1"
                    style={{
                      opacity: i === active ? 1 : 0,
                      transform: i === active ? "scale(1) rotate(0deg)" : "scale(0.92) rotate(-6deg)",
                      transformOrigin: "210px 210px",
                      transition: "opacity 500ms ease, transform 700ms cubic-bezier(0.22,1,0.36,1)",
                    }}
                  />
                ))}
                <circle cx="210" cy="210" r="34" fill="rgba(244,248,251,0.9)" stroke="rgba(14,165,164,0.25)" />
                <circle cx="210" cy="210" r="5" fill="#0EA5A4" />
              </svg>
            </div>

            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
              0{active + 1} / {pillar.label}
            </p>
            <h3 className="mt-5 max-w-md font-display text-3xl font-semibold leading-tight text-text-dark sm:text-4xl">
              {pillar.title}
            </h3>
            <p className="mt-6 max-w-lg text-[15px] leading-8 text-text-dark-muted">{pillar.description}</p>
            <div className="mt-8 space-y-4">
              {pillar.points.map((point) => (
                <div key={point} className="flex items-start gap-4 border-t border-midnight/8 pt-4">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal" />
                  <span className="text-sm leading-7 text-text-dark">{point}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
