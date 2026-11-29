# Catatan karya T-40 (late30, reels coyote time), 28/11/2026

STATUS: komposisi selesai dan dicek lewat still; render penuh belum selesai saat catatan ini ditulis (hasil cek-hasil dan lembar kontak ditambahkan di bawah setelah render).

## Konsep
- Komposisi `ReelsT40` (video/src/T40.tsx, props video/naskah-T-40.json), sistem Graph late30 (SceneWrap dari T19, pola T-37). Delapan adegan, durasi dari voDurasi 40,9 x 30 + 36 = 1263 frame (42,1 dtk). Video tanpa fal.
- Diagram buatan sendiri (Remotion): platform, karakter piksel, penghitung waktu (bilah, tanpa angka), tombol LOMPAT. Satu simulasi (fungsi `sim`) dipakai adegan 2, 3, 5, 6, 7: karakter berjalan lewat tepi, penghitung turun, lompat diterima selama penghitung belum habis atau ditolak kalau habis.
  - Adegan 2: karakter lewat tepi, tombol menyala, lompat dan mendarat di pijakan seberang. Adegan 3: karakter melayang di atas jurang, bilah habis, jatuh (kartun, ilustrasi). Adegan 5: dua jalur ("tanpa coyote time" dan "dengan coyote time"), tombol sama telat, kiri jatuh, kanan lompat. Adegan 6: bilah terisi ulang di tanah, jalan saat lepas dari tanah. Adegan 7: lompat diterima, lalu contoh ditolak (penghitung habis), lalu diterima lagi; prompt diketik per karakter sinkron kata "tambahkan coyote time ke lompat pemain".
- Label tambahan di diagram di luar JSON layar: "tanpa coyote time" dan "dengan coyote time" (adegan 5, keterangan jalur sesuai tabel adegan v2), teks tombol "LOMPAT". Selebihnya teks layar persis dari naskah-T-40-20261205-v2.json.
- Waktu adegan dari kata audio (mulai kalimat - 6 frame): batas B = 0, 113, 282, 442, 619, 751, 932, 1126 frame.

## Suara
- Gemini 3.1 Flash TTS, suara Kore: konten/fal/2026-11-28/suara-1795876610351-dfee4f1a6aa0-olah.mp3 (40,88 dtk), kata.json dari transkripsi. voVolume 1,1.

## Klip dan kredit
- Sumber: video @74R45 (YouTube) "I got the winged golden before learning neutral jumps | Celeste" (25 dtk, 1280x720, 60 fps), diunduh owner. Hanya 0-14 dtk dipakai (level malam); memorial/winged golden 15-25 dtk tidak dipakai. Klip dimute.
- Potongan ffmpeg ke video/public/t40/ (30 fps, tanpa audio):
  - c1.mp4: 1,0-5,4 dtk, crop 960x720 mulai x=320 (adegan 1, hook, di bawah judul, 1080x804)
  - c4.mp4: 6,0-13,4 dtk, crop 1024x576 mulai x=256 (kartu klip adegan 4)
  - bg4.mp4: 6,0-13,4 dtk, crop potret 405x720 mulai x=560, 540x960 (latar buram adegan 4)
  - c8.mp4 dan bg8.mp4: 9,0-14,0 dtk (kartu klip dan latar buram adegan 8)
- Label "Contoh gameplay Celeste" dan kredit "Klip: @74R45 (YouTube), game Celeste" tampil di adegan 1, 4, 8 (semua adegan berklip termasuk latar buram). Adegan diagram (2, 3, 5, 6, 7) tidak memakai klip; label "Ilustrasi, bukan rekaman Celeste" ada di tiap adegan diagram. Klip tidak diklaim memperlihatkan coyote time.
- Risiko hak cipta atas klip pihak ketiga dan game Celeste ada pada owner (keputusan owner 28/11).

## Frame yang dibuka (still)
hasil/video-T-40-still-1.png (frame 40, hook), -2 (213, adegan 2), -3 (400, adegan 3), -4 (600, adegan 4), -5 (700, adegan 5), -6 (910, adegan 6), -7 (1100, adegan 7), -8 (1215, adegan 8). Perbaikan setelah dibuka: tombol lompat dibuat lebih dekat ke tepi (jatuh tidak terlalu dalam), diagram adegan 2 diperbesar, zoom adegan 3 dikurangi, jendela terminal dipendekkan, label adegan 8 digeser dari ikon.

## Batasan
- Audio belum didengar siapa pun (pelafalan "coyote time", "Celeste", "Wile E. Coyote" belum dinilai).
- Klip Celeste hanya b-roll; momen coyote time tidak ada di klip.
- Adegan 5 jalur kiri dan adegan 6 sempat kosong setelah karakter jatuh (<2 dtk); belum dinilai Pemeriksa video.

## Render selesai dan versi v2 (29/11)
- Render pertama selesai: hasil/video-T-40-20261205.mp4 (42,1 dtk, 1080x1920, 30 fps, -13,95 LUFS, peak -3,8 dBTP, loudnessWajar true). Pemeriksa video putaran 1: LOLOS DENGAN CATATAN (hasil/pemeriksa-video-T-40-20261205-putaran1.md).
- hasil/video-T-40-20261205-v2.mp4: durasi dan loudness sama (42,1 dtk, -13,95 LUFS, peak -3,8 dBTP, cek-hasil wajar, kuukur sendiri). Perbaikan di video/src/T40.tsx: ketikan kutipan Thorson dimajukan (t70-130), baris "I don't think we invented any of these." dimajukan ke t135 dan dinaikkan dari warna redup ke krem; adegan 7: kartu "Saran late30" dimajukan ke t20 dan terminal ke t30, contoh diagram "habis/ditolak" dan "belum habis" dimajukan (run kedua t45, ketiga t115) supaya sinkron dengan VO.
- Lembar kontak v2 dilihat sendiri (masuk/video-study/t40-hasil-v2/sheet.jpg): kutipan Thorson lengkap terbaca, label "Contoh gameplay Celeste", "Ilustrasi, bukan rekaman Celeste", "Saran late30, bukan data", kredit klip tampil. Sisa catatan ringan: masih ada ruang kosong gelap di bawah beberapa adegan (adegan 2, 3, 5, 6), satu frame transisi adegan 3 ke 4 hampir gelap (±0,3-0,5 dtk).
- v2 belum diperiksa ulang Pemeriksa video terpisah.
- Suara: Gemini 3.1 Flash TTS (Kore), mentah 49,6 dtk dirapikan jadi 40,9 dtk (konten/fal/2026-11-28/suara-1795876610351-dfee4f1a6aa0-olah.mp3), cek-suara rasio 0,99 (lolos). Aksen belum didengar siapa pun.
- Rencana posting memakai v2: sosmed/terbit/20261205-late30-coyote-time-reels.json.
