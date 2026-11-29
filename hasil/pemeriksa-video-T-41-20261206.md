# Pemeriksa video T-41 (reels autoaja, Munger inversi, tayang 6/12/2026), putaran 1

**Verdict: BELUM LOLOS (tertahan 3 temuan sedang + bukti gerak belum ada).** Fakta, kredit, label SIMULASI, hook, kartu Munger terpisah, adegan 8 (6,07 dtk) dan putusan owner 28/11 beres. Yang menahan: (1) kartu Munger S7 masih dirender saat S8 mulai, menurut hitungan menimpa judul "Aturan usahaku sekarang" ±1 dtk; (2) header kartu Munger terpisah ±550 px dari kartunya; (3) hasil S5/S6 tampil lebih pendek dari klaim "3,5-4,5 dtk" di naskah dan Satpam. Ritme, transisi, payoff gerak belum bisa kunilai. Putaran 1 dari 3.

## Yang diperiksa
- video/src/T41.tsx (dibaca penuh), video/naskah-T-41.json, konten/fal/2026-11-28/suara-1795851432765-d0050cb0e324.mp3.kata.json (waktu kata), hasil/video-T-41-catatan.md, hasil/naskah-T-41-20261206-v2.md, hasil/satpam-T-41-20261206-putaran2.md, brand/standar-reels.md, brand/sistem-desain-autoaja.md.
- Frame dilihat: hasil/video-T-41-f60.png, hasil/video-T-41-f1242.png.
- hasil/video-T-41-20261206.mp4: hanya metadata dari caller (50,6 dtk, 1080x1920, 30 fps, -13,54 LUFS, -2,55 dBTP). Tidak diputar, tidak kuukur ulang.

## Batas pemeriksaan (jujur)
- Tanpa Bash, tidak bisa memutar. Belum dinilai: ritme nyata, mulus tidaknya pan, suara-teks yang sebenarnya terdengar, pelafalan, tes mute, mutu gerak.
- Hanya 2 frame yang kulihat. Posisi lain dari hitung kode (kamera: translate 540,960 > scale > translate -540,-camY). Hitungan cocok dengan f60 dan f1242, jadi kupercaya, tetap perkiraan sampai frame diminta di bawah dirender.
- Sinkron dari kata.json: "terbalik" 6,16 dtk, "inversi" 6,92, "delapan puluh ribu" 18,92-19,78, "cicilan" 28,2, "gajimu" 28,78, "malas" 41,76, "Follow" 44,68.

## Terbukti / lolos
1. Hook f0 6 kata, tanpa logo, x 72-745 (f60), "rugi" emas: lolos. Syarat Satpam terpenuhi.
2. Foto: duotone/halftone terbaca di f60, wajah utuh, rasio asli, tanpa miring, hanya S1, tidak sebingkai wordmark. Kredit 32 px terbaca. Tanpa tahun lahir/wafat ("2007" = tahun pidato).
3. Putusan owner 28/11: foto disetujui dan tampil netral; payoff animasi Remotion diterima (pengecualian poin 2 standar-reels untuk autoaja); 50,6 dtk diterima; tidak ada tag akun.
4. S8: B[7]=1334, durasi 1516 f, jadi 182 f = 6,07 dtk (syarat Satpam 5 dtk): lolos. Teks S8 dari props, penutup persis.
5. SIMULASI: chip emas S3-S7 dari kode (SimLabel). Bingkai "saran praktis kantor, Munger hanya mendukung idenya" chip emas di kartu S2.
6. Kartu Munger terpisah (f1242): garis putus emas, tab emas kiri, header, kutipan, terjemahan, sumber, jelas bukan bagian aturan kantor. Sinkron "malas" kena: sorot f1253 vs VO 41,76 dtk (f1253), sorot "gak bisa diandalkan" f1285 (±0,3 dtk setelah VO).
7. Hitungan angka kalkulator/nota benar (80.000; 1.500.000; 1.200.000 lalu 2.000.000; 5.000.000-3.200.000-900.000=900.000; urutan tombol 5,000,000 / 3,2,000,00 / 9,00,000 benar). Pencocokan sinkron S4 (amplop f712-742 vs "Gaji dirimu... tinggal" f683-748) dan S5 (cicilan pindah f863 vs "gajimu" f863) tepat.
8. Zona aman dari kode: judul x 72-940, caption kanan 150/bawah 215, kotak SIMULASI sampai 900, S8 aturan x 72-940, ajakan sampai ±1416 sebelum caption.
9. Loudness -13,54 LUFS / -2,55 dBTP (caller): dalam target ±-14.

