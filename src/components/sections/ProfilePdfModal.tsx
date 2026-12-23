"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";
import type { Dictionary, Locale } from "@/types";

type Props = {
  dict: Dictionary;
  locale: Locale;
};

export function ProfilePdfModal({ dict, locale }: Props) {
  const [open, setOpen] = useState(false);
  const t = dict.pdf;
  const about = dict.about;
  const founder = dict.founder;

  const onPrint = () => {
    window.print();
  };

  return (
    <>
      <Button variant="ghost" onClick={() => setOpen(true)} className="border border-midnight/10 bg-white/50 text-text-dark hover:bg-white">
        {t.openLabel}
      </Button>

      <Modal open={open} onClose={() => setOpen(false)} title={t.title} subtitle={t.subtitle} closeLabel={t.closeLabel}>
        <div className="space-y-6">
          <div className="flex flex-wrap gap-3 print:hidden">
            <Button onClick={onPrint}>{t.printLabel}</Button>
            <Button variant="ghost" onClick={() => setOpen(false)} className="border border-midnight/10">
              {t.closeLabel}
            </Button>
          </div>

          <div id="print-profile" className="rounded-[1.5rem] bg-white p-6 ring-1 ring-midnight/8 sm:p-8">
            <div className="flex flex-col gap-6 border-b border-midnight/10 pb-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-teal">Company Profile</p>
                <h2 className="mt-3 font-display text-4xl font-semibold text-text-dark">{siteConfig.name}</h2>
                <p className="mt-2 text-sm text-text-dark-muted">{siteConfig.tagline}</p>
              </div>
              <div className="text-sm text-text-dark-muted">
                <p>{siteConfig.url.replace("https://", "")}</p>
                <p className="mt-1">{siteConfig.contact.email}</p>
              </div>
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">{t.companySection}</p>
                <p className="mt-4 text-sm leading-7 text-text-dark-muted">{dict.hero.description}</p>
                <div className="mt-5 space-y-3">
                  <p className="text-sm font-medium text-text-dark">{about.visionTitle}</p>
                  <p className="text-sm leading-7 text-text-dark-muted">{about.vision}</p>
                </div>
                <div className="mt-5">
                  <p className="text-sm font-medium text-text-dark">{about.missionTitle}</p>
                  <ul className="mt-2 space-y-2">
                    {about.mission.map((m) => (
                      <li key={m} className="text-sm leading-7 text-text-dark-muted">• {m}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">{t.founderSection}</p>
                <p className="mt-4 font-display text-2xl font-semibold text-text-dark">{founder.name}</p>
                <p className="mt-1 text-sm text-text-dark-muted">{founder.role}</p>
                <div className="mt-4 space-y-3">
                  {founder.bio.map((p, i) => (
                    <p key={i} className="text-sm leading-7 text-text-dark-muted">{p}</p>
                  ))}
                </div>
                <blockquote className="mt-5 border-l border-teal/30 pl-4 text-sm italic leading-7 text-text-dark">
                  “{founder.quote}”
                </blockquote>
              </div>
            </div>

            <div className="mt-8 grid gap-8 border-t border-midnight/10 pt-6 md:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">{t.legalSection}</p>
                <div className="mt-4 space-y-3">
                  {about.legal.map((item) => (
                    <div key={item.label} className="flex gap-3 text-sm">
                      <span className="min-w-[120px] text-text-dark-muted">{item.label}</span>
                      <span className="text-text-dark">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">{t.contactSection}</p>
                <div className="mt-4 space-y-2 text-sm leading-7 text-text-dark-muted">
                  <p>{siteConfig.contact.address}</p>
                  <p>{siteConfig.contact.email}</p>
                  <p>{siteConfig.contact.whatsappDisplay}</p>
                  <p>{locale === "id" ? siteConfig.contact.operatingHours : siteConfig.contact.operatingHoursEn}</p>
                </div>
              </div>
            </div>

            <p className="mt-8 border-t border-midnight/10 pt-5 text-xs leading-6 text-text-dark-muted">{t.note}</p>
          </div>
        </div>
      </Modal>
    </>
  );
}
