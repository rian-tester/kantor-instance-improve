---
name: video-deep-analyzer
description: Analisis video menyeluruh (visual, dialog, musik latar) jadi satu laporan referensi brief konten. Gabungan video-analyzer, Demucs, whisper-transcriber, music-analyzer. Dasarnya skill dari owner 17/11, disesuaikan aturan kantor.
---

# Video Deep Analyzer (versi kantor)

## Status alat (20/11): SEBAGIAN SIAP
Sudah ada: yt-dlp (`alat/media.mjs`), `alat/study_video.py`, faster-whisper (`alat/transkrip-lokal.py`), librosa (`alat/musik-analisis.py`). Belum ada: `demucs` (pemisah vokal/instrumen, ditunda owner; minta Builder kalau butuh). Lihat skill `video-analyzer`, `whisper-transcriber`, `music-analyzer`, `media-downloader`. Demucs unduh model ±83 MB dan lambat (video 2 menit ±5–15 menit di CPU): kabari owner sebelum mulai.

## Alur
1. Video ada di `masuk/media/` (lewat media-downloader).
2. Visual: video-analyzer ke `masuk/deep-analysis/<nama>/visual/`.
3. Demucs `--two-stems=vocals` memisah `vocals.wav` dan `no_vocals.wav` (paralel dengan langkah 2).
4. Dialog: whisper-transcriber pada `vocals.wav`, simpan `transcript.txt` dan `transcript.json`.
5. Musik: music-analyzer pada `no_vocals.wav`, simpan `music.json`.
6. Gabung ke `masuk/deep-analysis/<nama>/<nama>-report.md` dan salin ringkasannya ke `hasil/`: Visual (dimensi, durasi, cut, palette, gaya), Dialog (topik, kutipan kunci), Musik (BPM, key estimasi, energi, mood), lalu "Ringkasan untuk brief" 2–3 kalimat.

## Batasan
- Demucs tidak sempurna (vokal ber-reverb bisa bocor). Tanpa musik/dialog: tulis "tidak terdeteksi".
- WAV Demucs besar (±100 MB per 2 menit): hapus setelah analisis perlu izin owner (pagar hapus berkas).
- Jangan pakai untuk konten berhak cipta yang mau dijiplak atau data sensitif.
