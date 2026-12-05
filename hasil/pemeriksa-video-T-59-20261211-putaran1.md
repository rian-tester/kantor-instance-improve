# Pemeriksa video T-59 (reels late30_studio, tayang Jum 11/12/2026), putaran 1

Tanggal: 04/12/2026. Pemeriksa video, terpisah dari Penulis dan Sutradara. Aku gak memutar video. Penilaian ini cuma berdasarkan frame diam, kode komposisi, dan data alat. Gerak antar frame dan audio BELUM dinilai (lihat bagian akhir).

## Verdict: LOLOS DENGAN CATATAN (khusus visual)

Di sisi visual gak ada temuan berat. Tapi video ini belum boleh tayang sebelum dua hal beres:
1. Audio didengar manusia dari awal sampai akhir (A1). Ini belum dinilai, jadi gak dihitung lolos.
2. Gerak dicek sekali di pemutar sungguhan, terutama di detik 28-30 dan 39-41 (temuan S1, S2).

Dua temuan sedang (S1, S2) sebaiknya dibereskan Sutradara. Keduanya cuma soal waktu animasi, teks beku gak perlu diubah.

## Berkas yang diperiksa
- hasil/video-T-59-20261211.mp4 (44,4 dtk, 1080x1920, 30 fps). Data alat dari brief: -14,1 LUFS, -3,9 dBTP, cek-hasil wajar.
- masuk/video-study/t59-out/: sheet.jpg (24 frame), study.json (44 frame, potongan terdeteksi di 40,03 dtk). Frame yang kubuka satu-satu: f_001, f_004, f_005, f_013, f_020, f_021, f_022, f_023, f_029, f_030, f_038, f_041. Frame n = detik n-1.
- Still: hasil/still-T59-f40.png, f150, f397, f1180, f1300.
- hasil/naskah-T-59-20261211-v2.md (beku), hasil/sutradara-T-59-20261211.md, video/src/T59.tsx (waktu animasi kubaca dari kode), hasil/satpam-T-59-20261211-putaran2.md.
- Standar: brand/standar-reels.md, brand/sistem-desain-late30.md (bagian ukuran huruf), .claude/agents/pemeriksa-video.md.

