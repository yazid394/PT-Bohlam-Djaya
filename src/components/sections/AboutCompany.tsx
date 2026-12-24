import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { Badge } from "@/components/ui/Badge";
import type { Dictionary, Locale } from "@/types";

type Props = {
  dict: Dictionary;
  locale: Locale;
};

export function AboutCompany({ dict, locale }: Props) {
  const t = dict.about;
  return (
    <section id="about" data-nav-theme="light" className="relative overflow-hidden bg-[#F4F8FB] px-6 py-24 text-[#0F172A] sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute left-[-6rem] top-24 h-72 w-72 rounded-full bg-[#E0F2FE] blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div>
            <Reveal><Badge>{t.eyebrow}</Badge></Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 max-w-3xl font-display text-[clamp(2.25rem,4.8vw,3.4rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F172A]">
                {t.title}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <p className="max-w-2xl text-base leading-[1.8] text-[#1E293B] sm:text-[17px]">{t.description}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal delay={100}>
            <div className="rounded-[2rem] bg-white/75 p-8 ring-1 ring-[#0F172A]/[0.06] shadow-[0_10px_40px_rgba(10,25,47,0.05)] sm:p-10">
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{t.storyTitle}</p>
              <div className="mt-6 space-y-5">
                {t.story.map((p) => (
                  <p key={p} className="text-base leading-[1.85] text-[#1E293B] sm:text-[17px]">{p}</p>
                ))}
              </div>
              <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
                {t.metrics.map((m) => (
                  <div key={m.label} className="border-t border-[#0F172A]/10 pt-4">
                    <p className="font-display text-[2rem] font-semibold leading-none tracking-[-0.02em] text-[#0A192F]">
                      <CountUp value={m.value} prefix={m.prefix} suffix={m.suffix} locale={locale} />
                    </p>
                    <p className="mt-3 text-[14px] font-medium leading-6 text-[#475569]">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="space-y-8">
            <Reveal delay={140}>
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{t.visionTitle}</p>
                  <p className="mt-4 text-base leading-[1.8] text-[#1E293B] sm:text-[17px]">{t.vision}</p>
                </div>
                <div>
                  <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{t.missionTitle}</p>
                  <ul className="mt-4 space-y-3">
                    {t.mission.map((m) => (
                      <li key={m} className="flex items-start gap-3 text-[16px] leading-[1.75] text-[#1E293B]">
                        <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[#0EA5A4]" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="hairline" />
              <div className="pt-8">
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{t.valuesTitle}</p>
                <div className="mt-6 grid gap-6 sm:grid-cols-3">
                  {t.values.map((v) => (
                    <div key={v.title}>
                      <h3 className="font-display text-[22px] font-semibold leading-[1.25] text-[#0F172A]">{v.title}</h3>
                      <p className="mt-3 text-[15px] leading-[1.75] text-[#475569]">{v.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal delay={100}>
            <div>
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{t.timelineTitle}</p>
              <div className="mt-8 space-y-0">
                {t.timeline.map((item) => (
                  <div key={item.year} className="grid gap-3 border-t border-[#0F172A]/10 py-6 sm:grid-cols-[100px_1fr] sm:gap-6">
                    <p className="font-mono text-[14px] font-semibold tracking-[0.06em] text-[#0F766E]">{item.year}</p>
                    <div>
                      <h3 className="font-display text-[22px] font-semibold leading-[1.3] text-[#0F172A]">{item.title}</h3>
                      <p className="mt-2 text-[16px] leading-[1.75] text-[#475569]">{item.description}</p>
                    </div>
                  </div>
                ))}
                <div className="border-t border-[#0F172A]/10" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="rounded-[2rem] bg-[#0A192F] p-8 text-[#F8FAFC] sm:p-10">
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#7DD3FC]">{t.legalTitle}</p>
              <dl className="mt-8 space-y-5">
                {t.legal.map((row) => (
                  <div key={row.label} className="border-b border-white/10 pb-4 last:border-0 last:pb-0">
                    <dt className="font-mono text-[13px] font-semibold uppercase tracking-[0.06em] text-[#CBD5E1]">{row.label}</dt>
                    <dd className="mt-2 text-[16px] leading-[1.75] text-[#F8FAFC]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
