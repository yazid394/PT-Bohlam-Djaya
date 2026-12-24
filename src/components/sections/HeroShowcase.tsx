"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/types";

type Props = { dict: Dictionary };

export function HeroShowcase({ dict }: Props) {
  const t = dict.hero.showcase;
  const tabs = t.tabs;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      setActive((v) => (v + 1) % tabs.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [paused, tabs.length]);

  const tab = tabs[active];

  return (
    <div
      className="mt-16 sm:mt-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#7DD3FC]">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#38BDF8] align-middle" />
            {t.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-[28px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#F8FAFC] sm:text-[34px]">
            {t.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-[1.75] text-[#E2E8F0]">{t.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {tabs.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActive(i);
                setPaused(true);
              }}
              className={cn(
                "rounded-full px-4 py-2.5 font-mono text-[13px] font-semibold tracking-[0.04em] transition-all duration-300 ease-out",
                i === active
                  ? "bg-[#0EA5A4] text-[#042F2E] shadow-[0_8px_20px_rgba(14,165,164,0.25)]"
                  : "bg-white/[0.06] text-[#E2E8F0] hover:bg-[#38BDF8]/15 hover:text-[#7DD3FC] ring-1 ring-white/10",
              )}
              aria-pressed={i === active}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(17,34,64,0.95),rgba(10,25,47,0.95))] p-6 shadow-[0_20px_60px_rgba(2,6,23,0.35)] sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#38BDF8]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 left-10 h-40 w-40 rounded-full bg-[#0EA5A4]/10 blur-3xl" />

        <div className="relative grid gap-8 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
          {/* Before */}
          <div className="rounded-[1.75rem] bg-white/[0.03] p-6 ring-1 ring-white/8">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#CBD5E1]">
              {t.beforeTag}
            </p>
            <p className="mt-2 text-[14px] font-medium text-[#94A3B8]">{tab.beforeLabel}</p>
            <h3 className="mt-5 font-display text-[24px] font-semibold leading-[1.25] text-[#F8FAFC] sm:text-[28px]">
              {tab.beforeTitle}
            </h3>
            <ul className="mt-6 space-y-4">
              {tab.beforePoints.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[16px] leading-[1.75] text-[#CBD5E1]">
                  <span className="mt-2 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-white/8 text-[#94A3B8] ring-1 ring-white/10">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Arrow / metric */}
          <div className="flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="hidden h-16 w-px bg-gradient-to-b from-transparent via-[#38BDF8]/50 to-transparent lg:block" />
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#0EA5A4]/12 ring-1 ring-[#2DD4BF]/30">
                <div className="text-center">
                  <p className="font-display text-[22px] font-semibold leading-none text-[#2DD4BF]">{tab.metric}</p>
                </div>
              </div>
              <p className="max-w-[140px] text-center font-mono text-[12px] font-semibold uppercase tracking-[0.08em] leading-5 text-[#CBD5E1]">
                {tab.metricLabel}
              </p>
              <div className="hidden h-16 w-px bg-gradient-to-b from-transparent via-[#38BDF8]/50 to-transparent lg:block" />
            </div>
          </div>

          {/* After */}
          <div className="rounded-[1.75rem] bg-[#0EA5A4]/[0.08] p-6 ring-1 ring-[#2DD4BF]/20">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#2DD4BF]">
              {t.afterTag}
            </p>
            <p className="mt-2 text-[14px] font-medium text-[#A7F3D0]">{tab.afterLabel}</p>
            <h3 className="mt-5 font-display text-[24px] font-semibold leading-[1.25] text-[#F8FAFC] sm:text-[28px]">
              {tab.afterTitle}
            </h3>
            <ul className="mt-6 space-y-4">
              {tab.afterPoints.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[16px] leading-[1.75] text-[#E2E8F0]">
                  <span className="mt-2 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#0EA5A4]/20 text-[#2DD4BF] ring-1 ring-[#2DD4BF]/25">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="m5 12 4 4 10-9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-2">
          {tabs.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Showcase ${i + 1}`}
              onClick={() => { setActive(i); setPaused(true); }}
              className={cn("h-2 rounded-full transition-all duration-300", i === active ? "w-8 bg-[#2DD4BF]" : "w-2 bg-white/20 hover:bg-white/40")}
            />
          ))}
          <span className="ml-3 font-mono text-[12px] font-semibold tracking-[0.06em] text-[#94A3B8]">
            {String(active + 1).padStart(2, "0")} / {String(tabs.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </div>
  );
}
