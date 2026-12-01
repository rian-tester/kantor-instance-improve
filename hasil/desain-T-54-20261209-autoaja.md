# Desain T-54-20261209 autoaja (4 gambar mandiri, eksperimen jam posting)

Naskah beku: hasil/naskah-T-54-20261209-autoaja-final.json, SHA256 57f9977f723870faf32584202415648db0fb3cf951e39b9a984c04fe9665af33 (dicek ulang dengan sha256sum, cocok; Satpam putaran 2). Teks tidak diubah satu kata pun.
HTML: carousel/karya/T-54-20261209-autoaja/index.html (html_sha256 cbd545001bb87df1450686e2a43c927deea598fbe731a52a5e3ed875ffef85d5).
Render final: hasil/carousel-T-54-20261209-autoaja/ (slide-01..04, hp-01..04, kontak, grid, strip-01..04, qc.json; qc_sha256 cf4dd7fbe6164a4755a505939c3a2c82977bfad865a397fc6c3b2d664501667e).

## Konsep
"Kartu kerja HP toko": hal kecil yang terjadi di layar HP penjual (kamera, postingan, catatan, jam ramai chat). Seri sama dengan T-52/T-54: pelat logo asli 320x96 radius 24 (horizontal-trans-crop-logo.png 268 px) kiri atas, wordmark teks[0] span transparan di atas pelat, navy + garis emas 140x8, ikon garis putih, isi redup #C9CBEF. Ilustrasi baru, tanpa teks di dalamnya. Emas cuma menandai inti: masalah/istilah di judul dan satu penanda solusi di ilustrasi. Gambar 4 tanpa emas di ilustrasi supaya tidak ada waktu yang ditonjolkan.
Skala: 96 judul / 48 isi, penutup, kalimat pilihan / 36 wordmark transparan / 28 label sumber. Liberation Sans lokal. Tanpa nomor slide, "geser", maskot, foto, fal, jaringan, logo pihak lain.

## Peta per gambar (tipe | jangkar | motif)
| # | Tipe | Jangkar | Komposisi dan motif |
|---|---|---|---|
| 1 | kesalahan | "Foto / produkmu sering / kelihatan miring?" 96, "miring?" emas | judul atas, pita lebar HP mendatar mode kamera: garis bantu 3x3, bayangan botol putus-putus yang miring (kiri), botol + kotak berdiri lurus di garis bantu emas (kanan), tombol jepret; isi; penutup berbilah |
| 2 | definisi | "Apa itu carousel / di Instagram?" 96, "carousel" emas | ilustrasi kanan atas sejajar pelat: kartu postingan depan (produk), kartu kedua (video), kartu ketiga putus-putus mengintip, titik halaman (pertama emas); judul di bawahnya; isi; kotak navy2; label sumber di kaki |
| 3 | tips | "Capek ngetik / jawaban yang sama / tiap hari?" 96, "jawaban yang sama" emas | judul atas; dua kolom: isi kiri, ilustrasi tegak kanan (kartu catatan, satu jawaban berbilah emas -> panah turun emas -> gelembung terkirim tanpa teks); panel ajakan emas |
| 4 | pertanyaan | "Jam berapa chat / tokomu paling rame?" 96, "paling rame?" emas | judul atas; isi; busur hari lebar dengan empat cakram setara ukuran dan warna (matahari terbit + panah naik, matahari penuh, matahari terbenam + panah turun, bulan) di atas garis cakrawala; "Pagi, siang, sore, atau malam?" satu baris utuh 48 tebal putih di tengah bawah busur, tidak dipecah per kata, tidak ada kata yang diberi emas; panel ajakan emas |

Motif (maks 2): HP kamera = 1; kartu postingan = 2; catatan + gelembung = 3; busur hari = 4; penutup berbilah = 1; kotak navy2 = 2; panel emas = 3 dan 4. Empat komposisi beda: pita lebar di tengah (1), ilustrasi pojok atas + judul tengah (2), dua kolom (3), busur simetris + kalimat tengah (4).

## Kritik diri
- Putaran 1 (dibuka slide-01..04, hp-01..04 belum, kontak): judul gambar 1 dengan patah manual "Foto produkmu sering" ternyata tidak muat 936 px dan pecah jadi "Foto produkmu / sering / kelihatan miring?" (satu kata di tengah). Diperbaiki jadi "Foto / produkmu sering / kelihatan miring?" (baris akhir dua kata, spasi huruf kembali -3). Ikon pagi dan sore di gambar 4 (setengah lingkaran + garis) terbaca seperti tudung saji, bukan matahari; diberi sinar, matahari diperkecil, panah naik/turun dipindah ke atas matahari supaya tidak menabrak.
- Putaran 2 (dibuka slide-01..04, hp-01..04, kontak): tidak ada teks terpotong/bertumpuk, empat ikon waktu setara, kalimat pilihan utuh satu baris, label sumber gambar 2 terbaca di hp-02. Tidak ada temuan baru.
- Render putaran 1 tertimpa di folder yang sama; temuannya tercatat di sini.

