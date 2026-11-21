# Satpam T-28 (autoaja reels, tayang 26/11/2026), putaran 2

Verdict: **LOLOS** (5 perbaikan wajib putaran 1 sudah diterapkan; sisa catatan hanya saran).
Tanggal cek: 20/11/2026.

## Versi beku (SHA256)
- hasil/naskah-T-28-20261126.json  790f65118d188a6528bae7e4916d222b01891ccda93e83419c226cc6c4df1fc7
- hasil/naskah-T-28-20261126-vo.txt  03aebc02397978cd5dc7f54a0b613a5e59848a280b0116ab78b431d2c539e503
- (md, acuan saja) hasil/naskah-T-28-20261126.md  c987efcb2b7144ca4ac8314d05acdc53fdc57a24b2b31049f4ed53539d7e66fe
Yang berlaku untuk produksi: -vo.txt dan .json. Tabel per adegan di .md masih VO lama (sudah dicatat di md).

## Cek perbaikan wajib putaran 1
| # | Terterapkan? | Bukti |
|---|---|---|
| W1 klaim "sering tertukar" | YA | Caption sekarang "Markup dan margin itu beda hitungannya: ..." tanpa klaim kebiasaan orang |
| W2 batas untung kotor | YA | VO baris 3 "Untung kotornya tiga puluh ribu..."; caption "margin kotornya" dan "belum dikurangi ongkos, biaya lain, dan pajak"; layar adegan 3 "Untung kotor" |
| W3 istilah adegan 4 | YA | VO "Markup itu untung dibagi modal. Margin itu untung dibagi harga jual. Pembaginya beda, jadi hasilnya beda." Tes baca keras wajar |
| W4 asal 0,7 dan potongan | YA pada VO | VO "nol koma tujuh, yaitu satu dikurangi nol koma tiga"; "toko online memotong dua puluh persen dari harga jual. Mau terima bersih..."; "Bagi ... bukan ditambah" tidak lagi ketus. Baris layar tambahan (0,7 = 1 - 0,3; arti "terima bersih") tidak ditambah; karena VO sudah menjelaskan, jadi saran, bukan penghalang |
| W5 catatan md | YA | Bullet "Belum terverifikasi" kini mengakui contoh serupa di Accurate; klaim "tidak ada di sumber mana pun" hilang. Header VO diganti "sekitar 115 kata" (lihat S-a) |

## Hitung ulang (sendiri)
100.000 x 1,3 = 130.000; 30.000/130.000 = 23,08%; 100.000/0,7 = 142.857,14; 130.000/0,8 = 162.500; 130.000 x 1,2 = 156.000, x 0,8 = 124.800. Semua benar. Rumus cocok dengan sumber yang dibuka putaran 1 (Majoo, Pegadaian, BigSeller, Accurate, akses 20/11/2026); tidak ada klaim baru di naskah revisi.

## Cek lain
- cek-bahasa.py --json --naskah (dijalankan ulang): 1 temuan, exit 1, aturan 1 "5 kalimat <=3 kata" pada label layar ("Contoh hitungan", "Modal Rp100.000", "Markup = untung ÷ modal"). Diterima sebagai label layar video atas arahan pemanggil (sama seperti putaran 1 dan T-19). Tidak ada temuan baru dari kalimat VO atau caption.
- Tes baca keras seluruh VO revisi: wajar diucapkan, tiap istilah dijelaskan sekali, tanpa terjemahan kaku. Baris 6 (24 kata) panjang, tapi bisa dibaca dua napas.
- Register: kamu/-mu konsisten, tanpa campuran aja/saja atau gak/tidak.
- Hook layar 6 kata, janji dibayar adegan 3 dan penutup (langkah hitung margin sendiri), caption memuat batas.

## Saran (tidak menghalangi)
- S-a. Hitung Satpam VO baru sekitar 122 kata (11+10+12+17+24+17+10+11+10), bukan 115; pada 2,5 kata/dtk sekitar 49 dtk, melebihi sasaran 40 dtk. Putuskan dari durasi VO fal yang terukur: pangkas adegan 6 atau terima. Perbarui angka header md.
- S-b. Layar adegan 5 bisa tambah "0,7 = 1 - 0,3"; layar adegan 6 bisa tambah "Terima bersih = uang yang masuk ke kamu". Kalau Desainer mengubah layar, kirim lagi untuk dicek.
- S-c. Catatan sumber 4 di md masih "contoh angka Accurate sengaja tidak dipakai", agak bertabrakan dengan bullet baru; rapikan.
- Saran putaran 1 yang masih terbuka (S1 hook "dari modal", S3, S4, S5, S6 rekaman owner/cadangan Remotion): tetap saran. Pemeriksa video harus mencatat payoff yang hanya animasi bila semua adegan jatuh ke cadangan.

## Berikutnya
Naskah beku ke Sutradara. Bila ada kalimat diubah setelah ini, hash berubah dan Satpam periksa versi baru sebelum render.
