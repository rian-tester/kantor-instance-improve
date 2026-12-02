# Desain T-55 17/12 autoaja (hari 16, 4 gambar mandiri)

Desainer, 01/12/2026. Brief: hasil/brief-T-54-desainer.md + hasil/brief-T-55-penggantian.md (yang kedua menang).

## v2 (revisi sesudah Kritikus putaran 1 BELUM LOLOS)
- Naskah beku BARU: hasil/naskah-T-55-20261217-autoaja-final.json, SHA256 627489237b34e4877cb7f5a4d3b10b27c426d28eb4198c47b5abd00ba2c9c28c
  (dicek `sha256sum`, cocok; cek-bahasa `[]` dijalankan Sari). Satu-satunya perubahan teks di HTML: panel G4 jadi
  "Mereka biasanya paling sering beli apa?". Kata lain tidak diubah.
- HTML (diedit di tempat): carousel/karya/T-55-20261217-autoaja/index.html, SHA256 0c88ed601ae1457f63c6bd89e83c9d142c2c0df64af380a734cd55c1ce278f16
- Render FINAL v2: hasil/carousel-T-55-20261217-autoaja-v2/ (qc.json SHA256 9f1f1197ae1ccc1aa15b30bc091896f5f4bfef96702dea4e69825f5149dcfa0a)
- Render kritik diri v2 putaran 1 (disimpan): hasil/carousel-T-55-20261217-autoaja-v2-putaran1/

### Perubahan desain
- G1: bulatan kecil nyasar di sel tengah kisi dihapus. Ditambah dua panah tipis redup di antara cincin story (dibaca sebagai satu story yang memudar).
- G2: ikon "produk baru" jadi kardus terbuka (badan 60x46, dua tutup miring keluar, tanpa garis tengah) + kilau emas di atasnya;
  ukuran badan lebih kecil dari usul 80x56 karena lebar kolom hari cuma 112. Garis emas 4 px di bawah kolom 6–7 (akhir pekan).
- G4: kerangka baru. Judul atas, garis emas, lalu dua kolom: fasad toko tegak di KIRI (kanopi bergaris, etalase kecil, pintu terbuka
  bercahaya emas, tas kerja dan ransel di trotoar) | isi di KANAN, panel emas penuh di bawah. Tidak ada lagi pita adegan lebar di atas.
  Beda dari 20/12 G4 (pita pintu di atas + garis lantai + judul + checklist + bilah), 13/12 G3 (adegan rumah di atas + judul + isi + kotak)
  dan 13/12 G4 (isi kiri | rak kanan + bilah). "pekerja kantor"/"anak sekolah" tetap tebal putih di dalam kalimat, tanpa tombol.

### Kritik diri v2
1. v2-putaran1 (mesin 0 temuan): cahaya pintu yang jatuh ke trotoar (emas 28%) terlihat cokelat keruh di atas navy -> dihapus, pintu emas sudah cukup.
   Kardus G2 terbaca kardus di hp-02; garis akhir pekan terlihat. Panah G1 kecil dan redup, sesuai maksud.
2. v2 final (mesin 0 temuan): dibuka slide-01..04, hp-01..04 (yang berubah), kontak, grid, strip-04. Tidak ada teks kepotong/numpuk,
   baris terakhir judul bukan satu kata, panel G4 dua baris.

### Hasil mesin v2
- render: `{"jumlah_slide":4,"total_temuan":0,"gerak":0}`
- qc-ringkas: 4 slide, 0 temuan, gerak 0/4; kata per slide 1:39 2:32 3:40 4:30
- cek-naskah: `{"lolos": true, "jumlah_slide": 4, "naskah_sha256": "62748923…c28c", "html_sha256": "0c88ed60…8f16", "qc_sha256": "9f1f1197…fa0a"}`

### Catatan jujur v2
- Cakupan diam, tidak mengaku lolos aspek gerak.
- G3 dan G4 sekarang sama-sama dua kolom (dicerminkan: G3 isi kiri | label kanan, G4 toko kiri | isi kanan). Masih dalam batas motif maks 2 gambar.
- G4 kolom isi kanan menyisakan ruang kosong di bawah teks (sejajar tas). Sengaja dibiarkan, tidak diisi ornamen.
- Catatan naskah opsional Kritikus (label sumber G1 "Wikipedia, Instagram", kata "tema" 3 kali di G2) dan lembar sumber yang belum ikut naskah final
  bukan wewenang Desainer; teks tidak diubah.

## v1 (versi lama)

## Berkas
- Naskah beku: hasil/naskah-T-55-20261217-autoaja-final.json, SHA256 f5f9be998939eee0a56290cd88109b29e6057ccfff246ac81556437a805b2b71 (dicek ulang `sha256sum`, cocok)
- HTML: carousel/karya/T-55-20261217-autoaja/index.html, SHA256 caf1d9a4432ec771654b662008198ea52a8d00ef26b8205601ce103669321421
- Render FINAL (putaran 2): hasil/carousel-T-55-20261217-autoaja-putaran2/ (qc.json SHA256 a5e616b1f8bf48af98705c60997a1025f98e6bcda76815a3b6e1f899ec68010e)
- Render putaran 1 (versi lama, disimpan): hasil/carousel-T-55-20261217-autoaja/

## Konsep
"Yang kelihatan di toko": tiap gambar menggambar satu hal yang dilihat pembeli dari tokomu. Cincin story yang memudar dalam
sehari di samping kisi profil yang tetap; kalender minggu tanpa huruf dengan dua hari bertema; label harga gantung yang kosong
(tanda tanya emas digambar, tanpa angka); etalase toko berkanopi di hari ramai dengan tas kerja dan ransel sekolah di depannya.
Emas cuma menandai inti. Seri sama dengan T-52/T-54/T-55: navy, judul putih tebal, garis emas 140x8, ikon garis, pelat logo asli
320x96 + wordmark teks[0] span transparan. Liberation Sans lokal, satu keluarga, skala 112 / 96 / 48 / 36 (+ label sumber data-kecil 28).

