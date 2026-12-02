# Desain T-55 22/12 autoaja (4 gambar mandiri)

Desainer, 02/12/2026. Hari 21 eksperimen (Sel 22/12). Gambar diam saja; aspek gerak tidak diuji dan tidak diklaim.

## Berkas
- Naskah beku: hasil/naskah-T-55-20261222-autoaja-final.json, SHA256 88969c840867ef648dde094073cef1a789fc410aeb1963a05cc05502e0df05f3 (dicek ulang dengan sha256sum, cocok)
- HTML: carousel/karya/T-55-20261222-autoaja/index.html, SHA256 fb45ea055a782d3f8be3b41a4a8b942a4d8834e62cd7429d3b9fb65349d7bd5b
- Render final: hasil/carousel-T-55-20261222-autoaja/ (slide-01..04, hp-01..04, kontak, grid, strip-01..04, qc.json)
- qc.json SHA256 14738f7ed57f1d66a98ffee3d52ce811e7917e86ee24f53989463bb6e9a10307
- Putaran: hasil/carousel-T-55-20261222-autoaja-putaran1/, -putaran2/, -putaran3/ (HTML putaran 3 = final)

## Konsep
"Benda kecil di meja toko." Tiap gambar memakai satu benda sehari-hari sebagai alat bantu baca: papan ketik dan gagang telepon (dua jalan pembeli menghubungi toko), kancing seragam raksasa dengan benang lepas dan peniti (barangnya kecil, masalahnya besar), kerumunan sosok orang dengan satu kelompok dilingkari emas (daftar pilihan), label lama pudar dengan panah ke label baru emas (ganti nama).
Seri sama dengan T-52/T-54/T-55: navy, judul putih tebal 96, garis emas 140x8, ikon garis putih, pelat logo asli 320x96 + wordmark teks[0] sebagai span transparan. Emas hanya untuk inti di judul dan solusi/pilihan di ilustrasi. Font Liberation Sans lokal (satu keluarga). Skala 96 / 48 / 36 (wordmark transparan) / 28 (label sumber G3).

Pemecah kerangka (bukan "ilustrasi duluan, judul di tengah"):
- G2: kancing emas raksasa tembus pojok kanan bawah (data-bleed, dekorasi), penutup berdiri di kiri bawah di sampingnya. Isi tidak dibingkai.
- G3: kartu definisi putih (warna dibalik, teks navy) berisi ilustrasi + isi; penutup dan sumber di luar kartu.
G1 dan G4 memakai urutan seri (judul atas, isi, ilustrasi, penutup) dengan ilustrasi dan penanda yang beda.

## Peta per gambar
| No | Tipe | Jangkar | Motif/ilustrasi | Susunan |
|---|---|---|---|---|
| 1 | pertanyaan | "Urusan ribet, / pembelimu pilih / chat atau telepon?" 96, emas "Urusan ribet" | papan ketik + gagang telepon (bantalan miring, kabel spiral) garis putih, bobot sama, di atas satu garis meja. Tanpa gelembung/mockup chat | judul atas, isi redup, kalimat pilihan utuh putih tebal (satu paragraf, bukan tombol), deret ikon, panel emas penutup |
| 2 | mitos | "Barang kecil / katanya gak cocok / buat sosmed?" 96, emas "Barang kecil" | kancing emas raksasa empat lubang, satu jahitan masih ada, benang lepas (copot), peniti putih di tepi. Tanpa kutip, tanpa coretan, tanpa kaca pembesar | judul atas, isi lebar, penutup kiri bawah, kancing tembus pojok |
| 3 | definisi | "Bisa bikin / story khusus / pelanggan setia?" 96, emas "pelanggan setia" | kartu putih: kerumunan sosok orang pudar, tiga sosok tegas dilingkari emas. Tanpa lencana/lingkaran hijau, "(teman dekat)" ditulis biasa huruf kecil dalam kalimat, bukan nama tombol | judul atas, kartu putih (ilustrasi + isi navy), penutup polos, label sumber 28 px satu baris |
| 4 | checklist | "Ganti nama akun, / pelanggan lama / masih bisa nemu?" 96, emas "masih bisa nemu" | label lama garis putih pudar -> panah lurus -> label baru emas (tanpa tulisan, tanpa garis pengganti teks); butir berpenanda label kecil emas | judul atas, deret label, tiga butir, penutup polos |

Motif dalam set (maks 2): panel emas = 1; kartu putih = 3; label = 4 (ilustrasi + penanda butir, satu gambar); kancing = 2; kerumunan sosok = 3.
Dihindari sesuai arahan: busur emas putus-putus, hati, tanda tanya emas digambar, garis pengganti teks, kerangka dua kolom, pita navy2 tembus tepi, gelembung chat, mockup DM/HP, foto produk, coretan, logo pihak lain.