## Skor per aspek (1-5)
| # | Aspek | Skor | Alasan |
|---|---|---|---|
| 1 | Hook ≤1 dtk, tanpa intro | 4 | Judul "RE4 DIAM-DIAM MENILAI CARA KAMU MAIN" sudah ada di frame 0 (f_001), tanpa logo atau layar hitam. Baris "+ cara bikin versimu" masuk di frame 12. Klaimnya jelas, tapi gak ada angka. Klip di frame 0 masih gelap (lihat R1). |
| 2 | Payoff bergerak nyata | 4 | Klip asli RE4 tampil ±5,6 dtk: Leon close-up (f40), Ganado (f_004), Leon dan Ganado di desa (f_005). Di frame yang kulihat gak ada ikon Switch, PEGI, atau teks trailer. Kredit kanal tampil. Catatan: klip ini membuktikan game-nya, bukan mekaniknya. Sistemnya memang gak kelihatan di layar game, dan naskah sudah jujur soal itu. Bukti mekanik berupa label sumber. |
| 3 | Ada yang dikerjakan di layar | 5 | Meter bergulir (adegan 1), sel 1-10 menyala dan penanda berhenti di 4 (2), meter turun ke 2 lalu naik ke 7, bersama siluet dan bar (3, f_013, f397). Cap jatuh (4). Batu melambat dan penghitung mati 1-2-3 (5). Rank 4-3-4-5 (6). Rumus dihitung untuk 2/4/7 dan prompt diketik (7, f_038, f1180). |
| 4 | Satu dunia, kamera, transisi, ritme | 4 | Satu dunia Graph, pindah adegan lewat pan sepanjang kabel (f150, f_022), dan adegan 8 zoom out ke graph utuh (f_041). Di bukti frame gak ada frame beku >1 dtk. Ada dua bagian yang lemah: node adegan 6 kosong ±1,7 dtk (S1) dan adegan 4 cuma diisi dorong pelan ±1,3 dtk (R3). Mulus tidaknya gerak belum terbukti. |
| 5 | Keterbacaan HP | 4 | Label 28 px, caption 32 px, chip 30 px, prompt 30 px, rumus 38 px. Caption berakhir di y 1590, jadi ruang bawah 330 px. Gak ada teks yang bertumpuk di frame mana pun. Kontras aman. Masalahnya: prompt utuh cuma tampil ±0,8 dtk (S2), ada ruang kosong besar di adegan 6 (S1), dan sel "10" mepet ke kanan (R2). |
| 6 | Label sumber, tanpa gambar tiruan | 5 | Semua label ada dan terbaca. Adegan 1-3: "Menurut buku panduan resmi RE4 (2005), dikutip Wikipedia". Adegan 3: "Ilustrasi, langkah meter bukan dari sumber" (kuning, f397). Adegan 4: "Engadget, 3 Jun 2015" dengan VO/caption "Capcom gak pernah mengonfirmasinya, kata Engadget" (f_020). Adegan 5: "Ilustrasi, bukan rekaman Crash". Adegan 6: "Saran late30, bukan dari RE4". Adegan 7: "Angka contoh late30, uji dulu di game kamu". Siluet dan karakter kotak digambar sendiri. Leon/Ganado/Crash gak digambar tiruan, dan gak ada logo game. |
| 7 | Kredit | 5 | Adegan 1: "Klip: Nintendo Portugal (YouTube). Game: Resident Evil 4, Capcom", muncul dari frame 14. Adegan 8: "Klip RE4: Nintendo Portugal (YouTube). Resident Evil 4: Capcom. Crash Bandicoot: Naughty Dog" (f1300). |
| 8 | Penutup | 4 | Ada "SIMPAN BUAT GAME KAMU", "FOLLOW ATAU REPOST POSTINGAN INI BIAR YANG LAIN TAU JUGA!", dan lockup late30 + late30_studio, sesuai standar poin 7. Graph utuh jadi pengingat. Catatan di R4. |
| 9 | Fakta dan teks layar | 5 | Teks layar diambil dari props beku, dan pita PERINGATAN gak muncul. Angkanya cocok dengan naskah: mulai 4, rentang 2-7, rank 4-3-4-5, damage 9/10/11,5. |
| 10 | Loudness (data alat) | 5 | -14,1 LUFS (target ±-14) dan -3,9 dBTP (aman di bawah -1). Ini cuma angka alat, belum didengar. |
| - | Audio/VO (isi, ucapan, sinkron) | belum dinilai | Lihat A1. |
| - | Gerak antar frame (mulus, patah, kecepatan pan) | belum dinilai | Aku gak bisa memutar video. |

## Temuan

### Berat
Gak ada, sejauh yang bisa dinilai dari frame.

### Sedang
**S1. Node adegan 6 kosong ±1,7 dtk, padahal VO sudah mulai "Versi kamu...".** Bukti: di f_029 (28 dtk) dan f_030 (29 dtk), dari y ±400 sampai 1100 cuma ada titik latar. Yang tampil cuma judul, gloss, dan label. Penyebabnya di kode T59.tsx Panel3: node angka rank baru `Rise d={52}` (frame 894, ±29,8 dtk), aturan `d={96}`/`d={146}`, dan deret 2-7 `d={74}`. Adegan 5 gak kena masalah ini karena node-nya `d={8}` (f_023).
Perbaikan: tampilkan node rank di `d={8}` sampai `d={12}` dengan angka "4" redup, lalu biarkan sorot/pop-nya jatuh di kata "empat" (±frame 894). Deret 2-7 bisa ikut masuk lebih awal. Teks gak berubah.

**S2. Prompt utuh cuma tampil ±0,8 dtk, dan diketik ±66 karakter/dtk.** Hitungan dari kode Panel4: ketikan berjalan dari t 14 sampai 118 (frame 1074-1178, 231 karakter dalam 3,5 dtk), lalu zoom out penutup mulai di B[7]-HALF = frame 1201. Jadi teks lengkap cuma terlihat 23 frame. Di f_038 (37 dtk) prompt baru sampai "ruangan tanpa_". Prompt ini isi utama janji "+ cara bikin versimu", dan di penutup ukurannya sudah terlalu kecil untuk dibaca (f1300).
Perbaikan (pilih satu, teks tetap): (a) percepat awal ketikan, mis. t 6 sampai 80, supaya prompt utuh diam ±1,9 dtk sebelum zoom out; atau (b) tahan zoom out penutup ±20 frame. Pilihan (b) masih muat karena ekor setelah VO ±1 dtk. Sorot "Bedanya tipis" di t 76-86 tetap di tempatnya.

