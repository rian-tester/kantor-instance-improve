# Desain T-54-20261203 autoaja (4 gambar mandiri, eksperimen jam posting)

Naskah beku: hasil/naskah-T-54-20261203-autoaja-final.json, SHA256 cc7772cbab4d9bdfcdf872aca16dcc0dc5c141c39f2bfaaf9bbd7660f724ce79 (dicek `sha256sum`, cocok; lolos Satpam putaran 2). Teks tidak diubah satu kata pun.
HTML: carousel/karya/T-54-20261203-autoaja/index.html (html_sha256 e6c76b69005cb2c301b59598a6967a0b60b69300388ada270d6d2aa1ca29ba6b).
Render final: hasil/carousel-T-54-20261203-autoaja/ (slide-01..04, hp-01..04, kontak, grid, strip-01..04, qc.json; qc_sha256 105656bac656d8de3f4bb47e1ba895e3db15bd886f6d85ff4e58ee066e1f4ea0).
Acuan: karya T-52 autoaja v3 (kerangka CSS, token, pelat 320x96, cara pasang lockup). Ilustrasi dan komposisi baru semua.

## Konsep
"Kartu kerja profil toko": hari ini temanya bagian-bagian akun Instagram toko (interaksi, bio, feed, komentar). Tiap ilustrasi menggambar bagian akun itu sendiri dengan ikon garis putih di atas navy, tanpa teks di dalam ilustrasi. Emas hanya menandai inti: istilah yang didefinisikan, pertanyaan inti, ubin terdepan etalase, panah balas, kotak centang yang belum diisi.
Tiap gambar berdiri sendiri: pelat logo asli (horizontal-trans-crop-logo.png, pelat 320x96 radius 24, logo 268 px) kiri atas, wordmark teks[0] span transparan di atas pelat, judul jangkar 96, isi redup #C9CBEF 48, penutup 48 tebal. Tanpa nomor slide, tanpa "geser", tanpa maskot, tanpa foto/fal/AI, tanpa jaringan, tanpa logo pihak lain.
Skala: 96 (judul) / 48 (isi, penutup, butir checklist) / 36 (wordmark transparan) / 28 (label sumber data-kecil, hanya gambar 1). Font Liberation Sans lokal.

## Peta per gambar (tipe | jangkar | komposisi | motif)
| # | Tipe | Jangkar | Komposisi | Motif |
|---|---|---|---|---|
| 1 | definisi | "Engagement itu sebenarnya apa, sih?" 96, "Engagement" emas | judul atas, baris ikon di tengah, isi, penutup berbilah, label sumber di kaki | banding ikon: mata redup di lingkaran putus-putus (cuma lihat) / pemisah / tiga ubin hati, komentar, bagikan dirangkul kurung emas |
| 2 | checklist | "Orang buka profilmu, langsung tahu kamu jual apa?" 96, "jual apa?" emas | judul atas, isi, kartu bio navy2 di bawah, penutup berbilah | empat baris utuh: ikon tas / pin / ponsel / jam + pertanyaan + kotak centang kosong emas |
| 3 | analogi | "Kalau feed-mu etalase, pembeli lihat apa?" 96, "etalase" emas | ilustrasi atas kanan sejajar pelat, garis trotoar selebar kolom, judul rendah-kiri, isi, kotak navy2 | etalase berkanopi berisi grid 3x3 postingan, ubin kiri atas (paling depan) berbingkai emas |
| 4 | tips | "Komentar pembeli kemarin udah kamu balas?" 96, "kamu balas?" emas | pita ilustrasi atas kanan sejajar pelat, judul, isi, panel emas di kaki | bulan sabit (malam), gelembung komentar redup -> panah balas emas -> gelembung balasan putih |

Pembagian motif (maks 2 gambar): gelembung komentar = 1 dan 4; penutup berbilah = 1 dan 2; kotak navy2 = 3; panel emas = 4; grid/etalase = 3; kartu checklist = 2; mata = 1; bulan = 4. Garis emas 140x8 = elemen tetap.
Gambar 2: empat butir pertanyaan tampil sebagai empat baris utuh (satu elemen naskah = satu baris, nowrap, tanpa pemotongan).

## Kritik diri (3 render ke folder yang sama; render lama tertimpa, temuannya dicatat di sini)
- Putaran 1 (render.mjs 2 temuan): penutup gambar 4 keluar panel dan kepotong karena `.tutup` flex:none di dalam panel flex (tidak bisa patah baris). Dibuka kontak.png: gambar 3 etalase 576x420 menabrak judul; gambar 1 jarak ikon ke isi timpang (kosong besar di bawah ikon); gelembung komentar gambar 4 punya sisa garis di sudut kiri atas.
- Perbaikan 1: `.panel p` flex 1 1 auto + min-width 0; etalase diperkecil ke 480x350 di kanan atas; ikon gambar 1 diapit dua spasi; titik awal jalur gelembung digeser ke awal busur.
- Putaran 2 (render.mjs 0 temuan): dibuka slide-01..04. Gambar 2 kartu bio menempel ke isi (sekitar 10 px). Ikon "cara pesan" gambar 2 berupa gelembung = motif gelembung jadi tiga gambar (1, 2, 4), melanggar batas dua. Gambar 3 kiri atas di bawah pelat kosong.
- Perbaikan 2: baris checklist tanpa celah antar baris dan padding kartu 16, kartu diberi jarak 32; ikon gelembung diganti ponsel; gambar 3 diberi garis trotoar redup selebar kolom di kaki etalase supaya etalase berdiri di "jalan" yang sama dengan pelat.
- Putaran 3 (render.mjs 0 temuan): dibuka kontak, slide-02, slide-03, hp-01..04, strip-03. Tidak ada teks terpotong/bertumpuk, jarak kartu bio ke isi sekitar 60 px, label sumber terbaca satu baris di hp-01, panel gambar 4 dua baris rapi. Tidak ada temuan baru.

## Mesin
- render.mjs: 4 gambar, 0 temuan, gerak 0/4.
- qc-ringkas: kata per gambar (termasuk wordmark dan label) 42 / 49 / 38 / 42.
- cek-naskah.py: lolos (naskah cc7772cb…, html e6c76b69…, qc 105656ba…).

## Catatan jujur
- Hasil gambar diam. Tidak ada gerak, tidak mengaku lolos aspek gerak. Strip identik.
- Jumlah kata per gambar 38-49, di atas target sekitar 30; isi mengikuti naskah beku, tidak dipendekkan.
- Gambar 3: ruang kiri bawah pelat (sekitar 430x230 px, di atas garis trotoar) masih kosong. Disengaja supaya judul tetap mulai di y~456 tanpa tabrakan; Kritikus boleh menilai ulang.
- Gambar 4: gelembung komentar berisi garis abstrak (bukan teks). Sistem melarang "gelembung chat karangan"; di sini tanpa kata, tapi Kritikus boleh menilai apakah masih terbaca sebagai chat karangan.
- Gambar 4: baris terakhir isi "tutup toko." (dua kata), bukan judul; judul tidak berakhir satu kata.
- Palet dan font masih PERKIRAAN sistem, belum dikonfirmasi owner. Maskot tidak dipakai.
- Belum ada kritik eksternal. Tidak posting, tanpa skor sendiri.
