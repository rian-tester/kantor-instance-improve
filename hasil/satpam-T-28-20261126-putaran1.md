# Satpam T-28 (autoaja reels, tayang 26/11/2026), putaran 1

Verdict: **BELUM LOLOS** (5 perbaikan wajib, semuanya kecil; hitungan dan sumber utama aman).
Tanggal cek: 20/11/2026. Satpam tidak menulis ulang naskah; Penulis yang merevisi.

Berkas diperiksa (SHA256):
- hasil/naskah-T-28-20261126.json  037a65804d17b27279eee4651bbbe81f668c02421020f526cb0061f9a3a28bf9
- hasil/naskah-T-28-20261126-vo.txt  e590c2b5afed251dba2c0e30a7843228c95f8ffdeabeaf1514bc12417c912989
- hasil/naskah-T-28-20261126.md  e16890ecdbaea352c263c103b60939894b939d653b92bc89833f51b1465f7520

## Hasil per cek (ya/tidak + bukti)
| Cek | Hasil | Bukti |
|---|---|---|
| Hitungan (dihitung sendiri) | YA benar | 100.000 x 1,3 = 130.000; 30.000/130.000 = 23,08%; 100.000/0,7 = 142.857,14 (cek 142.857 x 0,3 / 142.857 = 30%); 130.000/0,8 = 162.500 (x0,8 = 130.000); 130.000 x 1,2 = 156.000, x0,8 = 124.800 |
| Rumus vs sumber (WebFetch 20/11/2026) | YA cocok | Majoo (24/6/2026): margin dan markup persis. Pegadaian (21/7/2026): markup persis, margin "Keuntungan ÷ Pendapatan × 100%". BigSeller (8/9/2026): rumus 1 - potongan dan kutipan "sekadar menambahkan persentase admin ke atas harga beli supplier". Accurate (diperbarui 28/4/2026): kedua rumus ada |
| Label "contoh hitungan" | YA | Adegan 2, 3, 5, 6 berlabel. Adegan 6 juga "bukan tarif marketplace". Hook adegan 1 tanpa label, tapi 23% berlaku umum (markup/(1+markup)), bukan angka contoh |
| Tanpa klaim untung nyata, tarif marketplace, harga/promo brand | YA | Tidak ada harga brand; potongan 20% eksplisit contoh |
| Hook layar maks 8 kata, langsung ke inti | YA | "Naikin harga 30%, untungmu cuma 23%." = 6 kata. VO hook 11 kata (angka dieja), sekitar 4 dtk, lihat saran S1 |
| Janji hook dibayar | YA | Adegan 3 (30.000 dari 130.000 = 23%), adegan 4 alasan, adegan 7 langkah baru (hitung margin sendiri), nyambung ke brand lembut |
| Tabel Kebutuhan aset | YA | Ada, 7 kolom lengkap sesuai standar, cadangan Remotion terisi. Aset maskot ada di masuk/autoaja-aset/ (mascot, horizontal logo) |
| Register brand (kamu, sopan, membumi) | YA, sedikit catatan | "kamu/-mu" konsisten, tidak ada aja/saja atau gak/tidak campur di VO. Caption campur "Naikin" dengan "adalah/artinya" (saran S5) |
| cek-bahasa.py --json --naskah | 1 temuan, exit 1 | Aturan 1 "5 kalimat <=3 kata" pada label layar ("Contoh hitungan", "Modal Rp100.000", "Markup = untung ÷ modal"). Diterima wajar sebagai label layar video (sama seperti T-19) atas arahan pemanggil. Jalankan ulang setelah revisi |
| Anti-slop-indo | Lolos dengan catatan | Tidak ada pembuka pasaran, kiasan, "hal ini". Pola #9 kena di caption (W1). Pola #2 (ajakan template) pada penutup "Follow atau repost..." diterima karena itu kalimat wajib standar-reels #7 |

## WAJIB diperbaiki (Penulis)
**W1. Klaim tanpa sumber di caption.**
Kalimat: "...dua hal yang sering tertukar." Tidak ada sumber yang membuka bahwa orang sering menukar keduanya (Majoo/Pegadaian hanya menjelaskan bedanya). Juga "dua hal" tidak jelas merujuk apa.
Sebelum: "Naikin harga 30% dari modal artinya margin sekitar 23% dari harga jual, dua hal yang sering tertukar."
Sesudah: "Naikin harga 30% dari modal artinya margin sekitar 23% dari harga jual. Markup dan margin itu beda hitungannya."

**W2. Batas "untung kotor" belum sampai ke penonton.** Slide adegan 3 menulis "Untung kotor", tapi VO adegan 3, hook, dan caption cuma "untung". Penonton bisa mengira 23% itu untung bersih. Batas hanya ada di bagian "Belum terverifikasi", padahal aturan kitab: batas di caption.
- VO adegan 3 sebelum: "Untungnya tiga puluh ribu, cuma dua puluh tiga persen dari harga jual."
  sesudah: "Untung kotornya tiga puluh ribu, cuma dua puluh tiga persen dari harga jual."
- Caption tambah: "Untung di sini untung kotor, belum dikurangi ongkos, biaya lain, dan pajak."

