# PROJECT PT BOHLAM DJAYA — Dokumentasi Proyek Website Company Profile

> Dokumen acuan utama pengembangan website company profile **PT BOHLAM DJAYA**.  
> Status: **Scaffold + implementasi awal siap produksi (MVP production-ready baseline)**  
> Stack: **Next.js (App Router) + TypeScript (strict) + Tailwind CSS v4 + `src/` directory**

---

## 1. Ringkasan Eksekutif & Tujuan Proyek

### 1.1 Ringkasan
Website ini adalah **company profile korporasi** untuk **PT BOHLAM DJAYA** yang memadukan:
- profil resmi perusahaan (PT),
- profil pendiri (*Founder Spotlight*) secara berwibawa, hangat, dan terpercaya,
- studi kasus/karya pilihan,
- formulir kontak & permintaan penawaran (RFQ),
- dukungan dwibahasa **Indonesia (ID)** dan **English (EN)**.

Tujuan utamanya adalah menghadirkan citra korporasi modern yang **tenang, segar, premium, dan mudah dipercaya** oleh calon klien/mitra, sekaligus memudahkan calon klien menghubungi perusahaan atau mengirim permintaan penawaran.

### 1.2 Tujuan Bisnis
- Membangun kredibilitas PT BOHLAM DJAYA secara digital.
- Menjelaskan positioning, pilar layanan, dan nilai perusahaan dengan jelas.
- Menampilkan rekam jejak/studi kasus dan bukti kepercayaan.
- Mengonversi pengunjung menjadi prospek melalui CTA, WhatsApp Business, dan formulir RFQ.
- Menyediakan pratinjau profil yang dapat dicetak/disimpan sebagai PDF.

### 1.3 Target Audiens
- Calon klien korporasi/B2B.
- Mitra strategis dan investor potensial.
- Vendor/principal yang ingin memvalidasi legitimasi perusahaan.
- Talent/profesional yang ingin mengenal perusahaan dan pendiri.

### 1.4 Positioning (Placeholder)
**Arah bisnis sementara (placeholder):** *Strategic Enterprise & Corporate Holding*  
Tagline/positioning dapat disesuaikan di `src/data/dictionaries/id.ts` dan `src/data/dictionaries/en.ts`.

---

## 2. Prinsip Desain & Larangan

### 2.1 Prinsip Desain
- **Calm & Fresh Blue:** palet biru tenang, segar, berkelas korporasi modern.
- **Organic Zero-Boxy:** hindari layout kaku penuh kartu persegi; gunakan ritme section, garis hairline, bentuk organik, dan ruang napas lega.
- **Editorial & Premium:** tipografi serif display yang berkarakter dipadukan sans modern.
- **Warm & Trustworthy:** tone visual hangat-manusiawi (terutama di Founder Spotlight) tanpa mengurangi wibawa korporat.
- **Mobile-first & accessible:** nyaman dibaca, kontras aman, navigasi jelas.
- **Performance-aware:** animasi halus 60fps seperlunya, hormati `prefers-reduced-motion`.

### 2.2 Larangan (WAJIB)
- **JANGAN** gunakan ikon, gambar, atau ilustrasi lampu/bohlam sama sekali (bisnis bukan tentang lampu).
- **JANGAN** gunakan hitam polos (`#000`) sebagai latar utama dan jangan gunakan gradasi neon generik.
- **JANGAN** membuat tampilan penuh kartu kotak kaku/border tebal di mana-mana.
- **JANGAN** menambahkan fitur live editor/"Sesuaikan" di website.
- **JANGAN** menggunakan font/label terlalu tipis (hindari weight 300/400 untuk label mono).
- **JANGAN** menaruh data penting hanya di gambar; teks harus tetap nyata (SEO & aksesibilitas).

---

## 3. Sistem Warna Calm & Fresh Blue (Design Tokens)

> Token warna didefinisikan sebagai CSS variables di `src/app/globals.css` (Tailwind v4 `@theme` + variable root) dan dipakai konsisten di komponen.

