# Desain T-54-20261207 autoaja (4 gambar mandiri, eksperimen jam posting)

Naskah beku: hasil/naskah-T-54-20261207-autoaja-final.json, SHA256 8bc76b37cf4df7872b81613b6e62b14f0e90d01b962b89bdff57ac76b0a42463 (dicek `sha256sum` sebelum kerja, cocok; Satpam putaran 2). Tidak ada kata yang diubah.
HTML: carousel/karya/T-54-20261207-autoaja/index.html (html_sha256 dda73b106ccf875b6602c32dfcb5d9247b96b0e45ac9901a179b44cc6d7457ab).
Render final: hasil/carousel-T-54-20261207-autoaja/ (slide-01..04, hp-01..04, kontak, grid, strip-01..04, qc.json; qc_sha256 e4c19491aee554e1b85a278795a8c57603e8b077e750f34220cc256a9557cbd6).
Render per putaran: hasil/carousel-T-54-20261207-autoaja-putaran1/, -putaran2/, -putaran3/. HTML diedit di tempat; hanya versi akhir yang tersimpan. Render putaran 4 sempat ditulis ke folder final lalu ditimpa render final (lihat kritik diri).

## Konsep
"Jalan dari postingan ke pesanan": tiap gambar menggambar satu potong jalan pembeli. Konten rutin yang bisa direncanakan (viral cuma bonus), jalan dari postingan ke chat lewat link, bukti pujian yang dipajang dengan izin, dan pintu masuk pesanan ke toko.
Kerangka dari T-52/T-54 sebelumnya: pelat logo asli 320x96 radius 24 (horizontal-trans-crop-logo.png, 268 px) kiri atas, wordmark teks[0] jadi span transparan di atas pelat, isi redup #C9CBEF, Liberation Sans lokal, garis emas 140x8 tetap. Ilustrasi dan komposisinya baru, tidak disalin dari 3/12 atau 5/12. Tanpa maskot, foto, fal, gambar AI, jaringan, logo WhatsApp/Instagram (cukup kata), nomor slide, atau "geser". Ilustrasi tanpa teks.
Skala: 96 (judul) / 48 (isi, penutup, kalimat pilihan) / 36 (wordmark transparan) / 28 (label sumber data-kecil).
Emas hanya menandai inti: garis rencana (G1), masalah di judul (G2), bilah penutup nama/nomor = solusi (G3), pertanyaan di judul (G4), dan panel ajakan.

## Peta per gambar
| # | Tipe | Jangkar | Motif | Komposisi |
|---|---|---|---|---|
| 1 | mitos | "“Konten harus viral / biar jualan jalan”" 96, kutip emas | 4 kartu kardus (barang baru masuk) di garis rencana emas berketuk; bintang viral putus-putus redup melayang di ujung, di luar garis (bonus, gak terjadwal) | judul kutipan atas, isi, pita rutin, kotak navy2 |
| 2 | kesalahan + sumber | "Pembeli tertarik, / tapi gak tau / cara pesan" 96, emas "gak tau cara pesan" | kartu postingan disukai -> rantai link -> gelembung chat | ilustrasi kanan atas sejajar pelat, judul 3 baris, isi, penutup berbilah, label sumber satu baris |
| 3 | tips | "Mau pajang chat / pujian pembeli? / Udah minta izin?" 96, emas "Udah minta izin?" | kartu chat pujian (hati) dengan nama dan nomor ditutup bilah emas | judul atas, isi kiri dan kartu chat kanan, panel emas |
| 4 | pertanyaan | "Pembeli paling / sering pesan / lewat mana?" 96, emas "lewat mana?" | 3 cakram setara (pesawat kertas = DM, ponsel = WhatsApp, baris komentar = komentar) dengan 3 jalur redup sama tebal menuju satu toko; tanpa emas di ilustrasi | cakram kolom kanan sejajar pelat, toko di tengah, judul 3 baris, isi, kalimat pilihan, panel emas |

