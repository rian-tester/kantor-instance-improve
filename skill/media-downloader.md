---
name: media-downloader
description: Download video/gambar/audio dari URL YouTube, Instagram, TikTok, X, dll lewat yt-dlp ke masuk/media/. Dasarnya skill dari owner 17/11, disesuaikan aturan kantor.
---

# Media Downloader (versi kantor)

## Status alat (28/11)
Dua alat, pilih sesuai bahannya:
- **Foto, gambar, dan klip berlisensi terbuka** (Wikimedia Commons, Openverse, Internet Archive, GitHub): `node alat/ambil-gambar.mjs cari <kata> [--sumber commons|openverse|arsip] [--video]`, lalu `node alat/ambil-gambar.mjs ambil <url>`. Hasil di `masuk/media/`, lisensi dan baris kredit otomatis di `SUMBER.md`. Ini jalur UTAMA untuk foto tokoh dan b-roll. Jangan pakai curl atau wget (selalu nanya izin).
- **Video dari YouTube, Instagram, TikTok, X**: `node alat/media.mjs cek|info <url>|unduh <url> [--audio] [--teks] [--tanpa-video]` (yt-dlp, hasil ke `masuk/media/`).
- Cek jalur dari mesin ini: `node alat/uji-unduh.mjs` (sekali saja, jangan diulang).

## Urutan untuk video
1. `node alat/media.mjs info <url>`. Berhasil: lanjut `unduh`. Perkirakan ukuran dulu, kabari owner kalau besar.
2. Kalau pesannya "YouTube nganggap server ini bot": **berhenti, jangan coba ulang** (tiap coba memperburuk). IP server dianggap bot, bukan salah URL.
3. Cari sumber lain dulu: footage yang sama sering ada di GitHub (demo repo), Internet Archive, atau Wikimedia (`ambil-gambar.mjs cari ... --video`). Rekaman layar dari repo atau gambar sendiri jadi cadangan.
4. Kalau butuh video YouTube itu juga, tulis di "Keputusan kamu" tiga pilihan untuk owner: (a) owner menyalakan terowongan dari PC rumah (setelan/unduh.json `proxy`), (b) owner mengizinkan cookies akunnya (`pakai_cookies`), (c) owner mengunduh manual lalu membagikan lewat Drive ke `node alat/drive.mjs unduh <tautan>`.
5. Setelah berkas masuk: verifikasi nama, ukuran, jalur. Catat kredit (kanal dan judul) di tabel "Kebutuhan aset".

## Aturan kantor
- Pemakaian di konten: video orang lain cuma untuk referensi atau klip pendek dengan atribusi jelas (kanal + judul tampil di layar). Jangan distribusi ulang konten berhak cipta. Rekaman game dan film punya risiko klaim hak cipta: tanyakan owner sebelum dipakai di reels terbit.
- Lisensi gambar: baca baris peringatan dari alat. CC BY-SA berarti hasil desainnya ikut BY-SA; NonCommercial dilarang untuk konten bisnis; NoDerivatives berarti jangan diubah (duotone, crop berat).
- Foto tokoh dan pejabat: pakai apa adanya dengan kredit; jangan dimiringkan atau dijadikan seolah mendukung brand.
- Cookies owner dan alamat proxy tidak pernah dicetak atau ditulis ke berkas lain.
- Rate-limit: tunggu, jangan loop otomatis. Host selain daftar izin ditolak alat; jangan cari jalan lain, minta owner.
- Link produk tetap pakai `node alat/produk.mjs baca <link>`, bukan skill ini.
