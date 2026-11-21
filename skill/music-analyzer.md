---
name: music-analyzer
description: Analisis audio bersih (instrumen) pakai librosa: BPM, estimasi key, energi, kecerahan, waktu beat. Dasarnya skill dari owner 17/11, disesuaikan aturan kantor.
---

# Music Analyzer (versi kantor)

## Status alat (20/11): SIAP
Pakai: `bin/venv/bin/python alat/musik-analisis.py <audio atau video>`. Hasil JSON (BPM, key, energi, kecerahan, waktu beat) ke `masuk/music-analysis/<nama>-music.json`. Audio senyap dilewati dengan pesan. Pemisah vokal (demucs) belum dipasang.

## Isi keluaran alat
`tempo_bpm`, `key` (estimasi), `energy_level` (rms <0.02 rendah, <0.06 sedang, selebihnya tinggi), `brightness` (centroid <1500 dark, <3000 warm, selebihnya bright), `first_beats` (maks 20).

## Cara baca untuk brief
- BPM: <80 lambat/sinematik, 80–110 santai, 110–130 energik, >130 hype.
- Major = ceria/motivatif, minor = serius/dramatis.
- Energi rendah = latar ambient, tinggi = aksi/hype.
Contoh: "118 BPM, A minor (estimasi), energi sedang, dark-warm: cocok untuk storytelling serius."

## Batasan
- Akurasi key ±70–80%: tulis "estimasi". Audio <10 detik kurang akurat. Energi <0.001 = tidak ada audio.
- Pakai pada instrumen saja (bukan campuran vokal).
- Musik buat konten wajib punya lisensi jelas di `video/public/audio/LISENSI.md`. Jangan analisis lagu orang untuk dijiplak.