Motif (maks 2 gambar): kartu postingan = 1 (kartu kardus) dan 2; gelembung chat = 2 dan 3; panel emas = 3 dan 4; kotak navy2 = 1; bilah emas penutup = 2; rantai link = 2; bilah sensor = 3; jalur ke toko = 4.
Gambar 4: kalimat "Lewat DM (pesan langsung) Instagram, WhatsApp, atau kolom komentar?" satu `<p>` utuh (48 bold), bukan tombol per kata. Terlalu panjang untuk satu baris di 48 px, jadi tampil dua baris dengan patahan alami setelah "Instagram,". Urutan cakram atas-ke-bawah = urutan kata di kalimat.

## Kritik diri
- Putaran 1 (-putaran1, mesin 3 temuan): G1 kutip gantung keluar area aman (x32). G4 panel penutup kepotong di bawah karena ilustrasi 300 px di atas judul. G2 isi berakhir satu kata "dulu.".
- Putaran 2 (-putaran2, mesin 0): G1 kutip tidak digantung lagi (rata x72). G4 ilustrasi dipadatkan jadi 200 px; mesin lolos, tapi mata: cakram nempel ke pelat (jarak sekitar 17 px) dan saling mepet, judul jadi sempit. G2 dengan max-width 860: contoh “Pesan lewat WA, / link di bio” patah di tengah. G1 ruang kosong sekitar 140 px di atas pita.
- Putaran 3 (-putaran3, mesin 0): G4 dirombak. Cakram pindah ke kolom kanan sejajar pelat, jalur mengalir ke toko di tengah, judul mulai y396, panel turun ke bawah. Isi G4 pakai balance ("Coba ingat pesanan / yang masuk minggu ini."). G1 spasi dibagi di atas dan bawah pita. Masih tersisa: contoh kutipan G2 patah.
- Putaran 4 (folder final, ditimpa): kutipan G2 jadi satu span nowrap, "(link chat WhatsApp)," juga nowrap. Kutipan utuh satu baris, tapi "dulu." yatim lagi.
- Putaran 5 (final, mesin 0): isi G2 max-width 900. Baris jadi "misalnya “Pesan lewat WA, link di bio”." / "Dengan link wa.me (link chat WhatsApp)," / "pembeli bisa mulai chat tanpa nyimpen" / "nomormu dulu.". Dibuka slide-01..04, hp-01..04, kontak, grid, strip-04. Tidak ada teks kepotong atau bertumpuk. Label sumber G2 satu baris terbaca di hp-02. Kalimat pilihan G4 terbaca di hp-04.

## Mesin
- render.mjs: 4 gambar, 0 temuan, gerak 0/4.
- cek-naskah.py: lolos (naskah 8bc76b37…, html dda73b10…, qc e4c19491…).
- qc-ringkas: kata per gambar 37 / 47 / 36 / 36.

## Catatan jujur
- Hasil diam. Tidak ada gerak dan aku gak mengaku lolos aspek gerak. Strip identik per frame.
- Kata per gambar 36–47, di atas target sekitar 30. Isinya dari naskah beku dan tidak dipotong.
- Kalimat pilihan G4 dua baris, bukan satu baris. Brief minta "satu baris kalimat yang utuh", tapi di 48 px kalimatnya sekitar 1.500 px. Kalimatnya tetap utuh dalam satu elemen. Kalau harus satu baris, naskahnya perlu dipendekkan (Penulis/Satpam), bukan dikecilkan di bawah skala.
- G1: ikon kardus terbuka kecil (kartu 132 px). Di kontak.png bisa terbaca sebagai keranjang. Hubungan "kardus = barang baru masuk" lebih bergantung ke isi daripada ke gambar.
- G1: bintang putus-putus sebagai "viral" itu simbol abstrak. Bisa dinilai Kritikus apakah terbaca "bonus" atau cuma hiasan.
- G4: ikon ponsel buat WhatsApp generik (sengaja, tanpa logo), jadi pembeda DM vs WhatsApp cuma pesawat kertas vs ponsel.
- G4: posisi cakram kanan atas dan ilustrasi G2 kanan atas sama-sama sejajar pelat. Isi ilustrasinya beda, tapi letaknya mirip.
- G2: ruang kosong sekitar 150 px antara isi dan penutup (penutup + sumber ditaruh di kaki).
- grid.png menampilkan gambar 1 tiga kali (memang cara kerja alat). Keterbacaan tiap gambar dicek di kontak.png.
- Palet dan font masih perkiraan sistem. Belum ada kritik eksternal. Tidak posting, tanpa skor sendiri.
