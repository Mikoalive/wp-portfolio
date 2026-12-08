---
title: 'Web Studio'
summary: 'Dashboard lokal untuk membuat, membangun, dan memeriksa proyek website dari satu tempat.'
role: 'Perancangan & pengembangan'
year: '2026'
stack: ['Node.js', 'Hono', 'Astro', 'WordPress REST']
order: 1
featured: true
links: []
---

## Masalah

Membuka proyek website baru selalu berarti mengulang urutan yang sama: menyalin template, memasang dependensi, menjalankan build, mengecek koneksi WordPress, lalu membuka terminal lagi untuk menjalankan dev server. Setiap langkah mudah, tetapi berpindah-pindah alat membuat kesalahan kecil sulit dilacak.

## Pendekatan

Saya membuat satu dashboard lokal yang membungkus perintah yang sudah ada — bukan menggantikannya. Dashboard ini tidak memiliki logika build sendiri; ia memanggil `npm`, `git`, dan REST API WordPress, lalu menampilkan hasilnya.

Prinsipnya: satu tempat untuk melihat status, satu tempat untuk menjalankan aksi, dan tidak ada kredensial yang ditulis ke file proyek.

## Yang dibangun

- Pembuatan proyek baru dari template, termasuk penyalinan selektif dan pembuatan `.env`.
- Build dengan log streaming lewat Server-Sent Events, sehingga proses panjang tidak terasa seperti terminal yang membeku.
- Pemeriksaan WordPress read-only: status HTTP, nama situs, jumlah tulisan, dan waktu respons.
- Kontrol dev server: jalankan, hentikan, dan deteksi port otomatis.
- Tombol aksi per langkah panduan, plus penyimpanan progres di dalam proyek.

## Hasil

Build situs contoh selesai dalam hitungan detik dan statusnya langsung terlihat di dashboard. Pemeriksaan WordPress pada situs uji mengembalikan HTTP 200 dengan 1.126 tulisan dalam 1,8 detik.

Pengujian keamanan dasar juga dilakukan: permintaan dengan `Host` palsu ditolak 403, dan proyek yang tidak dikenal menghasilkan 404.

## Catatan

Web Studio berjalan hanya di `127.0.0.1` dan tidak dirancang untuk diekspos ke internet. Application Password WordPress disimpan sebagai environment variable mesin, bukan di dalam repositori.
