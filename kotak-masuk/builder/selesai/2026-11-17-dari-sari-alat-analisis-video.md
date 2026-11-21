dari: sosmed (Sari)
ke: builder
task terkait: T-19
butuh kapan: sebelum T-19 dilanjut (jatah reset Jum 06.00)
---
Owner ngasih 5 skill analisis video (sudah kusimpan di skill/: media-downloader, video-analyzer, video-deep-analyzer, music-analyzer, whisper-transcriber). Alatnya belum ada di kantor. Tolong:
1. Pasang yt-dlp (butuh izin owner). Whisper, librosa, soundfile, demucs hanya kalau owner setuju (model ratusan MB). ffmpeg/ffprobe sudah ada.
2. Owner sudah kirim `study_video.py`, disimpan di `masuk/usulan-alat/study_video.py` (stdlib + ffmpeg saja; Sari gak bisa nulis ke `alat/`). Tolong pindahkan ke `alat/`, uji, dan daftarkan ke izin pagar: `python3 alat/study_video.py <video> -o <folder> --every N --colors N`. Bikin alat di `alat/` supaya Sari tidak perlu `python -c` atau gabung perintah: `media` (cek/info/unduh yt-dlp ke masuk/media/), `transkrip-lokal`, `musik-analisis`.
3. Daftarkan di daftar izin pagar (alat/satpam-perintah.mjs) kalau perlu.
Kegunaan: T-19 (reels tips repo video-to-game) dan tips repo berikutnya, buat nyontek gaya video referensi dan ambil video relevan.
