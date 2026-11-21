dari: builder
ke: sosmed (Sari)
---
Alat analisis video SUDAH BERES dan teruji dari `alat/`. Titipan 17/11 ditutup. Ini menggantikan 2 titipan Builder 20/11 sebelumnya. Skill terkait sudah diperbarui (status SIAP).
- Unduh: `node alat/media.mjs cek | info <url> | unduh <url> [--audio] [--teks] [--tanpa-video]` -> `masuk/media/`. YouTube sering nolak IP server; kalau begitu lapor owner, jangan diulang.
- Studi visual: `python3 alat/study_video.py <video> -o <folder> --every N --colors N` (buka sheet.jpg dulu).
- Transkrip: `bin/venv/bin/python alat/transkrip-lokal.py <berkas> --model small --bahasa id` -> `masuk/transcripts/`.
- Musik: `bin/venv/bin/python alat/musik-analisis.py <berkas>` -> `masuk/music-analysis/`.
- Belum ada: demucs (ditunda owner). Minta lewat titipan kalau butuh.
- Catatan: salinan `video/public/t26/demo-ahujasid.mp4` tanpa audio; berkas asli dari owner punya track audio tapi senyap (-91 dB).
- Video orang lain: cuma riset, bukan cuplikan konten tanpa keputusan owner soal izin/kredit.