### Ringan
**R1. Klip di frame 0 masih gelap.** Di f_001 (0 dtk) wajah Leon hampir hitam, dan baru terang di f40. Ini kemungkinan fade-in bawaan trailer setelah cut 5,67 dtk, yang diperpanjang perlambatan 0,64x. Judul tetap terbaca, jadi hook gak rusak. Perbaikan: geser `klip.mulai` ke ±5,95-6,0 (sisa ±3,4 dtk, rate tetap ≥0,5) atau naikkan sedikit kecerahan klip di 10 frame pertama. Habis itu cek lagi di frame 0 bahwa ikon Switch tetap gak kelihatan.

**R2. Ruang aman kanan.** Bingkai node melebar sampai x 1002 (margin 78 px), dan sel "10" di meter berakhir di x ±975 (f397). Posisinya di y 580-710, di atas kolom ikon IG. Teks isi lain berakhir sebelum x ±940, dan caption berakhir di x 930. Ini gak menghalangi. Kalau mau rapi, persempit meter ±40 px.

**R3. Adegan 4 terasa diam ±1,3 dtk.** f_020 (19 dtk) dan f_021 (20 dtk) hampir identik. Antara dim selesai (t4 52, ±19,2 dtk) dan garis bawah Engadget (t4 92, ±20,5 dtk), yang bergerak cuma dorong scale 1 ke 1,04. Masih di dalam batas 1-2,5 dtk, tapi tipis. Opsional: majukan garis bawah label Engadget ke t4 ±70.

**R4. Penutup.** (a) Dari y ±1330 sampai 1920 kosong (f1300). Masih bisa diterima karena sebagian zona bawah IG. (b) Saat bidang krem naik (f_041, 40 dtk), kotak caption VO gelap transparan menimpa krem dan jadi abu-abu. Tetap terbaca, cuma kurang rapi. Potongan yang terdeteksi alat di 40,03 dtk kemungkinan besar perubahan terang dari bidang krem ini (dari kode: translateY + spring 20 frame), bukan cut keras. Ini belum terbukti tanpa diputar. (c) Thumbnail graph di atas gak bisa dibaca. Itu sengaja jadi dekorasi, jadi oke.

**R5. Meter klip adegan 1 menampilkan 8, 9, 10 saat bergulir** (f_003 di sheet: "8"). Ini wajar karena "?" sedang diundi di skala 1-10, dan mendarat di 4 saat pan (f150). Gak perlu diubah.

### Audio (belum dinilai)
**A1. Audio belum didengar siapa pun.** cek-suara 0,944. Bedanya: "menilai" terdengar "nilai", "diam"/"diem", "gak"/"nggak", "tau"/"tahu". Kalau TTS memang mengucapkan "diem-diem nilai", berarti VO beda dari naskah beku, sementara caption di layar tertulis "diam-diam menilai" (f40). Akibatnya caption gak sinkron dengan ucapan, dan berkasnya harus balik ke Penulis/Satpam, sesuai catatan Sutradara. "nggak"/"tahu" juga menyimpang dari register naskah ("gak", "tau"). Syarat tayang: Sari atau owner mendengarkan penuh dan memastikan (1) "menilai" terucap, (2) kata yang terucap cocok dengan caption, (3) sinkron dengan titik kunci (penanda di 4, cap jatuh di "Capcom", "Bedanya tipis"), dan (4) gak ada artefak TTS.

## Yang tidak bisa kunilai
- Gerak sesungguhnya: kehalusan pan dan zoom-out, kecepatan bergulir meter, ritme ketikan, jitter, dan blink caret. Frame per detik gak membuktikan ritme.
- Audio seluruhnya: isi ucapan, pelafalan, keseimbangan VO, ada musik/efek atau tidak, dan sinkron VO dengan animasi.
- Klip RE4 di setiap frame (aku cuma lihat 0, ±1,3, 3, 4 dtk, dan f40). Ikon Switch, PEGI, atau teks trailer bisa saja muncul sekilas di frame lain. Cek di pemutar, detik 0-5,6.
- Tampilan di HP sungguhan dengan UI Instagram di atasnya.

## Untuk putaran 2
Sutradara membereskan S1 dan S2 (R1-R3 opsional), lalu render ulang dan buat frame studi baru. Sari atau owner mendengarkan audio (A1). Kalau VO mengucapkan "nilai", kembali ke Penulis/Satpam dulu sebelum render ulang.
