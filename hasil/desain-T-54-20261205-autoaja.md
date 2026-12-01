# Desain T-54-20261205 autoaja (4 gambar mandiri, eksperimen jam posting)

Naskah beku: hasil/naskah-T-54-20261205-autoaja-final.json, SHA256 9fb2e0a910cf5f13bd3e3321abef9463e2d34bb172b2b5f0c0a1e72bf2b6373e (dicek `sha256sum` sebelum kerja, cocok; Satpam putaran 2). Tidak ada kata yang diubah.
HTML: carousel/karya/T-54-20261205-autoaja/index.html (html_sha256 3d123f75fe83758d35d93e74846c5fc6a59669214c6f1ca6e82a15683ecac57a).
Render final: hasil/carousel-T-54-20261205-autoaja/ (slide-01..04, hp-01..04, kontak, grid, strip-01..04, qc.json; qc_sha256 a5fbb52860b4608f842aea8348efc0753b77cd9d024eaf5132203866ae018f70).
Render per putaran: hasil/carousel-T-54-20261205-autoaja-putaran1/, hasil/carousel-T-54-20261205-autoaja-putaran2/. HTML diedit di tempat; hanya versi akhir yang tersimpan.

## Konsep
"Kebiasaan yang diulang": keempat gambar membahas rutinitas sosmed toko yang dibuat tetap (siapkan sekaligus, jam posting, satu warna, satu sapaan). Ikon garis putih di atas navy; emas hanya menandai inti (masalah di judul atau solusi di ilustrasi).
Kerangka dari T-52 hari 1: pelat logo asli 320x96 radius 24 (horizontal-trans-crop-logo.png, 268 px) kiri atas, wordmark teks[0] span transparan di atas pelat, isi redup #C9CBEF, Liberation Sans lokal, garis emas 140x8 tetap. Ilustrasi dan komposisi baru semua, tidak ada yang disalin dari hari 1. Tanpa maskot, foto, fal, gambar AI, jaringan, logo pihak lain, nomor slide, atau "geser". Ilustrasi tanpa teks.
Skala: 96 (judul) / 48 (isi, penutup, kalimat pilihan) / 36 (wordmark transparan) / 28 (label sumber data-kecil).

## Peta per gambar
| # | Tipe | Jangkar | Motif | Komposisi |
|---|---|---|---|---|
| 1 | checklist | "Tiap hari bingung / mau posting apa?" 96, emas "bingung" | deret 7 kartu postingan (seminggu) diikat satu kurung emas (sekali duduk); daftar centang 4 baris | judul atas, deret, pengantar, daftar, penutup berbilah |
| 2 | pertanyaan | "Kamu biasanya / posting jam berapa?" 96, emas "jam berapa?" | garis hari dengan 5 cakram sama besar, sama warna, jarak sama (terbit, siang, terbenam, bulan, acak); tanpa emas di ilustrasi | ilustrasi lebar di atas, judul rendah-kiri, kalimat pilihan satu baris utuh, panel emas |
| 3 | tips + sumber | "Feed kamu / ganti warna / tiap posting?" 96, putih | grid feed 3x3, isi kotak beda tapi garis tepi emas sama (satu warna utama) | judul kiri + grid kanan, isi lebar, kotak navy2, label sumber satu baris di kaki |
| 4 | kesalahan | "Minggu lalu santai, / minggu ini / kaku banget?" 96, emas "santai," dan "kaku" | dua wajah akun (santai vs kaku) dengan panah tukar emas = ganti-ganti | wajah kanan atas sejajar pelat, judul tiga baris, isi, penutup berbilah |

Motif: bilah emas penutup = 1 dan 4; kartu/kotak postingan = 1 (deret) dan 3 (grid); panel emas = 2; kotak navy2 = 3; cakram jam = 2; wajah = 4.
Gambar 2: kalimat "Pagi, siang, sore, malam, atau gak tentu?" satu `<p>` satu baris (48 bold, letter-spacing -1, nowrap), bukan tombol per kata. Lima ikon tidak diletakkan di atas kata masing-masing dan tidak ada yang beda warna/ukuran/posisi, supaya tidak ada jam yang terkesan disarankan. Garis hari lurus (bukan busur) supaya siang tidak jadi titik tertinggi.

## Kritik diri
- Putaran 1 (render -putaran1, mesin 0 temuan): G3 judul pecah 4 baris, "posting?" sendirian (kolom judul terlalu sempit karena grid 336 px). G2 lima cakram r90 saling menempel. G4 isi berakhir satu kata "balasan." dan judul tanpa emas sehingga lemah di grid.
- Putaran 2 (render -putaran2, mesin 0 temuan): grid G3 jadi 288 px, gap 32, judul 3 baris rapi; cakram G2 r80; G4 kutip "kak" tanpa nowrap + isi max 880 px, baris terakhir "semua balasan."; emas G4 di pasangan "santai," / "kaku". Temuan baru: G3 emas di judul ("ganti warna" = masalah) dan emas di grid (= solusi) memakai warna sama untuk dua arti; ruang kosong ~145 px antara isi dan kotak.
- Putaran 3 (final): judul G3 putih semua, emas di G3 hanya bingkai grid (satu warna) + garis; spasi dibagi di atas dan bawah isi. Dibuka slide-01..04, hp-01..04, kontak, grid, strip-02. Tidak ada teks terpotong/bertumpuk, kalimat pilihan G2 satu baris utuh dan terbaca di hp-02, label sumber G3 satu baris terbaca di hp-03.

