# Desain T-54-20261215 autoaja (4 gambar mandiri, eksperimen jam posting)

Naskah beku: hasil/naskah-T-54-20261215-autoaja-final.json, SHA256 cf8214380064da2a80b45190b4fea21ee69b2350f4e8707845a5fab928805750 (dicek `sha256sum`, cocok). Lolos Satpam putaran 2. Teks tidak diubah satu kata pun.
HTML: carousel/karya/T-54-20261215-autoaja/index.html (html_sha256 af50152b206bda810852860a3e45690d2f2775ea3e3fb1d3c9ee90aa5b29b350).
Render: hasil/carousel-T-54-20261215-autoaja/ (slide-01..04, hp-01..04, kontak, grid, strip-01..04, qc.json; qc_sha256 8ba64eaef8e97639dc1641170cee6a9297890f79381c491f1eba0b4825370aeb).

## Konsep
"Tempat barang dilihat". Seri sama dengan hari 1 (T-52 v3): navy, judul putih tebal, garis emas 140x8 di x72, ikon garis putih, pelat logo asli 320x96 radius 24 (horizontal-trans-crop-logo.png, logo 268 px) kiri atas, wordmark teks[0] sebagai span transparan di atas pelat. Tiap gambar menggambar di mana mata pembeli jatuh: satu bingkai postingan untuk satu produk (sisanya antre), rak toko dengan garis pandang sejajar mata, HP yang dipegang sejauh satu lengan, dan kipas empat kartu jenis konten. Emas hanya menandai inti, tidak ikut tanda baca ("?" tetap putih).
Tanpa nomor slide, tanpa "geser", tanpa maskot, tanpa foto/fal/gambar AI/jaringan, tanpa logo pihak lain (Instagram cuma kata). Ilustrasi tanpa teks.
Font Liberation Sans lokal. Skala 96 (judul 2-4) / 88 (judul 1) / 48 (isi, penutup, kalimat pilihan) / 36 (wordmark transparan); 28 hanya label sumber gambar 2 (data-sumber data-kecil, satu baris, tanpa padding, elemen terakhir sesuai urutan naskah). 112 tidak dipakai hari ini.

## Peta per gambar (tipe | jangkar | motif)
| No | Tipe | Jangkar | Komposisi dan motif |
|---|---|---|---|
| 1 | tips | "Satu postingan bahas / lima produk sekaligus?" 88, dua baris, emas "lima produk sekaligus" | judul di bawah pelat; bingkai postingan bertepi emas berisi satu toples; empat produk lain (botol, kaos, cangkir, kardus) di bingkai putus-putus dengan panah redup ke kanan (buat besok); isi lebar; penutup di kotak navy2 |
| 2 | analogi | "Barang paling dicari / ditaruh di rak bawah?" 96, emas "rak bawah" | adegan lebar di atas (sebelah pelat): pembeli berdiri, garis pandang emas sejajar mata ke rak atas (slot kosong emas), toples putih di rak bawah dengan panah naik lewat luar rak; judul di bawah adegan; penutup berbilah; label sumber di kaki |
| 3 | kesalahan | "Tulisan di gambar / harus di-zoom dulu?" 96, emas "di-zoom dulu" | adegan kanan atas: kepala-badan, lengan lurus, tangan memegang HP berisi gambar + dua baris tulisan tebal besar; ukuran emas "satu lengan" dari mata ke HP; judul di bawah; penutup di panel emas |
| 4 | pertanyaan | "Konten apa yang / paling susah / kamu bikin?" 96, emas "paling susah" | judul di bawah pelat; isi; kipas empat kartu sama besar tanpa emas, urut sesuai kalimat (tombol putar, kamera, baris + pensil, cincin story + avatar); kalimat pilihan satu baris utuh 48 tebal putih tanpa penonjolan; penutup di panel emas |

Motif (maks 2 gambar): produk barang = 1 dan 2; orang/kepala = 2 dan 3; panel emas = 3 dan 4; kotak navy2 = 1; bilah = 2; bingkai postingan = 1; rak = 2; HP = 3; kipas kartu = 4. Garis emas 140x8 = elemen tetap, semua di x72.
Kerangka "judul di bawah pelat + ilustrasi" hanya gambar 1 dan 4. Gambar 2 adegan lebar di atas lalu judul; gambar 3 adegan kanan atas lalu judul.
Lintas hari: tidak memakai etalase berkanopi (3/12) atau petak feed (11/12) di gambar 2; tidak memakai matahari/jam/cakram (5/12, 9/12) di gambar 4. Kartu jenis konten berbentuk kipas belum pernah dipakai.

