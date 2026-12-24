"use client";

import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";
import type { Dictionary, Locale } from "@/types";

type Props = {
  dict: Dictionary;
  locale: Locale;
  open: boolean;
  onClose: () => void;
};

export function ProfilePdfModal({ dict, locale, open, onClose }: Props) {
  const t = dict.pdf;
  const about = dict.about;
  const founder = dict.founder;

  const onPrint = () => {
    window.print();
  };

  return (
    <Modal open={open} onClose={onClose} title={t.title} subtitle={t.subtitle} closeLabel={t.closeLabel}>
      <div className="space-y-6">
        <div className="flex flex-wrap gap-3 print:hidden">
          <Button onClick={onPrint}>{t.printLabel}</Button>
          <Button variant="ghost" onClick={onClose} className="border border-[#0F172A]/10 bg-white text-[#0F172A] hover:bg-[#F4F8FB]">
            {t.closeLabel}
          </Button>
        </div>

        <div id="print-profile" className="rounded-[1.5rem] bg-white p-6 ring-1 ring-[#0F172A]/10 sm:p-8">
          <div className="flex flex-col gap-6 border-b border-[#0F172A]/10 pb-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">Company Profile</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-[#0F172A]">{siteConfig.name}</h2>
              <p className="mt-2 text-[15px] leading-7 text-[#475569]">{siteConfig.tagline}</p>
            </div>
            <div className="text-[15px] leading-7 text-[#475569]">
              <p>{siteConfig.url.replace("https://", "")}</p>
              <p className="mt-1">{siteConfig.contact.email}</p>
            </div>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{t.companySection}</p>
              <p className="mt-4 text-[15px] leading-7 text-[#1E293B]">{dict.hero.description}</p>
              <div className="mt-5 space-y-3">
                <p className="text-[15px] font-semibold text-[#0F172A]">{about.visionTitle}</p>
                <p className="text-[15px] leading-7 text-[#1E293B]">{about.vision}</p>
              </div>
              <div className="mt-5">
                <p className="text-[15px] font-semibold text-[#0F172A]">{about.missionTitle}</p>
                <ul className="mt-2 space-y-2">
                  {about.mission.map((m) => (
                    <li key={m} className="text-[15px] leading-7 text-[#1E293B]">• {m}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{t.founderSection}</p>
              <p className="mt-4 font-display text-2xl font-semibold text-[#0F172A]">{founder.name}</p>
              <p className="mt-1 text-[15px] leading-7 text-[#475569]">{founder.role}</p>
              <div className="mt-4 space-y-3">
                {founder.bio.map((p, i) => (
                  <p key={i} className="text-[15px] leading-7 text-[#1E293B]">{p}</p>
                ))}
              </div>
              <blockquote className="mt-5 border-l-2 border-[#0EA5A4]/30 pl-4 text-[15px] italic leading-7 text-[#0F172A]">
                “{founder.quote}”
              </blockquote>
            </div>
          </div>

          <div className="mt-8 grid gap-8 border-t border-[#0F172A]/10 pt-6 md:grid-cols-2">
            <div>
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{t.legalSection}</p>
              <div className="mt-4 space-y-3">
                {about.legal.map((item) => (
                  <div key={item.label} className="flex gap-3 text-[14px] leading-7">
                    <span className="min-w-[130px] font-medium text-[#475569]">{item.label}</span>
                    <span className="text-[#0F172A]">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">{t.contactSection}</p>
              <div className="mt-4 space-y-2 text-[15px] leading-7 text-[#1E293B]">
                <p>{siteConfig.contact.address}</p>
                <p>{siteConfig.contact.email}</p>
                <p>{siteConfig.contact.whatsappDisplay}</p>
                <p>{locale === "id" ? siteConfig.contact.operatingHours : siteConfig.contact.operatingHoursEn}</p>
              </div>
            </div>
          </div>

          <p className="mt-8 border-t border-[#0F172A]/10 pt-5 text-[13px] leading-6 text-[#475569]">{t.note}</p>
        </div>
      </div>
    </Modal>
  );
}