## Mesin
- render.mjs: 4 gambar, 0 temuan, gerak 0/4.
- cek-naskah.py: lolos (naskah 9fb2e0a9…, html 3d123f75…, qc a5fbb528…).
- qc-ringkas: kata per gambar 38 / 25 / 54 / 47.

## Catatan jujur
- Hasil diam. Tidak ada gerak, tidak mengaku lolos aspek gerak. Strip identik per frame.
- Kata G3 (54) dan G4 (47) di atas target sekitar 30; isi dari naskah beku, tidak dipotong. Kalau Kritikus menilai terlalu padat, itu urusan Penulis/Satpam.
- Ikon terbit (G2 #1) dan terbenam (#3) hanya dibedakan arah panah; di kontak.png kecil masih terbedakan, tapi tipis.
- Wajah G4 belum jelas terbaca sebagai "akun yang sama" (dua lingkaran sama, tanpa penanda akun). Bisa dinilai Kritikus.
- G4 tidak menggambar solusinya (satu sapaan), hanya kesalahannya.
- grid.png menampilkan gambar 1 tiga kali (cara kerja alat); keterbacaan tiap gambar dicek di kontak.png.
- Palet dan font masih perkiraan sistem. Belum ada kritik eksternal. Tidak posting, tanpa skor sendiri.

## v2 (sesudah kritik eksternal putaran 1)
Naskah beku baru: hasil/naskah-T-54-20261205-autoaja-final.json, SHA256 3358286ccbc7b9c65f4dd6bc281c9bf0d695c17f168061549322d3623ab61e35 (dicek `sha256sum`, cocok; Satpam putaran 3). Teks HTML disamakan kata per kata; tidak ada kata yang diubah Desainer.
HTML: carousel/karya/T-54-20261205-autoaja/index.html (diedit di tempat), html_sha256 d5f45278771bd15b6ad6e59f98701133dd3b516f22497cd5f33ebc1fd64efb84.
Render final v2: hasil/carousel-T-54-20261205-autoaja-v2/ (qc_sha256 ee9dc34c7dd6b0fe41f32f1cce58194b55a7d556a713cdd4ce38af3161abe354).
Render per putaran: hasil/carousel-T-54-20261205-autoaja-v2-putaran1/, hasil/carousel-T-54-20261205-autoaja-v2-putaran2/. Folder v1 tidak ditimpa.

### Perubahan
- G3: isi sudah memakai kalimat naskah baru ("Di desain merek, warna memang bisa jadi ciri yang selalu muncul, …"); frasa "misalnya buat latar atau garis tepi" sudah pindah ke caption oleh Sari. Tata letak tetap. Label sumber tetap 28 px satu baris (keputusan Sari untuk seri ini).
- G4 judul: "Balasanmu / minggu lalu santai, / minggu ini kaku?" 96 px, tiga baris (baris terakhir tiga kata). Emas hanya "santai" dan "kaku"; koma dan tanda tanya putih, di luar span emas.
- G4 isi: koma setelah “kak” dikeluarkan dari span tebal, jadi redup regular.
- G4 ilustrasi: dua wajah diganti dua gelembung balasan tanpa teks dari avatar toko identik (avatar 80 px, ikon toko garis putih, dipakai ulang dengan `<use>` supaya persis sama). Kiri: gelembung bulat + garis bergelombang (santai). Kanan: gelembung siku + garis lurus (kaku). Panah tukar emas di tengah. Area x528-1008, y72-284. Avatar 80 px, bukan 96 seperti usul Kritikus, karena tinggi pita di atas judul tidak cukup tanpa menggeser judul.
- G2: ikon terbenam dibedakan dari terbit: cakrawala lebih tinggi, matahari tinggal tudung kecil, panah turun di bawah garis, sinar di atas. Ukuran, warna, jarak lima cakram tidak berubah; tetap tanpa emas di ilustrasi.

### Kritik diri v2
- Putaran 1 (-v2-putaran1, mesin 0 temuan): avatar 64 px terlalu kecil di hp; garis gelombang kiri mepet tepi gelembung; tudung terbenam tanpa sinar kurang terbaca sebagai matahari (mirip payung).
- Putaran 2 (-v2-putaran2, mesin 0 temuan): avatar 80 px, gelombang diberi ruang kanan, gelembung kanan tidak lagi menyentuh batas 1008, sinar terbenam ditambah. Dibuka slide-02/03/04, hp-04, kontak: terbit vs terbenam terbedakan di kontak, dua avatar terbaca sama, emas hanya di dua kata judul + panah + garis.
- Final (-v2): render tanpa perubahan dari putaran 2. Dibuka kontak.png, hp-02.png.

### Mesin v2
- render.mjs: 4 gambar, 0 temuan, gerak 0/4.
- cek-naskah.py: lolos (naskah 3358286c…, html d5f45278…, qc ee9dc34c…).
- qc-ringkas: kata per gambar 38 / 25 / 49 / 47.

### Catatan jujur v2
- Hasil diam, tidak mengaku lolos gerak.
- G3 (49 kata) dan G4 (47 kata) masih di atas target sekitar 30; urusan naskah. Usul opsional Kritikus memakai versi caption untuk kalimat 1 G4 tidak dipakai di naskah beku ini.
- G3 punya ruang kosong ~120 px di atas dan di bawah isi karena isi jadi lebih pendek; dibiarkan seimbang, tidak menambah ornamen.
- Avatar G4 80 px (usul 96 px).
