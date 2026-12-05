# Pemeriksa video T-60 (late30_studio, reels SummerEngine, tayang Min 13/12/2026), putaran 2

Tanggal cek: 04/12/2026. Aku Pemeriksa video, terpisah dari Sutradara dan Sari, dan aku gak mengubah karya. Temuan ini dikembalikan ke Sutradara lewat Sari.

## Verdict: BELUM LOLOS (tanpa masalah berat)

B1 sudah beres. Kristal terlihat jelas di sekitar karakter dan "Done." tersorot di saat yang sama. Payoff naik dari 2 ke 4.
Sisa hambatannya cuma satu: T2. Perintah npx lengkap cuma tampil sekitar 0,7-1 dtk, jadi Kebaca HP dan Ritme masih 3. Aturannya, semua aspek harus minimal 4 baru lolos. Perbaikannya kecil (cukup timing di S3) dan gak menyentuh VO. Sesudah T2 diperbaiki dan still frame 482 terbukti bersih (C1), video ini kemungkinan besar lolos di putaran 3.

## Yang diperiksa
- Video: `hasil/video-T-60-20261213-v2.mp4` (43,09 dtk, 1080x1920, 30 fps menurut `study.json`). Videonya gak aku putar, jadi semua penilaian berdasarkan frame.
- Frame per detik `masuk/video-study/t60-out-v2/`: `sheet.jpg` (24 sampel) dan `study.json` (potongan terdeteksi di 36,47 dan 36,53, sama dengan v1). Yang aku buka satu-satu: f_001, f_012, f_013, f_014, f_015, f_016, f_017, f_018, f_030, f_037.
- Still: `hasil/still-T60-f464-v2.png`.
- Klip sumber: `masuk/video-study/t60-rec3/` f_049, f_050, f_052, f_053, plus `study.json` (25 fps, 52,623 dtk, tanpa potongan terdeteksi).
- Kode/props: `video/src/T60.tsx` (S3, S4, KlipBox, AngkaNaik, Wrap, susunan B/HALF) dan `video/naskah-T-60.json` (payoff mulai 47,9, akhir 51,5, mulaiAdegan).
- Acuan: `hasil/naskah-T-60-20261213-v3.md`, `hasil/sutradara-T-60-20261213.md`, `hasil/satpam-T-60-20261213-putaran3.md`, `brand/standar-reels.md`, dan laporanku sendiri di putaran 1.
- Gak ada `brand/aturan-*.md`, jadi acuannya `brand/standar-reels.md`.

Catatan metode: label t di sampel tampaknya sekitar 0,4-0,5 dtk lebih awal dari waktu frame sebenarnya. Buktinya, f_012 sudah memuat 29 dari 31 karakter, dan menurut kode itu baru tercapai di frame ±343 (11,4 dtk). f_013 juga sudah kisi kosong, sesuai frame ±367-374. Perkiraan timing di bawah sudah memperhitungkan geseran ini.

## Cek B1 (wajib)
Hitungan dari kode: B3 = 374, payoff mulai global 374 dari sumber 47,9 dan berjalan 108 frame sampai global 482 (sumber 51,5). Setelah itu dibekukan sampai pan keluar di frame 476-490. Sorotan "Done." mulai dari t lokal 26 (global 400, sumber ±48,8).

| Bukti | Isi | Status |
|---|---|---|
| f_014 (±13,4 dtk, sumber ±49,3) | Panel lengkap sampai "Done.", bingkai kuning sudah menyala, game belum ada kristal | sesuai sumber rec3 f_050 |
| f_015 (±14,4 dtk, sumber ±50,0) | Semburan cahaya dan cincin cyan, kristal belum tampak | transisi |
| f_016 (±15,4 dtk) dan still f464-v2 (sumber ±50,9) | **Barisan kristal es mengelilingi karakter, "Done." tersorot di panel kanan** | B1 terbukti beres |
| rec3 f_052 (t≈51) | Kristal masih tampil, panel masih "Done." | aman sampai 51 |
| rec3 f_053 (t≈52) | "Add a wizard", orb merah, game berganti | titik loop |

- **Kristal jelas:** ya. Di f464-v2 kristal mengisi kiri, tengah, dan kanan karakter, dan terbaca jelas walau di HP. Kristal tampil penuh sekitar 1-1,3 dtk sebelum pan (±frame 440-476), lalu ikut tergeser saat pan.
- **"Done." selaras:** ya. Bingkai jatuh tepat di baris "Done." (f_014, f_016, f464-v2). Di layar, "Done." tampil lebih dulu, baru kristal muncul. Urutan sebab-akibat ini cocok dengan sumber.
- **Loop / "Add a wizard":** gak terlihat di frame yang aku periksa. Tapi frame 465-490 (sumber 50,9-51,5 dan freeze) belum ada buktinya, dan rec3 cuma disampel per detik antara 51 dan 52. Lihat C1.
- **"Trusted by people from":** gak tampil. Crop y ≤560, sedangkan baris itu ada di y ±695 sumber. Di f_014, f_015, f_016, dan f464-v2, bawah kartu cuma berisi game dan panel.
- **Kontinuitas dengan hook:** masuk akal. Hook berhenti di sumber ±46,6 dengan dinding kristal (sheet baris 1 kolom 3). Payoff mulai di 47,9 dengan kalimat yang sama di panel. Ada lompatan sumber 1,3 dtk, tapi tertutup oleh adegan 2-3 dan dip. Judul "LANJUTAN DEMO TADI" juga jujur soal lompatan ini.

