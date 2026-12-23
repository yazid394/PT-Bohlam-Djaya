export const siteConfig = {
  name: "PT BOHLAM DJAYA",
  legalName: "PT Bohlam Djaya",
  tagline: "Strategic Enterprise & Corporate Holding",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.bohlamdjaya.co.id",
  localeDefault: "id" as const,
  locales: ["id", "en"] as const,
  contact: {
    email: "hello@bohlamdjaya.co.id",
    phone: "+62 21 0000 0000",
    whatsappNumber: "6281200000000", // Ganti dengan nomor WhatsApp Business asli (format internasional, tanpa +)
    whatsappDisplay: "+62 812-0000-0000",
    address: "Jl. Jenderal Sudirman No. 00, Jakarta Selatan 12190, Indonesia (placeholder)",
    operatingHours: "Senin - Jumat, 08.30 - 17.30 WIB",
    operatingHoursEn: "Monday - Friday, 08:30 AM - 05:30 PM (GMT+7)",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Jakarta%20Selatan&output=embed", // Ganti dengan embed map kantor asli
  },
  socials: {
    linkedin: "https://www.linkedin.com/company/pt-bohlam-djaya-placeholder",
  },
  ogImage: "/images/brand/og-image.svg",
} as const;

export type SiteConfig = typeof siteConfig;