Beda dengan pembanding:
- G1 vs 7/12 G4 (kipas ikon di kanan atas, judul tengah, panel emas) dan 19/12 G4 (timbangan, bilah): di sini dua benda sejajar di atas garis meja, di bawah teks; tanpa timbangan, tanpa kipas, tanpa ikon aplikasi.
- G2 vs 18/12 G1 (kutip emas, pita navy2 bawah, jam pasir) dan 20/12 G3 (kutip, rak kiri): tanpa kutip, benda tunggal raksasa di pojok.
- G4 vs 19/12 G2 (kolom cari, dua kelompok pil) dan 16/12 G3 (nota + kantong): label gantung tanpa teks, satu panah lurus.

## Putaran kritik diri
1. Putaran 1 (-putaran1, mesin 0 temuan): gagang telepon G1 terbaca seperti jembatan/headphone; kalimat pilihan G1 menyisakan "nelpon?" sendirian di baris terakhir; peniti G2 terbaca seperti jarum lurus; tiga titik dalam pil G3 terbaca seperti indikator mengetik di chat (dekat larangan gelembung chat). Diperbaiki: bantalan gagang dimiringkan dan ditambah kabel spiral; "langsung nelpon?" dijaga satu baris (span nowrap, teks tidak berubah); peniti diberi gulungan, dua kaki, dan tudung; titik diganti kelompok 2x2.
2. Putaran 2 (-putaran2, mesin 0 temuan): telepon dan peniti terbaca. Kelompok 2x2 dalam bingkai bulat G3 malah mirip kancing empat lubang di G2 (bentrok makna dalam satu set). Diperbaiki: semua lingkaran G3 diganti sosok orang (kepala + bahu), tiga sosok tegas dalam bingkai emas.
3. Putaran 3 (-putaran3, mesin 0 temuan): dibuka slide-03, hp-01..04. Sosok orang terbaca sebagai daftar orang; tidak ada teks kepotong/numpuk; semua teks di dalam area aman.
4. Final (HTML sama dengan putaran 3): dibuka kontak, grid, strip-02, slide-01, slide-04.

## Hasil mesin
- Render final: 4 slide, 0 temuan, gerak 0/4.
- qc-ringkas: 0 temuan; kata per slide 1:38 2:40 3:43 4:38 (termasuk wordmark dan judul).
- cek-naskah: lolos true (naskah 88969c84..., html fb45ea05..., qc 14738f7e...).

## Catatan jujur
- Status naskah: Satpam putaran 1 BELUM LOLOS. Sari memasang kalimat pengganti Satpam persis (penutup G1, butir dan caption G4, saran A G2) tanpa putaran 2 Satpam; cek-bahasa []. Desain ini dibuat dari naskah itu. Perbaikan wajib 1 (baris S2 di lembar sumber) tidak saya periksa, itu urusan Penulis/Satpam; label slide tetap "Sumber: Instagram, 30 Nov 2018".
- Teks naskah tidak diubah. Tidak ada kalimat yang perlu dilaporkan; semuanya muat di 48 px.
- G1: kalimat pilihan (19 kata) ditampilkan sebagai satu paragraf putih tebal 4 baris. Itu satu kalimat utuh, tapi panjang untuk "satu baris" seperti contoh brief ("Pagi, siang, sore, atau malam?"). Tidak bisa dipendekkan tanpa mengubah teks. Baris 3 jadi lebih pendek karena "langsung nelpon?" dijaga bersama.
- G1: ikon papan ketik dan gagang telepon sama-sama putih supaya tidak mengarahkan jawaban (pelajaran kata "lagi" di Satpam). Emas ada di "Urusan ribet" dan panel penutup.
- G2: ruang kosong sekitar 230 px di kiri antara isi dan penutup (kancing mengisi kanan). Disengaja supaya kancing jadi pusat; bisa terbaca agak lowong di grid.
- G2: kancing digambar menembus tepi kanan dan bawah dengan data-bleed; itu dekorasi, tidak ada teks yang ikut menembus.
- G3: lingkaran/bingkai emas di kartu putih bukan lencana Close Friends; warna hijau Instagram sengaja tidak dipakai.
- G4: label lama yang pudar bisa juga terbaca "nama lama menghilang", yang justru sejalan dengan judul (pelanggan lama bisa kehilangan jejak). Penanda butir berbentuk label kecil emas; tanpa kotak centang seperti 20/12.
- Semua gambar tetap memakai judul kiri atas di bawah pelat logo (ciri seri). Pemecah kerangka ada di bagian bawah G2 dan G3, bukan di posisi judul.
- grid.png dari alat hanya mengulang gambar 1 (alat dibuat untuk carousel); keterbacaan tiap gambar di grid dicek lewat kontak.png dan hp-01..04.
- Gambar diam; strip sama di semua titik waktu. Tidak mengaku lolos aspek gerak. Tanpa skor sendiri, tidak posting.

## v2 (sesudah Kritikus putaran 1 BELUM LOLOS)
Desainer, 02/12/2026. Bahan: hasil/kritik-T-55-20261222-autoaja-putaran-1.md. Naskah tetap 88969c84... (tidak ada kata yang diubah).

