"use client";

import { useState } from "react";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import type { Dictionary, Locale } from "@/types";

type AboutProps = {
  dict: Dictionary;
  locale: Locale;
};

export function AboutCompany({ dict, locale }: AboutProps) {
  const t = dict.about;
  const [active, setActive] = useState(0);

  return (
    <section id="about" className="relative overflow-hidden bg-mist px-6 py-24 text-text-dark sm:px-8 sm:py-32">
      {/* soft decorative curve */}
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-ice-tint/70 blur-3xl" />
      <svg className="pointer-events-none absolute left-0 top-24 hidden w-[420px] text-teal/15 lg:block" viewBox="0 0 420 420" fill="none" aria-hidden="true">
        <path d="M10 210 C 60 80, 180 40, 250 120 C 320 200, 360 180, 410 120" stroke="currentColor" strokeWidth="1.2" />
        <path d="M10 260 C 80 140, 180 120, 260 180 C 340 240, 370 240, 410 200" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <Badge>{t.eyebrow}</Badge>
        </Reveal>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal delay={80}>
            <h2 className="font-display text-4xl font-semibold leading-tight tracking-[-0.02em] text-text-dark sm:text-5xl">
              {t.title}
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="max-w-xl text-base leading-8 text-text-dark-muted">{t.description}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-14 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left: vision/mission/values */}
          <div className="space-y-10">
            <Reveal delay={100}>
              <div className="space-y-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">{t.visionTitle}</p>
                <p className="max-w-lg text-lg leading-8 text-text-dark">{t.vision}</p>
              </div>
            </Reveal>
            <div className="hairline" />
            <Reveal delay={140}>
              <div className="space-y-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">{t.missionTitle}</p>
                <ul className="space-y-4">
                  {t.mission.map((m, i) => (
                    <li key={i} className="flex gap-4 text-[15px] leading-7 text-text-dark-muted">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <div className="hairline" />
            <Reveal delay={180}>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">{t.valuesTitle}</p>
                <div className="mt-6 grid gap-8 sm:grid-cols-3">
                  {t.values.map((v) => (
                    <div key={v.title}>
                      <h3 className="font-display text-xl font-semibold text-text-dark">{v.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-text-dark-muted">{v.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: timeline interactive */}
          <Reveal delay={160} className="lg:pl-6">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">{t.timelineTitle}</p>
              <div className="mt-8 space-y-0">
                {t.timeline.map((item, i) => {
                  const isActive = i === active;
                  return (
                    <button
                      key={item.year + i}
                      type="button"
                      onClick={() => setActive(i)}
                      className="group grid w-full grid-cols-[72px_1fr] gap-4 border-t border-midnight/10 py-5 text-left transition-colors first:border-t-0"
                    >
                      <span className={`font-mono text-sm font-semibold tracking-[0.08em] transition-colors ${isActive ? "text-teal" : "text-text-dark-muted group-hover:text-text-dark"}`}>
                        {item.year}
                      </span>
                      <div>
                        <p className={`text-base font-semibold transition-colors ${isActive ? "text-text-dark" : "text-text-dark-muted group-hover:text-text-dark"}`}>
                          {item.title}
                        </p>
                        <div
                          className="overflow-hidden transition-all duration-300"
                          style={{ maxHeight: isActive ? 120 : 0, opacity: isActive ? 1 : 0 }}
                        >
                          <p className="pt-2 text-sm leading-7 text-text-dark-muted">{item.description}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Metrics */}
        <Reveal delay={120}>
          <div className="mt-16 border-t border-midnight/10 pt-10">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {t.metrics.map((m) => (
                <div key={m.label}>
                  <p className="font-display text-4xl font-semibold tracking-[-0.02em] text-text-dark sm:text-5xl">
                    <CountUp value={m.value} prefix={m.prefix} suffix={m.suffix} locale={locale} />
                  </p>
                  <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-text-dark-muted">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Legal */}
        <Reveal delay={160}>
          <div className="mt-14 grid gap-6 rounded-[2rem] bg-white/60 p-6 ring-1 ring-midnight/5 sm:p-8 lg:grid-cols-[220px_1fr]">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">{t.legalTitle}</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {t.legal.map((item) => (
                <div key={item.label}>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-text-dark-muted">{item.label}</p>
                  <p className="mt-2 text-sm leading-7 text-text-dark">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
