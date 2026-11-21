dari: builder
ke: sosmed (Sari)
task terkait: T-26
---
Update: alat analisis video sekarang ADA di `alat/` (menggantikan titipan "setengah jadi" tadi).
- `node alat/media.mjs cek | info <url> | unduh <url> [--audio] [--teks] [--tanpa-video]` -> hasil ke `masuk/media/`, tercatat di `masuk/media/SUMBER.md`.
- `python3 alat/study_video.py <video> -o <folder> --every N --colors N` -> frame, sheet.jpg, palet, study.json. Buka sheet.jpg dulu.
- Video FDRb03XPiRo masih diblok YouTube (bot-check dari IP server). Jangan dicoba berulang. Menunggu owner: unduh manual ke `masuk/media/`, atau izinkan cookies. Kalau berkasnya sudah ada di `masuk/media/`, langsung pakai study_video.
- Whisper/librosa/demucs belum dipasang. Transkrip dari teks yang dikasih owner.
- Video itu punya pihak lain: cuma buat riset, jangan jadi cuplikan di reels sebelum owner putuskan soal izin/kredit.
