# Catatan karya T-19: reels video-to-game (late30_studio)

Hasil: hasil/video-T-19-20261118.mp4 (1080x1920, 30 fps, 44,07 dtk, audio ada). Komposisi `ReelsT19` di video/src/T19.tsx, props video/naskah-T-19.json. Status: revisi 3 dari maksimal 5. Belum didengar manusia dan belum diperiksa ulang Pemeriksa video setelah revisi 2-3; jangan dianggap siap tayang.

## Konsep
Sistem desain Graph late30: tiap adegan satu node; pindah adegan = kamera pan sepanjang kabel (14 frame), kisi titik paralaks; penutup naik dari bawah (bidang krem + lockup terang). Palet gelap/krem/pink/kuning, huruf Jakarta + JetBrains Mono (font belum diputuskan owner; tidak diubah). Hook tanpa logo; wordmark `late30_studio` dan lockup hanya di penutup. Hero.gif jadi payoff di adegan 6 (node game) dan penutup. Teks layar persis dari naskah beku (JSON SHA256 216e45e2...), VO tidak dipercepat/dipotong, kalimat penutup owner utuh. Waktu adegan dari kata.json (batas frame 0/133/292/427/539/670/985/1140); `ikutiKalimat` tidak dipakai (10 kalimat caption bukan 8 adegan).
Frame hero: ~60 (hook), ~960 (tiga hasil agen jadi node game), ~1230 (penutup).

## Aset dan lisensi
- Suara: konten/fal/2026-11-17/suara-1794884718723-5235ae86ffd7.mp3 (+ .kata.json), sudah jadi; tanpa fal untuk video.
- GIF repo lovisdotio/video-to-game (MIT, (c) 2026 Lovis Odin) dari masuk/video-to-game/, dikonversi ke MP4 tanpa audio lewat video/siapkan-t19.mjs (ffmpeg bawaan Remotion) ke video/public/t19/. Kredit tampil di adegan 7 dan caption. Poster 576x162 dipakai sebagai strip.
- Lockup SVG terang dari hasil/logo-late30-svg-v4 (diinline). Font Jakarta dan JetBrains Mono lokal OFL. Tanpa musik/SFX. Terminal, ikon, koin digambar dengan kode.

## Pemeriksaan teknis (render akhir)
cek-hasil --beku 1: durasi 44,07 dtk, 1080x1920, 30 fps, audio ada, beku [], cut keras 0, input_i -14,28 LUFS, input_tp -2,16 dBTP, loudnessWajar true (voVolume 1,1; sebelumnya -15,11 / -2,99).

## Frame yang dibuka (Read)
Revisi 1: f060, f220, s3-s8, tr1, tr2. Revisi 2: r2-s2, s3, s4 (perintah selesai terketik), s5 (koin+gembok), s6a (prompt beat A), s6b dan s6c (beat B dan node hero), f0 (frame 0), s8. Revisi 3 (MP4 final): r3-f060 (hook), r3-f880 (beat B awal), r3-f1230 (penutup), kontak sheet transisi tiap 3 frame: r3-tr23 (2 ke 3), r3-tr67 (6 ke 7), r3-tr78 (7 ke 8). File di hasil/video-T-19-20261118-*.png.

## Revisi
- Rev 1: voVolume 1,1; badge play hook; kredit adegan 7 tidak terputus; lockup digeser.
- Rev 2 (Pemeriksa video): adegan 6 prompt tetap 42 px/label 34 px lalu keluar (tidak menyusut), layout beat B dinaikkan, node hero payoff diperbesar; adegan 5 meter diganti koin 150 px ke gembok; adegan 2 blok 626 diperbesar dan ditengahkan; "Code" tidak yatim (adegan 3); "tiga D" pakai nbsp; ikon repost jelas; kilau lockup di belakang huruf; judul hook opasitas penuh sejak frame 0.
- Rev 3: wordmark/lockup penutup naik 70 px agar tidak menyentuh caption; kubus 3D diberi proyeksi miring.

## Batasan yang belum diuji
- Aku tidak bisa mendengarkan audio: pelafalan, sinkron suara-visual, kenyamanan dengar belum dicek.
- Gerak dinilai dari still dan kontak sheet saja; kecepatan ketik, hitung 626/31, loop hero belum ditonton.
- Beat B adegan 6 (sekitar 26,5-31 dtk) bagian bawah layar kosong sampai node hero muncul di 31 dtk; ada film strip dan node muncul bergantian, tapi area y 900-1500 longgar.
- Pada transisi 7 ke 8, teks penutup (pudar) tumpang tindih dengan strip adegan 7 selama sekitar 0,4 dtk; sengaja cepat tapi bisa terlihat berantakan.
- Frame 0 hanya judul + pin (node hero muncul beberapa frame kemudian); pakai thumbnail sekitar frame 60.
- Teks layar ditulis di kode, bukan dibaca dari props `layar`; jika JSON beku berubah, komposisi tidak ikut.
- Caption menampilkan VO txt persis ("model tiga D", "tau"); layar "MODEL 3D" sesuai JSON.
- Pemakaian GIF pihak lain (MIT, dengan kredit) perlu disetujui owner; font dan konsep node di video juga keputusan owner. Lembar kontak 360 px dan tes di HP asli belum dilakukan.
- Render di VPS kecil lambat (sekitar 30 menit per render penuh).