## Regresi di adegan lain
Gak ada regresi.
- Hook f_001: judul 4 baris sudah tampil di frame 0, klip jalan, "Create" diketik, kredit tampil. Sama dengan v1.
- Terminal f_012 dan dip f_013: tetap kisi kosong tanpa kabel/panah ke klip (S3 Satpam terpenuhi).
- Founderstar f_017 dan f_018: kolom kanan berhenti di "Build your founder", panel MADE BY gak tampil (S1 terpenuhi).
- Syarat f_030: angka akhirnya 660 MB / 2 GB / 3,7 GB, Node 22.
- Biaya f_037 dan penutup (sheet baris 4): sama dengan v1.
- Durasi dan potongan terdeteksi juga sama dengan v1.

## Skor per aspek (1-5)
| Aspek | P1 | P2 | Alasan |
|---|---|---|---|
| Cerita | 4 | 4 | Alurnya tetap runtut. Sekarang adegan 4 benar-benar menutup janji hook: kalimat diketik, "Done.", lalu kristal. |
| Hook | 4 | 4 | Gak berubah. f_001 konkret di frame 0, detik pertamanya tetap padat. |
| Ritme | 3 | 3 | Payoff sekarang punya puncak di dalam adegan (bukan saat pan), jadi lebih baik. Tapi T2 tetap ada: perintah utama hanya lewat ±0,7-1 dtk. Ditambah catatan ringan T5 (slot kosong ±1,4 dtk) dan T7 (Founderstar ±2,6 dtk nyaris statis, di atas batas 2,5 dtk standar). Kalau T2 beres, aku nilai 4. |
| Transisi | 4 | 4 | Gak berubah. Dip 3 ke 4 bersih (f_013). Potongan 8 ke 9 masih terdeteksi alat (T8). |
| Kebaca HP | 3 | 3 | T2 belum diperbaiki. T6 masih ada: "Create a magical forest cle:" dan "Energy" terpotong di tepi kanan (f464-v2, f_016). |
| Payoff | 2 | 4 | Kristal di sekitar karakter dan "Done." terlihat bersamaan (f464-v2, f_016). Belum 5 karena jendela tampil penuhnya cuma ±1-1,3 dtk dan frame ekor 465-490 belum terbukti (C1). |
| Fakta | 4 | 4 | Teks akhir sesuai naskah (f_030). Nilai antara yang salah masih tampil (T3, sheet baris 3 kolom 4: "sekitar 2,4 GB"). |
| Audio | belum dinilai | belum dinilai | Belum didengar siapa pun. Lihat bagian di bawah. |

## Temuan

### Berat
Gak ada. **B1 dinyatakan beres.**

### Syarat bukti sebelum tayang
**C1. Frame ekor payoff 465-490 belum terlihat.**
- Lokasi: adegan 4 ke 5, global 465-490, sumber 50,9-51,5 lalu freeze.
- Masalah: rec3 f_052 (≈51) masih kristal dan f_053 (≈52) sudah "Add a wizard". Kalau sampel rec3 juga bergeser +0,5 dtk seperti sampel output, potongan 51,5 berada tepat di f_052, jadi aman. Tapi ini belum terbukti.
- Perbaikan: Sari render still frame 476 dan 482 (frame terakhir klip hidup, yang juga dipakai untuk freeze). Pastikan panel masih menampilkan "Create a magical…" dan "Done." tanpa teks "Add a wizard", dan game masih berkristal tanpa orb merah. Kalau ternyata sudah berganti, mundurkan `akhir` ke 51,2 dan geser `mulai` -0,3 supaya durasinya tetap.

### Sedang
**T2. Perintah npx lengkap cuma tampil ±0,7-1 dtk. Status: PENGHALANG.**
- Kenapa penghalang: ini satu-satunya langkah yang bisa ditiru di layar (standar reels poin 3 dan 5), dan masalah ini yang menahan Kebaca HP dan Ritme di skor 3.
- Lokasi: adegan 3, `S3` di `video/src/T60.tsx` baris 267: `ketik(t, 10, 40, cmd)`. Ketikan selesai di global ±345, lalu `Wrap` memudarkan terminal di global 367-374. Bukti: f_012 masih mengetik "…@latest d_", f_013 sudah kosong.
- Perbaikan konkret, tanpa mengubah VO atau batas adegan:
  1. Ubah ketikan menjadi `ketik(t, 3, 21, cmd)`. Dengan 31 karakter, kecepatannya sekitar 1,7 karakter per frame, masih terbaca sebagai ketikan. Perintah lengkap jadi tampil mulai global ±326, sehingga ada ±1,4 dtk sebelum pudar.
  2. Kalau perlu, mulai pudar terminal 4 frame lebih lambat, khusus adegan 3. Jangan sampai bertumpuk dengan kartu demo (S3 Satpam), jadi kartu demo tetap muncul setelah pudar selesai.
  3. Setelah ketikan selesai, beri sorot singkat (garis bawah kuning) di perintah supaya mata langsung ke situ.
  4. Bukti yang aku minta: still frame 330, 350, dan 366, ketiganya harus menampilkan perintah utuh.

