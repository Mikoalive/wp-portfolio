# Andromedia Digital — portofolio jasa website

Situs dua bahasa (Indonesia/Inggris) untuk menawarkan jasa pembuatan website.
Dibangun dengan Astro, Tailwind CSS, dan konten Markdown. Hasil build berupa
HTML statis tanpa framework JavaScript di sisi klien.

## Mulai

```powershell
npm install
npm run dev      # http://localhost:4321
npm run build    # hasil di dist/
npm run preview  # cek hasil build
npm run check    # TypeScript + Astro
```

## Struktur

```
src/
├─ components/        kartu layanan, kartu karya, CTA, JSON-LD
│  └─ pages/          isi tiap halaman (dipakai dua bahasa)
├─ content/projects/  studi kasus Markdown
│  ├─ id/             versi Indonesia
│  └─ en/             versi Inggris
├─ data/services.ts   daftar layanan (ID + EN)
├─ layouts/Base.astro header, footer, SEO, hreflang, tombol bahasa
├─ lib/
│  ├─ copy.ts         seluruh teks antarmuka
│  ├─ i18n.ts         peta URL dan helper bahasa
│  ├─ projects.ts     pembacaan koleksi karya
│  └─ site.ts         identitas, kontak, dan tautan sosial
├─ pages/             rute Indonesia di akar, Inggris di /en/
└─ styles/            token warna dan gaya global
```

## Menambah karya

Buat dua berkas dengan nama yang sama, satu per bahasa:

```
src/content/projects/id/nama-proyek.md
src/content/projects/en/nama-proyek.md
```

Nama berkas menjadi slug URL: `/karya/nama-proyek/` dan
`/en/work/nama-proyek/`. Keduanya wajib ada agar tombol bahasa dan `hreflang`
tetap benar. Isi frontmatter mengikuti skema di `src/content.config.ts`:

```yaml
title: 'Nama proyek'
summary: 'Satu kalimat tentang proyek.'
role: 'Peran Anda'
year: '2026'
stack: ['Astro', 'Tailwind CSS']
order: 4
featured: false
links:
  - label: 'Situs'
    href: 'https://contoh.com'
draft: false
```

## Mengubah teks

- Teks antarmuka dan seluruh isi halaman: `src/lib/copy.ts`.
- Layanan beserta estimasi waktu: `src/data/services.ts`.
- Nama, email, WhatsApp, GitHub, LinkedIn: `src/lib/site.ts`.

## Rute

| Indonesia | Inggris |
|---|---|
| `/` | `/en/` |
| `/layanan/` | `/en/services/` |
| `/karya/` | `/en/work/` |
| `/karya/[slug]/` | `/en/work/[slug]/` |
| `/tentang/` | `/en/about/` |
| `/kontak/` | `/en/contact/` |

## Deploy (Cloudflare Pages)

1. Hubungkan repositori GitHub ke Cloudflare Pages.
2. Build command: `npm run build`. Output directory: `dist`.
3. Isi environment variable `SITE_URL` dengan domain final
   (contoh `https://wp-portfolio.pages.dev`). Nilai ini dipakai untuk canonical,
   sitemap, dan `hreflang`.
4. Opsional: `SITE_NAME` untuk mengganti nama situs tanpa mengubah kode.

Tanpa `SITE_URL`, build memakai `CF_PAGES_URL` saat berjalan di Cloudflare,
lalu jatuh ke `https://wp-portfolio.pages.dev`.

## Sebelum dipublikasikan

- Isi `whatsapp` di `src/lib/site.ts` (format `62xxx`). Tombol CTA memakai
  nomor ini. `email` boleh dikosongkan agar baris email disembunyikan.
- Periksa kembali teks di `src/lib/copy.ts` dan studi kasus di
  `src/content/projects/`.
- Jalankan `npm run check` dan `npm run build`.
