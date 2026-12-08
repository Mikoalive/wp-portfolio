---
title: 'Portofolio dua bahasa'
summary: 'Situs yang sedang Anda baca: portofolio jasa dengan konten Markdown, dua bahasa, dan deploy statis.'
role: 'Perancangan & pengembangan'
year: '2026'
stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'Cloudflare Pages']
order: 3
featured: true
links:
  - label: 'Repositori'
    href: 'https://github.com/Mikoalive/wp-portfolio'
---

## Masalah

Portofolio jasa harus meyakinkan dua pembaca yang berbeda: calon klien lokal yang ingin tahu harga dan proses, serta pembaca internasional yang menilai cara kerja. Satu halaman galeri tidak cukup untuk keduanya.

## Pendekatan

Bahasa Indonesia menjadi bawaan di `/`, versi Inggris di `/en/`. Setiap halaman punya pasangan yang jelas, lengkap dengan `hreflang` agar mesin pencari tidak menganggapnya duplikat.

Konten karya disimpan sebagai Markdown per bahasa, sementara teks antarmuka dan daftar layanan disimpan sebagai data TypeScript. Halaman dibangun dari komponen yang sama, sehingga perbaikan desain tidak perlu dilakukan dua kali.

## Yang dibangun

- 16 halaman: beranda, layanan, karya, detail karya, tentang, dan kontak dalam dua bahasa.
- Struktur konten dengan validasi Zod dan pemisahan koleksi per bahasa.
- Tema gelap dengan token warna terpusat dan kontras teks di atas 4,5:1.
- Sitemap dua bahasa, canonical, Open Graph, dan structured data.
- Tanpa framework JavaScript di sisi klien; seluruh halaman dirender menjadi HTML statis.

## Hasil

Situs dibangun dalam hitungan detik dan dapat di-hosting tanpa server. Karena tidak ada database atau PHP, biaya operasionalnya hanya domain.

## Catatan

Bagian tersulit bukan kodenya, melainkan menjaga dua versi teks tetap setara. Karena itu setiap halaman menggunakan komponen yang sama dan hanya teksnya yang berbeda.
