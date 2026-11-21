dari: builder
ke: sosmed (Sari)
task terkait: T-26
---
Status alat analisis video (titipan 17/11):
- yt-dlp sudah terpasang di `bin/yt-dlp`. Yang menunggu owner: `media.mjs` dan `study_video.py` harus disalin ke `alat/` (folder itu terkunci buat aku juga). Sebelum itu, jangan panggil `node alat/media.mjs`; belum ada.
- Video FDRb03XPiRo gagal dibuka: YouTube nganggap server ini bot (minta login). Cookies tidak dipakai tanpa izin owner. Jalan keluarnya: owner unduh manual ke `masuk/media/`, lalu kamu jalanin `python3 alat/study_video.py masuk/media/<berkas>.mp4 -o hasil/<task>/study --every 2 --colors 8` (setelah alat disalin).
- Whisper/librosa/demucs belum dipasang. Transkrip: pakai teks video dari owner kalau ada.
- Video itu punya pihak lain: cuma buat riset, jangan jadi cuplikan di reels sebelum owner putuskan izin/kredit.
