# Desain T-54-20261211 autoaja (4 gambar mandiri, eksperimen jam posting)

Naskah beku: hasil/naskah-T-54-20261211-autoaja-final.json, SHA256 e661e987b7d8e0e741a535a9f53068466c3d192df6bc08e1b2fa3f740ce2b286 (dicek `sha256sum`, cocok). Lolos Satpam putaran 2. Teks tidak diubah satu kata pun.
HTML: carousel/karya/T-54-20261211-autoaja/index.html (html_sha256 a9529348329c3a8b35f06855e23bfb61ffaa17730373a3901dd6c99b92cecd62).
Render: hasil/carousel-T-54-20261211-autoaja/ (slide-01..04, hp-01..04, kontak, grid, strip-01..04, qc.json; qc_sha256 a069118eab740b9807801675b6a6c6a38110b62836daf3185d66d86d5de17007).

## Konsep
"Profil toko dari mata pembeli". Seri sama dengan hari 1 (T-52 v3) dan T-54 lain: navy, judul putih tebal, garis emas 140x8, ikon garis putih, pelat logo asli 320x96 radius 24 (horizontal-trans-crop-logo.png, logo 268 px) kiri atas, wordmark teks[0] sebagai span transparan di atas pelat. Tiap gambar menggambar satu bagian profil yang dilihat pembeli: papan nama = bio, petak feed dengan satu postingan tersemat, produk yang ditanya tapi absen dari feed, kartu kontak yang buntu. Emas hanya menandai inti masalah/solusi.
Tanpa nomor slide, tanpa "geser", tanpa maskot, tanpa foto/fal/gambar AI/jaringan, tanpa logo pihak lain (Instagram dan WA cuma kata). Ilustrasi tanpa teks dan tanpa angka.
Font Liberation Sans lokal. Skala 112 (judul 4) / 96 (judul 1-3) / 48 (isi, penutup) / 36 (wordmark transparan); 28 hanya label sumber gambar 2 (data-sumber data-kecil, satu baris, tanpa padding, elemen terakhir sesuai urutan naskah).

## Peta per gambar (tipe | jangkar | motif)
| No | Tipe | Jangkar | Komposisi dan motif |
|---|---|---|---|
| 1 | analogi | "Bio Instagram itu / papan nama tokomu" 96, "papan nama" emas | judul atas; pita analogi: papan nama gantung (penyangga + rantai) = kartu profil (avatar, nama redup, dua baris bio putih), tanda sama emas di tengah, panah putus-putus "orang lewat" di kaki; isi lebar; penutup berbilah |
| 2 | tips | "Postingan pentingmu / udah tenggelam / di profil?" 96, "tenggelam" emas | judul atas; dua kolom: isi kiri / petak feed 3x4 kanan yang makin redup ke bawah, SATU petak kiri atas bertepi emas + bintang + pin emas, petak asal di bawah putus-putus emas dengan panah naik; panel emas penutup; label sumber |
| 3 | pertanyaan | "Produk paling / sering ditanya, / jarang diposting?" 96, "jarang diposting?" emas | ilustrasi di atas (di bawah pelat): toples produk dikelilingi tanda tanya -> petak feed berisi produk lain, satu petak kosong putus-putus emas; judul di bawah ilustrasi; isi; kotak navy2 penutup |
| 4 | kesalahan | "Nomor WA / di profil udah / gak aktif?" 112, "gak aktif?" emas | judul besar atas; isi; alur di kaki: pembeli -> kartu kontak (telepon dicoret emas, tautan putus dengan percik emas, baris cara pesan kosong putus-putus emas) -> panah putus-putus mentok ke dinding; penutup berbilah |

Motif (maks 2 gambar): bilah penutup = 1 dan 4; panel emas = 2; kotak navy2 = 3; petak feed = 2 dan 3; kartu profil/kontak = 1 dan 4; papan nama = 1; pin = 2; toples + tanda tanya = 3; pembeli + dinding = 4. Garis emas 140x8 = elemen tetap.
Komposisi: 1 judul atas + pita analogi lebar di tengah; 2 judul atas + dua kolom teks|ilustrasi tinggi; 3 ilustrasi atas + judul di tengah-bawah; 4 judul 112 atas + alur lebar di kaki. Empat susunan berbeda.
Gambar 2: hanya satu petak bertanda pin, tanpa angka/jumlah.

## Kritik diri (3 render, folder yang sama)
- Putaran 1 (slide-01..04): gambar 2 baris terakhir judul satu kata ("profil?") -> dipatah manual "Postingan pentingmu / udah tenggelam / di profil?". Gambar 1 penutup terpatah di tanda hubung "bio- / mu" -> "bio-mu" dibungkus span nowrap (kata tidak berubah). Gambar 2 pin terbaca seperti panah -> diganti pin payung (kepala bulat, leher, jarum). Gambar 4 ikon telepon dan tautan terlalu kecil dan berantakan -> telepon digambar ulang, tautan jadi dua mata rantai terpisah dengan percik emas.
- Putaran 2 (slide-02, slide-04): tautan gambar 4 jadi terlalu besar dan menabrak garis coret telepon serta ikon daftar -> diskala 0,72. Pin gambar 2 diperbesar 1,2 dan bintang digeser supaya jarum tidak menutupi bintang.
- Putaran 3 (slide-02, slide-04, kontak, hp-01..04): tidak ada teks terpotong/bertumpuk, judul tanpa baris terakhir satu kata, label sumber gambar 2 satu baris terbaca di hp-02, ilustrasi tidak menabrak teks.
- Render putaran 1-2 tertimpa di folder yang sama (hanya tata letak/ilustrasi, naskah tetap). Temuan tercatat di sini.

## Mesin
- render.mjs: 4 gambar, 0 temuan, gerak 0/4.
- qc-ringkas: kata per gambar 38 / 39 / 29 / 37 (termasuk wordmark, penutup, label sumber).
- cek-naskah.py: lolos (naskah e661e987…, html a9529348…, qc a069118e…).

## Catatan jujur
- Gambar diam. Tidak mengaku lolos aspek gerak.
- grid.png menampilkan gambar 1 berulang (cara kerja alat); keterbacaan tiap gambar di grid dicek lewat kontak.png.
- Jumlah kata 37-39 di gambar 1, 2, 4, di atas target sekitar 30; isi mengikuti naskah beku.
- Ikon di kartu kontak gambar 4 (telepon, tautan, daftar) kecil (sekitar 50 px); di hp-04 masih terbaca sebagai telepon dicoret dan tautan putus, tapi itu bagian paling lemah secara visual.
- Ikon produk di petak feed gambar 3 generik (tas segi lima, cangkir, bulat, segitiga, kotak); fungsinya cuma "produk lain", bukan produk nyata.
- Kartu profil gambar 1 dan petak feed gambar 2-3 ikon karangan umum tanpa teks, bukan tangkapan UI asli Instagram.
- Penutup gambar 1 memakai span nowrap pada "bio-mu" agar tidak terpatah di tanda hubung; teks tidak berubah dan cek-naskah lolos.
- Palet dan font masih perkiraan sistem, belum dikonfirmasi owner. Maskot tidak dipakai.
- Belum ada kritik eksternal. Tidak posting. Tanpa skor sendiri.
