# PROJECT PT BOHLAM DJAYA — Dokumentasi Proyek

Dokumen ini adalah sumber kebenaran (single source of truth) untuk website company profile **PT BOHLAM DJAYA**. Dokumen diperbarui agar sesuai dengan implementasi final di codebase.

---

## 1) Ringkasan Proyek

- **Nama perusahaan:** PT BOHLAM DJAYA
- **Jenis website:** Company profile korporat + Founder Spotlight (flagship)
- **Pendekatan kreatif:** *"Show, don't just tell"* — kapabilitas dan alur kerja didemonstrasikan lewat showcase interaktif, diagram ekosistem, estimator, dan studi kasus.
- **Gaya visual:** Calm & Fresh Blue, premium korporat, organic (anti-boxy), whitespace lega, transisi gelombang SVG berlapis.
- **Stack:** Next.js (App Router) + TypeScript strict + Tailwind CSS v4 (`@tailwindcss/postcss`) + font Google (next/font).
- **Bahasa:** Bilingual (ID / EN) via dictionary.
- **Output:** Responsif (desktop & mobile), aksesibel (kontras tinggi), siap produksi.

---

## 2) Cara Menjalankan

```bash
npm install
npm run dev      # jalankan development server
npm run lint     # eslint
npm run typecheck # tsc --noEmit
npm run build    # production build
npm run start    # jalankan production server
```

> Catatan: di environment ini, jalankan perintah dari folder proyek `C:\Projekan\PT Bohlam Djaya`.

### Mode demo admin sementara

- Buka `/admin` dan masuk dengan `admin` atau `ops`; kata sandi untuk keduanya adalah `bohlam2026`.
- Dashboard memakai data contoh dari `src/data/admin-seed.ts`. Perubahan hanya berlaku selama sesi browser dan tidak disimpan ke MongoDB.
- Login demo bukan kontrol keamanan untuk produksi. Jangan gunakan data asli/sensitif dan jangan mengandalkan URL admin yang tersembunyi sebagai perlindungan. Hubungkan autentikasi dan penyimpanan produksi sebelum mengaktifkan data nyata.

### Konfigurasi Email RFQ (Web3Forms)

Formulir RFQ menggunakan alur **dua tahap**:
1. **`POST /api/rfq`** (server/internal) — memvalidasi input, memproses honeypot anti-spam, dan menerbitkan nomor tiket referensi (`BDJ-YYYY-XXXX`).
2. **Web3Forms** (`https://api.web3forms.com/submit`, dari sisi client) — mengirim detail RFQ ke email tujuan setelah validasi sukses.

Tujuan email tetap: **`suksesduniaakhiratbe3@gmail.com`** (ditentukan oleh access key Web3Forms yang dikonfigurasi).

