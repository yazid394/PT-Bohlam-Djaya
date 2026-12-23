import { siteConfig } from "@/data/site";
import type { Dictionary } from "@/types";

type FooterProps = {
  dict: Dictionary;
};

export function Footer({ dict }: FooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-midnight px-6 pb-10 pt-16 text-text-light sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-teal/15 font-display text-sm font-semibold text-sky-glow ring-1 ring-white/10">
                BD
              </span>
              <div>
                <p className="font-display text-xl font-semibold text-text-light">{siteConfig.name}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-text-light-muted">{siteConfig.tagline}</p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-[15px] leading-7 text-text-light-muted">{dict.footer.tagline}</p>
          </div>

          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-glow/90">Navigation</p>
            <ul className="mt-5 space-y-3 text-sm text-text-light-muted">
              <li><a href="#about" className="transition hover:text-text-light">{dict.nav.about}</a></li>
              <li><a href="#founder" className="transition hover:text-text-light">{dict.nav.founder}</a></li>
              <li><a href="#work" className="transition hover:text-text-light">{dict.nav.work}</a></li>
              <li><a href="#contact" className="transition hover:text-text-light">{dict.nav.contact}</a></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-glow/90">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-text-light-muted">
              <li><a href={`mailto:${siteConfig.contact.email}`} className="transition hover:text-text-light">{siteConfig.contact.email}</a></li>
              <li><a href={siteConfig.socials.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-text-light">LinkedIn</a></li>
              <li><span className="text-text-light-muted">{siteConfig.contact.phone}</span></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-text-light-muted">
            © {year} {siteConfig.name}. {dict.footer.rights}
          </p>
          <div className="flex items-center gap-5 font-mono text-[10px] uppercase tracking-[0.16em] text-text-light-muted">
            <span className="opacity-70">{dict.footer.privacy}</span>
            <span className="opacity-70">{dict.footer.terms}</span>
            <a href="#home" className="text-sky-glow/90 transition hover:text-sky-glow">{dict.footer.backToTop}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
