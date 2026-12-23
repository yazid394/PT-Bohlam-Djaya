import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { SignatureDraw } from "@/components/motion/SignatureDraw";
import { Badge } from "@/components/ui/Badge";
import { siteConfig } from "@/data/site";
import type { Dictionary } from "@/types";

type Props = {
  dict: Dictionary;
};

export function FounderSpotlight({ dict }: Props) {
  const t = dict.founder;

  return (
    <section id="founder" className="relative overflow-hidden bg-midnight px-6 py-24 text-text-light sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-sky-glow/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 left-10 h-64 w-64 rounded-full bg-teal/5 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        {/* Photo */}
        <Reveal>
          <div className="relative mx-auto max-w-[520px]">
            <div className="pebble-mask relative aspect-[4/5] overflow-hidden bg-navy-surface ring-1 ring-white/10">
              <Image
                src="/images/founder/founder-placeholder.svg"
                alt="Founder portrait placeholder (replace with real photo)"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 90vw, 40vw"
                priority={false}
                unoptimized
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/45 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-5 -left-2 rounded-full bg-navy-surface/90 px-5 py-3 ring-1 ring-white/10 backdrop-blur sm:-left-6">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-glow">Founder Spotlight</p>
            </div>
            <p className="mt-8 text-xs leading-6 text-text-light-muted">
              *Placeholder foto. Ganti dengan foto asli di <span className="font-mono text-[11px] text-text-light/80">public/images/founder/founder-portrait.jpg</span> lalu perbarui path di komponen ini.
            </p>
          </div>
        </Reveal>

        {/* Content */}
        <div>
          <Reveal>
            <Badge tone="dark">{t.eyebrow}</Badge>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 font-display text-4xl font-semibold leading-tight tracking-[-0.02em] text-text-light sm:text-5xl">
              {t.title}
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-8">
              <p className="font-display text-3xl font-semibold text-text-light">{t.name}</p>
              <p className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-glow/90">{t.role}</p>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="mt-8 space-y-5">
              {t.bio.map((p, i) => (
                <p key={i} className="max-w-xl text-[15px] leading-8 text-text-light-muted">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={200}>
            <blockquote className="mt-10 border-l border-sky-glow/30 pl-6">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-glow/90">{t.quoteLabel}</p>
              <p className="mt-4 max-w-xl font-display text-2xl italic leading-relaxed text-text-light/95 sm:text-[1.7rem]">
                “{t.quote}”
              </p>
            </blockquote>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-10">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">{t.credentialsTitle}</p>
              <ul className="mt-5 space-y-3">
                {t.credentials.map((c) => (
                  <li key={c} className="flex gap-4 text-sm leading-7 text-text-light-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-glow" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 text-sm font-medium text-sky-glow transition hover:text-text-light"
              >
                <span className="h-px w-8 bg-sky-glow/60" />
                {t.linkLabel}
              </a>
              <SignatureDraw label={t.signatureLabel} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