## Mesin
- render.mjs: 4 gambar, 0 temuan, gerak 0/4.
- cek-naskah.py: lolos (naskah 57f9977f…, html cbd54500…, qc cf4dd7fb…).
- Kata per gambar (qc-ringkas, termasuk wordmark): 38 / 41 / 35 / 27.

## Catatan jujur
- Gambar 1: "Foto" sendirian di baris pertama judul. Baris akhir bukan satu kata, tapi ritme judul agak berat ke bawah. Kritikus boleh menilai.
- Gambar 2: ada ruang kosong sekitar 120 px antara isi dan kotak penutup.
- Kata per gambar 1-3 di atas target sekitar 30 karena isi mengikuti naskah beku.
- Hasil gambar diam; tidak mengaku lolos aspek gerak. Grid.png hanya menampilkan gambar 1 (cara kerja alat); keterbacaan tiap gambar dicek lewat kontak.png.
- Palet dan font masih perkiraan sistem. Belum ada kritik eksternal. Tidak posting, tanpa skor sendiri.

## v2 (sesudah kritik eksternal putaran 1, hasil/kritik-T-54-20261209-autoaja-putaran-1.md)
Naskah beku tetap: SHA256 57f9977f723870faf32584202415648db0fb3cf951e39b9a984c04fe9665af33 (dicek ulang, cocok). Tidak ada kata yang diubah.
HTML diedit di tempat: carousel/karya/T-54-20261209-autoaja/index.html (html_sha256 e7dc51b793bcd3326162a0cea9f8bef7da3bad0ce2908d5983dc050d7f159838).
Render v2: hasil/carousel-T-54-20261209-autoaja-v2/ (qc_sha256 8cdfdc77a929e0d97438411a92d2deb4f3e70af7206af62c959995a003dda3d1). Folder v1 tidak ditimpa.

### Perubahan
- Gambar 4 (masalah berat): busur empat cakram (kembar dengan 5/12 gambar 2) diganti muka jam bulat 300 px tanpa jarum dan tanpa angka: empat seperempat sama besar navy2 berlingkar putih 8 px, celah 16 px, 12 tanda jam redup, di tengah gelembung chat bertitik tiga + bulatan notifikasi putih. Tanpa emas di ilustrasi, tidak ada seperempat yang ditonjolkan. Kalimat pilihan tetap satu baris 48 tebal. Beda dengan 8/12 (papan jam toko berjarum + deret hari).
- Gambar 1: judul jadi "Foto produkmu sering / kelihatan miring?" dua baris, 88 px (96 tidak muat 936 px untuk baris pertama). Frasa "Foto produkmu" tidak dipisah. Pita kamera dipusatkan di antara judul dan isi (dua spasi) supaya tidak muncul lubang baru.
- Gambar 2: lubang isi-kotak ditutup. Judul naik ke margin 400 dan kotak diberi jarak 56 px, jadi jarak isi-kotak sekitar 60 px dan jarak ilustrasi-judul sekitar 110 px.
- Span wordmark transparan diturunkan dari 36 ke 28 px supaya tetap empat tingkat ukuran (96, 88, 48, 28). 88 hanya di judul gambar 1.

### Tidak dikerjakan (keputusan Sari)
- Label sumber "Sumber: Wikipedia, Instagram" tetap, 28 px satu baris (naskah beku).
- Usul naskah opsional (penutup gambar 2, "Tulis jamnya" gambar 4) dan catatan kalender: urusan Penulis/Sari, tidak disentuh.

### Kritik diri v2
- Putaran 1 (slide-01, 02, 04 dibuka): judul 1 dua baris rapi, tapi pita kamera meninggalkan lubang ~170 px di bawahnya; gambar 2 kebalikannya, isi menempel ke kotak (~12 px) karena margin 448 terlalu besar. Diperbaiki (spasi ganda di gambar 1, margin 400 + jarak kotak 56 di gambar 2), render ulang.
- Putaran 2 (slide-01..04, hp-01..04, kontak dibuka): tidak ada teks terpotong/bertumpuk, jarak vertikal seimbang di empat gambar, jam terbaca sebagai jam di hp-04 dan kontak, gelembung chat jelas, tidak ada emas di jam. Catatan kecil: empat tanda jam di posisi 12/3/6/9 jatuh di celah antar seperempat; di HP terbaca sebagai tanda jam, bukan garis lepas.

### Mesin v2
- render.mjs: 4 gambar, 0 temuan, gerak 0/4.
- cek-naskah.py: lolos (naskah 57f9977f…, html e7dc51b7…, qc 8cdfdc77…).
- Kata per gambar: 38 / 41 / 35 / 27 (tidak berubah).
- Hasil diam; tidak mengaku lolos aspek gerak. Tanpa skor sendiri, tidak posting.
