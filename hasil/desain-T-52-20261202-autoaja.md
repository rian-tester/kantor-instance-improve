# Desain T-52-20261202 autoaja (4 gambar mandiri, eksperimen jam posting)

Naskah beku: hasil/naskah-T-52-20261202-autoaja-final.json, SHA256 2e2428ff3bb5d56ef197a96a9754c38295ec8cd8e7ed50d9980a62da48969c42 (dicek ulang, cocok). Teks tidak diubah satu kata pun.
HTML: carousel/karya/T-52-20261202-autoaja/index.html (html_sha256 6e11d68471f3e40e9ef6a2f9bc59f9924c6244fbe14da1b97013bec07295049f).
Render: hasil/carousel-T-52-20261202-autoaja/ (slide-01..04, hp-01..04, kontak, grid, strip-01..04, qc.json).

## Konsep
"Kartu kerja meja toko": tiap gambar membahas satu kebiasaan kecil di toko UMKM, digambar sebagai ikon garis putih di atas navy. Emas dipakai untuk menunjuk tindakannya (sinar jendela, tanda tambah di tombol ajakan yang kosong, panah ulang, panel komentar).
Tiap gambar berdiri sendiri: pelat logo asli (horizontal-trans-crop-logo.png, 400x120, kiri atas) dengan wordmark teks[0] sebagai span transparan (pola T-21), judul besar sebagai jangkar, isi, dan penutup. Tidak ada nomor slide atau "geser".
Tanpa maskot karena aturan pakainya belum jelas di sistem desain. Tanpa foto, fal, gambar AI, atau jaringan. Tidak ada aset late30.
Palet PERKIRAAN dipakai apa adanya. Font Liberation Sans lokal. Tiga tingkat ukuran: 112 (judul 3, 4), 96 (judul 1, 2), 48 (isi, penutup).

## Peta per gambar (tipe | jangkar | motif)
1 poin | "Foto produk pakai cahaya jendela" 96, judul di atas | adegan lebar: jendela, sinar emas putus-putus, alas polos melengkung, satu toples dengan sisi terang emas, bohlam dicoret (lampu dimatikan), meja. Penutup ditulis sebagai baris dengan bilah emas.
2 fakta/rumus | "Posting tanpa ajakan apa pun" 96, judul di atas | dua kolom: kartu postingan (foto tas, suka, keterangan) dengan tombol ajakan kosong bergaris putus dan tanda tambah emas, isi di kanan. Contoh ajakan diwarnai emas dan tidak dipotong baris. Penutup di panel emas.
3 cover | "\"Konten harus selalu baru\"" 112, judul rendah-kiri, tanda kutip emas | kartu konten lama dan bayangannya yang putus-putus, dikelilingi panah melingkar emas di kanan atas. Penutup (pertanyaan) di kotak navy2.
4 penutup/pertanyaan | "Kendala terbesar kelola sosmed toko?" 112, judul di atas | tiga cakram pilihan sesuai urutan isi: jam (Waktu), bohlam menyala (Ide), kamera (Foto). Penutup di panel emas dengan panah ke bawah (ke komentar).
Motif: kartu postingan dipakai di gambar 2 dan 3, panel emas di 2 dan 4, bohlam di 1 (mati) dan 4 (ide). Motif lain cuma muncul sekali. Garis emas 140x8 jadi elemen tetap.

## Kritik diri (3 putaran render)
- Putaran 1: sinar jendela (emas 16%) kelihatan cokelat keruh, jadi diganti bidang navy2. Kutipan "chat buat pesan" terpotong di dua baris, jadi dibungkus nowrap dan diberi emas (teks sama). Filamen bohlam gambar 4 terbaca seperti huruf "M", jadi diganti titik emas.
- Putaran 2: bilah emas kiri di kotak bersudut bulat (gambar 3) menghasilkan lengkung tipis yang terlihat seperti cacat, jadi dihapus.
- Putaran 3: dibuka slide-01..04, hp-01..04, kontak, grid, strip-01..04. Tidak ada teks terpotong atau bertumpuk.
- Render putaran 1 dan 2 tertimpa di folder yang sama. Yang tersimpan hanya render akhir, temuan putaran sebelumnya ada di catatan ini.

## Mesin
- render.mjs: 4 gambar, 0 temuan, gerak 0/4.
- cek-naskah.py: lolos (naskah 2e2428ff…, html 6e11d684…, qc d5617d4f3…).
- cek-bahasa.py --json --naskah: [] (tidak ada temuan).
- Jumlah kata per gambar (termasuk wordmark dan penutup): 39 / 28 / 32 / 19. Isi gambar 1 sekitar 30 kata sesuai naskah beku.

