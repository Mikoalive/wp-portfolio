# Panduan Membangun Website

Satu fase = satu tujuan. Kerjakan berurutan, centang di dashboard, jangan lompat.

> File ini dihasilkan dari `panduan.json`. Jangan diedit manual:
> ubah JSON-nya lalu jalankan `npm run panduan`.

## Daftar fase

| Fase | Judul | Selesai bila |
| --- | --- | --- |
| 0 | Audit | Jalur dipilih dan alasannya tertulis di README proyek. |
| 1 | Fondasi | npm run build sukses, dev server jalan, dan commit pertama ada. |
| 2 | Integrasi | Build menghasilkan halaman berisi artikel nyata dari WordPress. |
| 3 | Halaman | Home, Blog, Post, halaman statis, dan 404 semuanya tampil benar di 360/768/1280 px. |
| 4 | SEO & Performa | Lighthouse 95+ untuk Performance, Accessibility, SEO, dan Best Practices. |
| 5 | Deploy | Domain aktif dengan HTTPS, dan publish di WordPress memicu rebuild. |
| 6 | Operasional | Backup terjadwal, monitoring aktif, dan runbook tertulis. |

---

## Fase 0 — Audit

**Tujuan:** Memastikan kamu tahu situs ini untuk siapa dan apakah benar butuh WordPress, sebelum menyentuh kode.

**Perkiraan waktu:** 30–60 menit

**Selesai bila:** Jalur dipilih dan alasannya tertulis di README proyek.

### Langkah

- [ ] 0.1 Tulis tujuan situs dalam satu kalimat: siapa, apa, kenapa.
- [ ] 0.2 Tentukan jenisnya: statis (blog, profil, landing) atau dinamis (login, keranjang, form kompleks).
- [ ] 0.3 Kalau sudah punya WordPress, cek REST API-nya harus membalas HTTP 200.  `[check-wp]`
- [ ] 0.4 Catat inventaris konten: jumlah post, jumlah halaman, kategori utama.
- [ ] 0.5 Kumpulkan 2–3 referensi desain, dan tulis apa yang disukai dari masing-masing.
- [ ] 0.6 Putuskan jalur: headless WP + Astro, Astro + Markdown, atau tema WP klasik. Tulis alasannya di README proyek.

### Perintah

**Cek REST API WordPress**

```powershell
curl.exe -s -o NUL -w "%{http_code}" "https://domain-kamu.com/wp-json/wp/v2/posts?per_page=1"
```

### Jebakan

- Mulai desain sebelum struktur konten jelas. Hampir selalu berakhir bongkar ulang.
- Memilih headless padahal butuh WooCommerce. Keranjang dan pembayaran butuh PHP, bukan HTML statis.

---

## Fase 1 — Fondasi

**Tujuan:** Proyek bisa di-build dan dijalankan di komputermu sendiri, tanpa menyentuh desain dulu.

**Perkiraan waktu:** 30–45 menit

**Selesai bila:** npm run build sukses, dev server jalan, dan commit pertama ada.

### Langkah

- [ ] 1.1 Pastikan folder proyek sudah dibuat dari template (bukan scaffold dari nol).
- [ ] 1.2 Pasang dependensi.  `[install]`
- [ ] 1.3 Build pertama HARUS sukses sebelum kamu mengubah apa pun.  `[build]`
- [ ] 1.4 Ubah nama dan deskripsi situs di src/lib/site.ts.
- [ ] 1.5 Sesuaikan warna dan font di src/styles/tokens.css bila perlu. Tema bawaan sudah gelap; jaga maksimal 8 token.
- [ ] 1.6 Inisialisasi git dan buat commit pertama.  `[git-init]`
- [ ] 1.7 Jalankan dev server dan buka http://localhost:4321 untuk memastikan halaman tampil.  `[dev-start]`

### Perintah

**Build produksi**

```powershell
npm run build
```

**Pemeriksaan TypeScript**

```powershell
npx astro check
```

### Jebakan

- Mengubah desain sebelum build pertama sukses. Kalau build sudah gagal sejak awal, kamu tidak tahu apa yang merusaknya.
- Menambah dependensi untuk hal yang sudah disediakan Astro atau Tailwind.

---

## Fase 2 — Integrasi

**Tujuan:** Konten dari WordPress masuk ke HTML hasil build, tanpa kredensial bocor ke browser.

**Perkiraan waktu:** 45–90 menit

**Selesai bila:** Build menghasilkan halaman berisi artikel nyata dari WordPress.

### Langkah

- [ ] 2.1 Isi WP_URL dan WP_USER di file .env proyek ini.
- [ ] 2.2 Buat Application Password di wp-admin (Users > Profile) lalu simpan sebagai environment mesin, bukan file.
- [ ] 2.3 Cek koneksi WordPress dari dashboard.  `[check-wp]`
- [ ] 2.4 Build ulang dan pastikan artikel WordPress muncul (bukan halaman kosong).  `[build]`
- [ ] 2.5 Buka dist/index.html dan cek satu artikel benar-benar ada isinya.
- [ ] 2.6 Biarkan WP_ALLOW_EMPTY kosong. Build harus gagal keras kalau WordPress tidak bisa dihubungi.

### Perintah

**Set Application Password (jalankan sekali, lalu buka terminal baru)**

```powershell
setx WP_APP_PASSWORD "xxxx xxxx xxxx xxxx"
```

**Cek koneksi dengan kredensial**

```powershell
curl.exe -s -u "user:app-password" "https://domain-kamu.com/wp-json/wp/v2/users/me"
```

### Jebakan

- Hosting membuang header Authorization. Gejalanya: endpoint publik jalan, endpoint privat 401.
- Permalink masih Plain. REST API butuh permalink Post name agar slug bekerja.

