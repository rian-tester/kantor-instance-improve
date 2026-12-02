# Desain T-55 19/12/2026 autoaja (4 gambar mandiri, hari 18)

Desainer, 01/12/2026. Brief: hasil/brief-T-54-desainer.md + hasil/brief-T-55-penggantian.md (yang kedua menang).

## Berkas
- Naskah beku: hasil/naskah-T-55-20261219-autoaja-final.json, SHA256 `efd8b153018190c497f699ee2c4d346b64dc7087a3916db71486c2868033aca4` (versi sesudah Sari menerapkan catatan 1 Satpam putaran 3, "barang andalanmu"; hash putaran 3 asli `ac82570…` sudah tidak berlaku).
- cek-bahasa sebelum menggambar: `python3 alat/cek-bahasa.py --json --naskah …` → `[]`, 0 temuan.
- HTML: carousel/karya/T-55-20261219-autoaja/index.html, SHA256 `7342fd2c5ea798d4d584022fe57635ea5733b01c33f619eeaf68860db4bdecb6`
- Render final: hasil/carousel-T-55-20261219-autoaja/ (slide-01..04, hp-01..04, kontak, grid, strip-01..04, qc.json)
- qc.json SHA256 `26a1f9ad0e2cfd11e04648a2c92646e646be1cd017e4d86547cf9f842e868fd7`

## Konsep
"Siapa yang ngasih tau pembeli": tiap gambar menggambar jalan info sampai ke pembeli. Seri sama dengan T-52/T-54/T-55
(navy, judul putih tebal 96, garis emas 140x8, pelat logo asli 320x96 + wordmark teks[0] span transparan, Liberation Sans lokal,
skala 96/48/36/28). Emas cuma menandai inti. Ilustrasi garis tanpa teks. Tanpa gelembung chat, foto produk, etalase/rak/papan nama,
ikon @, layar tag, tombol jajak pendapat, logo platform.

| Gambar | Tipe | Jangkar | Motif | Susunan |
|---|---|---|---|---|
| 1 | analogi | "Postinganmu dilihat, / siapa yang / jelasin barangnya?" (emas "jelasin barangnya?") | penjaga toko bercelemek menunjuk label gantung (garis emas) di tumpukan kain, panah putus-putus emas ke HP yang caption-nya punya garis emas yang sama | judul atas, isi, pita lebar, penutup di panel emas |
| 2 | kesalahan | "Nama akunmu / beda di Instagram / dan TikTok?" (emas "beda") | tiga kolom cari dengan bilah nama beda bentuk (redup) → panah emas → tiga kolom cari dengan bilah nama emas yang sama | judul atas, dua kolom isi kiri / kolom cari kanan, penutup di kotak navy2 |
| 3 | definisi | "Pembeli bikin / konten soal / tokomu, / namanya apa?" (emas "namanya apa?") | pembeli menenteng tas belanja bertitik emas (tokomu), tiga kartu keluar darinya: video, lembar tulisan, bintang testimoni | ilustrasi kanan sejajar judul, isi lebar, panel emas, label sumber 28 px satu baris |
| 4 | pertanyaan | "Aplikasi / favoritmu juga / yang paling banyak / bawa pembeli?" (emas "paling banyak bawa pembeli?") | timbangan dua sisi seimbang: ikon aplikasi berhati (favorit) vs ikon aplikasi berkeranjang (bawa pembeli), titik tumpu emas | judul atas, kalimat pilihan utuh 3 baris, timbangan lebar di tengah, penutup berbilah |

Motif maks 2 gambar: sosok orang 1 dan 3; panel emas 1 dan 3; panah emas 1 dan 2; kotak navy2 2; bilah 4; HP 1; kolom cari 2; timbangan 4.
Bedanya dengan hari lain: G1 bukan etalase/rak/papan nama (11/12 G1 papan nama, 15/12 G2 rak, 20/12 G3 rak) dan bukan blok caption 20/12 G1;
G3 tanpa @/layar tag/kartu di paket (18/12 G4) dan tanpa jalur ke toko (7/12 G4); G4 timbangan di tengah dengan judul di atas, bukan
tiga jalur ke toko dengan ilustrasi di atas (7/12 G4), dan kalimat pilihan satu kalimat utuh, bukan tombol.

## Kritik diri
Putaran 1 (render pertama, mesin 1 temuan):
- G4 penutup keluar area aman bawah; judul tiga baris membuat "pembeli?" sendirian di baris terakhir. Perbaikan: judul dipatah jadi 4 baris
  ("Aplikasi / favoritmu juga / yang paling banyak / bawa pembeli?"), timbangan dipadatkan 300 → 196 px.
- G4 ikon kanan dan G3 tas belanja kebaca seperti gembok. Perbaikan: G4 jadi keranjang belanja, G3 tas trapesium dengan tali lebar dan rendah.
- G3 ilustrasi terlalu mepet "Pembeli bikin". Perbaikan: ilustrasi digeser ke kanan (x 772), pembeli di kanan, kartu di kiri.
Putaran 2 (mesin 0):
- G3 badan pembeli terbuka di bawah (kayak kepotong), tas melayang. Perbaikan: badan ditutup, lengan turun memegang tali tas.
- G1 sosok belum kebaca "penjaga toko". Perbaikan: ditambah celemek.
Putaran 3 (mesin 0):
- G3 ruang kosong besar antara isi dan panel. Perbaikan: judul dan ilustrasi turun 16–24 px; komentar konsep dirapikan. Dicek ulang di kontak, slide-03, hp.
Dibuka: kontak.png, slide-01..04.png, hp-01/03/04.png, grid.png, strip-01.png.

## Hasil mesin
- Render: `{"jumlah_slide":4,"total_temuan":0,"gerak":0}`
- qc-ringkas: 4 slide, 0 temuan, gerak 0/4; kata per slide 1:36 2:41 3:41 4:36 (termasuk wordmark dan judul).
- cek-naskah: `lolos: true`, naskah/html/qc hash seperti di atas.

## Catatan jujur
- Hasil diam. Tidak ada gerak; tidak mengaku lolos aspek gerak.
- Jumlah kata per gambar 36–41 (hitungan mesin, termasuk wordmark dan judul), di atas pedoman sekitar 30. Naskah beku, tidak diubah.
- G3 masih ada ruang kosong sedang di atas panel emas (isinya cuma 4 baris). Disengaja dibiarkan napas, bukan ditambal ornamen.
- G2 dan G4 sama-sama memakai bentuk dua sisi (sebelum/sesudah, kiri/kanan), tapi arahnya beda (vertikal di kolom kanan vs horizontal lebar).
- Maskot semut belum ada asetnya, jadi tidak dipakai (sesuai seri).
- Belum lewat Kritikus.
