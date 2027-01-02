import { SERVICE_PACKAGES } from "@/data/packages";
import { INITIAL_ESTIMATOR_CONFIG } from "@/data/estimator";
import type { AdminState, EditablePackage } from "@/types/admin";

export const ADMIN_STORAGE_KEY = "bohlam-djaya-admin-state-v1";
export const ADMIN_SESSION_KEY = "bohlam-djaya-admin-session-v1";
export const ADMIN_THEME_KEY = "bohlam-djaya-admin-theme-v1";

export const LOCKOUT_MAX_ATTEMPTS = 3;
export const LOCKOUT_DURATION_MS = 3 * 24 * 60 * 60 * 1000; // 3 hari sesuai kebijakan pada dashboard

// Akun demo lokal untuk pengembangan antarmuka sebelum autentikasi backend terpasang.
export const DEMO_ADMIN_ACCOUNTS = [
  {
    username: "admin",
    displayName: "Super Administrator",
    role: "Super Admin",
    passcodeHint: "bohlam2026",
  },
  {
    username: "ops",
    displayName: "Operasional Studio",
    role: "Operations",
    passcodeHint: "bohlam2026",
  },
] as const;

export const INITIAL_PACKAGES: EditablePackage[] = SERVICE_PACKAGES.map((pkg) => {
  const numeric = Number(pkg.price.replace(/[^\d]/g, "")) || 0;
  return {
    id: pkg.id,
    name: pkg.name,
    priceLabel: pkg.price,
    priceValue: numeric,
    billing: pkg.billing,
    estimate: pkg.estimate,
    active: true,
    features: [...pkg.features],
  };
});

export const INITIAL_ADMIN_STATE: AdminState = {
  // Data contoh lokal agar alur operasional dapat langsung diuji.
  orders: [
    {
      id: "ord-1",
      orderNumber: "BDJ-2026-1001",
      customerName: "[Contoh] Klien UMKM Kuliner",
      company: "Usaha Contoh 01",
      phone: "6289517354572",
      email: "klien1@example.com",
      packageId: "bisnis",
      packageName: "Paket Bisnis",
      amount: 2499000,
      paymentStatus: "Lunas",
      notes: "Data contoh lokal: website company profile 5 halaman.",
      createdAt: "2026-12-20",
    },
    {
      id: "ord-2",
      orderNumber: "BDJ-2026-1002",
      customerName: "[Contoh] Brand Fashion Lokal",
      company: "Usaha Contoh 02",
      phone: "6289517354572",
      email: "klien2@example.com",
      packageId: "hemat",
      packageName: "Paket Hemat",
      amount: 799000,
      paymentStatus: "DP",
      notes: "Data contoh lokal: landing page promosi peluncuran.",
      createdAt: "2026-12-24",
    },
    {
      id: "ord-3",
      orderNumber: "BDJ-2026-1003",
      customerName: "[Contoh] Klien Perawatan Web",
      company: "Usaha Contoh 03",
      phone: "6289517354572",
      email: "klien3@example.com",
      packageId: "maintenance",
      packageName: "Maintenance & Care",
      amount: 350000,
      paymentStatus: "Belum Bayar",
      notes: "Data contoh lokal: perpanjangan perawatan bulanan.",
      createdAt: "2026-12-29",
    },
  ],
  tasks: [
    {
      id: "tsk-1",
      title: "Audit responsivitas & performa mobile",
      client: "Internal Studio",
      assignee: "Dimas Hadi Syandana",
      priority: "Tinggi",
      status: "Dikerjakan",
      dueDate: "2027-01-04",
      loggedMinutes: 95,
    },
    {
      id: "tsk-2",
      title: "Rapikan aset brand & sistem komponen",
      client: "Internal Studio",
      assignee: "Yazid Diansyah",
      priority: "Sedang",
      status: "Review",
      dueDate: "2027-01-05",
      loggedMinutes: 140,
    },
    {
      id: "tsk-3",
      title: "Checklist QA sebelum rilis bulanan",
      client: "Internal Studio",
      assignee: "Mochamad Hifzhi Syaukani",
      priority: "Sedang",
      status: "Backlog",
      dueDate: "2027-01-08",
      loggedMinutes: 30,
    },
  ],
  templates: [
    {
      id: "tpl-1",
      name: "Starter Landing Page UMKM",
      category: "Landing Page",
      stack: "Next.js + Tailwind CSS",
      status: "Siap Pakai",
      previewUrl: "/#produk",
      updatedAt: "2026-12-18",
    },
    {
      id: "tpl-2",
      name: "Company Profile Multi-Halaman",
      category: "Company Profile",
      stack: "Next.js App Router",
      status: "Siap Pakai",
      previewUrl: "/#produk",
      updatedAt: "2026-12-22",
    },
  ],
  articles: [
    {
      id: "art-1",
      title: "Cara Memilih Paket Website yang Sesuai Skala Bisnis",
      slug: "cara-memilih-paket-website",
      category: "Panduan",
      author: "Mochamad Hifzhi Syaukani",
      status: "Draft",
      updatedAt: "2026-12-26",
    },
    {
      id: "art-2",
      title: "Kenapa Kecepatan Mobile Menentukan Kepercayaan Pengunjung",
      slug: "kecepatan-mobile-kepercayaan",
      category: "Performa",
      author: "Dimas Hadi Syandana",
      status: "Tayang",
      updatedAt: "2026-12-28",
    },
  ],
  events: [
    {
      id: "evt-1",
      title: "Sync mingguan operasional & progres klien",
      type: "Internal",
      date: "2027-01-04",
      time: "19:30 WIB",
      status: "Terjadwal",
      notes: "Bahas antrean pesanan, backlog maintenance, dan jadwal rilis.",
    },
    {
      id: "evt-2",
      title: "Pengecekan uptime & backup bulanan",
      type: "Maintenance",
      date: "2027-01-06",
      time: "10:00 WIB",
      status: "Terjadwal",
      notes: "Verifikasi sertifikat SSL dan backup rutin situs aktif.",
    },
  ],
  portfolio: [
    {
      id: "prf-1",
      title: "PT Bohlam Djaya Studio Web",
      client: "PT Bohlam Djaya",
      category: "Company Profile",
      liveUrl: "/",
      status: "Tayang",
      year: "2026",
    },
  ],
  packages: INITIAL_PACKAGES,
  estimator: INITIAL_ESTIMATOR_CONFIG,
  maintenance: [
    {
      id: "mnt-1",
      siteName: "Website Utama Bohlam Djaya",
      domain: "bohlamdjaya.co.id",
      owner: "Internal",
      plan: "Internal Core",
      status: "Normal",
      lastBackup: "2026-12-30",
      sslExpiry: "2027-06-30",
    },
  ],
  securityAttempts: {},
};

export function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatMinutes(totalMinutes: number) {
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hours === 0) return `${mins}m`;
  return `${hours}j ${mins}m`;
}
