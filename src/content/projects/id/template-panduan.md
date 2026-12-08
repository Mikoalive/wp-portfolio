---
title: 'Template & panduan 7 fase'
summary: 'Fondasi proyek Astro yang dipakai ulang, lengkap dengan panduan kerja berisi 46 langkah.'
role: 'Perancangan sistem'
year: '2026'
stack: ['Astro', 'Tailwind CSS', 'TypeScript', 'Zod']
order: 2
featured: true
links: []
---

## Masalah

Setiap proyek baru cenderung mengulang keputusan yang sama: struktur folder, token warna, akses WordPress, penanganan error, dan urutan pekerjaan. Tanpa catatan, kualitasnya bergantung pada ingatan.

## Pendekatan

Daripada menulis dokumen terpisah yang mudah terlupa, panduan disimpan di dalam proyek sebagai data. Satu berkas JSON menjadi sumber untuk dua hal: README yang bisa dibaca manusia, dan tampilan langkah di dashboard yang bisa diklik.

Template menyediakan fondasi yang tidak perlu diputuskan ulang: Astro dengan output statis, Tailwind untuk gaya, Zod untuk memvalidasi respons WordPress, dan satu gerbang API di `src/lib/wp.ts`.

## Yang dibangun

- Template proyek dengan tema gelap, token warna terpusat, dan halaman inti.
- `PANDUAN/panduan.json` berisi 7 fase dan 46 langkah, masing-masing dengan tujuan, perkiraan waktu, kriteria selesai, perintah, dan jebakan.
- Generator README dari JSON, sehingga dokumen dan dashboard tidak pernah berbeda.
- Penyimpanan progres per proyek di `PANDUAN/progress.json`.

## Hasil

Template lolos `astro check` tanpa error dan menghasilkan empat halaman statis dalam sekitar dua detik. Berkas CSS hasil build sekitar 12,5 KB.

Yang paling berguna bukan templatenya, tetapi efek sampingnya: karena langkah Panduan punya nama aksi, dashboard bisa menampilkan tombol Build atau Cek WordPress tepat di langkah yang membutuhkannya.

## Catatan

Panduan sengaja tidak mengunci teknologi. Proyek dengan kebutuhan WooCommerce diarahkan ke WordPress klasik, bukan dipaksa menjadi situs statis.