**W3. Istilah VO adegan 4 tidak utuh (tes baca keras).** "Markup dibagi modal" terdengar janggal, "untung" hilang, padahal markup dan margin baru muncul di sini dan harus dijelaskan sekali (standar #5, kitab ATURAN 4).
Sebelum: "Markup dibagi modal, margin dibagi harga jual, jadi hasilnya beda."
Sesudah: "Markup itu untung dibagi modal. Margin itu untung dibagi harga jual. Pembaginya beda, jadi hasilnya beda."
(Layar tetap. Naik 3 kata, adegan 4 sekarang 4 dtk; beri 5 dtk dari ambil sedikit dari adegan 5.)

**W4. Angka 0,7 dan 0,8 muncul tanpa asal-usul; "potongan" dan "bersih" tidak dijelaskan.** Penonton bertanya "kenapa 0,7?" dan "potongan dari apa?".
- Adegan 5 sebelum: "Mau margin tiga puluh persen? Modal dibagi nol koma tujuh, sekitar seratus empat puluh tiga ribu."
  sesudah: "Mau margin tiga puluh persen? Modal dibagi nol koma tujuh, yaitu satu dikurangi nol koma tiga. Hasilnya sekitar seratus empat puluh tiga ribu." Teks layar tambah satu baris: "0,7 = 1 - 0,3".
- Adegan 6 sebelum: "Contoh potongan dua puluh persen, mau bersih seratus tiga puluh ribu? Bagi nol koma delapan, bukan tambah dua puluh persen."
  sesudah: "Contoh: toko online memotong dua puluh persen dari harga jual. Mau terima bersih seratus tiga puluh ribu? Bisa dibagi nol koma delapan, bukan ditambah dua puluh persen."
  (Alasan: "Bagi ... bukan tambah" bernada perintah ketus, ATURAN 6; "bersih" = yang masuk ke kamu, jelaskan di layar: "Terima bersih = uang yang masuk ke kamu".) Label "contoh, bukan tarif marketplace" di layar tetap.

**W5. Catatan di naskah .md salah/tidak cocok.**
- Bagian "Belum terverifikasi": "Angka contoh (100.000, 130.000, ... 142.857, ...) tidak ada di sumber mana pun." Salah: Accurate (WebFetch 20/11, diperbarui 28/4/2026) memuat contoh 100.000 dengan 30%: harga 130.000 (markup dari biaya) dan sekitar 142.857 (biaya / (1 - 30%)). Dan "Contoh angka Accurate sengaja tidak dipakai" jadi kehilangan alasan. Ganti: "130.000 dan 142.857 juga muncul di contoh Accurate; 23%, 162.500, 156.000, 124.800 tetap hitungan sendiri."
- Header: "VO 99 kata". Hitung Satpam 102 kata (11+10+12+11+16+11+10+11+10). Koreksi jadi 102, atau hitung ulang setelah revisi W3 dan W4 (sekitar 115 kata, lihat S2).

## SARAN (tidak menghalangi lolos)
**S1. Hook lebih tepat.** "Naikin harga 30%" ambigu (30% dari mana?). Sebelum: "Naikin harga 30%, untungmu cuma 23%." Sesudah: "Naikin 30% dari modal, untungmu cuma 23%." (layar 7 kata, masih <= 8). Standar #1 minta hook <= 1 detik; VO 11 kata sekitar 4 dtk, jadi teks layar harus muncul dari frame pertama.

**S2. Kecepatan VO.** Setelah W3 dan W4 total sekitar 115 kata; pada kecepatan wajar 2,5 kata/dtk jadi sekitar 46 dtk, melebihi 40 dtk. Opsi: pangkas adegan 6 (hapus kalimat pertama sebagian) atau terima 45 dtk. Putuskan setelah durasi VO fal terukur, jangan paksa dipercepat. Adegan 4 (11 kata/4 dtk) dan adegan 1 (11 kata/4 dtk) sudah sempit.

**S3. Sumber slide 5 bisa lebih kuat.** Label sekarang "Hitungan turunan dari rumus margin (Majoo, 24/6/2026)", jujur dan boleh. Karena Accurate memuat bentuk "Biaya Pokok / (1 - Markup %)" dan contoh 142.857, bisa ditulis: "Rumus: Accurate 28/4/2026 (istilahnya markup atas harga jual)". Tambahkan Accurate di caption bila dipakai. Tetap satu label per slide.

**S4. Penutup lebih spesifik.** Kalimat "Follow atau repost postingan ini biar yang lain tau juga!" wajib (standar-reels #7), jadi diterima. Kalau mau lebih nyambung, tambah satu baris layar sebelum CTA (bukan VO): "Kirim ke temanmu yang masih naikin harga dari modal." Tanpa fakta baru.

**S5. Caption: register lebih sehari-hari.** "Semua angka di video adalah contoh hitungan sendiri..." terdengar laporan. Usul: "Semua angka di video contoh hitungan sendiri, bukan tarif marketplace atau untung nyata. Rumusnya dari Majoo, Pegadaian, dan BigSeller."

**S6. Catatan produksi (bukan naskah).** Standar #2: payoff bergerak nyata, ilustrasi sendiri tidak boleh jadi satu-satunya bukti. Rekaman owner belum ada; kalau semua adegan jatuh ke cadangan Remotion, payoff hanya animasi. Untuk video hitungan ini diterima dengan cadangan (disepakati di konsep final), tapi Pemeriksa video nanti harus mencatatnya. Minta owner satu klip kalkulator (adegan 1 atau 5) sebagai prioritas.

## Tes baca keras (dibacakan ke teman awam)
- Wajar: adegan 1, 2, 3, 7, 8.
- Janggal, perlu revisi: adegan 4 "Markup dibagi modal" (W3); adegan 5 "dibagi nol koma tujuh" tanpa alasan (W4); adegan 6 "mau bersih ... Bagi nol koma delapan, bukan tambah" (W4).

## Berikutnya
Penulis revisi W1 sampai W5, jalankan ulang `python3 alat/cek-bahasa.py hasil/naskah-T-28-20261126.json --json --naskah`, lalu putaran 2. Setelah lolos, naskah ke Sutradara. Satpam putaran 2 periksa versi baru sebelum render.