| Token | Hex | Peran Utama | Catatan Penggunaan |
|---|---|---|---|
| `--color-midnight` | `#0A192F` | Latar gelap utama | Hero, Founder Spotlight, Footer |
| `--color-navy-surface` | `#112240` | Permukaan gelap halus | Layer/drawer gelap, panel halus di area gelap |
| `--color-mist` | `#F4F8FB` | Latar terang utama | Tentang PT, Pilar Bisnis, Studi Kasus, Kontak/RFQ |
| `--color-pure-mist` | `#FFFFFF` | Permukaan terang halus | Sheet/modal/permukaan mengambang seperlunya |
| `--color-teal` | `#0EA5A4` | Aksen utama / CTA | Tombol utama, indikator aktif, garis aksen kecil |
| `--color-teal-hover` | `#0D9488` | Hover aksen utama | State hover/focus CTA |
| `--color-sky-glow` | `#38BDF8` | Aksen sekunder / ambient | Highlight halus, gelombang SVG, kanvas kinetik di latar gelap |
| `--color-ice-tint` | `#E0F2FE` | Dekorasi latar terang | Bentuk abstrak transparan sangat lembut |
| `--color-text-dark` | `#0F172A` | Teks utama di latar terang | Heading/body utama pada section terang |
| `--color-text-dark-muted` | `#475569` | Teks sekunder di latar terang | Deskripsi/meta pada section terang |
| `--color-text-light` | `#F1F5F9` | Teks utama di latar gelap | Heading/body utama pada section gelap |
| `--color-text-light-muted` | `#94A3B8` | Teks sekunder di latar gelap | Deskripsi/meta pada section gelap |

### 3.1 Aturan Kontras (WCAG-friendly)
- Teks utama pada latar terang: `#0F172A` di atas `#F4F8FB` / `#FFFFFF`.
- Teks utama pada latar gelap: `#F1F5F9` di atas `#0A192F` / `#112240`.
- Tombol utama menggunakan background `#0EA5A4` dengan teks **gelap** `#0A192F` (bukan putih) untuk kontras yang aman dan tegas.
- Aksen terang (`#38BDF8`, `#2DD4BF` bila dipakai dekoratif) **tidak** dipakai sebagai background teks panjang; jika sebagai badge/label solid, gunakan teks `#0A192F`.
- Focus ring harus terlihat jelas (teal/sky glow dengan offset kontras).

### 3.2 Hairline Divider (Fading)
Gunakan garis tipis memudar (bukan border kotak solid):
```css
.hairline {
  height: 1px;
  background: linear-gradient(to right, transparent, rgba(15,23,42,0.14), transparent);
}
.hairline-on-dark {
  height: 1px;
  background: linear-gradient(to right, transparent, rgba(241,245,249,0.18), transparent);
}
```

---

## 4. Sistem Tipografi

Dikonfigurasi di `src/lib/fonts.ts` menggunakan `next/font/google` dan diekspos sebagai CSS variable di `src/app/layout.tsx`.

| Peran | Font | Weight | Penggunaan |
|---|---|---|---|
| Display / Judul Utama | **Fraunces** | 500, 600, 700 (normal & italic) | H1/H2 hero & heading section, kutipan founder, aksen editorial |
| Body / UI | **Plus Jakarta Sans** | 400, 500, 600, 700 | Body text, navigasi, tombol, form, deskripsi |
| Mono / Label / Angka Metrik | **IBM Plex Mono** | 500, 600 | Label kecil, metadata, nomor metrik, badge teknis |

### 4.1 Aturan Tipografi
- Hindari weight tipis (300/400) untuk label mono agar metadata tetap tajam.
- Heading besar boleh memakai Fraunces italic selektif untuk nuansa editorial (jangan berlebihan).
- Body default `Plus Jakarta Sans` 400/500 dengan line-height nyaman.
- Hierarki jelas: H1 (hero) > H2 (section) > H3 (subsection/card title editorial) > body > meta.