---

## Fase 3 — Halaman

**Tujuan:** Semua halaman inti jadi, rapi di ponsel, dan bisa dipakai tanpa mouse.

**Perkiraan waktu:** 2–6 jam

**Selesai bila:** Home, Blog, Post, halaman statis, dan 404 semuanya tampil benar di 360/768/1280 px.

### Langkah

- [ ] 3.1 Jalankan dev server supaya perubahan langsung terlihat.  `[dev-start]`
- [ ] 3.2 Rapikan Home: satu pesan utama yang jelas, satu ajakan bertindak.
- [ ] 3.3 Rapikan halaman Blog: daftar tulisan dengan tanggal dan ringkasan.
- [ ] 3.4 Rapikan halaman Post: judul, tanggal, isi, dan navigasi ke tulisan lain.
- [ ] 3.5 Isi minimal satu halaman statis (Tentang atau Kontak).
- [ ] 3.6 Pastikan halaman 404 tampil rapi dan punya jalan kembali ke beranda.
- [ ] 3.7 Uji di 360 px, 768 px, dan 1280 px. Cek navigasi keyboard (Tab, Enter, Esc).
- [ ] 3.8 Hentikan dev server kalau sudah selesai.  `[dev-stop]`

### Jebakan

- Mendesain desktop lebih dulu, lalu menambal versi ponsel. Selalu mulai dari 360 px.
- Menambah halaman yang tidak diminta. Setiap halaman harus punya alasan.

---

## Fase 4 — SEO & Performa

**Tujuan:** Google bisa membaca situs dengan benar dan halaman terasa cepat.

**Perkiraan waktu:** 1–2 jam

**Selesai bila:** Lighthouse 95+ untuk Performance, Accessibility, SEO, dan Best Practices.

### Langkah

- [ ] 4.1 Pastikan setiap halaman punya title dan description unik.
- [ ] 4.2 Cek canonical, Open Graph, dan Twitter card ada di HTML sumber.
- [ ] 4.3 Verifikasi /sitemap.xml dan /robots.txt bisa dibuka setelah build.  `[build]`
- [ ] 4.4 Tambahkan structured data (Article, BreadcrumbList) di halaman yang relevan.
- [ ] 4.5 Semua gambar punya alt, width, height, dan loading lazy.
- [ ] 4.6 Jalankan Lighthouse pada hasil build, capai skor 95+ di keempat kategori.

### Perintah

**Build lalu jalankan preview**

```powershell
npm run build; npm run preview
```

**Cek ukuran hasil build**

```powershell
Get-ChildItem dist -Recurse | Measure-Object Length -Sum
```

### Jebakan

- Menunda SEO sampai akhir. Judul dan canonical paling murah dikerjakan saat halaman masih baru.
- Mengoptimasi skor Lighthouse dengan trik, bukan memperbaiki penyebabnya (gambar kebesaran, font berlebihan).

---

## Fase 5 — Deploy

**Tujuan:** Situs bisa dibuka publik lewat domain sendiri, dan terupdate saat konten baru terbit.

**Perkiraan waktu:** 1–3 jam

**Selesai bila:** Domain aktif dengan HTTPS, dan publish di WordPress memicu rebuild.

### Langkah

- [ ] 5.1 Pastikan git terpasang, lalu buat repo GitHub dan hubungkan sebagai remote origin.
- [ ] 5.2 Hubungkan repo ke Cloudflare Pages: build command npm run build, output dist. Biarkan .nvmrc menentukan Node 22.
- [ ] 5.3 Isi environment variables di dashboard Cloudflare, bukan di repo.
- [ ] 5.4 Aktifkan domain, HTTPS, dan redirect www ke domain utama.
- [ ] 5.5 Siapkan redirect 301 dari semua URL WordPress lama ke URL baru.
- [ ] 5.6 Pasang webhook WordPress agar publish memicu rebuild otomatis.
- [ ] 5.7 Commit dan push perubahan terakhir ke GitHub.  `[push]`

### Perintah

**Pasang git (jalankan sekali)**

```powershell
winget install --id Git.Git -e --source winget
```

**Tambah remote**

```powershell
git remote add origin https://github.com/username/nama-repo.git
```

**Push pertama**

```powershell
git push -u origin main
```

### Jebakan

- Lupa redirect 301. Semua peringkat SEO lama hilang saat pindah domain.
- Menyimpan kredensial di repo. Pakai environment variables di dashboard hosting.

---

## Fase 6 — Operasional

**Tujuan:** Situs tetap aman dan bisa dipulihkan setelah kamu tutup laptop.

**Perkiraan waktu:** 1–2 jam, lalu berkala

**Selesai bila:** Backup terjadwal, monitoring aktif, dan runbook tertulis.

### Langkah

- [ ] 6.1 Siapkan backup WordPress: plugin backup plus ekspor XML berkala ke lokal.
- [ ] 6.2 Pasang uptime monitoring gratis dan kirim notifikasi ke email.
- [ ] 6.3 Pasang analytics ringan (Cloudflare Analytics atau Plausible).
- [ ] 6.4 Jadwalkan update WordPress, tema, dan plugin. Selalu backup dan uji di staging dulu.
- [ ] 6.5 Tulis runbook: cara rollback, cara ganti domain, di mana kredensial disimpan.
- [ ] 6.6 Tinjau panduan ini setiap tiga bulan dan perbarui bila ada yang berubah.

### Jebakan

- Auto-update di produksi tanpa backup. Satu plugin bermasalah bisa mematikan situs.
- Tidak ada catatan kredensial. Saat butuh panik, semuanya harus dicari ulang.