## Peta per gambar
| Gambar | Tipe | Jangkar | Motif / ilustrasi | Susunan |
|---|---|---|---|---|
| 1 | definisi | "Story kemarin / hilang, kok / postingan feed / masih ada?" 96, emas "hilang" | pita banding: tiga cincin story berurutan (emas penuh, emas separuh + putus-putus, putus-putus pudar) / garis pemisah / kisi profil 3x3 utuh | judul atas, pita lebar, isi, penutup polos tebal, label sumber satu baris di kaki |
| 2 | tips | "Hari posting / tokomu udah / ada temanya?" 112, emas "temanya" | kalender minggu tujuh kolom tanpa huruf; kolom 2 dan 6 terisi (kotak berkilau = produk baru, sosok bercelemek = orang di balik toko) dengan bilah emas dan paku kalender di atasnya | judul besar atas, isi, kalender lebar, penutup di kotak navy2 |
| 3 | kesalahan | "Ditanya “harga?”, / kamu cuma balas / “DM aja”?" 96, emas "“DM aja”" | label harga gantung tanpa angka, tanda tanya emas besar digambar (path, bukan teks) | judul atas, dua kolom: isi kiri / label kanan, penutup berbilah |
| 4 | pertanyaan | "Hari paling ramai / di tokomu, siapa / yang belanja?" 96, emas "siapa yang belanja?" | adegan etalase toko berkanopi, pintu terbuka bercahaya emas, tas kerja dan ransel sekolah di depan (benda, bukan tombol) | adegan lebar di atas, judul, isi (contoh tebal putih di dalam kalimat), panel emas |

Motif maks 2 gambar: kotak navy2 = 2; panel emas = 4; bilah = 3; sosok = 2; tas = 4; cincin story/kisi = 1; label harga = 3.
Empat tipe, empat komposisi beda. Ilustrasi tanpa teks.

## Pagar khusus Sari
- G3: tanpa balon komentar/chat, tanpa tiruan kolom komentar, tanpa ikon pesan, tanpa angka harga. Pakai label harga kosong + tanda tanya.
- G4: "pekerja kantor / anak sekolah" tetap di dalam kalimat isi (tebal putih), bukan tombol/kartu pilihan. Komposisi (adegan atas, judul, isi, panel) beda
  dari 9/12 G4 (judul, isi, muka jam, kalimat pilihan, panel), 19/12 G4 (judul, kalimat pilihan, timbangan, bilah) dan 13/12 G2 (pita sosok).
- G1: beda dari definisi lain (9/12 kartu carousel mengintip, 12/12 panel profil kanan atas, 19/12 sosok + tiga kartu): pita banding cincin memudar vs kisi.

## Putaran kritik diri
1. Render ke hasil/carousel-T-55-20261217-autoaja (mesin 0 temuan). Temuan mata: G2 paku kalender tidak sejajar kolom bertema (terbaca salah tunjuk)
   -> paku dipindah tepat di atas kolom 2 dan 6; kolom 7 sempat digeser manual -> viewBox digeser supaya jarak kolom rata.
   G3 label harga kecil dan ada kosong besar di antara isi dan penutup -> label diperbesar 340x533, jarak kolom 32.
   G4 ujung kanan kanopi dan garis gerigi tidak sama panjang -> kanopi dan bangunan dipendekkan supaya gerigi pas di ujung.
2. Render ke hasil/carousel-T-55-20261217-autoaja-putaran2 (mesin 0 temuan). Dibuka slide-01..04, hp-01..04, kontak, grid, strip-01..04.
   Tidak ada teks kepotong/numpuk, baris terakhir judul bukan satu kata, label sumber G1 satu baris terbaca di hp. Sisa catatan di bawah (tidak diubah).

## Hasil mesin (final, putaran 2)
- render: `{"jumlah_slide":4,"total_temuan":0,"gerak":0}`
- qc-ringkas: 4 slide, 0 temuan, gerak 0/4; kata per slide 1:39 2:32 3:40 4:34 (termasuk judul dan wordmark)
- cek-naskah: `{"lolos": true, "jumlah_slide": 4, "naskah_sha256": "f5f9be99…2b71", "html_sha256": "caf1d9a4…1421", "qc_sha256": "a5e616b1…010e"}`

## Catatan jujur
- Cakupan diam: tanpa gerak, tidak mengaku lolos aspek gerak.
- Naskah: Satpam 3 putaran TIDAK meloloskan versi Penulis; berkas final memakai kalimat pengganti Satpam (G2 isi/penutup/caption 2, "datang" jadi "belanja" di G4) yang dipasang Sari. Teks tidak diubah Desainer satu kata pun.
- G3 isi + penutup sekitar 33 kata, sedikit di atas patokan sekitar 30; dipasang utuh, tidak dipotong (naskah beku).
- G2 kalender tanpa huruf hari: kolom 2 dan 6 = Selasa dan Sabtu bila minggu dimulai Senin. Kalau pembaca menghitung dari Minggu, posisinya tidak persis; kalimat isi yang menyebut harinya.
- G2 ikon "produk baru" (kotak + kilau) di ukuran hp agak mirip lemari kecil; terbaca sebagai benda baru karena kilau, tapi belum diuji ke orang lain.
- Warna dan font masih PERKIRAAN sistem (belum dikonfirmasi owner). Tanpa maskot (aset belum ada).
- Folder render final = -putaran2; folder tanpa akhiran berisi putaran 1 (versi lama), sengaja tidak ditimpa.