---

## 5. Peta Section, Ritme Gelap–Terang, & Daftar Animasi

### 5.1 Peta Section (Halaman Utama)
1. **Navbar (Floating Pill)** — sticky/floating, blur kaca, anchor + switcher ID/EN.
2. **Hero** — latar gelap, nama PT, positioning, CTA magnetic, scroll cue, ambient canvas.
3. **Wave Divider** (gelap → terang).
4. **Tentang PT** — sejarah/linimasa interaktif, visi-misi-nilai, legalitas ringkas, metrik count-up.
5. **Pilar Bisnis** — 4 pilar interaktif + dekorasi SVG organik yang berubah.
6. **Wave Divider** (terang → gelap).
7. **Founder Spotlight** — layout majalah asimetris, foto pebble-mask, bio/pesan/kredibilitas, tanda tangan SVG.
8. **Wave Divider** (gelap → terang).
9. **Karya Pilihan / Studi Kasus** — baris editorial + drawer detail.
10. **Trust Section** — logo mitra/klien placeholder + testimoni bernama/jabatan.
11. **Kontak & RFQ** — form underline-only + WhatsApp + peta/jam operasional.
12. **Footer** — latar gelap, ringkasan, navigasi, legal/copyright.

### 5.2 Ritme Kontras Gelap–Terang
- Gelap `#0A192F`: Hero
- Terang `#F4F8FB`: Tentang PT & Pilar Bisnis
- Gelap `#0A192F`: Founder Spotlight
- Terang `#F4F8FB`: Karya Pilihan, Trust, Kontak/RFQ
- Gelap `#0A192F`: Footer

Transisi antar kontras menggunakan **WaveDivider SVG organik berlapis** (bukan garis lurus patah).

### 5.3 Daftar Animasi & Interaksi
| Komponen | Efek | Catatan |
|---|---|---|
| `AmbientCanvas.tsx` | Pita sutra/gelombang kinetik interaktif (canvas 60fps) | Nuansa `#38BDF8` & `#0EA5A4` di atas `#0A192F`; pointer-reactive halus |
| `IntroCurtain.tsx` | Tirai pembuka editorial singkat | Hanya saat load awal; durasi singkat; hormati reduced-motion |
| `ScrollProgress.tsx` | Hairline progress di atas halaman | Tipis, elegan, tidak mengganggu |
| `Reveal.tsx` | Fade/translate masuk saat terlihat | IntersectionObserver; sekali tampil; reduced-motion = tampil langsung |
| `MagneticButton.tsx` | Tombol magnetik halus mengikuti pointer | Hanya pointer fine; reduced-motion/non-hover = non-aktif |
| `CountUp.tsx` | Angka metrik naik saat terlihat | Durasi wajar; format angka lokal |
| `SignatureDraw.tsx` | Tanda tangan SVG tergambar saat terlihat | Stroke-dashoffset animation; reduced-motion = langsung tampil |
| `WaveDivider.tsx` | Gelombang SVG organik berlapis | Transisi section gelap-terang |
| `BusinessPillars` (section) | Pilih pilar → update konten + morf SVG organik | Transisi `opacity/transform/path` halus |
| `FounderSpotlight` (section) | Pebble-mask foto bernapas perlahan | `border-radius` animation halus; reduced-motion = statis |
| Navbar | Floating pill kaca + state aktif | Backdrop blur, shadow halus, ring tipis |
| Case study row | Hover editorial + buka sheet | Bukan kartu kotak; hairline row |
| Form RFQ | Underline focus animation | Input underline-only |

### 5.4 Reduced Motion
Semua animasi memeriksa `prefers-reduced-motion: reduce`:
- nonaktifkan animasi terus-menerus/paralaks/magnetic,
- tampilkan state akhir langsung,
- transisi disederhanakan.

---

## 6. Struktur Folder & Tanggung Jawab File

