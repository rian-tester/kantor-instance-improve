# Desain T-55 24/12 autoaja (4 gambar mandiri)

Desainer, 02/12/2026. Hari 23 eksperimen (Kam 24/12). Gambar diam saja; aspek gerak tidak diuji dan tidak diklaim.

## Berkas
- Naskah beku: hasil/naskah-T-55-20261224-autoaja-final.json, SHA256 18c214eed6fedd075e4fb8e20ab15d405475516afc1263390efc42d60aa3ee17 (dicek ulang `sha256sum`, cocok)
- HTML: carousel/karya/T-55-20261224-autoaja/index.html, SHA256 dc2ebb5de2eb47abdb987eeb1b8f06b84eedf30ad21ff32266a509b33a180b4b
- Render final: hasil/carousel-T-55-20261224-autoaja/ (slide-01..04, hp-01..04, kontak, grid, strip-01..04, qc.json)
- qc.json SHA256 2e19326eb5b3e95c13aae62d4c7b52fbdb971f001e79424ebbdede825cb98ff2
- Putaran: hasil/carousel-T-55-20261224-autoaja-putaran1/, hasil/carousel-T-55-20261224-autoaja-putaran2/

## Konsep
"Pesan dari toko, sampai ke tangan pembeli." Tiap gambar menggambar satu jalan pesan antara toko dan pembeli: siaran satu arah dari satu pengirim ke banyak pengikut, alasan pembeli akhirnya mau transfer, tulisan tangan di balik nota, dan hitungan siapa yang beneran baca caption. Seri sama dengan T-52/T-54/T-55: navy, judul putih tebal 96, garis emas 140x8, ikon garis putih, pelat logo asli 320x96 + wordmark teks[0] span transparan. Font Liberation Sans lokal, satu keluarga. Skala 96 / 48 / 36 (wordmark transparan) / 28 (label sumber G1).
Pecah kerangka di dua gambar: G3 (seluruh judul+isi ditulis di atas nota putih besar) dan G4 (bidang emas penuh di sepertiga bawah).

## Peta per gambar
| No | Tipe | Jangkar | Motif/ilustrasi | Susunan |
|---|---|---|---|---|
| 1 | definisi | "Ada fitur pesan / satu arah / di Instagram?" 96, emas "satu arah" | megafon emas + tiga gelombang putih padat ke kanan, lalu barisan kepala pengikut yang memudar dan tembus tepi kanan (data-bleed, dekorasi). Bukan chat, tanpa ikon aplikasi | judul atas, pita ilustrasi, isi, penutup polos, label sumber 28 px satu baris |
| 2 | pertanyaan | "Apa yang bikin / kamu mau beli / lewat sosmed?" 96, emas "mau beli" | tiga ikon tanpa teks: wajah tersenyum (penjual ramah), rumah ke penanda lokasi lewat jalan berliku (barang gak ada di dekat rumah), lingkaran emas bertanda tambah (alasan lain = penutup) | judul atas, kalimat pilihan utuh putih satu elemen, deret ikon, penutup berbilah emas |
| 3 | tips | "Pembeli buka paket, / yang ketemu / cuma nota?" 96 navy, "cuma nota" bersorot emas | nota putih besar bergerigi bawah sebagai kanvas (balik nota, tanpa baris/angka), tulisan tangan sambung emas (garis berliuk, bukan bilah lurus) + pulpen navy berujung emas. Bukan kartu kecil, bukan nota kecil berbaris seperti 16/12 | nota di atas berisi judul+isi, penutup polos putih di navy |
| 4 | mitos | "Yakin pembelimu / gak ada yang / baca caption?" 96, emas "baca caption" | bidang emas tembus kiri/kanan/bawah berisi sempoa garis navy: manik terisi (sudah dihitung) di kiri, manik kosong di kanan. Tanpa kutip, tanpa coretan, tanpa kaca pembesar | judul atas, isi, bidang emas bawah berisi sempoa + penutup navy |

