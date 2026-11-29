# Catatan karya T-37 (late30, reels OpenGame), 28/11/2026

## Hasil
- hasil/video-T-37-20261201.mp4: 43,8 dtk, 1080x1920, 30 fps, audio ada, -13,93 LUFS, peak -3,9 dBTP, loudnessWajar true (video/cek-hasil.mjs, kuukur sendiri).
- Komposisi `ReelsT37` (video/src/T37.tsx, props video/naskah-T-37.json), sistem Graph late30 (SceneWrap dari T19, pola T-36).
- Lembar kontak hasil render: masuk/video-study/t37-hasil/sheet.jpg (kulihat sendiri), still hasil/video-T-37-still-*.png.

## Naskah dan suara
- Naskah beku Satpam putaran 3 LOLOS: hasil/naskah-T-37-20261201-v3.md/.json/-vo.txt (hash di hasil/satpam-T-37-20261201-putaran3.md). v1 ditolak putaran 1 (hook "satu kalimat" tak didukung README, klaim "folder kosong"), v2 lolos putaran 2 (dengan klip Hajimi), v3 karena klip diganti tiga demo asli. Teks ucap TTS: hasil/naskah-T-37-20261201-v3-vo-ucap.txt.
- Suara: ElevenLabs v3 (Rachel) lewat fal, ±US$0,08 + 2 transkrip, mentah 53,6 dtk, dirapikan alat/suara-olah.mjs jadi 42,6 dtk. cek-suara rasio 0,90 (di bawah 0,95); semua selisih = beda ejaan ucap vs transkripsi ("open game", "js", "api", "tahu"). Suara AI, labelAI true. Video tanpa fal.

## Aset dan kredit
- 3 klip demo asli OpenGame dari owner (diunduh owner dari README leigest519/OpenGame): Marvel Avengers: Infinity Strike (7,0 dtk), Harry Potter: Arithmancy Academy (9,6 dtk), K.O.F: Celestial Showdown (10,0 dtk). Klip dimute, dipotong ffmpeg ke video/public/t37/ (marvel-a 0-3,2 dtk di hook; marvel-b 3,8-7,0 melewati glitch 3,5-3,8; hp 5,4-8,6; kof 4,0-7,5).
- Dipakai atas keputusan owner 28/11 yang memilih ketiganya setelah diberi tahu memuat IP pihak ketiga (karakter Marvel, Harry Potter). Risiko hak cipta/klaim tetap di owner. Disclaimer tampil: "Nama dan karakter milik pemiliknya masing-masing; late30 tidak berafiliasi." Kredit: "Demo: repo leigest519/OpenGame (Apache-2.0)". Lisensi Apache-2.0 hanya untuk repo; lisensi video demo tidak tertulis terpisah.
- Fakta: README/halaman repo leigest519/OpenGame dibaca 28/11 (Apache-2.0, 3,2 ribu bintang, Node.js 20+, lima perintah instalasi, OPENAI_API_KEY wajib, shell mati default dan --yolo menyalakan, 6 demo dari satu prompt). "Platformer sisi" untuk Marvel dari klip, bukan README. Hajimi Defense tidak dipakai.

## Frame yang dibuka
Lembar kontak 24 frame (tiap 2,5 dtk) dan still 215/285: hook + klip Marvel; OpenGame + penghitung bintang berakhir "3,2 ribu" per 28 Nov 2026 + lisensi; terminal lima baris tercentang (URL clone di baris kedua 30 px, tidak terbelah di tengah nama); versi kamu; syarat + latar K.O.F; --yolo; adegan 7 Marvel-Harry Potter-K.O.F dengan daftar demo; penutup follow/repost + wordmark late30.

## Batasan yang belum diuji
- Audio belum didengar siapa pun.
- Ruang kosong gelap di bagian bawah adegan 1 dan adegan "versi kamu" (bagian bawah kartu), ekor adegan tertentu mungkin statis >2 dtk; belum dinilai Pemeriksa video.
- Kartu teks kecil (kredit dan disclaimer 28 px, caption 34 px).

## Versi v2 (28/11, perbaikan setelah Pemeriksa video putaran 1)
- hasil/video-T-37-20261201-v2.mp4: 43,8 dtk, 1080x1920, 30 fps, -13,93 LUFS, peak -3,9 dBTP, loudnessWajar true (cek-hasil, kuukur sendiri). Dirender ulang dari video/src/T37.tsx setelah temuan Pemeriksa video (hasil/pemeriksa-video-T-37-20261201-putaran1.md, lolos dengan catatan).
- Perbaikan: kartu "Contoh README" dimajukan ke t118 (adegan 4), kartu biaya dan chip opsi dimajukan (adegan 5), kartu awasi dan folder baru dimajukan ke t60 dan t84 (adegan 6), disclaimer + kredit repo ditambah di adegan 2, 5, 6 (latar klip buram), pergantian klip adegan 7 disesuaikan dengan kata VO (Marvel t0-84, Harry Potter t84-132, K.O.F t132-akhir).
- Lembar kontak v2 dilihat sendiri (masuk/video-study/t37-hasil-v2/sheet.jpg): disclaimer dan kredit tampil di adegan 1, 2, 3, 5, 6, 7, 8; urutan klip adegan 7 Marvel, Harry Potter, K.O.F benar.
- Sisa catatan ringan: dua frame awal adegan "versi kamu" (±2 dtk) masih punya ruang kosong di bagian bawah sebelum kartu prompt/agen muncul; HUD kecil di klip Marvel/HP; nama demo tidak aktif di adegan 7 agak redup. v2 belum diperiksa ulang Pemeriksa video terpisah.
- Rencana posting memakai v2: sosmed/terbit/20261201-late30-opengame-reels.json.
