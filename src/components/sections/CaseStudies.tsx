"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Sheet } from "@/components/ui/Sheet";
import type { CaseStudy, Dictionary } from "@/types";

type Props = {
  dict: Dictionary;
};

export function CaseStudies({ dict }: Props) {
  const t = dict.caseStudies;
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  return (
    <section id="work" className="bg-mist px-6 py-24 text-text-dark sm:px-8 sm:py-32">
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

        <div className="mt-14 border-t border-midnight/10">
          {t.items.map((item, i) => (
            <Reveal key={item.slug} delay={i * 60}>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="group grid w-full gap-6 border-b border-midnight/10 py-8 text-left transition-colors hover:bg-white/40 md:grid-cols-[80px_1fr_220px_56px] md:items-center"
              >
                <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-text-dark-muted">
                  0{i + 1}
                </span>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-teal">{item.industry}</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-text-dark transition-colors group-hover:text-teal sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-text-dark-muted">{item.summary}</p>
                  <p className="mt-4 text-xs text-text-dark-muted">{item.client}</p>
                </div>
                <div className="relative hidden h-[132px] overflow-hidden rounded-[1.25rem] bg-ice-tint md:block">
                  <Image src={item.image} alt={item.imageAlt} fill className="object-cover transition duration-500 group-hover:scale-[1.03]" sizes="220px" unoptimized />
                </div>
                <div className="flex items-center justify-start md:justify-end">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-midnight/12 text-text-dark-muted transition group-hover:border-teal/40 group-hover:text-teal">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Sheet
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
        eyebrow={selected ? `${selected.client} • ${selected.industry}` : undefined}
        closeLabel={t.closeLabel}
      >
        {selected ? (
          <div className="space-y-8">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-ice-tint">
              <Image src={selected.image} alt={selected.imageAlt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 720px" unoptimized />
            </div>
            <p className="text-base leading-8 text-text-dark-muted">{selected.summary}</p>
            <div className="hairline" />
            <div className="grid gap-8 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">{t.challengeLabel}</p>
                <p className="mt-3 text-sm leading-7 text-text-dark-muted">{selected.challenge}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">{t.solutionLabel}</p>
                <p className="mt-3 text-sm leading-7 text-text-dark-muted">{selected.solution}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">{t.resultLabel}</p>
                <p className="mt-3 text-sm leading-7 text-text-dark-muted">{selected.result}</p>
              </div>
            </div>
          </div>
        ) : null}
      </Sheet>
    </section>
  );
}