## Kritik diri (3 render, folder yang sama)
- Putaran 1 (mesin 5 temuan "numpuk"): patahan judul memakai span nowrap per baris, kotak span bertumpuk. Span dibuang, judul memakai `<br>` + nowrap di h1. Render ulang: 0 temuan.
- Putaran 1 (mata, slide-01..04): SVG absolut gambar 2 dan 3 menimpa judul (mesin tidak menangkap SVG absolut); ruang kosong ~150 px di gambar 2 (isi ke penutup) dan ~170 px di gambar 3; panah naik gambar 2 menembus rak tengah dan menabrak barang; penutup gambar 4 patah "di / komentar". Perbaikan: judul 2 turun ke y520, judul 3 ke y500; rak digeser kiri, toples dan slot emas pindah ke kolom kanan, panah lewat luar rak; penutup 4 dipatah manual setelah koma ("Tulis pilihanmu di komentar, / plus alasannya.").
- Putaran 2 (mata, slide-02..04, kontak, hp-02): gambar 2 dan 3 terasa kembar di kontak (orang + garis pandang titik-titik ke benda di kanan). Garis pandang gambar 3 dibuang, ukuran emas satu lengan jadi satu-satunya penunjuk. Badan gambar 3 terpotong datar tanpa garis: path ditutup.
- Putaran 3: dibuka slide-03, hp-01..04, kontak, grid, strip-04. Tidak ada teks terpotong/bertumpuk, kalimat pilihan utuh satu baris, label sumber terbaca di hp-02, jarak kosong terbesar ~80 px (gambar 3 isi ke panel).
- Render putaran 1-2 tertimpa di folder yang sama (naskah tidak berubah, cuma tata letak). Temuan tiap putaran tercatat di sini.

## Mesin
- render.mjs: 4 gambar, 0 temuan, gerak 0/4.
- qc-ringkas: kata per gambar 37 / 42 / 33 / 29 (termasuk wordmark, penutup, label sumber).
- cek-naskah.py: lolos (naskah cf821438…, html af50152b…, qc 8ba64eae…).

## Catatan jujur
- Gambar diam. Strip identik, tidak mengaku lolos aspek gerak.
- Judul gambar 1 memakai 88 px, bukan 96: di 96 "lima produk sekaligus?" tidak muat 936 px, dan patahan tiga baris memaksa "sekaligus?" jadi baris satu kata atau memisah "lima / produk". Skala tetap empat tingkat (96/88/48/36), 112 tidak dipakai. Kalau Kritikus tetap mau 96, naskah judul perlu dipendekkan lewat Penulis/Satpam.
- Judul gambar 2 baris kedua "ditaruh di rak bawah?" lebarnya ~930 px, mepet tepi aman kanan (masih di dalam 1008, mesin 0 temuan).
- Kalimat pilihan gambar 4 lebar ~907 px di 48 tebal, satu baris; tidak ada pilihan yang ditonjolkan (putih semua, kartu sama besar tanpa emas).
- Gambar 2 dan 3 sama-sama memakai figur orang (motif 2 gambar, batas maksimal). Bentuk adegannya beda (rak lebar vs lengan + HP kanan atas), tapi Kritikus bisa menilai mirip.
- Barang di rak gambar 2 cuma kotak membulat (barang umum), bukan produk spesifik; toples putih jadi satu-satunya barang yang jelas.
- Gambar 2 kata 42 (dengan label sumber), di atas patokan ~30; isi mengikuti naskah beku.
- grid.png cuma menampilkan gambar 1 tiga kali (cara kerja alat); keterbacaan tiap gambar di grid dicek lewat kontak.png.
- Palet dan font masih perkiraan sistem, belum dikonfirmasi owner. Maskot tidak dipakai.
- Belum ada kritik eksternal. Tidak posting. Tanpa skor sendiri.

