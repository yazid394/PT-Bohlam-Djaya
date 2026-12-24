import { Reveal } from "@/components/motion/Reveal";
import { SignatureDraw } from "@/components/motion/SignatureDraw";
import { Badge } from "@/components/ui/Badge";
import { siteConfig } from "@/data/site";
import type { Dictionary } from "@/types";

type Props = { dict: Dictionary };

export function FounderSpotlight({ dict }: Props) {
  const t = dict.founder;
  return (
    <section id="founder" data-nav-theme="dark" className="relative overflow-hidden bg-[#0A192F] px-6 py-24 text-[#F8FAFC] sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute right-[-8rem] top-10 h-80 w-80 rounded-full bg-[#38BDF8]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#0EA5A4]/10 blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <div className="relative mx-auto w-full max-w-[480px]">
              <div className="pebble-mask relative aspect-[4/5] overflow-hidden bg-[#112240] ring-1 ring-white/10 shadow-[0_30px_80px_rgba(2,6,23,0.45)]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.28),transparent_35%),radial-gradient(circle_at_70%_80%,rgba(14,165,164,0.22),transparent_35%),linear-gradient(180deg,#163458_0%,#0A192F_100%)]" />
                <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/15">
                    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-[#7DD3FC]">
                      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9c0-4 3-6 7-6s7 2 7 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                  </div>
                  <p className="mt-6 font-display text-[28px] font-semibold text-[#F8FAFC]">{t.name}</p>
                  <p className="mt-2 text-[15px] leading-7 text-[#CBD5E1]">{t.role}</p>
                  <p className="mt-8 max-w-[260px] font-mono text-[12px] font-semibold uppercase tracking-[0.12em] leading-6 text-[#94A3B8]">
                    Ganti dengan foto asli di <span className="text-[#7DD3FC]">public/images/founder/</span>
                  </p>
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-5 -left-5 h-28 w-28 rounded-full border border-[#38BDF8]/20" />
              <div className="pointer-events-none absolute -right-3 top-10 h-16 w-16 rounded-full bg-[#0EA5A4]/15 blur-xl" />
            </div>
          </Reveal>

          <div>
            <Reveal><Badge tone="dark">{t.eyebrow}</Badge></Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-[clamp(2.25rem,4.8vw,3.4rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#F8FAFC]">
                {t.title}
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-4 font-mono text-[13px] font-semibold uppercase tracking-[0.1em] text-[#7DD3FC]">{t.name} — {t.role}</p>
            </Reveal>
            <div className="mt-8 space-y-5">
              {t.bio.map((p, i) => (
                <Reveal key={i} delay={180 + i * 60}>
                  <p className="max-w-2xl text-base leading-[1.85] text-[#E2E8F0] sm:text-[17px]">{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={300}>
              <blockquote className="mt-10 border-l-2 border-[#38BDF8]/50 pl-6">
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#CBD5E1]">{t.quoteLabel}</p>
                <p className="mt-4 max-w-2xl font-display text-[24px] font-medium italic leading-[1.5] text-[#F8FAFC] sm:text-[28px]">
                  “{t.quote}”
                </p>
              </blockquote>
            </Reveal>

            <div className="mt-10 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
              <Reveal delay={340}>
                <div>
                  <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#7DD3FC]">{t.credentialsTitle}</p>
                  <ul className="mt-5 space-y-3">
                    {t.credentials.map((c) => (
                      <li key={c} className="flex items-start gap-3 text-[16px] leading-[1.75] text-[#E2E8F0]">
                        <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[#38BDF8]" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={siteConfig.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-[#7DD3FC] underline decoration-[#7DD3FC]/30 underline-offset-4 transition-colors duration-300 hover:text-[#BAE6FD]"
                  >
                    {t.linkLabel}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </a>
                </div>
              </Reveal>
              <Reveal delay={400}>
                <div className="rounded-[1.5rem] bg-white/[0.04] p-5 ring-1 ring-white/10">
                  <SignatureDraw label={t.signatureLabel} />
                  <p className="mt-3 font-display text-[20px] font-semibold italic text-[#F8FAFC]">{t.signatureName}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