## Temuan
| # | Berat | Lokasi | Temuan | Perbaikan konkret |
|---|---|---|---|---|
| 1 | sedang | S7 ke S8, f1322-1374 | `ada(6)` merender stasiun S7 sampai B[7]+40 = f1374. Kartu Munger berada di dunia y 9960-10290. Kamera S8 di y 10900 (tiba f1340), jadi kartu itu ada di layar y ±20-333, tepat di bawah judul S8 "Aturan usahaku sekarang" (top 165-237, putih) yang mulai f1334: teks putih di atas kartu krem, ±1 dtk. Juga header chip Munger (Judul i=6) hilang mendadak di f1334 saat pan baru separuh, sementara kartunya sudah meluncur ke atas | Di `ada`: batas akhir stasiun 6 jadi `B[7] + 8` (stasiun lain tetap +40). Tambah fade keluar di Janji: kartu, garis putus, dan chip memakai `opacity * (1 - pr(t, 276, 288))` (t relatif B[6], = f1318-1330). Hasil: kartu sudah hilang sebelum judul S8 muncul. Cek f1350 dan f1330 |
| 2 | sedang | S7 f1242 | Header "Munger, soal gagal dalam hidup:" di layar y 200-273, garis putus y 760, kartu y 820-1133: kosong ±490 px antara header dan kartu. Header terbaca sebagai judul adegan lain, bukan label kartu (di f1242 jelas terlihat). Label itu syarat Satpam untuk memisahkan atribusi | Di Judul i=6, ubah `top: 200` jadi `top: 640` (chip berakhir ±714, garis 760, kartu 820). Atau pindahkan chip ke stasiun S7 di dunia, top 830 (di atas garis). Render ulang f1242 |
| 3 | sedang | S5 f825-914, S6 f976-1030 | Klaim naskah/Satpam "tiap hasil adegan 4-6 tampil 3,5-4,5 dtk" tidak benar untuk gerak aktual. Hitunganku: S4 Rp1.500.000 ±2,9 dtk (ok), S5 kas Rp1.200.000 hanya t52-92 = 1,33 dtk, lalu kas Rp2.000.000 + aturan hanya t104-129 = 0,8 dtk sebelum pan, S6 Rp900.000 t50-104 = 1,8 dtk. Setuju dengan Sutradara bahwa 3 dtk tak mungkin tanpa menggeser VO (S5 total 4,7 dtk, S6 3,9 dtk), tapi S5 akhir 0,8 dtk terlalu tipis untuk payoff cicilan | S5: pertahankan "sebelum" terlihat sampai akhir: saat kas kembali Rp2.000.000 (t104), biarkan chip kecil "Rp1.200.000" dicoret emas (garis 6 px) tetap di bawah kotak kas sampai t129, jadi perbandingan tampil ±2,5 dtk. S6: percepat ketikan: `ST = SEQ.map((_, k) => Math.round(4 + k * 3))` (hasil di t40, tahan 2,1 dtk). Catat di task bahwa batas 3 dtk dilonggarkan (Satpam/Sari putuskan; bukan fakta salah) |
| 4 | ringan | hijau #3DDC97 | Di luar palet (emas = aksen tunggal; palet masih PERKIRAAN, koreksi owner menang). Pemakaian luas: kartu aturan S3-S7, centang, daftar S8. Naskah beku Satpam menyebut "aturan hijau", jadi bukan salah Sutradara. Inkonsisten: "gaji" S4 amplop emas putus-putus, "gaji" S5 kolom hijau putus-putus dan chip berubah hijau | Putusan Sari/owner: terima hijau sebagai warna "aturan benar" (catat di brand/sistem-desain-autoaja.md, sama seperti koral T-38) atau ganti centang/kartu ke putih + garis emas. Apa pun putusannya, samakan "gaji" di S4 dan S5 (saran: emas dua-duanya, chip tetap emas). Bukan pemblok |
| 5 | ringan | S1 panah | Berputar 180 derajat sekali di f60-92 (2-3,1 dtk), padahal "terbalik" diucap 6,16 dtk dan "inversi" 6,92 dtk. Panah naik "untung" lalu turun saat VO "rugi" 3,24 dtk masih terbaca wajar, tapi momen inversi tanpa gerak. Kode `balik` mati (`max(flip, balik)`). Satu putaran saja sudah benar secara makna | Opsi A (disarankan): `const flip = pr(t, 176, 206, inout)` dan hapus `balik` (panah naik "untung" selama hook, terbalik pas "terbalik" f185-208). Opsi B: biarkan seperti sekarang. Jangan putar dua kali |
| 6 | ringan | S1 subjudul | "Charlie Munger, pembicara wisuda USC Law 2007" 38 px membungkus ke 2 baris, "2007" sebatang kara di f60 | Turunkan ke 34 px di CFG[0] baris kedua, atau lebarkan ke 940 px. Cek f60 ulang |
| 7 | ringan | teks kecil | Sumber S7 26 px, sumber S2 28 px, baris "cara" tercoret S8 26 px opasitas 0,85. Sumber/kredit harus terbaca di HP (kredit S1 32 px sudah baik) | Sumber S7 jadi 30 px, S2 30 px; coret S8 28 px, opasitas 1 |
| 8 | info | S6 | Angka 900.000 muncul dua kali (biaya lain-lain dan untung). Di kalkulator layar mengetik "900.000" lalu hasil "900.000", sekilas tampak tidak berubah. Naskah beku, tidak diubah | Sorot hanya "untung" (emas) pada hasil akhir; angka biaya lain-lain tetap putih. Tidak wajib |
| 9 | info | S8 | Ajakan emas di layar dan caption bawah mengulang kalimat yang sama (Follow atau repost...), sinkron dengan VO. Aman, hanya duplikasi | Terima |
| 10 | info | hook | Janji abstrak (belum angka), standar-reels poin 1 minta hasil/angka konkret. Sudah diputuskan Sari, Satpam menyetujui. Eksekusi frame 0 kuat | Dicatat risiko, tidak kuhitung pemblok |
| 11 | info | catatan Sutradara | `voVolume` di JSON 1,1, catatan menulis 1. Loudness final -13,54 LUFS sudah dalam target | Samakan catatan dengan JSON |

