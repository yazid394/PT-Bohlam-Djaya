export const site = {
  companyName: "PT Bohlam Djaya",
  email: "suksesduniaakhiratbe3@gmail.com",
  whatsappDisplay: "+62 895-1735-4572",
  whatsappNumber: "6289517354572",
  whatsappBaseUrl: "https://wa.me/6289517354572",
  workMode: "Remote-First • Melayani Seluruh Indonesia",
  serviceHours: "Senin – Sabtu, 09.00 – 20.00 WIB",
  responseSla: "Balasan WhatsApp < 2 jam kerja • Email maksimal 1×24 jam",
} as const;

// Compatibility export for existing components (will be migrated in later stages).
export const siteConfig = {
  name: site.companyName,
  legalName: "PT Bohlam Djaya",
  tagline: "Studio Pembuatan Website & Maintenance",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.bohlamdjaya.co.id",
  localeDefault: "id" as const,
  locales: ["id", "en"] as const,
  workMode: site.workMode,
  serviceHours: site.serviceHours,
  responseSla: site.responseSla,
  contact: {
    email: site.email,
    phone: site.whatsappDisplay,
    phoneTel: `+${site.whatsappNumber}`,
    whatsappNumber: site.whatsappNumber,
    whatsappDisplay: site.whatsappDisplay,
    whatsappBaseUrl: site.whatsappBaseUrl,
  },
  socials: {
    linkedin: "https://www.linkedin.com/company/pt-bohlam-djaya",
  },
  ogImage: "/images/brand/og-image.svg",
} as const;

export const SITE_CONTACT = site;

export type Site = typeof site;
export type SiteConfig = typeof siteConfig;
