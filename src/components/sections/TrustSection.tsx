import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/motion/Reveal";
import type { Dictionary } from "@/types";

type Props = { dict: Dictionary };

export function TrustSection({ dict }: Props) {
  const t = dict.trust;
  return (
    <section data-nav-theme="light" className="bg-[#F4F8FB] px-6 pb-24 text-[#0F172A] sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-7xl">
        <div className="hairline mb-14" />
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <Reveal><Badge>{t.eyebrow}</Badge></Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-[clamp(2rem,4.2vw,3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F172A]">
                {t.title}
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-6 font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#475569]">{t.partnersLabel}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                {t.partners.map((p) => (
                  <div key={p.name} className="inline-flex items-center gap-3 rounded-full bg-white px-4 py-3 ring-1 ring-[#0F172A]/[0.06]">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0A192F] font-mono text-[12px] font-semibold text-[#7DD3FC]">
                      {p.short}
                    </span>
                    <span className="text-[15px] font-semibold text-[#0F172A]">{p.name}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {t.testimonials.map((item, i) => (
              <Reveal key={i} delay={120 + i * 80}>
                <blockquote className="relative rounded-[1.75rem] bg-white/75 p-7 ring-1 ring-[#0F172A]/[0.06]">
                  <span className="absolute right-6 top-4 font-display text-[56px] leading-none text-[#0EA5A4]/15">“</span>
                  <p className="text-[16px] leading-[1.85] text-[#1E293B] sm:text-[17px]">{item.quote}</p>
                  <footer className="mt-6 border-t border-[#0F172A]/10 pt-5">
                    <p className="text-[15px] font-semibold text-[#0F172A]">{item.name}</p>
                    <p className="mt-1 text-[14px] leading-6 text-[#475569]">{item.role}</p>
                    <p className="mt-1 font-mono text-[13px] font-semibold tracking-[0.02em] text-[#0F766E]">{item.company}</p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
