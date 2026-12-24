import { AmbientCanvas } from "@/components/motion/AmbientCanvas";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { HeroShowcase } from "./HeroShowcase";
import type { Dictionary } from "@/types";

type HeroProps = {
  dict: Dictionary;
};

export function Hero({ dict }: HeroProps) {
  return (
    <section
      id="home"
      data-nav-theme="dark"
      className="relative overflow-hidden bg-[#0A192F] px-6 pt-32 text-[#F8FAFC] sm:px-8 sm:pt-36"
    >
      <AmbientCanvas />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.12),transparent_45%),radial-gradient(ellipse_at_bottom_left,rgba(14,165,164,0.12),transparent_42%)]" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0A192F] to-transparent" />

      <div className="relative mx-auto max-w-7xl pb-16 sm:pb-20">
        <div className="min-h-[72svh] flex flex-col justify-center">
          <Reveal>
            <Badge tone="dark">{dict.hero.eyebrow}</Badge>
          </Reveal>

          <div className="mt-8 max-w-5xl">
            <Reveal delay={80}>
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.24em] text-[#CBD5E1]">
                PT BOHLAM DJAYA
              </p>
            </Reveal>
            <Reveal delay={140}>
              <h1 className="mt-5 font-display text-[clamp(2.75rem,5.2vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#F8FAFC]">
                {dict.hero.title}{" "}
                <span className="italic text-[#7DD3FC]">{dict.hero.titleItalic}</span>
              </h1>
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-8 max-w-2xl text-base leading-[1.8] text-[#E2E8F0] sm:text-[18px]">
                {dict.hero.description}
              </p>
            </Reveal>
          </div>

          <Reveal delay={300}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full bg-[#0EA5A4] px-7 py-3.5 text-[15px] font-semibold text-[#042F2E] shadow-[0_10px_30px_rgba(14,165,164,0.22)] transition-all duration-300 ease-out hover:bg-[#2DD4BF]"
                >
                  {dict.hero.primaryCta}
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href="#about"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.02] px-7 py-3.5 text-[15px] font-semibold text-[#F8FAFC] transition-all duration-300 ease-out hover:bg-white/10 hover:border-white/35"
                >
                  {dict.hero.secondaryCta}
                </a>
              </MagneticButton>
            </div>
          </Reveal>

          <Reveal delay={380}>
            <div className="mt-14 flex items-end justify-between gap-6 border-t border-white/10 pt-6">
              <p className="max-w-md text-[15px] leading-7 text-[#CBD5E1]">{dict.hero.note}</p>
              <a href="#about" className="group hidden items-center gap-3 sm:inline-flex">
                <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-[#CBD5E1] transition-colors duration-300 group-hover:text-[#7DD3FC]">
                  {dict.hero.scroll}
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#7DD3FC] transition-all duration-300 group-hover:translate-y-1 group-hover:border-[#7DD3FC]/40 group-hover:bg-white/5">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 5v14m0 0 5-5m-5 5-5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </span>
              </a>
            </div>
          </Reveal>
        </div>

        <HeroShowcase dict={dict} />
      </div>
    </section>
  );
}