Siapkan access key Web3Forms:
1. Buka [https://web3forms.com/](https://web3forms.com/) dan buat access key untuk email `suksesduniaakhiratbe3@gmail.com`.
2. Buat file `.env.local` di root proyek (file ini sudah di-ignore oleh Git) berdasarkan `.env.example`:

```env
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=isi_access_key_web3forms_di_sini
```

Catatan:
- Jangan pernah commit `.env.local` / access key asli ke Git.
- Jika `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` belum diisi, formulir akan menampilkan pesan error yang jelas dan ramah (tanpa mengirim data).
- Endpoint `/api/rfq` **tidak lagi** bergantung pada kredensial Gmail/Nodemailer; endpoint ini fokus pada validasi + penerbitan tiket.

---

## 3) Struktur Folder (Final)

```text
PROJECT_PT_BOHLAM_DJAYA.md
package.json
next.config.ts
postcss.config.mjs
tsconfig.json
public/
  images/
    brand/          (logo: bohlam-djaya-logo.png, og-image.svg)
    founder/        (taruh foto pendiri asli di sini)
    projects/       (placeholder visual studi kasus)
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    icon.png
    not-found.tsx
    sitemap.ts
    robots.ts
    api/
      rfq/
        route.ts
  components/
    layout/
      Navbar.tsx
      MegaMenu.tsx
      Footer.tsx
      WaveDivider.tsx
      ScrollProgress.tsx
      LanguageSwitcher.tsx
    sections/
      Hero.tsx
      HeroShowcase.tsx
      MarqueeTicker.tsx
      EcosystemPipeline.tsx
      AboutCompany.tsx
      BusinessPillars.tsx
      PartnerSegments.tsx
      FounderSpotlight.tsx
      CaseStudies.tsx
      TrustSection.tsx
      ScopeEstimator.tsx
      FaqSection.tsx
      ContactRFQ.tsx
      ProfilePdfModal.tsx
    motion/
      Reveal.tsx
      MagneticButton.tsx
      SignatureDraw.tsx
      AmbientCanvas.tsx
      CountUp.tsx
      IntroCurtain.tsx
    ui/
      Badge.tsx
      Button.tsx
      Input.tsx
      Modal.tsx
      Select.tsx
      Sheet.tsx
      Textarea.tsx
  data/
    site.ts
    case-studies.ts
    dictionaries/
      id.ts
      en.ts
  lib/
    fonts.ts
    metadata.ts
    utils.ts
  types/
    index.ts
```

---

## 4) Arsitektur & Komposisi Halaman

Halaman utama dirender dari `src/app/page.tsx` (client component) dengan state:
- `locale` (`id` | `en`) untuk bahasa.
- `pdfOpen` untuk modal Company Profile PDF.
- `prefill` + `prefillKey` untuk mengisi Form RFQ dari Scope Estimator.

### Urutan Section (ritme kontras Gelap → Terang → Gelap → Terang → Gelap)

1. **IntroCurtain** (overlay pembuka singkat, hormati `prefers-reduced-motion`)
2. **ScrollProgress** (garis progres tipis di atas layar)
3. **Navbar** (fixed, adaptive)
4. **Hero** (`data-nav-theme="dark"`) + **HeroShowcase** (4 tab Before→After)
5. **WaveDivider** dark → light
6. **MarqueeTicker** (`light`) — pita nilai/kapabilitas berjalan
7. **EcosystemPipeline** (`light`) — diagram SVG hub & node interaktif
8. **AboutCompany** (`light`) — cerita, metrik count-up, visi/misi/nilai, timeline, legal
9. **BusinessPillars** (`light`) — 4 pilar editorial + SVG organik berubah
10. **PartnerSegments** (`light`) — persona mitra interaktif
11. **WaveDivider** light → dark
12. **FounderSpotlight** (`dark`) — editorial, foto pebble-mask, signature SVG
13. **WaveDivider** dark → light
14. **CaseStudies** (`light`) — editorial rows + slide-over sheet
15. **TrustSection** (`light`) — partner & testimoni
16. **WaveDivider** light → light (pemisah halus)
17. **ScopeEstimator** (`light`) — estimator interaktif + tombol "Terapkan ke Formulir RFQ"
18. **FaqSection** (`light`) — accordion + jalur kontak cepat (WA/Email/PDF)
19. **ContactRFQ** (`light`) — form RFQ + peta + kontak
20. **WaveDivider** light → dark
21. **Footer** (`dark`) — sitemap, legal badges, language switcher, wordmark raksasa
22. **ProfilePdfModal** (print-ready)

---

## 5) Design System — Calm & Fresh Blue

### Palet Warna (token di `src/app/globals.css` / Tailwind `@theme`)

| Token | Hex | Peran |
|---|---|---|
| `--color-midnight` | `#0A192F` | Latar gelap utama (hero, founder, footer) |
| `--color-navy-surface` | `#112240` | Surface/layer gelap |
| `--color-mist` | `#F4F8FB` | Latar terang utama (canvas) |
| `--color-pure` / `pure-mist` | `#FFFFFF` | Surface putih (modal, card) |
| `--color-teal` | `#0EA5A4` | Aksen utama / CTA |
| `--color-teal-hover` | `#0F766E` | Hover teal pada latar terang |
| `--color-teal-glow` | `#2DD4BF` | Aksen teal terang pada latar gelap |
| `--color-sky-glow` | `#38BDF8` | Aksen sekunder / highlight / glow |
| `--color-ice-tint` | `#E0F2FE` | Tint dekoratif latar terang |

### Warna Teks (kontras tinggi)

- **Di latar terang:** utama `#0F172A` (ink), paragraf `#1E293B` (ink-muted), sekunder/meta `#475569` (ink-soft). Hindari abu-abu pucat.
- **Di latar gelap:** utama `#F8FAFC` (paper), paragraf `#E2E8F0` (paper-muted), sekunder `#CBD5E1` (paper-soft).

---

## 6) Tipografi (aturan wajib)

Diatur di `src/lib/fonts.ts` menggunakan `next/font/google`:

- **Display / Judul (Fraunces):** weight `500, 600, 700`, style `normal` & `italic`, axes `opsz, SOFT`. Karakter editorial, berisi, mewah. Dilarang weight 300/400 untuk judul.
- **Body / UI (Plus Jakarta Sans):** weight `400, 500, 600, 700`. Utamakan `font-medium (500)`/`600` untuk UI agar kokoh dan terbaca.
- **Mono / Angka / Badge (IBM Plex Mono):** weight `500, 600` saja (tanpa 300/400).

### Skala Ukuran Minimum (dipatuhi di komponen)

- **Label / Eyebrow / Badge / Meta mono:** minimal `13px` (`text-[13px]`), `font-semibold`, tracking `0.06em–0.08em`. Tidak ada `10px/11px` tipis.
- **Link navbar & tombol:** `14px–15px` (`text-[15px]`), `font-semibold`.
- **Paragraf utama:** `16px–18px` (`text-base` / `text-[17px]`), `leading-[1.75]–[1.85]`, warna kontras tinggi.
- **Sub-judul / kartu:** `22px–28px` (Fraunces `font-semibold`).
- **Judul section (H2):** `36px–54px` responsif (`clamp(2.25rem,4.8vw,3.4rem)`), Fraunces `font-semibold`, `tracking-[-0.02em]`, `leading-[1.12]`.
- **Judul hero (H1):** `44px–72px` responsif (`clamp(2.75rem,5.2vw,4.5rem)`), Fraunces `font-semibold`, `leading-[1.06]`.

---

## 7) Navbar Adaptif Kontras Tinggi (Perbaikan Wajib #1)

Implementasi: `src/components/layout/Navbar.tsx` + `LanguageSwitcher.tsx` + `MegaMenu.tsx`.

- **Scroll-aware theme detection:** `IntersectionObserver` + fallback scroll handler membaca section yang berada tepat di belakang navbar (offset ~90px) berdasarkan atribut `data-nav-theme="dark" | "light"`.
- **Tema DARK (di atas section gelap):**
  - Shell: `bg-[#0A192F]/80 backdrop-blur-xl border border-white/15 shadow-[0_10px_30px_rgba(2,6,23,0.35)]`
  - Teks/logo: `#F8FAFC` (putih crisp), sub-brand `#CBD5E1`
  - CTA: `bg-[#0EA5A4] text-[#042F2E] hover:bg-[#2DD4BF]` (kontras tajam)
- **Tema LIGHT (di atas section terang):**
  - Shell: `bg-white/92 backdrop-blur-xl border border-[#0F172A]/10 shadow-[0_10px_30px_rgba(10,25,47,0.10)]` (transisi `transition-all duration-300 ease-out`)
  - Teks/logo: `#0F172A` (deep ink) — tidak pernah menyatu dengan putih
  - CTA: `bg-[#0A192F] text-[#F8FAFC] hover:bg-[#0EA5A4] hover:text-white`
- **Hover menu pill (smooth):** `px-4 py-2.5 rounded-full text-[15px] font-semibold transition-all duration-300 ease-out`
  - Dark hover: `hover:bg-[#38BDF8]/15 hover:text-[#7DD3FC]`
  - Light hover: `hover:bg-[#0EA5A4]/12 hover:text-[#0F766E]`
  - Active state: background + warna aksen yang jelas di kedua tema.
- **Mega-menu (Perusahaan, Kepemimpinan):** panel dropdown ikon + judul + deskripsi 1 baris.
  - Light panel: `bg-white text-[#0F172A] border-slate-200/80 shadow-2xl`
  - Dark panel: `bg-[#0F213B] text-[#F8FAFC] border-white/15 shadow-2xl`
  - Animasi buka/tutup: opacity + translateY (`duration-300 ease-out`).
- **Mobile drawer:** kontras tinggi, link besar (`15px` semibold), deskripsi `13px`, switcher bahasa & CTA tetap terbaca.
- **Language switcher:** pill ID/EN kontras tinggi di kedua tema.

---

## 8) Fitur Interaktif Utama

1. **Intro Curtain & Scroll Progress:** tirai pembuka elegan + progress bar gradient (teal→sky) di top.
2. **Hero Showcase "Before → After" (4 tab):** `Transformasi, Tata Kelola, Ekosistem, Dampak`. Auto-rotate, pause saat hover/klik, indikator progres. Panel organik (tanpa kartu kaku), menampilkan before/after points + metrik.
3. **Marquee Ticker:** pita berjalan nilai/kapabilitas, pause on hover, font `14px` semibold mono.
4. **Ecosystem Pipeline SVG:** 6 node mengelilingi BDJ Core Hub, kurva bezier dengan animasi `stroke-dashoffset` (denyut cahaya). Klik node → highlight jalur + update panel detail & telemetri.
5. **Business Pillars interaktif:** daftar pilar editorial (bukan kartu kotak) + SVG blob organik yang berubah bentuk halus (`transition: d 700ms`) saat pilar dipilih.
6. **Partner Segments:** 4 persona dengan pill selector, konten fokus/pendekatan/hasil berubah real-time.
7. **Founder Spotlight:** foto placeholder *pebble-mask* bernapas (`pebble-breathe`), quote editorial, LinkedIn, **SignatureDraw SVG** animasi gambar saat masuk viewport.
8. **Case Studies + Slide-over Sheet:** baris editorial dipisah hairline; klik membuka sheet melengkung berisi tantangan/solusi/hasil.
9. **Scope & Timeline Estimator:** pilih layanan, stepper `- [n] +` jumlah unit/proyek, mode Proyek Tunggal / Kemitraan Tahunan. Hitung durasi real-time. Tombol **"Terapkan ke Formulir RFQ"** mengisi form & smooth-scroll ke kontak.
10. **FAQ Accordion + Quick Contact:** buka/tutup halus, strip WhatsApp / Email / Pratinjau Profil PDF.
11. **RFQ Form + API (Web3Forms):** validasi client & server via `/api/rfq` (terbitkan tiket `BDJ-YYYY-XXXX`), lalu kirim detail ke Web3Forms; tampilkan status sukses/error + nomor tiket.
12. **Profile PDF Modal:** ringkasan company + founder, siap `window.print()` (print CSS menampilkan area `#print-profile`).

---

## 9) API RFQ & Pengiriman Web3Forms

**Endpoint internal:** `POST /api/rfq` (`src/app/api/rfq/route.ts`, `runtime: nodejs`)

Endpoint ini **tidak mengirim email**. Tugasnya: validasi input + proteksi honeypot + menerbitkan nomor tiket referensi. Pengiriman email dilakukan dari client ke Web3Forms.

### Validasi (server-side)
- Wajib: `name`, `company`, `email` (format valid), `service`, `message` (min 10 karakter).
- Opsional: `timeline`, `locale`, `unitCount`, `mode`, `source`.
- Anti-spam: field honeypot `website` (disembunyikan di form). Jika terisi, server mengembalikan respons sukses (tanpa memproses lebih lanjut) agar bot tidak mendapat sinyal.

### Respons sukses `/api/rfq`
```json
{
  "ok": true,
  "ticketId": "BDJ-2026-1234",
  "message": "Terima kasih. Permintaan Anda telah divalidasi..."
}
```

### Respons gagal `/api/rfq`
```json
{
  "ok": false,
  "message": "Mohon lengkapi field wajib dengan benar.",
  "fields": ["email", "message"]
}
```

### Pengiriman Email (Web3Forms, client-side)
Setelah `/api/rfq` mengembalikan `ok: true` + `ticketId`, komponen `ContactRFQ` mengirim `POST` JSON ke `https://api.web3forms.com/submit` dengan field:
- `access_key` (dari `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`)
- `subject`: `[RFQ {ticketId}] {Nama} - {Perusahaan|Klien Baru} ({Layanan})`
- `from_name`: `Website PT BOHLAM DJAYA`
- `replyto`: email kerja pengirim
- `name`, `email`, `message` (ringkasan RFQ lengkap)
- Field detail tambahan: `ticket_id`, `company`, `service`, `timeline`, `locale`, `source`, `unit_count` (opsional), `mode` (opsional)

Perilaku UI:
- Jika access key belum diisi: tampilkan error ramah yang mengarahkan user ke WhatsApp/email.
- Jika Web3Forms sukses (`success: true`): tampilkan sukses + nomor tiket `BDJ-YYYY-XXXX` dan reset form.
- Jika Web3Forms gagal: tampilkan pesan error informatif (user bisa coba lagi / hubungi WhatsApp).

### Catatan produksi
- Pastikan access key Web3Forms aktif dan terhubung ke inbox `suksesduniaakhiratbe3@gmail.com`.
- Jangan hardcode access key di source code; gunakan `.env.local` / environment variable deployment.
- Untuk hardening tambahan: tambahkan rate limit/captcha (mis. Turnstile/reCAPTCHA) dan logging/CRM sesuai kebutuhan.

---

## 10) Konten & Data (Sumber)

- **Dictionary (ID/EN):** `src/data/dictionaries/id.ts`, `src/data/dictionaries/en.ts` (seluruh teks UI/section).
- **Konfigurasi situs/kontak:** `src/data/site.ts` (nama, URL, email, WA, alamat, jam operasional, map embed, LinkedIn, OG).
- **Tipe data:** `src/types/index.ts`.

---

## 11) Aksesibilitas & Motion

- Kontras teks memenuhi target WCAG AA/AAA pada kombinasi yang digunakan (teks gelap di latar terang, teks terang di latar gelap).
- Fokus keyboard terlihat (`focus-visible` outline/ring pada komponen interaktif).
- `prefers-reduced-motion: reduce` menonaktifkan animasi berat (curtain, marquee, ambient, reveal transform, signature draw, count-up berjalan instan).
- Ukuran font minimum dijaga (tidak ada teks penting 10–11px tipis).
- Navbar tetap terbaca saat melintas batas section gelap/terang.

---

## 12) Checklist Penggantian Data Asli (sebelum go-live)

- [x] Sinkronisasi kontak utama di `src/data/site.ts`: email `suksesduniaakhiratbe3@gmail.com`, WhatsApp Business `+62 895-1735-4572` (`wa.me/6289517354572`), nomor telepon tampilan disamakan.
- [x] Form RFQ terhubung ke Web3Forms (validasi + honeypot + nomor tiket `BDJ-YYYY-XXXX` via `/api/rfq`, lalu kirim email via Web3Forms).
- [ ] Isi `.env.local` dengan `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` yang valid (access key Web3Forms untuk inbox `suksesduniaakhiratbe3@gmail.com`) agar pengiriman email aktif.
- [ ] Ganti `siteConfig.url`, alamat, jam operasional, dan link LinkedIn di `src/data/site.ts`.
- [ ] Ganti embed map kantor asli (`mapEmbedUrl`).
- [ ] Ganti nama pendiri, jabatan, bio, kredensial, dan foto asli (`public/images/founder/`).
- [ ] Ganti studi kasus dengan portofolio nyata (judul, tantangan, solusi, hasil, gambar).
- [ ] Ganti data legal (NIB, NPWP, sertifikasi) di dictionary.
- [ ] Ganti logo mitra/testimoni dengan yang terverifikasi.
- [x] Logo brand asli terpasang: `public/images/brand/bohlam-djaya-logo.png` (dipakai di Navbar & Footer).
- [x] Favicon brand asli terpasang: `src/app/icon.png` (konvensi file App Router, otomatis di metadata).
- [ ] Ganti OG image brand final di `public/images/brand/og-image.svg` bila diperlukan.
- [ ] Verifikasi copy final ID/EN.
- [ ] Jalankan `npm run typecheck` dan `npm run build` sebelum deploy.

---

## 13) Catatan Teknis

- Proyek menggunakan Next.js App Router dan komponen client untuk interaktivitas (navbar observer, tabs, estimator, accordion, modal).
- Tailwind v4 memakai token `@theme` di `globals.css` (tanpa `tailwind.config` klasik).
- Tidak ada dependensi UI berat; animasi memakai CSS + SVG + IntersectionObserver.
- Hindari gambar/ikon/ilustrasi lampu/bohlam (sesuai identitas brand).
- Aset brand: `public/images/brand/bohlam-djaya-logo.png` (logo circular navbar/footer) dan `src/app/icon.png` (favicon otomatis Next.js). 