**T3. Angka berjalan menampilkan nilai antara yang salah. Status: CATATAN, bukan penghalang.**
- Alasan: nilai akhirnya benar (f_030), angka naik memang konvensi visual yang lazim, dan naskah meminta animasi naik untuk 660 MB dan 2 GB. Risikonya hanya muncul kalau penonton menjeda video dan menangkap angka antara seperti "2,4 GB" (sheet baris 3 kolom 4).
- Lokasi: adegan 7, `video/src/T60.tsx` baris 408-409, `AngkaNaik p={pr(t, 44, 66)}` dan `p={pr(t, 66, 86)}`. Kartu 3,7 GB (opsional) ikut berjalan, padahal naskah gak memintanya.
- Perbaikan: di kartu d, tampilkan "3,7" langsung (p = 1 sejak kartu muncul), dan beri penekanan lewat denyut warna atau ikon. Untuk 660 dan 2, persingkat hitungan jadi ≤12 frame. Bukti: still frame di tengah hitungan kartu d dan kartu c.

### Ringan (belum diubah dari P1, tetap disarankan)
- **T5.** Slot kartu Claude kosong ±1,4 dtk di adegan 8 (sheet baris 4 kolom 1). Sisipkan kartu tanpa menyisakan slot kosong.
- **T6.** Teks panel payoff terpotong "Create a magical forest cle:" dan "Energy" di tepi kanan (f464-v2 y ±620 dan ±822, f_016). Terpotongnya tetap ada di v2. Opsinya: geser anchor sedikit ke kiri (mis. 680 → 660) supaya kalimat YOU utuh, atau terima apa adanya karena kalimat lengkapnya sudah tampil besar di hook. Jangan sampai kristal di kiri ikut terpotong.
- **T7.** Founderstar ±2,6 dtk nyaris statis, cuma kursor yang bergerak (f_017, f_018).
- **T8.** Potongan 8 ke 9 terdeteksi di 36,47 dan 36,53 (f_037 menunjukkan "naik" sedang jalan). Cek still frame 1090-1100.
- **T9.** Ekor penutup ±1,5 dtk nyaris diam (sheet baris 4 kolom 5 dan 6).
- **T10 (baru).** Bingkai "Done." mulai di sumber ±48,8. Di rec3, "Done." belum ada di f_049 (≈48) dan sudah ada di f_050 (≈49). Bingkai mungkin menyala beberapa frame sebelum teks "Done." muncul. Cek still frame 400-405. Kalau masih kosong, mundurkan `sorot` ke t 32.

## Jawaban butir (4): T2 dan T3
- T2 = **penghalang**. Tanpa perbaikan ini, Kebaca HP dan Ritme tetap 3, jadi aturan lolos belum terpenuhi. Perbaikannya kecil, cuma timing di S3.
- T3 = **catatan**. Fakta tetap 4 karena nilai akhirnya benar. Tetap disarankan dibereskan bareng T2 karena perbaikannya cuma dua baris.

## Tidak bisa dinilai (belum diperiksa, bukan skor 4)
- **Audio:** belum didengar siapa pun. Cek-suara 0,968. "Claude" terbaca "cloud" dan "slash" gak terbaca, jadi kalau "slash summer start" gak terucap, langkah adegan 6 bisa salah dipahami. Sinkron VO dengan teks layar dan kata kuning juga belum dicek. Loudness -13,87 LUFS dan -3,9 dBTP itu data alat, gak aku ukur ulang. **Owner atau Sari wajib mendengarkan sebelum tayang.**
- **Gerak antar frame:** kehalusan pan, dip 3 ke 4 frame per frame, kedipan bingkai "Done.", ritme ketikan, dan frame dobel dari sumber 25/50 fps. Video gak bisa aku putar.
- **Frame ekor payoff 465-490 dan freeze 482-490:** lihat C1.
- **Frame pan Founderstar** (sekitar 477-483 dan 555-563): S1 cuma dijamin oleh clamp kode `BATAS_REC2 = 840`, belum aku lihat langsung.
- **Ketajaman di HP sungguhan.**

## Langkah berikut
1. Sutradara: perbaiki T2 (wajib). T3 dan T10 disarankan. T5-T9 opsional.
2. Sari: render ulang, lalu buat still frame 330, 350, 366, 400, 476, 482, dan tengah hitungan adegan 7. Buat ulang frame per detik dan jalankan cek-hasil.
3. Owner atau Sari: dengarkan VO (Claude/cloud, slash).
4. Pemeriksa video putaran 3 (putaran terakhir sebelum dilaporkan ke owner kalau masih gagal).