## Yang belum / catatan jujur
- Hasilnya gambar diam. Tidak ada gerak, jadi tidak mengaku lolos aspek gerak.
- Grid.png hanya menampilkan gambar 1 tiga kali (cara kerja alat). Keterbacaan tiap gambar di grid dicek lewat kontak.png.
- Ruang kosong di kiri atas gambar 3 (di bawah pelat logo, sebelah kiri ikon) sengaja dibiarkan untuk komposisi diagonal. Kritikus boleh menilai ulang.
- Judul gambar 4 pecah jadi tiga baris dengan "Kendala" sendirian di baris pertama. Baris terakhir bukan satu kata.
- Palet dan font masih perkiraan dan belum dikonfirmasi owner. Maskot tidak dipakai.
- Belum ada kritik eksternal. Tidak posting. Tidak ada skor sendiri.

## v2 (revisi sesudah kritik putaran 1, 2026-12-01)

Naskah beku baru: hasil/naskah-T-52-20261202-autoaja-final.json, SHA256 2e8eb4a90858599df2e292e011d19608a8f11c0a47647aecec4c6a5d287213ad (lolos Satpam putaran 3, dicek ulang cocok). Teks tidak diubah satu kata pun.
HTML: carousel/karya/T-52-20261202-autoaja/index.html (diedit di tempat, html_sha256 98751320aa35bb30f84226b07431860f123bfae9c66e6da9671d8fe182781bb2). HTML v1 tidak disimpan terpisah; hash v1 tercatat di atas (6e11d684…), render v1 utuh di hasil/carousel-T-52-20261202-autoaja/.
Render v2: hasil/carousel-T-52-20261202-autoaja-v2/ (slide-01..04, hp-01..04, kontak, grid, strip-01..04, qc.json). v1 tidak ditimpa.

### Keputusan Sari yang dipakai
- Pelat logo 320x96 radius 24, logo 268 px, di keempat gambar (beda dari pelajaran T-21 400x120). Alasan: pelat 400x120 jadi bidang paling terang dan menyaingi judul di kontak.png.
- Warna isi seragam redup #C9CBEF di keempat gambar.

### Perbaikan per gambar (tipe | jangkar | motif)
1 poin | "Foto produk pakai cahaya jendela" 96 | jendela sekarang duduk di satu garis meja y~798 dari x72 sampai x1008 (ambang terpisah dihapus), sinar jatuh ke garis yang sama. Isi tanpa koma "jendela dan", penutup "Besok pagi, tes di jendela rumahmu."
2 kesalahan | "Jangan posting tanpa ajakan" 96, emas hanya di "Jangan" | kartu postingan 340x560, kolom isi x460-1008, isi rata bawah supaya kutipan ajakan sejajar dengan tombol ajakan kosong + tanda tambah emas. Kutipan “chat buat pesan” dan “simpan dulu” jadi putih tebal (bukan emas) supaya emas cuma menandai kesalahan dan panel ajakan. Kosong di bawah kolom sekarang ~110 px (dulu ~220).
3 mitos | "“Konten harus selalu baru”" 112, kutip melengkung | ruang kiri atas diisi: kartu konten lama putus-putus miring (kiri) -> panah emas -> kartu versi baru (kanan). Kutip pembuka digantung: kutip di x72, "K" di x124, dan garis, isi, serta teks kotak pertanyaan ikut rata x124 (tepi kotak tetap x72).
4 pertanyaan | "Kendala terbesar / kelola sosmed toko?" 96, patah manual, emas di "Kendala terbesar" | trio cakram diganti tiga baris jajak pendapat mengikuti urutan kata naskah: jam "Waktu,", bohlam "ide,", kamera "atau foto?", masing-masing dengan lingkaran pilihan kosong. Kata pilihan adalah teks naskah itu sendiri (dipecah per baris, urutan baca sama), tanpa kata baru. Lalu "Kamu paling mentok di mana?" redup, panel komentar emas.
Motif: kartu postingan = 2 dan 3; panel ajakan emas = 2 dan 4; bohlam = 1 dan 4; baris jajak pendapat = 4; panah cerita ulang = 3.
Ukuran: 112 / 96 / 48 / 36 (36 hanya wordmark transparan di atas pelat).

