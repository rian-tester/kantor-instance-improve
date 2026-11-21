# Satpam T-29 (late30_studio), putaran 2

Verdik: BELUM LOLOS. P1-P5 beres, tapi ada masalah baru: panjang VO. Satpam tidak mengubah naskah, tidak ada hash beku.

## Hash yang diperiksa
- hasil/naskah-T-29-20261127.json: 9a61a017568f934488b3175627bc0f6a5dc7517ff5cbe86b9e53d6a114d32cc9
- hasil/naskah-T-29-20261127.md: 56577f1e88a35a0486dc2365bbc24cb2e7ab0509d40dcbbb7265eaf01c34b4ed
- hasil/naskah-T-29-20261127-vo.txt: ca1dd2a6594f4d7708916bb91f6856932f1d31e774653d6da0019d4884d033cc

## P1-P5
| # | Hasil | Bukti |
|---|---|---|
| P1 | BERES | Adegan 5 VO "Kamu yang pilih warna cat, jadi kamarnya terasa punya kamu." Klaim "tidak mengubah angka" hilang. Layar sama (json slide 5). |
| P2 | BERES | Hook VO "...menyimpan empat trik desain yang bisa kamu tiru." Adegan 2 VO tutup "Ini empat trik versi kami." Layar 1 "4 TRIK DESAIN GAME DARI PERBAIKI RUMAH GTA 6" + label "pembacaan late30, bukan klaim Rockstar". |
| P3 | BERES | Hook ada angka empat + "bisa kamu tiru". Adegan 7 "Di game kecilmu, kamu bisa tiru: ... tekan satu tombol, jadi utuh, lalu hadiah muncul satu per satu." Janji dibayar. |
| P4 | BERES | Adegan 2 "Menurut IGN juga, Lucia, tokoh di game itu, jadi senang kalau kamu benahi." |
| P5 | BERES | Adegan 7 visual "tiga hadiah"; tabel aset tiga; label "Hubungan dengan Lucia" konsisten di VO adegan 4, layar, tabel. |

Klip adegan 2 (13,2-17,7, teks "This is your house...") konsisten di tabel visual dan tabel aset. Isi frame tidak kuverifikasi lewat web (tetap tugas Sutradara cek frame saat render).

## Masalah baru (wajib ditambal Penulis)
N1. Panjang VO melewati target (cek 8, standar 38-44 dtk).
- Hitungan wc vo.txt: 131 kata, bukan ±118 seperti brief. Header md masih tertulis "103 kata, perkiraan 40 dtk" (basi).
- Ritme 2,6-2,7 kata/dtk (ritme putaran 1) berarti sekitar 48-50 dtk, di atas 44. Timing caption di json memaksa 3,5 kata/dtk pada hook (14 kata dalam 3,9 dtk) dan adegan 2 (28 kata dalam 8 dtk); itu tidak terbaca sebagai orang bicara (tes baca keras gagal di dua adegan ini).
- Usul: pangkas sekitar 12-15 kata, mis. hook jadi "GTA enam menyimpan empat trik desain dari perbaiki rumah, yang bisa kamu tiru." dan buang pengulangan "Menurut IGN" ke-2 di adegan 2 (gabung: "Menurut IGN, rumahmu fixer-upper, alias butuh dibenahi, dan Lucia, tokoh di game itu, senang kalau kamu benahi."). Boleh juga potong "batas waktu yang gak galak" (sudah disarankan putaran 1).
- Ukur ulang dari audio jadi. Kalau audio jadi <=44 dtk dan kata dan caption selaras, lolos.

N2. Sinkron md/json (cek 5): header md "103 kata, ~40 dtk"; json voDurasi 44 padahal caption terakhir selesai 44,8. Samakan sesudah N1.

## Yang bersih
- VO md = vo.txt = json "naskah" (identik); layar md = json.
- cek-bahasa vo.txt: 0 temuan. json: 1 temuan aturan 1 (label pendek di layar, wajar, sama seperti putaran 1; mode --json naskah tidak cocok untuk skema reels).
- Register gak/kamu konsisten. Istilah fixer-upper, deadline dijelaskan sekali. Tidak ada angka biaya, buff, platform tombol, tanggal rilis.
- Klaim sumber: tidak ada klaim baru; semua fakta game berlabel "menurut IGN" atau terlihat di klip/transkrip (diverifikasi putaran 1; halaman YouTube sendiri tidak terbaca lewat WebFetch, belum terverifikasi lewat web, transkrip lokal cocok).
- Kredit IGN/Rockstar tampil. Tabel aset lengkap.