```text
PT BOHLAM DJAYA/
├── PROJECT_PT_BOHLAM_DJAYA.md          # Dokumentasi proyek (file ini)
├── package.json                        # Dependensi & scripts
├── tsconfig.json                       # TypeScript strict
├── next.config.ts                      # Konfigurasi Next.js
├── postcss.config.mjs                  # PostCSS (Tailwind v4)
├── eslint.config.mjs                   # ESLint Next.js
├── public/
│   └── images/
│       ├── brand/                      # Logo/asset brand (placeholder/ganti asli)
│       ├── founder/                    # Foto pendiri (WAJIB ganti dengan foto asli)
│       └── projects/                   # Visual studi kasus/proyek
├── src/
│   ├── app/
│   │   ├── api/rfq/route.ts            # API Route POST RFQ (placeholder handler)
│   │   ├── globals.css                 # Tailwind v4 import + design tokens + utilitas global
│   │   ├── layout.tsx                  # Root layout, font variables, metadata dasar
│   │   ├── not-found.tsx               # Halaman 404 selaras desain
│   │   ├── page.tsx                    # Komposisi halaman utama
│   │   ├── robots.ts                   # Robots metadata route
│   │   └── sitemap.ts                  # Sitemap metadata route
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.tsx              # Footer gelap
│   │   │   ├── LanguageSwitcher.tsx    # Sakelar ID/EN
│   │   │   ├── Navbar.tsx              # Floating pill navbar
│   │   │   ├── ScrollProgress.tsx      # Hairline scroll progress
│   │   │   └── WaveDivider.tsx         # Transisi gelombang SVG
│   │   ├── motion/
│   │   │   ├── AmbientCanvas.tsx       # Kanvas ambient hero
│   │   │   ├── CountUp.tsx             # Animasi angka metrik
│   │   │   ├── IntroCurtain.tsx        # Tirai pembuka
│   │   │   ├── MagneticButton.tsx      # Efek magnetik tombol
│   │   │   ├── Reveal.tsx              # Reveal on scroll
│   │   │   └── SignatureDraw.tsx       # Animasi tanda tangan SVG
│   │   ├── sections/
│   │   │   ├── AboutCompany.tsx        # Tentang PT, legalitas, metrik, linimasa
│   │   │   ├── BusinessPillars.tsx     # 4 pilar interaktif + SVG organik
│   │   │   ├── CaseStudies.tsx         # Daftar studi kasus + drawer detail
│   │   │   ├── ContactRFQ.tsx          # Form RFQ + WA + peta/jam
│   │   │   ├── FounderSpotlight.tsx    # Profil pendiri editorial
│   │   │   ├── Hero.tsx                # Hero utama
│   │   │   ├── ProfilePdfModal.tsx     # Pratinjau profil siap cetak/PDF
│   │   │   └── TrustSection.tsx        # Logo mitra + testimoni
│   │   └── ui/
│   │       ├── Badge.tsx               # Badge/label halus
│   │       ├── Button.tsx              # Tombol (primary/secondary/ghost)
│   │       ├── Input.tsx               # Input underline-only
│   │       ├── Modal.tsx               # Modal generik
│   │       ├── Sheet.tsx               # Slide-over sheet melengkung
│   │       └── Textarea.tsx            # Textarea underline-only
│   ├── data/
│   │   ├── case-studies.ts             # Data studi kasus
│   │   ├── dictionaries/
│   │   │   ├── en.ts                   # Konten bahasa Inggris
│   │   │   └── id.ts                   # Konten bahasa Indonesia
│   │   └── site.ts                     # Konfigurasi situs (URL, kontak, WA, maps)
│   ├── lib/
│   │   ├── fonts.ts                    # Konfigurasi next/font
│   │   ├── metadata.ts                 # Helper metadata/SEO
│   │   └── utils.ts                    # Helper utilitas (cn, format)
│   └── types/
│       └── index.ts                    # Tipe TypeScript bersama
```