## v2 (sesudah kritik putaran 1)
Naskah beku baru: hasil/naskah-T-54-20261215-autoaja-final.json, SHA256 18bdd4e39b956a2f0253b13168b1a14358f95f8398b9ccc6a7d677d44d0d0283 (dicek `sha256sum`, cocok; lolos Satpam putaran 3). Teks gambar 2 disamakan kata per kata, tidak ada kata yang diubah.
HTML diedit di tempat: carousel/karya/T-54-20261215-autoaja/index.html (html_sha256 2da22803c60b42f007622e6de52c65b7f6e5365b3ee49fdd84440c7609cde592).
Render: hasil/carousel-T-54-20261215-autoaja-v2/ (qc_sha256 7b31c4edd5507d087e3b45e8fdeb2b4a3bab4abd468aa00f5b92c1e4f4437285). Folder lama tidak ditimpa.

### Perubahan
| No | Tipe | Jangkar | Komposisi dan motif v2 |
|---|---|---|---|
| 2 | analogi | "Barang paling dicari / ditaruh di rak bawah?" 96, emas pindah ke "paling dicari" | adegan atas dua bagian. Kiri = fakta: pembeli, rak tiga susun, pita emas transparan setinggi satu rak sejajar mata (tepi atas-bawah emas 4 px), pouch putih di rak bawah dengan panah naik lewat luar rak ke pita. Kanan = padanan: satu bingkai foto produk bersudut jendela bidik, bidang emas transparan di tengah berisi pouch yang sama, bekas pouch putus-putus redup di pojok bawah dengan panah ke tengah. Tanpa profil/feed/baris atas, tanpa slot putus-putus emas, tanpa toples. Barang rak: kaleng, kotak susu, botol, kardus, pouch. |
| 1 | tips | tetap | bingkai antre 118 px, celah 24 px (dulu 128 px, celah ~10-12 px) |
| 3 | kesalahan | tetap | lengan turun ke y340, tangan di kaki HP (y318-382); dua baris tulisan di layar bebas (y254/290) |
| 4 | pertanyaan | tetap | tidak diubah (catatan Kritikus: tidak wajib) |
Emas di gambar 2 satu makna: "tempat yang paling dilirik / barang paling dicari". Judul emas "paling dicari", pita sejajar mata dan bidang tengah foto memakai emas transparan yang sama; rak bawah dan pojok bawah tidak emas.

### Kritik diri v2 (2 render, folder v2)
- Putaran 1 (slide-01..03): G1 celah terbaca, G3 tulisan HP bebas. G2: emas transparan 0.24 di atas navy jadi cokelat keruh, pita tidak terbaca emas; bekas pouch di pojok terlalu kecil (40 px) dan tidak terbaca barang yang sama. Perbaikan: opasitas 0.34 + tepi emas 4 px pada pita dan bidang tengah; bekas pouch diperbesar ~66 px, panah dipendekkan agar ujungnya tidak menyentuh pouch.
- Putaran 2 (slide-02, slide-04, hp-02, hp-03, kontak): tepi emas terbaca, adegan rak dan bingkai foto terbaca di hp-02; isi gambar 2 empat baris, baris terakhir "pojok bawah." dua kata; label sumber satu baris 28 px. Tidak ada teks terpotong/bertumpuk.

### Mesin v2
- render.mjs: 4 gambar, 0 temuan, gerak 0/4. qc-ringkas: kata 37 / 42 / 33 / 29.
- cek-naskah.py: lolos (naskah 18bdd4e3…, html 2da22803…, qc 7b31c4ed…).

### Catatan jujur v2
- Isi pita emas transparan masih agak kecokelatan di atas navy; yang membuatnya terbaca emas adalah tepi 4 px.
- Bingkai foto kanan cuma ditandai sudut jendela bidik; kalau Kritikus belum membacanya sebagai "foto produk", bisa ditambah ikon kecil, tapi teks isi sudah menyebut foto produk.
- Gambar 2 masih 42 kata (naskah beku). Bekas pouch di pojok kecil di grid, terbaca di hp-02.
- Motif produk barang tetap di gambar 1 dan 2 (maks 2). Gambar 4 tetap kerangka poling ketiga seri (Kritikus: tidak wajib diubah hari ini).
- Gambar diam, tidak mengaku lolos aspek gerak. Tanpa skor sendiri, tidak posting.
