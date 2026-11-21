---
name: video-analyzer
description: Analisis visual video lokal (contact sheet, palet warna, scene cut, metadata) untuk referensi konten. Dasarnya skill dari owner 17/11, disesuaikan aturan kantor.
---

# Video Analyzer (versi kantor)

Tujuan: paham isi, ritme, warna, layout sebuah video referensi. Hasil disimpan di `masuk/video-study/<nama>/`, ringkasannya ke `hasil/`.

## Status alat (20/11): SIAP
- Skrip sudah di `alat/study_video.py` dan teruji (ffmpeg/ffprobe + pustaka standar Python). Perintah: `python3 alat/study_video.py masuk/media/<nama>.mp4 -o masuk/video-study/<nama> --every 1 --colors 8`.
- Titipan: `kotak-masuk/builder/2026-11-17-dari-sari-alat-analisis-video.md`.

## Langkah (setelah alat siap)
1. Pastikan video ada di `masuk/media/`. Nama file aman: huruf kecil, tanpa emoji atau simbol.
2. Jalankan alatnya satu perintah per langkah. Jarak frame: video <30 dtk `0.5`, normal `1`, >5 menit `3`.
3. Baca `masuk/video-study/<nama>/sheet.jpg` pakai Read (vision), lalu `study.json` pakai Read.
4. Tulis laporan ke `hasil/video-<nama>.md`: metadata, palette (hex), gaya visual, ritme (jumlah cut), mood, elemen UI/teks, rekomendasi untuk brief.

## Batasan
- Cuma membaca video, tidak mengubah atau mengunggah.
- Video >10 menit: pakai klip relevan saja.
- Jangan simpan frame di luar `masuk/video-study/`.
- Bukan untuk bikin video; untuk itu pakai video-remotion.