### Kritik diri
- Putaran 1: render.mjs menandai kutip gantung "“" di x20 (luar area aman 72). Gantung penuh ke x20 bertabrakan dengan aturan 72 px, jadi kolom teks gambar 3 digeser: kutip di x72, teks di x124. Garis dan isi belum ikut geser karena aturan .isi/.garis menimpa margin, jadi selektornya diperkuat. Baris jajak pendapat gambar 4 dinaikkan ke 140 px supaya kosong di atas panel tidak terlalu lebar.
- Putaran 2: dibuka slide-01..04, hp-01..04, kontak, grid, strip-01..04. Tidak ada teks terpotong/bertumpuk, garis lantai gambar 1 satu, ruang kiri atas gambar 3 terisi.

### Mesin
- render.mjs: 4 gambar, 0 temuan, gerak 0/4.
- cek-naskah.py: lolos (naskah 2e8eb4a9…, html 98751320…, qc de0b43bf…).
- cek-bahasa.py --json --naskah: [].

### Catatan jujur v2
- Isi gambar 2 jadi 6 baris, bukan target 5: kolom 548 px dengan kutipan yang dijaga tidak patah. Ruang kosong pindah ke kanan atas (di samping foto kartu), bukan di bawah.
- Gambar 4: koma di "Waktu," dan "ide," ikut tampil di baris pilihan karena teks naskah tidak boleh diubah. Kritikus boleh menilai apakah ini mengganggu.
- Gantung kutip gambar 3 relatif ke kolom x124, bukan rata x72 seperti permintaan, karena area aman 72 px.
- Masih gambar diam, tidak mengaku lolos aspek gerak. Grid.png tetap menampilkan gambar 1 tiga kali (cara kerja alat).
- Tidak posting, tanpa skor sendiri. Menunggu Kritikus putaran 2.

## v3 (hanya gambar 1, sesudah kritik putaran 2, 2026-12-01)

Naskah beku: hasil/naskah-T-52-20261202-autoaja-final.json, SHA256 a76b09dbe188dee8c1792014362c2641c575b6093e1d401b848f80687f8f1563 (Satpam putaran 4, dicek ulang cocok). Tidak ada kata yang diubah.
HTML: carousel/karya/T-52-20261202-autoaja/index.html (diedit di tempat, html_sha256 b25dd400853b203a78689ba905b0f6e9d253553c6924aaafbdc7e07255b20b0d). Hanya section gambar 1, satu aturan CSS baru `.src` (cuma dipakai gambar 1), dan komentar konsep yang diubah.
Render v3: hasil/carousel-T-52-20261202-autoaja-v3/. v2 tidak ditimpa.

Gambar 1 (tips | jangkar | motif): judul masalah 96 px dipatah manual "Foto produk kekuningan?" / "Coba **cahaya jendela**", emas di solusi "cahaya jendela" (yang dibayar ilustrasi jendela). Masalah di baris 1-2, solusi utuh di baris 3. Adegan jendela-meja tetap, tinggi 380 jadi 314 (tali bohlam dan kaki meja dipendekkan lewat viewBox), garis emas margin 24. Label sumber teks[4] "Sumber: Wikipedia, Color temperature" satu baris 28/36 redup #C9CBEF, data-sumber data-kecil, tanpa padding, di kaki sesudah penutup supaya urutan baca sama dengan naskah. Pelat 320x96 dan skala 96/48/36 tetap; 28 hanya label sumber.

Kritik diri:
- Putaran 1: label sumber keluar area aman bawah 26 px (render.mjs 1 temuan); judul balance jatuh "Foto produk / kekuningan? Coba / cahaya jendela" sehingga "Coba" ikut baris masalah. Perbaikan: patah manual sebelum "Coba", adegan dipendekkan 66 px, margin penutup 40 ke 32, label 24 ke 20.
- Putaran 2: dibuka slide-01..04, hp-01..04, kontak, grid, strip-01..04. Tidak ada teks terpotong/bertumpuk, jarak adegan ke isi sekitar 45 px, label sumber terbaca di hp-01 (kecil tapi satu baris). Tidak ada temuan baru.

Gambar 2-4: slide-02..04.png v3 identik per byte dengan v2 (sha256 sama: eff63d91…, b7caf292…, 6b73fecb…), kontak.png juga sama secara visual.

Mesin: render.mjs 4 gambar 0 temuan, gerak 0/4. cek-naskah.py lolos (naskah a76b09db…, html b25dd400…, qc a9dce1f4…). cek-bahasa.py --json --naskah: [].
Catatan jujur: gambar 1 sekarang 44 kata (termasuk wordmark dan label sumber), di atas target sekitar 30; isi mengikuti naskah beku. Masih gambar diam, tidak mengaku lolos aspek gerak. Tidak posting, tanpa skor sendiri.
