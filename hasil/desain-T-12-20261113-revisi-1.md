# Desain T-12-20261113 (late30_studio, Alien: Isolation), revisi 1

Teks: hasil/naskah-T-12-20261113-final.json, SHA256 00d4041d736003c64ec325777345cb05cb1ce99dcc349d54041984d012a22fbd (diverifikasi sebelum kerja).
HTML: carousel/karya/T-12-20261113/index.html. Render: hasil/carousel-T-12-20261113/ (kontak, slide, hp, grid, strip, qc.json).
Status: belum dikritik Kritikus, belum disetujui owner, tidak diposting.

## Konsep
Denah ruangan dari atas dengan dua "otak". Direktur = lingkaran bidik kuning yang tahu titik pemain (krem). Alien = siluet pink buatan sendiri dengan kerucut pandang kuning dan cincin suara pink. Di sisi alien, posisi pemain digambar lingkaran putus-putus bertanda tanya. Tidak ada teks di dalam ilustrasi, tanpa screenshot/materi game, tanpa ikon pustaka.

| Slide | Tipe | Jangkar | Motif |
|---|---|---|---|
| 1 | cover | Alien di Alien: Isolation gak tahu posisi pastimu | denah + kerucut + bidik, lockup di bidang kecil |
| 2 | poin | Alien dikendalikan dua sistem | node+kabel (dua node sama tinggi) |
| 3 | fakta (kuning) | Direktur tahu posisimu, alien gak tahu titik pastinya | denah dua panel kiri-kanan |
| 4 | poin visual | Alien harus mencari sendiri | kerucut makin terang 3 tahap + cincin suara |
| 5 | poin | Alien juga bisa lupa | jejak titik memudar |
| 6 | penutup | Yang bisa kamu lakuin + ajakan | tiga petak aksi, bidang krem, lockup terang besar |

Hitungan motif: denah 1,3; node+kabel 2; kerucut 1,2,3,4,6 sebagai bahan gambar (lihat kelemahan); jejak pudar 5,6; lockup 1,6. Lima dari enam tipe.

## Hasil cek
- Render: 6 slide, 0 temuan, gerak 0/6.
- cek-naskah: lolos true (html sha256 9ab0d2c1c97a16b1f4a6a7db4a0bd436b6665d5b6b0d098152600c0a22f1a55f, qc sha256 40b587def8fa2023a525fa34b72742783b737a81cd53eb9df58318f50326ff05).
- Kata per slide: 21, 28, 30, 33, 30, 31.
- Dua putaran kritik diri: putaran 1 (jarak kosong judul-isi di S1/S2/S3/S5/S6, kerucut S4 terpotong di tepi, titik S5 transparan menampakkan garis, titik S5 kiri terpotong, lockup S6 kecil) lalu diperbaiki dan dirender ulang; putaran 2 cek ulang semua PNG.

## Kelemahan jujur
1. Alien (kerucut pandang) muncul di slide 1,2,3,4,6 sebagai karakter gambar. Itu tokoh konsep, tapi pembaca Kritikus bisa menghitungnya sebagai motif lebih dari dua slide.
2. S4 strip waktu: tiga baris (terang bertahap) dan segitiga kuning kecil sebagai panah waktu kurang jelas; tidak ada label (teks naskah tidak boleh ditambah).
3. S5 alien di pojok kanan bawah agak melayang tanpa hubungan jelas dengan jejak; ruang kosong di bawah node.
4. S6 petak aksi kecil (296 px) dan cover masih padat di bawah; lockup S6 besar tapi area krem di antara ajakan dan lockup agak lengang.
5. Kontras kerucut/jejak redup (opasitas rendah) di S4 baris 1 dan S5 titik tertua disengaja, tapi ujung pudarnya dekat batas terbaca.
6. Font: Liberation Sans dan DejaVu Sans Mono dari font sistem (sementara, sesuai sistem desain); font final owner belum ada.
7. Satu fakta sumber (artikel Game Developer 2020); area umum tidak digambarkan karena belum terverifikasi.

## Gerak
Statis, tanpa CSS/SMIL. Tidak mengaku lolos aspek gerak. strip-NN identik antar frame.
