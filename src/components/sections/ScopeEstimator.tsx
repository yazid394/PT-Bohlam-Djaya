"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/types";

export type EstimatorPrefill = {
  service: string;
  timeline: string;
  message: string;
  unitCount: number;
  mode: string;
};

type Props = {
  dict: Dictionary;
  onApply: (prefill: EstimatorPrefill) => void;
};

export function ScopeEstimator({ dict, onApply }: Props) {
  const t = dict.estimator;
  const [serviceId, setServiceId] = useState(t.services[0]?.id ?? "strategy");
  const [units, setUnits] = useState(3);
  const [mode, setMode] = useState<"project" | "retainer">(t.modes[0]?.id ?? "project");

  const service = t.services.find((s) => s.id === serviceId) ?? t.services[0];
  const modeLabel = t.modes.find((m) => m.id === mode)?.label ?? mode;

  const estimate = useMemo(() => {
    const base = service.baseWeeks + Math.max(0, units - 1) * service.perUnitWeeks;
    const weeks = mode === "retainer" ? Math.max(4, Math.round(base * 0.75)) : base;
    const duration =
      mode === "retainer"
        ? `${weeks} ${t.weeksUnit} / siklus • 12 bulan`
        : `${weeks} ${t.weeksUnit}`;
    // Make EN-friendly duration for retainer
    const durationText =
      dict.nav.home === "Home"
        ? mode === "retainer"
          ? `${weeks} ${t.weeksUnit} / cycle • 12 months`
          : `${weeks} ${t.weeksUnit}`
        : duration;
    return { weeks, durationText };
  }, [service, units, mode, t.weeksUnit, dict.nav.home]);

  const apply = () => {
    const message =
      dict.nav.home === "Home"
        ? `Estimator prefill:\n- Service: ${service.label}\n- Units/Projects: ${units}\n- Mode: ${modeLabel}\n- Estimated duration: ${estimate.durationText}\n- Team: ${service.team}\n\nI would like to discuss this scope further.`
        : `Prefill estimator:\n- Layanan: ${service.label}\n- Jumlah unit/proyek: ${units}\n- Mode: ${modeLabel}\n- Perkiraan durasi: ${estimate.durationText}\n- Susunan tim: ${service.team}\n\nSaya ingin mendiskusikan ruang lingkup ini lebih lanjut.`;
    onApply({
      service: service.label,
      timeline: estimate.durationText,
      message,
      unitCount: units,
      mode: modeLabel,
    });
  };

  return (
    <section id="estimator" data-nav-theme="light" className="bg-[#F4F8FB] px-6 py-24 text-[#0F172A] sm:px-8 sm:py-32">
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

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1fr]">
          <Reveal delay={100}>
            <div className="space-y-10 rounded-[2rem] bg-white/75 p-8 ring-1 ring-[#0F172A]/[0.06] shadow-[0_10px_40px_rgba(10,25,47,0.05)] sm:p-10">
              <div>
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{t.serviceLabel}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {t.services.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setServiceId(s.id)}
                      className={cn(
                        "rounded-full px-4 py-3 text-[14px] font-semibold transition-all duration-300 ease-out sm:text-[15px]",
                        s.id === serviceId
                          ? "bg-[#0A192F] text-[#F8FAFC]"
                          : "bg-[#F4F8FB] text-[#0F172A] ring-1 ring-[#0F172A]/10 hover:bg-[#0EA5A4]/10 hover:text-[#0F766E]",
                      )}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{t.unitsLabel}</p>
                    <p className="mt-2 text-[14px] leading-6 text-[#475569]">{t.unitsHint}</p>
                  </div>
                  <div className="inline-flex items-center rounded-full bg-[#F4F8FB] p-1 ring-1 ring-[#0F172A]/10">
                    <button
                      type="button"
                      onClick={() => setUnits((u) => Math.max(1, u - 1))}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[20px] font-semibold text-[#0F172A] transition hover:bg-white"
                      aria-label="Kurangi"
                    >
                      −
                    </button>
                    <span className="min-w-[56px] text-center font-display text-[28px] font-semibold text-[#0A192F]">{units}</span>
                    <button
                      type="button"
                      onClick={() => setUnits((u) => Math.min(20, u + 1))}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[20px] font-semibold text-[#0F172A] transition hover:bg-white"
                      aria-label="Tambah"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{t.modeLabel}</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {t.modes.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMode(m.id)}
                      className={cn(
                        "rounded-[1.25rem] px-5 py-4 text-left transition-all duration-300 ease-out",
                        m.id === mode ? "bg-[#0EA5A4]/10 ring-1 ring-[#0EA5A4]/25" : "bg-[#F4F8FB] ring-1 ring-[#0F172A]/8 hover:bg-white",
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span className={cn("h-4 w-4 rounded-full border", m.id === mode ? "border-[#0EA5A4] bg-[#0EA5A4] shadow-[inset_0_0_0_3px_white]" : "border-[#94A3B8] bg-white")} />
                        <span className={cn("text-[15px] font-semibold", m.id === mode ? "text-[#0F766E]" : "text-[#0F172A]")}>{m.label}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="flex h-full flex-col rounded-[2rem] bg-[#0A192F] p-8 text-[#F8FAFC] sm:p-10">
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#7DD3FC]">{t.resultTitle}</p>
              <h3 className="mt-4 font-display text-[30px] font-semibold leading-[1.2] text-[#F8FAFC] sm:text-[36px]">{service.label}</h3>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="border-t border-white/10 pt-4">
                  <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#CBD5E1]">{t.durationLabel}</p>
                  <p className="mt-3 font-display text-[28px] font-semibold leading-[1.2] text-[#2DD4BF]">{estimate.durationText}</p>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#CBD5E1]">{t.modeLabel}</p>
                  <p className="mt-3 text-[18px] font-semibold leading-[1.5] text-[#F8FAFC]">{modeLabel}</p>
                </div>
              </div>
              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#CBD5E1]">{t.teamLabel}</p>
                <p className="mt-3 text-[16px] leading-[1.8] text-[#E2E8F0]">{service.team}</p>
              </div>
              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#CBD5E1]">{t.scopeLabel}</p>
                <ul className="mt-4 space-y-3">
                  {service.scope.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[16px] leading-[1.75] text-[#E2E8F0]">
                      <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[#38BDF8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto pt-10">
                <button
                  type="button"
                  onClick={apply}
                  className="inline-flex items-center justify-center rounded-full bg-[#0EA5A4] px-7 py-3.5 text-[15px] font-semibold text-[#042F2E] shadow-[0_10px_28px_rgba(14,165,164,0.22)] transition-all duration-300 ease-out hover:bg-[#2DD4BF]"
                >
                  {t.cta}
                </button>
                <p className="mt-5 text-[14px] leading-7 text-[#CBD5E1]">{t.note}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
