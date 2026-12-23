import { AmbientCanvas } from "@/components/motion/AmbientCanvas";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import type { Dictionary } from "@/types";

type HeroProps = {
  dict: Dictionary;
};

export function Hero({ dict }: HeroProps) {
  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden bg-midnight px-6 pt-32 text-text-light sm:px-8 sm:pt-36">
      <AmbientCanvas />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.10),transparent_45%),radial-gradient(ellipse_at_bottom_left,rgba(14,165,164,0.10),transparent_40%)]" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-midnight to-transparent" />

      <div className="relative mx-auto flex min-h-[calc(100svh-9rem)] max-w-7xl flex-col justify-center pb-16">
        <Reveal>
          <Badge tone="dark">{dict.hero.eyebrow}</Badge>
        </Reveal>

        <div className="mt-8 max-w-5xl">
          <Reveal delay={80}>
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.24em] text-text-light-muted">
              PT BOHLAM DJAYA
            </p>
          </Reveal>
          <Reveal delay={140}>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[0.95] tracking-[-0.03em] text-text-light sm:text-6xl md:text-7xl lg:text-[5.6rem]">
              {dict.hero.title}{" "}
              <span className="italic text-sky-glow">{dict.hero.titleItalic}</span>
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-8 max-w-2xl text-base leading-8 text-text-light-muted sm:text-lg">
              {dict.hero.description}
            </p>
          </Reveal>
        </div>

        <Reveal delay={300}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-teal px-7 py-3.5 text-sm font-semibold text-midnight shadow-[0_10px_30px_rgba(14,165,164,0.2)] transition duration-300 hover:bg-teal-hover"
              >
                {dict.hero.primaryCta}
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href="#about"
                className="inline-flex items-center justify-center rounded-full border border-white/18 px-7 py-3.5 text-sm font-semibold text-text-light transition duration-300 hover:bg-white/6"
              >
                {dict.hero.secondaryCta}
              </a>
            </MagneticButton>
          </div>
        </Reveal>

        <Reveal delay={380}>
          <div className="mt-16 flex items-end justify-between gap-6 border-t border-white/10 pt-6">
            <p className="max-w-sm text-sm leading-6 text-text-light-muted">{dict.hero.note}</p>
            <a href="#about" className="group hidden items-center gap-3 sm:inline-flex">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-text-light-muted transition group-hover:text-sky-glow">
                {dict.hero.scroll}
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-sky-glow transition group-hover:translate-y-1 group-hover:border-sky-glow/40">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 5v14m0 0 5-5m-5 5-5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
