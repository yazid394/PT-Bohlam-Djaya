"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { siteConfig } from "@/data/site";
import type { Dictionary, Locale } from "@/types";

export type RFQPrefill = {
  service?: string;
  timeline?: string;
  message?: string;
  unitCount?: number;
  mode?: string;
  source?: string;
};

type Props = {
  dict: Dictionary;
  locale: Locale;
  prefill?: RFQPrefill | null;
  prefillKey?: number;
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

function buildWeb3FormsMessage(params: {
  locale: Locale;
  ticketId: string;
  form: FormState;
  meta: { unitCount?: number; mode?: string; source?: string };
}) {
  const { locale, ticketId, form, meta } = params;
  const L = (idText: string, enText: string) => (locale === "en" ? enText : idText);
  const lines: string[] = [
    `PT BOHLAM DJAYA - ${L("Permintaan Penawaran Baru (RFQ)", "New RFQ Request")}`,
    "",
    `${L("Nomor Referensi", "Reference Number")}: ${ticketId}`,
    `${L("Nama Lengkap", "Full Name")}: ${form.name.trim()}`,
    `${L("Perusahaan", "Company")}: ${form.company.trim()}`,
    `${L("Email Kerja", "Work Email")}: ${form.email.trim()}`,
    `${L("Jenis Layanan", "Service Type")}: ${form.service.trim()}`,
    `${L("Estimasi Jadwal", "Timeline Estimate")}: ${form.timeline.trim() || "-"}`,
  ];

  if (typeof meta.unitCount === "number") {
    lines.push(`${L("Jumlah Unit / Proyek", "Unit / Project Count")}: ${meta.unitCount}`);
  }
  if (meta.mode) {
    lines.push(`${L("Mode Kerja", "Engagement Mode")}: ${meta.mode}`);
  }
  if (meta.source) {
    lines.push(`${L("Sumber", "Source")}: ${meta.source}`);
  }

  lines.push("", `${L("Pesan / Kebutuhan", "Message / Needs")}:`, form.message.trim());
  return lines.join("\n");
}

export function ContactRFQ({ dict, locale, prefill, prefillKey }: Props) {
  const t = dict.contact;
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [ticket, setTicket] = useState<string | null>(null);
  const [meta, setMeta] = useState<{ unitCount?: number; mode?: string; source?: string }>({});
  const [honeypot, setHoneypot] = useState("");

  useEffect(() => {
    if (!prefill) return;
    setForm((p) => ({
      ...p,
      service: prefill.service || p.service,
      timeline: prefill.timeline || p.timeline,
      message: prefill.message || p.message,
    }));
    setMeta({ unitCount: prefill.unitCount, mode: prefill.mode, source: prefill.source || "estimator" });
  }, [prefill, prefillKey]);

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
    setTicket(null);
    if (!validate()) return;

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      setStatus("error");
      setFeedback(
        locale === "en"
          ? "The form delivery service is not configured yet (missing Web3Forms access key). Please contact us via WhatsApp or email."
          : "Layanan pengiriman formulir belum dikonfigurasi (access key Web3Forms belum diisi). Silakan hubungi kami melalui WhatsApp atau email.",
      );
      return;
    }

    setStatus("loading");
    try {
      // 1) Validasi & terbitkan nomor tiket referensi lewat API internal.
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale, ...meta, website: honeypot }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        ticket?: string;
        ticketId?: string;
        fields?: string[];
      };

      if (!res.ok || !data.ok || !data.ticketId) {
        setStatus("error");
        setFeedback(data.message || t.form.errorMessage);
        return;
      }

      const ticketId = data.ticketId;

      // Honeypot terisi: API menerima secara diam-diam, jangan kirim ke Web3Forms.
      if (honeypot.trim()) {
        setStatus("success");
        setFeedback(
          locale === "en"
            ? `Thank you. Your request has been received with reference ${ticketId}. Our team will follow up shortly.`
            : `Terima kasih. Permintaan Anda telah diterima dengan nomor referensi ${ticketId}. Tim kami akan segera menindaklanjuti.`,
        );
        setTicket(ticketId);
        setForm(initial);
        setHoneypot("");
        setMeta({});
        return;
      }

      // 2) Kirim detail RFQ ke Web3Forms.
      const subject = `[RFQ ${ticketId}] ${form.name.trim()} - ${form.company.trim() || "Klien Baru"} (${form.service.trim()})`;
      const message = buildWeb3FormsMessage({ locale, ticketId, form, meta });

      const web3Payload: Record<string, string | number> = {
        access_key: accessKey,
        subject,
        from_name: "Website PT BOHLAM DJAYA",
        replyto: form.email.trim(),
        name: form.name.trim(),
        email: form.email.trim(),
        message,
        ticket_id: ticketId,
        company: form.company.trim(),
        service: form.service.trim(),
        timeline: form.timeline.trim() || "-",
        locale,
        source: meta.source || "website-rfq-form",
      };
      if (typeof meta.unitCount === "number") web3Payload.unit_count = meta.unitCount;
      if (meta.mode) web3Payload.mode = meta.mode;

      const web3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(web3Payload),
      });

      const web3Result = (await web3Res.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (!web3Res.ok || !web3Result?.success) {
        setStatus("error");
        setFeedback(
          web3Result?.message ||
            (locale === "en"
              ? "Sorry, we could not send your request at the moment. Please try again or contact us via WhatsApp."
              : "Maaf, permintaan Anda belum dapat dikirim saat ini. Silakan coba lagi atau hubungi kami melalui WhatsApp."),
        );
        return;
      }

      setStatus("success");
      setFeedback(
        locale === "en"
          ? `Thank you. Your request has been received with reference ${ticketId}. Our team will follow up shortly.`
          : `Terima kasih. Permintaan Anda telah diterima dengan nomor referensi ${ticketId}. Tim kami akan segera menindaklanjuti.`,
      );
      setTicket(ticketId);
      setForm(initial);
      setHoneypot("");
      setMeta({});
    } catch {
      setStatus("error");
      setFeedback(t.form.errorMessage);
    }
  };

  const buildWhatsAppMessage = () => {
    const name = form.name.trim();
    const company = form.company.trim();
    const service = form.service.trim();
    const timeline = form.timeline.trim();
    const message = form.message.trim();
    const hasContext = Boolean(name || company || service || message || timeline);

    if (!hasContext) {
      return locale === "en"
        ? "Hello PT BOHLAM DJAYA, I would like to discuss a potential collaboration. Thank you."
        : "Halo PT BOHLAM DJAYA, saya ingin berdiskusi mengenai potensi kerja sama. Terima kasih.";
    }

    if (locale === "en") {
      const lines = [
        "Hello PT BOHLAM DJAYA, I would like to discuss an RFQ/collaboration.",
        name ? `Name: ${name}` : "",
        company ? `Company: ${company}` : "",
        service ? `Service: ${service}` : "",
        timeline ? `Timeline: ${timeline}` : "",
        message ? `Needs: ${message}` : "",
        "",
        "Thank you.",
      ].filter(Boolean);
      return lines.join("\n");
    }

    const lines = [
      "Halo PT BOHLAM DJAYA, saya ingin berdiskusi mengenai kebutuhan/permintaan penawaran.",
      name ? `Nama: ${name}` : "",
      company ? `Perusahaan: ${company}` : "",
      service ? `Layanan: ${service}` : "",
      timeline ? `Estimasi jadwal: ${timeline}` : "",
      message ? `Kebutuhan: ${message}` : "",
      "",
      "Terima kasih.",
    ].filter(Boolean);
    return lines.join("\n");
  };

  const waHref = `${siteConfig.contact.whatsappBaseUrl}?text=${encodeURIComponent(buildWhatsAppMessage())}`;

  return (
    <section id="contact" data-nav-theme="light" className="bg-[#F4F8FB] px-6 py-24 text-[#0F172A] sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal><Badge>{t.eyebrow}</Badge></Reveal>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <Reveal delay={80}>
            <h2 className="font-display text-[clamp(2.25rem,4.8vw,3.4rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0F172A]">
              {t.title}
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="max-w-xl text-base leading-[1.8] text-[#1E293B] sm:text-[17px]">{t.description}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal delay={100}>
            <form onSubmit={onSubmit} className="space-y-8">
              {/* Honeypot anti-spam (hidden) */}
              <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid gap-8 sm:grid-cols-2">
                <Input label={t.form.name} name="name" value={form.name} onChange={(e) => onChange("name", e.target.value)} error={errors.name} autoComplete="name" />
                <Input label={t.form.company} name="company" value={form.company} onChange={(e) => onChange("company", e.target.value)} error={errors.company} autoComplete="organization" />
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                <Input label={t.form.email} name="email" type="email" value={form.email} onChange={(e) => onChange("email", e.target.value)} error={errors.email} autoComplete="email" />
                <Select label={t.form.service} name="service" value={form.service} onChange={(e) => onChange("service", e.target.value)} error={errors.service} options={t.form.serviceOptions} placeholder={t.form.servicePlaceholder} />
              </div>
              <Input label={t.form.timeline} name="timeline" value={form.timeline} onChange={(e) => onChange("timeline", e.target.value)} placeholder={t.form.timelinePlaceholder} />
              <Textarea label={t.form.message} name="message" value={form.message} onChange={(e) => onChange("message", e.target.value)} error={errors.message} rows={5} />

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button type="submit" disabled={status === "loading"}>
                  {status === "loading" ? t.form.sending : t.form.submit}
                </Button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-[#0A192F]/12 bg-white px-6 py-3.5 text-[15px] font-semibold text-[#0A192F] shadow-[0_6px_18px_rgba(10,25,47,0.05)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#0EA5A4]/30 hover:bg-[#F0FDFA] hover:text-[#0F766E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0EA5A4]"
                >
                  <span className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[#0EA5A4]/12 text-[#0F766E] ring-1 ring-[#0EA5A4]/15">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M12 21a9 9 0 1 0-7.7-4.35L3 21l4.47-1.24A8.96 8.96 0 0 0 12 21Z" stroke="currentColor" strokeWidth="1.4" />
                      <path d="M9.1 8.8c.2-.44.4-.45.6-.46h.5c.17 0 .4.03.6.47.2.44.7 1.73.76 1.86.07.13.12.3.02.48-.1.2-.15.32-.3.5-.15.17-.32.38-.45.5-.15.15-.3.32-.13.62.18.3.78 1.28 1.68 2.07 1.16 1.03 2.14 1.35 2.44 1.5.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.13.07.75-.18 1.47-.25.72-1.45 1.4-1.98 1.45-.5.05-.97.22-3.27-.68-2.77-1.09-4.5-3.94-4.64-4.12-.13-.18-1.1-1.46-1.1-2.79 0-1.32.7-1.97.95-2.24Z" fill="currentColor" fillOpacity=".18" />
                    </svg>
                  </span>
                  <span className="whitespace-nowrap">{t.whatsappLabel}</span>
                </a>
              </div>

              {status === "success" ? (
                <div className="rounded-[1.25rem] bg-white/80 p-6 ring-1 ring-[#0EA5A4]/20">
                  <p className="font-semibold text-[#0F172A]">{t.form.successTitle}</p>
                  <p className="mt-2 text-[15px] leading-7 text-[#1E293B]">{feedback || t.form.successMessage}</p>
                  {ticket ? (
                    <p className="mt-3 font-mono text-[13px] font-semibold uppercase tracking-[0.06em] text-[#0F766E]">
                      {t.form.ticketLabel}: {ticket}
                    </p>
                  ) : null}
                </div>
              ) : null}
              {status === "error" ? (
                <div className="rounded-[1.25rem] bg-white/80 p-6 ring-1 ring-red-200">
                  <p className="text-[15px] leading-7 text-red-700">{feedback || t.form.errorMessage}</p>
                </div>
              ) : null}
            </form>
          </Reveal>

          <Reveal delay={160}>
            <div className="space-y-8 lg:pl-6">
              <div>
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">
                  {locale === "id" ? "Kontak Studio" : "Studio Contact"}
                </p>
                <div className="mt-6 space-y-6">
                  <div>
                    <p className="text-[15px] font-semibold text-[#0F172A]">
                      {locale === "id" ? "Mode Kerja" : "Work Mode"}
                    </p>
                    <p className="mt-2 text-[16px] leading-[1.8] text-[#1E293B]">{siteConfig.workMode}</p>
                  </div>
                  <div>
                    <p className="text-[15px] font-semibold text-[#0F172A]">
                      {locale === "id" ? "Jam Layanan" : "Service Hours"}
                    </p>
                    <p className="mt-2 text-[16px] leading-[1.8] text-[#1E293B]">{siteConfig.serviceHours}</p>
                    <p className="mt-2 text-[14px] leading-7 text-[#475569]">{siteConfig.responseSla}</p>
                  </div>
                  <div>
                    <p className="text-[15px] font-semibold text-[#0F172A]">Email & WhatsApp</p>
                    <p className="mt-2 text-[16px] leading-[1.8] text-[#1E293B]">
                      <a href={`mailto:${siteConfig.contact.email}`} className="transition-colors hover:text-[#0F766E]">{siteConfig.contact.email}</a>
                      <br />
                      <a href={waHref} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#0F766E]">{siteConfig.contact.whatsappDisplay}</a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[1.75rem] bg-white/80 p-6 ring-1 ring-[#0F172A]/[0.06]">
                <p className="font-display text-[22px] font-semibold text-[#0F172A]">
                  {locale === "id" ? "Diskusi langsung, tanpa ribet." : "Straightforward, no-fuss collaboration."}
                </p>
                <p className="mt-3 text-[15px] leading-7 text-[#475569]">
                  {locale === "id"
                    ? "Ceritakan kebutuhan website atau maintenance Anda lewat form, WhatsApp, atau email. Kami akan merespons dengan langkah yang jelas."
                    : "Share your website or maintenance needs via the form, WhatsApp, or email. We’ll respond with clear next steps."}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
