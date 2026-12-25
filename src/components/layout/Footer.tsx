import Image from "next/image";
import { siteConfig } from "@/data/site";
import type { Dictionary, Locale } from "@/types";
import { LanguageSwitcher } from "./LanguageSwitcher";

type FooterProps = {
  dict: Dictionary;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
};

export function Footer({ dict, locale, onLocaleChange }: FooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer data-nav-theme="dark" className="relative overflow-hidden bg-[#0A192F] px-6 pb-10 pt-16 text-[#F8FAFC] sm:px-8 sm:pt-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-[1.1fr_0.7fr_0.7fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative inline-flex h-11 w-11 flex-none items-center justify-center">
                <Image
                  src="/images/brand/bohlam-djaya-logo.png"
                  alt="Logo PT BOHLAM DJAYA"
                  fill
                  sizes="44px"
                  className="object-contain"
                />
              </span>
              <div>
                <p className="font-display text-[24px] font-semibold text-[#F8FAFC]">{siteConfig.name}</p>
                <p className="mt-1 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-[#CBD5E1]">{siteConfig.tagline}</p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-[16px] leading-[1.85] text-[#E2E8F0]">{dict.footer.tagline}</p>
            <div className="mt-8">
              <p className="mb-3 font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#7DD3FC]">{dict.footer.languageLabel}</p>
              <LanguageSwitcher locale={locale} onChange={onLocaleChange} tone="dark" />
            </div>
          </div>

          <div>
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#7DD3FC]">{dict.footer.sitemapTitle}</p>
            <ul className="mt-5 space-y-3">
              {dict.footer.sitemap.slice(0, 4).map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-[15px] font-medium text-[#CBD5E1] transition-colors duration-300 hover:text-[#F8FAFC]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#7DD3FC]">&nbsp;</p>
            <ul className="mt-5 space-y-3">
              {dict.footer.sitemap.slice(4).map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-[15px] font-medium text-[#CBD5E1] transition-colors duration-300 hover:text-[#F8FAFC]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#7DD3FC]">{dict.footer.legalTitle}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {dict.footer.legalBadges.map((badge) => (
                <span key={badge} className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] px-3 py-2 font-mono text-[12px] font-semibold tracking-[0.04em] text-[#E2E8F0]">
                  {badge}
                </span>
              ))}
            </div>
            <div className="mt-8 space-y-3 text-[15px] text-[#CBD5E1]">
              <a href={`mailto:${siteConfig.contact.email}`} className="block transition-colors duration-300 hover:text-[#F8FAFC]">{siteConfig.contact.email}</a>
              <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="block transition-colors duration-300 hover:text-[#F8FAFC]">LinkedIn</a>
              <a href={`${siteConfig.contact.whatsappBaseUrl}?text=${encodeURIComponent(locale === "en" ? "Hello PT BOHLAM DJAYA, I would like to discuss a potential collaboration." : "Halo PT BOHLAM DJAYA, saya ingin berdiskusi mengenai potensi kerja sama.")}`} target="_blank" rel="noopener noreferrer" className="block transition-colors duration-300 hover:text-[#F8FAFC]">
                WhatsApp: {siteConfig.contact.whatsappDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[14px] leading-7 text-[#CBD5E1]">
            © {year} {siteConfig.name}. {dict.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-5 font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-[#CBD5E1]">
            <span className="opacity-80">{dict.footer.privacy}</span>
            <span className="opacity-80">{dict.footer.terms}</span>
            <a href="#home" className="text-[#7DD3FC] transition-colors duration-300 hover:text-[#BAE6FD]">{dict.footer.backToTop}</a>
          </div>
        </div>

        <div className="mt-14 overflow-hidden border-t border-white/10 pt-8">
          <p className="select-none font-display text-[clamp(3.2rem,11vw,10.5rem)] font-semibold leading-[0.88] tracking-[-0.04em] text-white/[0.07]">
            BOHLAM DJAYA
          </p>
        </div>
      </div>
    </footer>
  );
}