Motif dalam set (maks 2): penutup polos = 1 dan 3; bilah emas = 2; bidang emas = 4; tembus tepi = 1 (dekorasi pengikut) dan 4 (bidang). Emas: inti di judul, megafon (pengirim), alasan lain, sorot nota, bidang hitungan.
Dihindari sesuai brief: gelembung chat, mockup DM/HP, foto produk, kartu kecil (18/12 G4), nota seperti 16/12, busur emas putus-putus, hati, tanda tanya emas, garis lurus pengganti teks, dua kolom benda+isi, pita navy2 tembus tepi, ilustrasi duluan dengan judul di tengah, logo Instagram.
Mitos G4 beda dari 18/12 G1 (kutip + jam pasir), 20/12 G3 (kutip + rak): tanpa kutip, bidang emas bawah, sempoa. Mitos 22/12 belum ada render di hasil/ (cuma naskah), jadi dibandingkan dengan naskahnya saja ("katanya" vs "Yakin ...?").

## Putaran kritik diri
1. Putaran 1 (-putaran1): mesin 3 temuan. Label sumber G1 keluar area aman bawah (54 px); penutup G3 keluar area aman bawah (31 px); penutup G4 kontras 1,00:1 karena bidang emas dipasang sebagai lapisan absolut sehingga mesin membaca latar navy. Mata: judul G3 patah jadi "Pembeli buka / paket," karena kolom nota sempit; tulisan tangan G3 terbaca seperti kata "ahh". Diperbaiki: pita ilustrasi G1 200 jadi 152 px (barisan pengikut ditambah agar tetap tembus tepi), jarak dirapatkan; nota G3 dilebarkan 40 px ke tiap sisi (teks tetap di dalam 72 px), padding dikurangi; tulisan tangan dibuat ulang dengan tinggi lengkung bervariasi; G4 bidang emas jadi pembungkus sempoa+penutup (latar terbaca mesin).
2. Putaran 2 (-putaran2): mesin 0 temuan. Dibuka slide-01..04, grid, hp-03. Temuan mata: sorot emas "cuma nota" G3 menabrak ekor huruf "yang" di baris atasnya. Diperbaiki: sorot jadi stabilo (gradasi keras 24-90% tinggi baris).
3. Final: dibuka slide-03, kontak, hp-04, strip-01. Tidak ada teks kepotong/numpuk; sorot tidak menyentuh baris atas; sempoa dan nota terbaca di ukuran HP.

## Hasil mesin
- Render: 4 slide, 0 temuan, gerak 0/4.
- qc-ringkas: 0 temuan; kata per slide 1:48 2:32 3:41 4:40 (termasuk wordmark dan judul).
- cek-naskah: lolos true (naskah 18c214ee..., html dc2ebb5d..., qc 2e19326e...).

## Catatan jujur
- Satpam putaran 1 BELUM LOLOS; Sari memasang pengganti Satpam (penutup G1, caption 1, penutup G3, caption 3) tanpa Satpam putaran 2.
- TAMBAHAN yang tidak disebut Sari: dibanding salinan putaran 1 (hasil/naskah-T-55-20261224-autoaja-final-putaran1.json), isi G4 dan caption 4 juga berubah: "sandal ukuran 42 udah ada lagi" jadi "sandal ukuran 42 bisa dikirim hari Minggu". Kalimat ini bukan pengganti dari laporan Satpam dan belum dicek Satpam. Tidak saya ubah; perlu dicek Satpam/Sari sebelum tayang.
- G1 isi+penutup 34 kata, G3 33 kata (di atas sekitar 30); muat tanpa mengecilkan huruf.
- G2: lingkaran emas bertanda tambah bisa terbaca seperti tombol "tambah" di aplikasi. Maksudnya "alasan lain" (nyambung ke penutup), tanpa label. Wajah tersenyum mendekati emoji.
- G3: tulisan tangan sengaja tidak terbaca, tapi bentuk sambungnya tetap mirip huruf. Bungkusan tidak digambar (cuma nota + pulpen). Garis emas 140x8 tidak ada di G3; perannya diganti sorot emas di judul karena judul ada di atas kertas putih.
- G4: ada ruang kosong sekitar 150 px antara isi dan bidang emas. Bidang emas penuh di bawah adalah bidang besar baru di seri ini; kalau Kritikus menganggapnya terlalu mirip "pita tembus tepi", bisa diganti panel bertepi di dalam area aman.
- Gambar diam; strip sama di semua titik waktu. Tidak mengaku lolos aspek gerak. Teks naskah tidak diubah. Tanpa skor sendiri, tidak posting.

## v2 (sesudah Kritikus putaran 1 BELUM LOLOS)
Desainer, 02/12/2026. Dasar: hasil/kritik-T-55-20261224-autoaja-putaran-1.md/.json.

