export type ServicePackage = {
  id: "hemat" | "bisnis" | "custom" | "maintenance";
  name: string;
  price: string;
  billing: string;
  badge: string;
  featured?: boolean;
  estimate: string;
  description: string;
  features: string[];
  whatsappPreset: string;
};

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "hemat",
    name: "Paket Hemat",
    price: "Rp799.000",
    billing: "Sekali bayar",
    badge: "Mulai Cepat",
    estimate: "3–5 hari kerja",
    description:
      "Cocok untuk UMKM, personal brand, atau kampanye sederhana yang butuh landing page profesional dengan cepat.",
    features: [
      "1 landing page responsif",
      "Hingga 5 bagian konten",
      "Integrasi WhatsApp & form email",
      "Desain sesuai brand",
      "SEO dasar",
      "Bantuan deploy",
      "1x revisi minor",
      "Garansi bug 14 hari",
    ],
    whatsappPreset:
      "Halo PT Bohlam Djaya, saya tertarik dengan Paket Hemat (Rp799.000). Saya ingin konsultasi untuk pembuatan landing page.",
  },
  {
    id: "bisnis",
    name: "Paket Bisnis",
    price: "Rp2.499.000",
    billing: "Sekali bayar",
    badge: "Paling Direkomendasikan",
    featured: true,
    estimate: "7–12 hari kerja",
    description:
      "Untuk bisnis yang ingin tampil lebih serius dengan website multi-halaman yang cepat, rapi, dan siap konversi.",
    features: [
      "Hingga 5 halaman kustom non-template",
      "Animasi interaksi halus",
      "Next.js cepat & SEO on-page",
      "Formulir RFQ & WhatsApp dinamis",
      "2x revisi terstruktur",
      "Gratis maintenance 30 hari",
    ],
    whatsappPreset:
      "Halo PT Bohlam Djaya, saya tertarik dengan Paket Bisnis (Rp2.499.000). Saya ingin diskusi kebutuhan website bisnis saya.",
  },
  {
    id: "custom",
    name: "Paket Custom",
    price: "Mulai Rp5.500.000",
    billing: "Sesuai ruang lingkup",
    badge: "Skala Fleksibel",
    estimate: "2–4 minggu",
    description:
      "Untuk kebutuhan yang lebih spesifik: fitur kustom, alur kompleks, atau integrasi yang disesuaikan dengan proses bisnis.",
    features: [
      "Halaman fleksibel sesuai kebutuhan",
      "Fitur kustom (CMS/katalog/integrasi API)",
      "Animasi interaktif lanjut",
      "Sesi langsung dengan 3 pendiri",
      "3x revisi",
      "Gratis maintenance prioritas 60 hari",
    ],
    whatsappPreset:
      "Halo PT Bohlam Djaya, saya tertarik dengan Paket Custom (mulai Rp5.500.000). Saya ingin berdiskusi ruang lingkup dan fitur yang saya butuhkan.",
  },
  {
    id: "maintenance",
    name: "Maintenance & Care",
    price: "Rp350.000",
    billing: "Per bulan",
    badge: "Perawatan Rutin",
    estimate: "Aktif langsung",
    description:
      "Untuk website yang sudah jalan dan butuh perawatan rutin agar tetap aman, cepat, dan selalu up to date.",
    features: [
      "Pantau uptime & error mingguan",
      "Update konten minor hingga 4x/bulan",
      "Backup berkala",
      "Update keamanan & bug fix",
      "Cek performa rutin",
      "Dukungan prioritas WA Business",
    ],
    whatsappPreset:
      "Halo PT Bohlam Djaya, saya tertarik dengan layanan Maintenance & Care (Rp350.000/bulan). Saya ingin tanya detail perawatannya.",
  },
];