### 6.1 Prinsip Arsitektur
- **UI vs Data dipisah:** teks/konten di `src/data/`, komponen fokus rendering.
- **Section-based composition:** `page.tsx` menyusun section secara deklaratif.
- **Reusable primitives:** `ui/` untuk elemen dasar, `motion/` untuk wrapper animasi.
- **Type-safe:** tipe bersama di `src/types/index.ts`.
- **Mudah ganti konten:** mayoritas data bisnis dapat diganti tanpa menyentuh layout.

---

## 7. Daftar Fitur Utama & Spesifikasi API

### 7.1 Fitur Utama
1. **Dwibahasa ID/EN** — switcher di navbar, state bahasa di sisi klien, konten diambil dari dictionary.
2. **Hero Korporat** — nama PT, positioning, CTA magnetic, ambient canvas, scroll progress.
3. **Tentang PT** — profil, linimasa, visi/misi/nilai, legalitas placeholder, metrik count-up.
4. **4 Pilar Bisnis Interaktif** — selector pilar mengubah deskripsi + SVG organik.
5. **Founder Spotlight** — foto pebble-mask placeholder, bio/pesan, kredibilitas, tautan profesional, signature draw.
6. **Studi Kasus + Drawer** — daftar editorial (tanpa kartu kotak) dengan slide-over detail.
7. **Trust Section** — logo mitra/klien placeholder + testimoni bernama & berjabatan.
8. **Pratinjau Profil PDF (Print-Ready)** — modal ringkasan profil PT & pendiri, aksi cetak via `window.print()`.
9. **Kontak & RFQ** — form tervalidasi, status kirim, tombol WhatsApp Business, peta & jam operasional placeholder.
10. **SEO** — metadata OG/Twitter, sitemap, robots, not-found.

### 7.2 Spesifikasi API `/api/rfq` (Placeholder Handler)

**Endpoint:** `POST /api/rfq`  
**File:** `src/app/api/rfq/route.ts`

#### Request Body (JSON)
```json
{
  "name": "string (required)",
  "company": "string (required)",
  "email": "string (required, valid email)",
  "service": "string (required)",
  "timeline": "string (optional)",
  "message": "string (required, min 10 chars)",
  "locale": "id | en (optional)"
}
```

#### Response Sukses (200)
```json
{
  "ok": true,
  "message": "Permintaan penawaran berhasil diterima (placeholder)."
}
```

#### Response Validasi Gagal (400)
```json
{
  "ok": false,
  "message": "Data tidak valid.",
  "errors": { "email": "Email tidak valid." }
}
```

#### Catatan Integrasi Produksi
- Saat ini endpoint adalah **placeholder** (tidak menyimpan ke database / tidak mengirim email).
- Untuk produksi, sambungkan ke salah satu:
  - email service (Resend/SendGrid/Nodemailer),
  - CRM/pipe (HubSpot, Pipedrive),
  - database (Postgres/Supabase) + notifikasi,
  - webhook (Slack/WhatsApp API/Make/Zapier).
- Tambahkan proteksi spam: rate limit, honeypot, captcha (mis. Turnstile) sesuai kebutuhan.

---

## 8. Panduan Penggantian Data Asli & Foto

### 8.1 Data Situs & Kontak
Edit `src/data/site.ts`:
- `siteConfig.url` → domain produksi (contoh `https://www.bohlamdjaya.co.id`)
- `contact.email`, `contact.phone`, `contact.whatsappNumber`
- `contact.address`, `contact.operatingHours`
- `contact.mapEmbedUrl` → embed Google Maps kantor asli
- `socials.linkedin` / tautan profesional lainnya

### 8.2 Teks Dwibahasa
Edit:
- `src/data/dictionaries/id.ts` (Bahasa Indonesia)
- `src/data/dictionaries/en.ts` (English)

Pastikan struktur kunci kedua file tetap sama agar switch bahasa tidak error.

