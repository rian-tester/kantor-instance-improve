# Desain T-54-20261210 autoaja (4 gambar mandiri, eksperimen jam posting)

Naskah beku: hasil/naskah-T-54-20261210-autoaja-final.json, SHA256 c8dcf71eb4bfc1204f6e57c12aa67287232da2b348d53b4a6ce5e8ace17f8dfd (dicek `sha256sum`, cocok; Satpam putaran 2 lolos). Tidak ada kata yang diubah.
HTML: carousel/karya/T-54-20261210-autoaja/index.html (html_sha256 155efb2b1787b2d8cfdead0cd99b1e6d634c259b2e913c726c4656d75d931130).
Render: hasil/carousel-T-54-20261210-autoaja/ (slide-01..04, hp-01..04, kontak, grid, strip-01..04, qc.json; qc_sha256 17add409938584da0a9f1cb551b9035a4fc4e260d88128cc135fdfaa3f633478).
Acuan: karya T-52-20261202-autoaja (v3) dan T-54-20261205-autoaja (kerangka CSS, token, pelat logo, lockup). Ilustrasi dan komposisi baru.

## Konsep
"Ngobrol sama satu pembeli": keempat gambar membahas cara toko kecil tampil di depan pembeli (nada caption, alat foto, cara balas komplain, cara baca insight).
Ikon garis putih di atas navy. Emas hanya menandai inti: masalah di judul, atau solusi di ilustrasi. Pelat logo asli 320x96 (logo 268) kiri atas, wordmark teks[0] sebagai span transparan. Tanpa nomor, tanpa "geser", tanpa maskot, tanpa foto/fal/gambar AI, tanpa jaringan, tanpa teks di ilustrasi, tanpa logo pihak lain (Instagram cukup kata).
Font Liberation Sans lokal. Skala: 96 (judul) / 48 (isi, penutup, butir) / 36 (wordmark transparan) / 28 (label sumber, data-kecil).

## Peta per gambar
| Gambar | Tipe | Jangkar | Motif / ilustrasi | Komposisi |
|---|---|---|---|---|
| 1 | tips | "Caption-mu / kedengaran / kayak **pengumuman?**" 96 | toa ke kerumunan (redup) -> panah emas -> dua orang dengan satu gelembung obrolan emas | judul atas, strip lebar, isi, penutup berbilah |
| 2 | mitos | "“Jualan online / harus punya / kamera bagus”" 96, kutip gantung emas | kamera besar putus-putus (gak wajib) di samping HP utuh; layar membingkai toples dengan sudut fokus emas, kilau emas di lensa | ilustrasi atas di satu garis meja, judul kutipan rendah, isi, kotak navy2 |
| 3 | checklist | "Pembeli **komplain?** / Cek ini sebelum balas" 96 | jalur empat cakram ikon (pesan, nota dicentang, hati, panah belok) diikat garis redup | judul atas, jalur empat baris, panel emas |
| 4 | definisi | "**Insight** Instagram / itu apa, sih?" 96 | tiga kartu postingan dengan batang di bawahnya, satu batang emas = konten paling direspons (tanpa angka) | ilustrasi kanan atas sejajar pelat, judul tengah, isi, penutup berbilah, label sumber di kaki |

Motif (maks 2 gambar): gelembung obrolan = 1 dan 3; bilah emas penutup = 1 dan 4; panel emas = 3; kotak navy2 = 2; HP/kamera = 2; kartu + batang = 4; orang = 1. Garis emas 140x8 = elemen tetap.
Urutan teks HTML = array `teks` naskah. Label sumber gambar 4: satu baris, 28/36, data-sumber data-kecil, tanpa padding, elemen terakhir.

## Kritik diri
- Putaran 1 (render 1): mesin 2 temuan, gambar 2 kotak penutup keluar kanvas bawah 32 px (judul kutipan tiga baris + ilustrasi 380 tinggi). Gambar 3: jalur terlalu kecil, kosong besar di atas panel. Gambar 4: batang terlalu pendek, terbaca seperti bantalan, bukan grafik; kosong ~200 px antara isi dan penutup.
- Perbaikan: gambar 2 ilustrasi diperkecil ke 240 tinggi (skala 0,62, garis ditebalkan supaya tetap 5-7 px), kain lap dihapus karena terbaca seperti kertas, margin garis 28. Gambar 3 cakram 104 -> 120. Gambar 4 ilustrasi 236 -> 372 tinggi, batang 80/194/122 tinggi.
- Putaran 2 (render 2): mesin 0. Gambar 3 jalur jadi terlalu dekat ke panel (~12 px). Jarak antarbutir 40 -> 28.
- Putaran 3 (render 3, final): dibuka slide-01..04, hp-01..04, kontak, grid, strip-01..04. Tidak ada teks terpotong/bertumpuk, semua terbaca di hp, label sumber satu baris terbaca di hp-04.
- Render putaran 1 dan 2 tertimpa di folder yang sama (belum ada kritik eksternal); temuannya dicatat di sini.

## Mesin
- render.mjs: 4 gambar, 0 temuan, gerak 0/4.
- cek-naskah.py: lolos (naskah c8dcf71e…, html 155efb2b…, qc 17add409…).
- Kata per gambar (termasuk wordmark/sumber): 34 / 33 / 34 / 40.

## Catatan jujur
- Gambar 1: judul pakai letter-spacing -5 (gambar lain -3, gambar 3 -4) supaya baris terakhir "kayak pengumuman?" muat dua kata. Di 96 px dengan -3, "pengumuman?" jatuh sendirian di baris terakhir. Kerapatan beda tipis antar-gambar.
- Gambar 1: kutip pembuka “para di awal baris membuat huruf masuk ~20 px dari tepi isi. Tidak digantung karena akan keluar area aman 72.
- Gambar 2: ilustrasi lebih kecil dari rencana (240 tinggi) karena judul kutipan tiga baris + isi empat baris + kotak dua baris. Judul jadi fokus pertama; ilustrasi pendukung.
- Gambar 3: garis penghubung jalur dibuat lewat CSS `::before` dengan content kosong (bukan teks).
- Gambar 4 isi paling panjang (40 kata termasuk label sumber), sesuai naskah beku.
- Kata isi tiap gambar sekitar 33-40, di atas target ~30, mengikuti naskah beku.
- Hasil diam. Tidak mengaku lolos aspek gerak. grid.png hanya menampilkan gambar 1 tiga kali (cara kerja alat); keterbacaan tiap gambar dicek lewat kontak.png.
- Palet dan font masih perkiraan sistem. Belum ada kritik eksternal. Tidak posting, tanpa skor sendiri.
