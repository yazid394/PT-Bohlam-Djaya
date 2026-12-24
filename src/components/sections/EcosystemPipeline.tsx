"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/motion/Reveal";
import type { Dictionary } from "@/types";

type Props = { dict: Dictionary };

export function EcosystemPipeline({ dict }: Props) {
  const t = dict.ecosystem;
  const [activeId, setActiveId] = useState(t.nodes[0]?.id ?? "strategy");
  const active = t.nodes.find((n) => n.id === activeId) ?? t.nodes[0];

  const layout = useMemo(() => {
    const cx = 300;
    const cy = 300;
    const r = 210;
    return t.nodes.map((node, i) => {
      const angle = (-90 + i * 60) * (Math.PI / 180);
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      // control point pulls toward center for a nice curve
      const qx = cx + (r * 0.45) * Math.cos(angle + 0.28);
      const qy = cy + (r * 0.45) * Math.sin(angle + 0.28);
      return { ...node, x, y, qx, qy };
    });
  }, [t.nodes]);

  return (
    <section id="ecosystem" data-nav-theme="light" className="relative overflow-hidden bg-[#F4F8FB] px-6 py-24 sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-10 h-72 w-72 rounded-full bg-[#E0F2FE] blur-3xl" />
      <div className="pointer-events-none absolute left-0 bottom-10 h-64 w-64 rounded-full bg-[#0EA5A4]/[0.06] blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <Reveal>
              <Badge>{t.eyebrow}</Badge>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-[clamp(2.2rem,4.6vw,3.4rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#0F172A]">
                {t.title}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <p className="max-w-2xl text-base leading-[1.8] text-[#1E293B] sm:text-[17px]">{t.description}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal delay={100}>
            <div className="relative mx-auto w-full max-w-[680px]">
              <svg viewBox="0 0 600 600" className="h-auto w-full" role="img" aria-label={t.title}>
                <defs>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0EA5A4" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </linearGradient>
                </defs>

                {/* soft orbit rings */}
                <circle cx="300" cy="300" r="210" fill="none" stroke="#0F172A" strokeOpacity="0.06" strokeWidth="1" />
                <circle cx="300" cy="300" r="140" fill="none" stroke="#0F172A" strokeOpacity="0.05" strokeWidth="1" strokeDasharray="4 8" />
                <circle cx="300" cy="300" r="270" fill="none" stroke="#0F172A" strokeOpacity="0.04" strokeWidth="1" />

                {/* connection lines */}
                {layout.map((node) => {
                  const isActive = node.id === activeId;
                  const d = `M 300 300 Q ${node.qx} ${node.qy} ${node.x} ${node.y}`;
                  return (
                    <g key={node.id}>
                      <path d={d} fill="none" stroke="#0F172A" strokeOpacity={isActive ? 0.12 : 0.08} strokeWidth={isActive ? 2.2 : 1.4} />
                      <path
                        d={d}
                        fill="none"
                        stroke="url(#lineGrad)"
                        strokeWidth={isActive ? 2.8 : 1.8}
                        strokeLinecap="round"
                        strokeDasharray={isActive ? "10 10" : "5 12"}
                        strokeOpacity={isActive ? 1 : 0.45}
                        filter={isActive ? "url(#glow)" : undefined}
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          from="0"
                          to={isActive ? "-120" : "-80"}
                          dur={isActive ? "2.8s" : "6s"}
                          repeatCount="indefinite"
                        />
                      </path>
                    </g>
                  );
                })}

                {/* hub */}
                <g>
                  <circle cx="300" cy="300" r="62" fill="#0A192F" />
                  <circle cx="300" cy="300" r="72" fill="none" stroke="#38BDF8" strokeOpacity="0.25" strokeWidth="1.5">
                    <animate attributeName="r" values="72;78;72" dur="4s" repeatCount="indefinite" />
                    <animate attributeName="stroke-opacity" values="0.25;0.08;0.25" dur="4s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="300" cy="300" r="54" fill="none" stroke="#0EA5A4" strokeOpacity="0.3" strokeWidth="1" />
                  <text x="300" y="294" textAnchor="middle" fill="#F8FAFC" fontSize="16" fontWeight="700" style={{ fontFamily: "var(--font-display), serif" }}>
                    {t.centerLabel.split(" ").slice(0, 2).join(" ")}
                  </text>
                  <text x="300" y="314" textAnchor="middle" fill="#7DD3FC" fontSize="9" fontWeight="600" letterSpacing="1.5" style={{ fontFamily: "var(--font-mono), monospace" }}>
                    {t.centerSub.toUpperCase()}
                  </text>
                </g>

                {/* nodes */}
                {layout.map((node) => {
                  const isActive = node.id === activeId;
                  return (
                    <g
                      key={node.id}
                      onClick={() => setActiveId(node.id)}
                      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setActiveId(node.id); }}
                      tabIndex={0}
                      role="button"
                      aria-pressed={isActive}
                      style={{ cursor: "pointer" }}
                    >
                      <circle cx={node.x} cy={node.y} r={isActive ? 44 : 38} fill={isActive ? "#0A192F" : "#FFFFFF"} stroke={isActive ? "#2DD4BF" : "#0F172A"} strokeOpacity={isActive ? 1 : 0.12} strokeWidth={isActive ? 2 : 1.2} />
                      {isActive && <circle cx={node.x} cy={node.y} r="50" fill="none" stroke="#38BDF8" strokeOpacity="0.25" strokeWidth="1" />}
                      <text x={node.x} y={node.y + 1} textAnchor="middle" dominantBaseline="middle" fill={isActive ? "#F8FAFC" : "#0F172A"} fontSize="10.5" fontWeight="700" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <p className="mt-4 text-center font-mono text-[13px] font-semibold tracking-[0.04em] text-[#475569]">
                {active.stat} — {active.statLabel}
              </p>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="rounded-[2rem] bg-white/80 p-7 ring-1 ring-[#0F172A]/[0.06] shadow-[0_10px_40px_rgba(10,25,47,0.06)] sm:p-9">
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{t.panelTitle}</p>
              <div className="mt-5 flex items-center gap-4">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#0A192F] font-display text-[20px] font-semibold text-[#7DD3FC]">
                  {active.stat}
                </span>
                <div>
                  <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#475569]">{active.statLabel}</p>
                  <h3 className="mt-1 font-display text-[28px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#0F172A] sm:text-[32px]">
                    {active.title}
                  </h3>
                </div>
              </div>
              <p className="mt-6 text-[17px] leading-[1.8] text-[#1E293B]">{active.description}</p>

              <div className="mt-8 space-y-3">
                {t.nodes.map((node) => {
                  const isActive = node.id === activeId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveId(node.id)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left transition-all duration-300 ease-out",
                        isActive ? "bg-[#0EA5A4]/10 ring-1 ring-[#0EA5A4]/20" : "hover:bg-[#F4F8FB] ring-1 ring-transparent",
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span className={cn("h-2.5 w-2.5 rounded-full transition-colors", isActive ? "bg-[#0EA5A4]" : "bg-[#CBD5E1]")} />
                        <span className={cn("text-[15px] font-semibold", isActive ? "text-[#0F766E]" : "text-[#0F172A]")}>{node.label}</span>
                      </span>
                      <span className="font-mono text-[13px] font-semibold tracking-[0.04em] text-[#475569]">{node.stat}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
