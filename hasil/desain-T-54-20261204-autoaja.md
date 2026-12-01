# Desain T-54-20261204 autoaja (4 gambar mandiri, eksperimen jam posting)

Naskah beku: hasil/naskah-T-54-20261204-autoaja-final.json, SHA256 cf868abca148503fc3aebe5fdabcccb3da346a9739b94f565e031fbc35e7cd56 (dicek `sha256sum`, cocok; lolos Satpam putaran 2). Tidak ada kata yang diubah.
HTML: carousel/karya/T-54-20261204-autoaja/index.html (html_sha256 0d4362b1acef101ebef43354dd341b1377c4013cfc52387a47930bf50aaa469f).
Render final: hasil/carousel-T-54-20261204-autoaja/ (slide-01..04, hp-01..04, kontak, grid, strip-01..04, qc.json; qc_sha256 aad495285b8112df52e662b01e4f0808de39ee00fc76e75705487516dd01bee8).

## Konsep
"Rapikan yang sudah ada". Keempat gambar membahas bahan yang sudah dimiliki toko (caption, pertanyaan pembeli, konten yang awet, followers), lalu menunjukkan cara memakainya. Di ilustrasi, isinya tetap sama dan yang berubah cuma cara menatanya. Jadi tidak ada gambar yang terbaca "buang yang lama" (pelajaran hari 1).
Kerangka seri T-52: pelat logo asli 320x96 radius 24 (horizontal-trans-crop-logo.png, logo 268 px) di kiri atas, wordmark teks[0] sebagai span transparan di atas pelat, isi redup #C9CBEF, garis emas 140x8 sebagai elemen tetap. Emas hanya menandai inti: masalah (G1 "tanpa enter?", G4 para pembeli) atau solusi (G2 "kasih pertanyaannya.", titik catatan; G3 "evergreen", cemara).
Tanpa nomor slide, tanpa "geser", tanpa maskot, tanpa foto/fal/gambar AI, tanpa jaringan, tanpa logo pihak lain. Ilustrasi tanpa huruf atau angka (tanda tanya di gelembung G2 digambar sebagai ikon).
Font Liberation Sans lokal. Skala: 112 (judul G3) / 96 (judul G1, G2, G4) / 48 (isi, penutup) / 36 (wordmark transparan); 28 hanya untuk label sumber G3 (data-sumber data-kecil).

## Peta per gambar
| Gambar | Tipe | Jangkar | Komposisi | Motif |
|---|---|---|---|---|
| 1 | kesalahan | "Caption kamu satu / paragraf rapat / **tanpa enter?**" 96, dipatah manual | judul, isi, ilustrasi di bawah isi, penutup dengan bilah emas | dua kartu caption berisi tujuh garis yang sama: blok rapat -> panah -> tiga kelompok berjeda dengan tanda enter emas |
| 2 | tips | "Bingung / bikin konten? / Pembeli udah / **kasih pertanyaannya.**" 96 | gelembung tanya di kanan atas di samping judul pendek, lalu dua kolom isi dan buku catatan, kotak navy2 | gelembung chat + komentar bertanda tanya; buku catatan bergaris dengan titik emas (motif sistem) |
| 3 | definisi | "Konten **evergreen** / itu apa, sih?" 112 | pita ilustrasi di atas, judul rendah, isi, kotak navy2, label sumber terakhir | empat lembar kalender dengan cemara emas yang persis sama, garis waktu berpanah |
| 4 | mitos | "**“**Followers banyak, / jualan pasti laris**”**" 96, kutip pembuka digantung | judul atas, kerumunan, isi ("Gak pasti." putih tebal), panel emas | 39 orang garis redup, hanya 3 orang emas membawa tas belanja |
Penutup: bilah emas = G1; kotak navy2 = G2 dan G3; panel emas = G4. Motif lain masing-masing hanya muncul di satu gambar.

## Kritik diri (3 putaran render, folder sama ditimpa; temuan tercatat di sini)
- Putaran 1 (mesin 0 temuan). G1: tanda enter kedua tertabrak garis caption yang terlalu panjang. G4: tas belanja terbaca seperti gembok. G4: garis emas ikut geser x112 padahal kerumunan dan isi di x72, jadi ada dua tepi kiri. G2: "Lama-lama" terpotong di tanda hubung pada akhir baris.
- Putaran 2 (mesin 0 temuan). Perbaikan: garis caption G1 dipendekkan; tas G4 dibuat trapesium dengan pegangan lebar; garis emas G4 kembali ke x72 (sejajar kutip pembuka); "Lama-lama" dibungkus nowrap (teks sama). Temuan baru: blok rapat di kartu kiri G1 menempel ke atas dengan kosong besar di bawah.
- Putaran 3 (final, mesin 0 temuan). Blok rapat G1 diturunkan ke tengah kartu. Dibuka slide-01..04, hp-01..04, kontak, grid. Tidak ada teks terpotong, bertumpuk, atau keluar area aman. Label sumber G3 terbaca satu baris di hp-03. Judul tidak ada yang berakhir satu kata.

## Mesin
- render.mjs: 4 gambar, 0 temuan, gerak 0/4.
- cek-naskah.py: lolos (naskah cf868abc…, html 0d4362b1…, qc aad49528…).
- qc-ringkas: kata per gambar 45 / 40 / 44 / 39 (termasuk wordmark, penutup, dan sumber).

## Catatan jujur
- Jumlah kata 39–45 per gambar, di atas target sekitar 30. Isi mengikuti naskah beku dan tidak dipangkas.
- G2: judul 96 px tidak muat jadi tiga baris tanpa membuat baris terakhir satu kata, jadi dipatah empat baris dengan "Bingung" sendirian di baris pertama. "kasih pertanyaannya." hampir selebar kolom (berakhir sekitar x985 dari batas 1008).
- G2: gelembung tanya dan buku catatan tidak dihubungkan panah karena baris judul keempat memotong jalurnya. Hubungannya cuma tersirat lewat urutan atas ke bawah.
- G4: kutip pembuka digantung ke x72 dan huruf mulai x112. Kerumunan, isi, dan panel di x72, jadi hanya judul yang menjorok.
- Grid.png menampilkan gambar 1 tiga kali (cara kerja alat). Keterbacaan grid tiap gambar dicek dari kontak.png.
- Render putaran 1 dan 2 tertimpa di folder yang sama. Hanya render final yang tersimpan.
- Palet dan font masih perkiraan sistem dan belum dikonfirmasi owner. Maskot tidak dipakai.
- Gambar diam, jadi aspek gerak tidak lolos. Belum ada kritik eksternal. Tidak posting, tanpa skor sendiri.
