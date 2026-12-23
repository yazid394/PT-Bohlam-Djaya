"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { siteConfig } from "@/data/site";
import type { Dictionary, Locale } from "@/types";

type Props = {
  dict: Dictionary;
  locale: Locale;
};

type FormState = {
  name: string;
  company: string;
  email: string;
  service: string;
  timeline: string;
  message: string;
};

const initial: FormState = {
  name: "",
  company: "",
  email: "",
  service: "",
  timeline: "",
  message: "",
};

export function ContactRFQ({ dict, locale }: Props) {
  const t = dict.contact;
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const onChange = (key: keyof FormState, value: string) => {
    setForm((p) => ({ ...p, [key]: value }));
    setErrors((p) => ({ ...p, [key]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = t.form.required;
    if (!form.company.trim()) e.company = t.form.required;
    if (!form.email.trim()) e.email = t.form.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t.form.invalidEmail;
    if (!form.service.trim()) e.service = t.form.required;
    if (!form.message.trim()) e.message = t.form.required;
    else if (form.message.trim().length < 10) e.message = t.form.minMessage;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback("");
    if (!validate()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.message || t.form.errorMessage);
        return;
      }
      setStatus("success");
      setFeedback(data.message || t.form.successMessage);
      setForm(initial);
    } catch {
      setStatus("error");
      setFeedback(t.form.errorMessage);
    }
  };

  const waHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(t.whatsappMessage)}`;

  return (
    <section id="contact" className="bg-mist px-6 py-24 text-text-dark sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <Badge>{t.eyebrow}</Badge>
        </Reveal>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <Reveal delay={80}>
            <h2 className="font-display text-4xl font-semibold leading-tight tracking-[-0.02em] sm:text-5xl">{t.title}</h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="max-w-xl text-base leading-8 text-text-dark-muted">{t.description}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Form */}
          <Reveal delay={100}>
            <form onSubmit={onSubmit} className="space-y-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <Input
                  label={t.form.name}
                  name="name"
                  value={form.name}
                  onChange={(e) => onChange("name", e.target.value)}
                  error={errors.name}
                  autoComplete="name"
                />
                <Input
                  label={t.form.company}
                  name="company"
                  value={form.company}
                  onChange={(e) => onChange("company", e.target.value)}
                  error={errors.company}
                  autoComplete="organization"
                />
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                <Input
                  label={t.form.email}
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => onChange("email", e.target.value)}
                  error={errors.email}
                  autoComplete="email"
                />
                <Select
                  label={t.form.service}
                  name="service"
                  value={form.service}
                  onChange={(e) => onChange("service", e.target.value)}
                  error={errors.service}
                  options={t.form.serviceOptions}
                  placeholder={t.form.servicePlaceholder}
                />
              </div>
              <Input
                label={t.form.timeline}
                name="timeline"
                value={form.timeline}
                onChange={(e) => onChange("timeline", e.target.value)}
                placeholder={t.form.timelinePlaceholder}
              />
              <Textarea
                label={t.form.message}
                name="message"
                value={form.message}
                onChange={(e) => onChange("message", e.target.value)}
                error={errors.message}
                rows={5}
              />

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button type="submit" disabled={status === "loading"}>
                  {status === "loading" ? t.form.sending : t.form.submit}
                </Button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 text-sm font-medium text-text-dark-muted transition hover:text-teal"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ice-tint text-teal ring-1 ring-midnight/5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M12 21a9 9 0 1 0-7.7-4.35L3 21l4.47-1.24A8.96 8.96 0 0 0 12 21Z" stroke="currentColor" strokeWidth="1.4" />
                      <path d="M9.1 8.8c.2-.44.4-.45.6-.46h.5c.17 0 .4.03.6.47.2.44.7 1.73.76 1.86.07.13.12.3.02.48-.1.2-.15.32-.3.5-.15.17-.32.38-.45.5-.15.15-.3.32-.13.62.18.3.78 1.28 1.68 2.07 1.16 1.03 2.14 1.35 2.44 1.5.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.13.07.75-.18 1.47-.25.72-1.45 1.4-1.98 1.45-.5.05-.97.22-3.27-.68-2.77-1.09-4.5-3.94-4.64-4.12-.13-.18-1.1-1.46-1.1-2.79 0-1.32.7-1.97.95-2.24Z" fill="currentColor" fillOpacity=".18" />
                    </svg>
                  </span>
                  {t.whatsappLabel}
                </a>
              </div>

              {status === "success" ? (
                <div className="rounded-[1.25rem] bg-white/70 p-5 ring-1 ring-teal/20">
                  <p className="font-semibold text-text-dark">{t.form.successTitle}</p>
                  <p className="mt-2 text-sm leading-7 text-text-dark-muted">{feedback || t.form.successMessage}</p>
                </div>
              ) : null}
              {status === "error" ? (
                <div className="rounded-[1.25rem] bg-white/70 p-5 ring-1 ring-red-200">
                  <p className="text-sm leading-7 text-red-700">{feedback || t.form.errorMessage}</p>
                </div>
              ) : null}
            </form>
          </Reveal>

          {/* Office info + map */}
          <Reveal delay={160}>
            <div className="space-y-8 lg:pl-6">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">{t.officeTitle}</p>
                <div className="mt-6 space-y-6">
                  <div>
                    <p className="text-sm font-medium text-text-dark">{t.addressLabel}</p>
                    <p className="mt-2 text-sm leading-7 text-text-dark-muted">{siteConfig.contact.address}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-dark">{t.hoursLabel}</p>
                    <p className="mt-2 text-sm leading-7 text-text-dark-muted">
                      {locale === "id" ? siteConfig.contact.operatingHours : siteConfig.contact.operatingHoursEn}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-dark">Email & WhatsApp</p>
                    <p className="mt-2 text-sm leading-7 text-text-dark-muted">
                      <a href={`mailto:${siteConfig.contact.email}`} className="transition hover:text-teal">{siteConfig.contact.email}</a>
                      <br />
                      <a href={waHref} target="_blank" rel="noreferrer" className="transition hover:text-teal">{siteConfig.contact.whatsappDisplay}</a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-[1.75rem] bg-ice-tint/60 ring-1 ring-midnight/5">
                <div className="aspect-[4/3] w-full">
                  <iframe
                    title={t.mapTitle}
                    src={siteConfig.contact.mapEmbedUrl}
                    className="h-full w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
              <p className="text-xs leading-6 text-text-dark-muted">
                *Peta & informasi kontak adalah placeholder. Ganti di <span className="font-mono">src/data/site.ts</span>.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
