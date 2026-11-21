---
name: whisper-transcriber
description: Transkripsi audio/video ke teks (Whisper lokal, gratis, bahasa Indonesia) dengan versi timestamp per segmen. Dasarnya skill dari owner 17/11, disesuaikan aturan kantor.
---

# Whisper Transcriber (versi kantor)

## Status alat (20/11): SIAP
Pakai faster-whisper (CPU, model `small` sudah terunduh): `bin/venv/bin/python alat/transkrip-lokal.py <berkas> --model small --bahasa id`. Hasil ke `masuk/transcripts/<nama>.txt` dan `.json` (dengan waktu per kalimat). Berkas senyap menghasilkan 0 kalimat; cek dulu ada suaranya.

Catatan: untuk suara hasil fal sudah ada `node alat/fal.mjs transkrip` (itu lewat fal, berbayar). Whisper lokal ini untuk video referensi dari luar.

## Langkah (setelah alat siap)
1. Model default `small` (cukup untuk bahasa Indonesia). Kabari owner kalau harus unduh model.
2. Bahasa campur Indonesia–Inggris: jangan paksa bahasa, atau pakai `medium`.
3. Baca `.txt` pakai Read. Lapor: jumlah segmen, durasi, 5 baris awal, jalur berkas.
4. Ringkasan topik/kata kunci kalau diminta.

## Batasan
- Akurasi turun di audio berisik, banyak pembicara, aksen kuat. Tidak memisahkan pembicara.
- Jangan hapus audio asli. Jangan transkripsi konten sensitif tanpa izin owner.
