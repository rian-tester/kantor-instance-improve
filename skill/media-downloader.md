---
name: media-downloader
description: Download video/gambar/audio dari URL YouTube, Instagram, TikTok, X, dll lewat yt-dlp ke masuk/media/. Dasarnya skill dari owner 17/11, disesuaikan aturan kantor.
---

# Media Downloader (versi kantor)

## Status alat (20/11): SIAP
Pakai `node alat/media.mjs cek`, `node alat/media.mjs info <url>`, `node alat/media.mjs unduh <url> [--audio] [--teks] [--tanpa-video]` (yt-dlp ada di `bin/yt-dlp`, hasil ke `masuk/media/`, tercatat di `SUMBER.md`). Tanpa cookies. Catatan: YouTube sering menolak IP server ("Sign in to confirm you're not a bot"). Kalau begitu, jangan diulang: lapor owner, minta berkasnya diunduh manual ke `masuk/media/`.

## Langkah (setelah alat siap)
1. Cek `yt-dlp --version`. Gagal = berhenti, lapor ke owner.
2. Info dulu tanpa download (judul, durasi, uploader) dan tampilkan ke owner. File besar: kabari estimasi sebelum mulai.
3. Unduh ke `masuk/media/` (default). Format video mp4 terbaik; thumbnail saja `--write-thumbnail --skip-download`; audio saja `-x --audio-format mp3`.
4. Verifikasi: nama, ukuran, jalur file. Catat sumber URL dan lisensi/atribusi di `masuk/media/SUMBER.md`.

## Aturan kantor
- Pemakaian di konten: video orang lain cuma untuk referensi atau klip pendek dengan atribusi jelas. Jangan distribusi ulang konten berhak cipta.
- Konten privat/login: butuh cookies browser, tanya owner dulu. Jangan simpan cookies atau kredensial ke berkas.
- Rate-limit: tunggu, jangan loop otomatis.
- Link produk tetap pakai `node alat/produk.mjs baca <link>`, bukan skill ini.