## Jawaban untuk catatan Sutradara
- Hasil simulasi 1,7-2,7 dtk: sebagian benar tapi S5 lebih buruk dari ditulis (hasil akhir 0,8 dtk). Lihat temuan 3. Terima dengan syarat perbaikan itu.
- Hijau di luar palet: ringan, butuh putusan, lihat temuan 4. Bukan pemblok.
- Panah berputar sekali: terima secara makna, lebih baik diselaraskan ke "terbalik" f185 (temuan 5).

## Skor (1-5; null = belum dinilai)
- cerita: **4** (satu tokoh, satu istilah, lima aturan, dibalik di akhir; atribusi Munger rapi dan terpisah)
- hook: **4** (frame 0 kuat dan terbaca di f60; janji abstrak dicatat)
- ritme: **null** (belum diputar; hitungan: S5 akhir 0,8 dtk dan S6 1,8 dtk tipis, pan 1500 px dalam 18 f belum dilihat)
- transisi: **null** (pan tidak kulihat; dugaan tabrakan S7-S8)
- kebaca HP: **3 sementara** (f60 dan f1242 terbaca; dikurangi dugaan judul S8 menimpa kartu Munger dan sumber 26 px)
- payoff: **null** (rencana memenuhi syarat, daftar S8 terisi satu-satu; mutu gerak aktual belum dinilai)
- fakta: **4** (angka, sumber, kredit, label, atribusi benar; transkrip pihak ketiga sudah berlabel)

## Frame yang kuminta di-render (8, setelah perbaikan 1-3, 5, 6)
| # | Frame | Detik | Untuk memeriksa |
|---|---|---|---|
| 1 | 1350 | 45,0 | S8 awal: kartu Munger sudah hilang, judul S8 bersih |
| 2 | 1330 | 44,3 | Tengah pan S7 ke S8: kartu, chip, kabel |
| 3 | 1160 | 38,7 | Pan turun ke kartu Munger: pesanan memudar, chip header |
| 4 | 1242 | 41,4 | Ulang: header dekat kartu, garis, caption |
| 5 | 1454 | 48,5 | Hero S8: lima aturan, ajakan, maskot, wordmark, caption |
| 6 | 390 | 13,0 | S2 kartu penuh: bungkus teks, chip saran kantor, sumber, jarak ke caption |
| 7 | 900 | 30,0 | S5 akhir: kas Rp2.000.000, coretan Rp1.200.000, kolom gaji, aturan |
| 8 | 1021 | 34,0 | S6 hasil: kalkulator, hasil emas, batang Rp900.000 |
Tidak diminta: f60 (sudah ada; lihat ulang bila temuan 6 dikerjakan), f553 (nota S3 dari kode aman). Bila ada alat putar, lembar kontak 360 px seluruh video dan potongan pan S7-S8 lebih berguna daripada frame diam untuk ritme.

## Arahan berikutnya
Putaran 2 setelah: perbaikan 1-3 (sedang), render 8 frame, putusan Sari/owner untuk hijau (4). Lalu aku minta bukti ritme dari lembar kontak atau potongan video. Keputusan owner tetap terpisah dari penilaianku.
