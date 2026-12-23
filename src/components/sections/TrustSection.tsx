import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import type { Dictionary } from "@/types";

type Props = {
  dict: Dictionary;
};

export function TrustSection({ dict }: Props) {
  const t = dict.trust;
  return (
    <section className="bg-mist px-6 pb-20 pt-0 text-text-dark sm:px-8 sm:pb-28">
      <div className="mx-auto max-w-7xl">
        <div className="hairline" />
        <div className="pt-16 sm:pt-20">
          <Reveal>
            <Badge>{t.eyebrow}</Badge>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-[-0.02em] sm:text-5xl">
              {t.title}
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-12">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-text-dark-muted">
                {t.partnersLabel}
              </p>
              <div className="mt-6 flex flex-wrap gap-x-10 gap-y-6">
                {t.partners.map((p) => (
                  <div key={p.name} className="flex items-center gap-3 text-text-dark-muted/80">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ice-tint font-mono text-[11px] font-semibold tracking-[0.08em] text-teal ring-1 ring-midnight/5">
                      {p.short}
                    </span>
                    <span className="font-body text-sm font-medium tracking-[0.01em]">{p.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-2">
            {t.testimonials.map((item, i) => (
              <Reveal key={i} delay={i * 100}>
                <figure className="border-t border-midnight/10 pt-8">
                  <blockquote className="max-w-xl font-display text-2xl leading-relaxed text-text-dark sm:text-[1.7rem]">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-4">
                    <span className="h-px w-8 bg-teal/60" />
                    <div>
                      <p className="text-sm font-semibold text-text-dark">{item.name}</p>
                      <p className="mt-1 text-sm text-text-dark-muted">
                        {item.role} — {item.company}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