### Berkas v2
- Naskah beku baru: hasil/naskah-T-55-20261224-autoaja-final.json, SHA256 5143f6fbb7f05fad6877339615e6259390ddef28492354a2068a75cc7ed6fa3e (dicek `sha256sum`, cocok dengan hash dari Sari)
- HTML (diedit di tempat): carousel/karya/T-55-20261224-autoaja/index.html, SHA256 c55d071203338d559c5dc648063fad6a7614d9d81f9186930c0b2819030fe140
- Render v2: hasil/carousel-T-55-20261224-autoaja-v2/ (slide-01..04, hp-01..04, kontak, grid, strip-01..04, qc.json)
- qc.json SHA256 f6b0307045a2b13fbbcf2f4aada499c91019c25e8ab7fd4f4723261a8dc12374

### Perubahan
- Teks: satu-satunya perubahan, isi G4 "misalnya sandal ukuran 42 bisa dikirim hari Minggu" jadi "misalnya sandal ukuran 42 udah ada lagi" (sesuai naskah 5143f6fb). Kata lain tidak disentuh.
- G2: rumah ke penanda lokasi tetap. Wajah senyum diganti figur penjual garis putih 6 px (kepala + bahu) di balik garis meja 185 px dengan kaki dan palang meja. Lingkaran emas bertanda tambah diganti slot kosong persegi membulat 175x175 r24, garis emas solid 6 px, tanpa simbol. Tanpa tanda tanya, hati, busur putus-putus, lingkaran emas berisi simbol.
- G4: bidang emas naik dari y~978 ke y~900 (padding atas 64, sempoa 200 px, jarak ke penutup 44). Sempoa dibuat ulang: dua tiang ujung navy berkaki, palang atas/bawah, dua jeruji, manik 64x52. Semua manik kosong (emas bergaris navy) kecuali satu manik terisi di kiri jeruji atas.
- G3: sorot emas "cuma nota" dirapatkan ke kolom judul (padding kiri 4, tanpa margin negatif kiri); sorot mulai x~84 sejajar isi, huruf mulai x~88. Tidak lagi menonjol ke kiri.
- Komentar konsep di atas HTML diperbarui (hash naskah, ikon G2, sempoa G4).

### Putaran kritik diri v2
1. Render v2 pertama: mesin 0 temuan. Mata (slide-02/03/04): figur penjual dengan kotak kecil di meja terbaca seperti "orang + laptop" (ikon pengguna komputer), bahu duduk di atas garis meja, bukan di baliknya. Sempoa dan sorot G3 sudah sesuai.
   Diperbaiki: kotak dibuang; bahu dipotong garis meja, meja diberi dua kaki dan palang supaya terbaca orang di balik meja/lapak.
2. Render v2 final (folder sama, render putaran 1 v2 tertimpa): mesin 0 temuan. Dibuka slide-02/03/04, hp-02, hp-04, kontak, grid, strip-02. Figur penjual terbaca di HP; slot kosong jelas kosong; sempoa terbaca sempoa di hp-04; tidak ada teks kepotong/numpuk.

### Hasil mesin v2
- Render: 4 slide, 0 temuan, gerak 0/4.
- qc-ringkas: 0 temuan; kata per slide 1:48 2:32 3:41 4:39.
- cek-naskah: lolos true (naskah 5143f6fb..., html c55d0712..., qc f6b03070...).

### Catatan jujur v2
- Render putaran pertama v2 tertimpa render final di folder yang sama (tanpa cp/mv); perubahan antar putaran dicatat di atas.
- Figur penjual masih ikon garis sederhana; bisa juga terbaca "orang di meja kerja", bukan khusus penjual. Konteks kalimat "penjualnya ramah" yang mengikatnya.
- Slot kosong tanpa simbol bisa terbaca sebagai kotak centang kosong; dipilih sesuai permintaan Kritikus.
- Tidak dikerjakan (tidak wajib): deret kepala pengikut G1 (dekat 22/12 G3), struktur bidang tembus tepi G4 (mirip 18/12 G1), tulisan tangan G3 masih mirip "ahh", G1/G3 34/33 kata.
- Gambar diam; tidak mengaku lolos aspek gerak. Tanpa skor sendiri, tidak posting.