### Berkas v2
- HTML (diedit di tempat): carousel/karya/T-55-20261222-autoaja/index.html, SHA256 1d14ca4a1987eef1e1524d0659ea57790b3a40e8d315d8310ac5850a41863e2e
- Render final v2: hasil/carousel-T-55-20261222-autoaja-v2/ (qc.json SHA256 74dd18b1c15a1ad2604db8de33b4332c5a28dcfb216589291b3f6d45fcd3eddc)
- Putaran: hasil/carousel-T-55-20261222-autoaja-v2-putaran1/, -v2-putaran2/, -v2-putaran3/
- Versi lama (v1) tetap di hasil/carousel-T-55-20261222-autoaja/

### Perubahan
- G1 (masalah berat, opsi a): kerangka "dua benda di garis meja di bawah teks" dibuang. Garis meja dihapus. Ikon sekarang ditempel ke ujung kata pilihannya: papan ketik padat putih 150x64 di ujung baris "sering ngetik panjang atau", dan gagang telepon padat putih di ujung "langsung nelpon?" (busur pipih, bantalan besar menghadap bawah, kabel 5 lingkaran rapat). Bobot keduanya sama: dua siluet putih padat. Kalimat pilihan diubah ke reguler putih. Hanya "ngetik panjang" dan "langsung nelpon?" yang tebal (Liberation Sans tidak punya semibold, jadi pakai reguler + dua kata tebal). Patah baris kalimat dipasang manual dengan `<br>` dan spasi tetap ada, jadi teks tidak berubah. Panel emas penutup dibuat lebih besar (min 232 px, y sekitar 1046-1278) dan jadi satu-satunya blok berat kedua. Teks panel tetap 48 px (tidak 56) supaya skala tetap 96/48/36/28.
- G2: peniti diganti peniti klasik: gulungan pegas dua lingkar di kiri, dua kaki sekitar 225 px yang hampir sejajar, dan tudung pengait di kanan. Ujung kaki bawah masuk ke tudung. Jarak baris isi dinaikkan ke 1,4. Penutup naik ke y sekitar 980 (spasi tetap 80 px, bukan spasi lentur), jadi ruang kosong kiri tinggal sekitar 90 px.
- G3: kerumunan kiri dan kanan sekarang sama-sama 4 kolom (cermin). Seluruh ilustrasi digeser 29 px, jadi bingkai emas tepat di tengah kartu.
- G4: tidak diubah. Label gantung juga pernah dipakai 17/12 G3; sudah dicatat di komentar konsep HTML.

### Putaran kritik diri v2
1. v2-putaran1 (mesin 0): gagang telepon terlalu kecil dan terbaca seperti batang bengkok, kabel seperti cap "0000", panel emas mengambang dengan ruang kosong sekitar 130 px di bawahnya. Peniti G2 masih tipis. G3 bingkai sudah di tengah.
2. v2-putaran2 (mesin 2 temuan): panel penutup tidak membungkus teks karena aturan `.panel { flex:none }` menimpa `.panel-besar`, jadi teks melebar keluar slide. Bantalan gagang juga terpotong viewBox. Diperbaiki dengan selektor `.panel.panel-besar`, `p { flex:1 }`, dan tinggi SVG gagang 96.
3. v2-putaran3 (mesin 0): panel terlalu tinggi (sekitar 300 px, banyak emas kosong). Diubah ke min 232 px dengan spasi lentur di atasnya. Kaki peniti dibuat lebih renggang dan lebih panjang.
4. Final v2 (mesin 0): dibuka slide-01, slide-02, kontak, dan hp-01. Gagang terbaca sebagai gagang telepon klasik, papan ketik terbaca, dan keduanya ada di ujung kata yang tepat. Tidak ada teks kepotong atau numpuk.

### Hasil mesin v2
- Render: 4 slide, 0 temuan, gerak 0/4.
- qc-ringkas: 0 temuan; kata per slide 1:38 2:40 3:43 4:38.
- cek-naskah: lolos true (naskah 88969c84..., html 1d14ca4a..., qc 74dd18b1...).

### Catatan jujur v2
- G1 masih memakai urutan judul -> isi -> kalimat pilihan -> panel emas di kaki. Yang berubah adalah letak ikon (sebaris dengan kata, bukan deret benda di bawah teks) dan bobot paragraf. Kritikus yang menilai apakah ini sudah cukup beda dari 19/12 G4.
- Ikon di G1 lebih kecil dari ikon v1 (papan ketik 150 px, gagang sekitar 250 px termasuk kabel), jadi peran ilustrasi di grid lebih kecil. Di kontak dan hp-01 masih terbaca.
- Tidak ada semibold lokal untuk Liberation Sans, jadi permintaan "semibold" diganti jadi reguler + dua kata pilihan tebal.
- G2: peniti masih digambar garis putih tipis (7 px), jadi di ukuran HP bentuknya kecil. Bentuk pegas, kaki, dan tudung terlihat di slide-02 penuh.
- G2: di bawah penutup kiri ada ruang kosong sekitar 130 px (y 1150-1278), diimbangi kancing di kanan.
- Status naskah tidak berubah: Satpam putaran 2 belum saya lihat. Kalau Satpam mengubah teks, HTML perlu diperbarui dan dirender ulang.
- Gambar diam, tidak mengaku lolos gerak. Tanpa skor sendiri, tidak posting.