### 8.3 Studi Kasus
Edit `src/data/case-studies.ts`:
- ganti judul, klien (atau anonimisasi), industri, ringkasan, tantangan, solusi, hasil.
- ganti gambar dengan aset asli di `public/images/projects/`.

### 8.4 Foto & Aset Visual
Simpan aset di `public/images/`:
- `public/images/founder/` → **foto pendiri asli** (prioritas utama).  
  Rekomendasi: `founder-portrait.jpg` (rasio 4:5, min 1200px sisi terpanjang, wajah jelas, pencahayaan natural).
- `public/images/projects/` → foto proyek/studi kasus.
- `public/images/brand/` → logo PT BOHLAM DJAYA (SVG/PNG transparan), favicon/OG image jika ada.

Jika belum ada foto asli, komponen menggunakan **placeholder visual elegan** (bukan foto stok lampu/bohlam). Ganti placeholder dengan mengubah path di data/komponen terkait.

### 8.5 WhatsApp & Peta
- Nomor WhatsApp: format internasional tanpa `+`/spasi untuk link `wa.me` (contoh `6281234567890`) di `src/data/site.ts`.
- Peta: ganti `mapEmbedUrl` dengan URL embed Google Maps lokasi kantor.

### 8.6 SEO & Domain
- Set `NEXT_PUBLIC_SITE_URL` (env) atau update `siteConfig.url`.
- Ganti OG image di `public/images/brand/og-image.jpg` (1200x630) dan update referensi metadata.

---

## 9. Checklist Kesiapan Rilis

### 9.1 Konten & Brand
- [ ] Ganti semua placeholder teks (profil PT, visi/misi, legalitas, alamat, jam operasional).
- [ ] Ganti foto pendiri asli di `public/images/founder/`.
- [ ] Ganti studi kasus dengan data nyata/terverifikasi.
- [ ] Ganti logo mitra/testimoni dengan yang sudah mendapat izin.
- [ ] Verifikasi nomor WhatsApp, email, dan alamat.

### 9.2 Teknis & Kualitas
- [ ] `npm run typecheck` lulus (TypeScript strict, tanpa error).
- [ ] `npm run lint` lulus.
- [ ] `npm run build` lulus.
- [ ] Cek responsif: mobile (360px), tablet, desktop lebar.
- [ ] Cek aksesibilitas dasar: kontras, focus state, label form, alt text, keyboard nav.
- [ ] Cek `prefers-reduced-motion`.
- [ ] Cek 404 page.

### 9.3 SEO & Integrasi
- [ ] Set domain produksi (`siteConfig.url` / env `NEXT_PUBLIC_SITE_URL`).
- [ ] Verifikasi `sitemap.xml` dan `robots.txt`.
- [ ] Verifikasi Open Graph / Twitter Card preview.
- [ ] Hubungkan `/api/rfq` ke email/CRM/database + anti-spam.
- [ ] Uji kirim form RFQ end-to-end.
- [ ] Pasang analytics (opsional, mis. GA4/Plausible) sesuai kebutuhan.

### 9.4 Deployment
- [ ] Deploy ke Vercel / platform Node-compatible.
- [ ] Pasang domain & HTTPS.
- [ ] Aktifkan monitoring/error tracking (opsional: Sentry).
- [ ] Backup & kepemilikan repo/env terdokumentasi.

---

## 10. Catatan Pengembangan

- Proyek ini menggunakan **Tailwind CSS v4** (CSS-first config via `@theme` di `globals.css`).
- Jangan menambah dependency berat tanpa kebutuhan jelas.
- Untuk animasi kompleks, prioritaskan CSS + IntersectionObserver; canvas hanya untuk ambient hero.
- Semua copy UI harus lewat dictionary (`id/en`) agar konsistensi dwibahasa terjaga.

**Pemilik dokumen:** Tim Pengembang PT BOHLAM DJAYA  
**Terakhir diperbarui:** 2026-12-23
