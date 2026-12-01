# Desain T-54-20261212 autoaja (4 gambar mandiri, eksperimen jam posting)

Naskah beku: hasil/naskah-T-54-20261212-autoaja-final.json, SHA256 219b0c1284fd39683ac0d813ac27a6377cf7d9d4b3d24d5fe70aacd6ae48b2eb (dicek `sha256sum`, cocok). Lolos Satpam putaran 1. Teks tidak diubah satu kata pun.
HTML: carousel/karya/T-54-20261212-autoaja/index.html (html_sha256 229bbcc875cb4039c8e58f9b5c818a176a13da5929333c2bb07c4a4ccddcd00e).
Render: hasil/carousel-T-54-20261212-autoaja/ (slide-01..04, hp-01..04, kontak, grid, strip-01..04, qc.json; qc_sha256 ce78a550a070a576b254a11e135acd0e143e385b7fab28edcc6fc4c466b2b6d9).

## Konsep
"Meja kerja akun toko". Seri yang sama dengan hari 1 (T-52 v3): navy, judul putih tebal, garis emas 140x8, ikon garis putih, pelat logo asli 320x96 radius 24 (horizontal-trans-crop-logo.png, logo 268 px) kiri atas, wordmark teks[0] sebagai span transparan di atas pelat. Tiap gambar menggambar satu benda kerja akun toko: panel profil + dasbor, utas komentar, tas yang diputar tiga sudut, tumpukan tagar vs tagar yang terikat ke produk. Emas hanya menandai inti masalah/solusi.
Tanpa nomor slide, tanpa "geser", tanpa maskot, tanpa foto/fal/gambar AI/jaringan, tanpa logo pihak lain (Instagram cuma kata). Ilustrasi tanpa teks.
Font Liberation Sans lokal. Skala 112 (judul 4) / 96 (judul 1-3) / 48 (isi, penutup, pengantar judul 3) / 36 (wordmark transparan); 28 hanya label sumber gambar 1 (data-sumber data-kecil, satu baris, tanpa padding, elemen terakhir sesuai urutan naskah).

## Peta per gambar (tipe | jangkar | motif)
| No | Tipe | Jangkar | Komposisi dan motif |
|---|---|---|---|
| 1 | definisi | "Akun profesional Instagram itu apa?" 96, dua baris, "profesional" emas | panel profil toko kanan atas sejajar pelat (avatar toko beratap tenda, saklar emas menyala, dasbor batang naik + garis tren emas); judul tengah-atas, isi lebar, penutup di kotak navy2, label sumber di kaki |
| 2 | kesalahan | "Komentar / kritik langsung / kamu hapus?" 96, patah manual tiga baris, "langsung kamu hapus?" emas | judul atas; dua kolom: utas komentar kiri (komentar kritik, tong sampah dicoret emas, panah balas ke balasan, titik emas ke gelembung chat) dan isi kanan; penutup di panel emas |
| 3 | tips | pengantar 48 "Pembeli masih nanya" + kutipan 96 "“belakangnya / kayak gimana?”", kutip emas gantung (huruf rata x124) | pita navy2 lebar: satu tas belanja dari depan, samping (sisi lipat), belakang, dengan panah putar; tampak belakang dibingkai emas (yang ditanya pembeli); penutup baris berbilah emas |
| 4 | mitos | "“Hashtag / makin banyak, / makin bagus”" 112, tiga baris, kutip emas gantung, judul rendah | pita banding tanpa teks: tumpukan tanda pagar redup putus-putus (kiri) / pemisah / tiga tanda pagar putih diikat garis emas ke tas belanja (kanan); isi dibuka "Menurut kami, gak juga." putih tebal, nowrap, utuh satu baris (syarat Satpam C1); penutup baris berbilah emas, bilah di x72 sejajar kutip gantung |

Motif (maks 2 gambar): tas produk = 3 dan 4; bilah penutup = 3 dan 4; kotak navy2 = 1; panel emas = 2; panel profil/dasbor = 1; utas komentar = 2; tanda pagar = 4. Garis emas 140x8 = elemen tetap.
Komposisi: 1 ilustrasi kanan atas lalu teks bertumpuk; 2 judul atas + dua kolom; 3 judul atas + pita lebar penuh; 4 ilustrasi atas + judul 112 rendah gantung. Empat susunan berbeda.

## Kritik diri (4 render, folder yang sama)
- Putaran 1 (mata): gambar 4 ilustrasi tagar menimpa judul (mesin tidak menangkap karena SVG absolut) dan kotak penutup jadi 3 baris. Perbaikan: penutup gambar 4 jadi baris berbilah (2 baris), ilustrasi 196 px di y212, judul turun. Gambar 3 kutip gantung -52 membuat "b" di x~117 dan "k" di x124, diganti -45 px. Gambar 1 dan 3 ada kosong ~120 px di bawah isi: judul 1 turun 20 px + garis 40, pita gambar 3 dari 320 ke 360 tinggi.
- Putaran 2 (mata): tas di gambar 4 (kotak + lengkung) terbaca seperti gembok. Diganti tas belanja trapesium dengan tali.
- Putaran 3 (mata): tas tampak depan gambar 3 juga mirip gembok, tampak samping mirip ponsel. Ketiga tampak diganti tas belanja trapesium yang sama dengan gambar 4: depan dengan saku, samping dengan lipatan sisi dan tali tipis, belakang polos dengan jahitan putus-putus.
- Putaran 4: dibuka slide-01..04, hp-01..04, kontak, grid, strip-04. Tidak ada teks terpotong/bertumpuk, kutipan judul 3 dan 4 utuh per baris, "Menurut kami, gak juga." utuh di satu baris, label sumber gambar 1 terbaca di hp-01.
- Render putaran 1-3 tertimpa di folder yang sama (tidak ada perubahan naskah, cuma tata letak). Temuan tiap putaran tercatat di sini dan di komentar konsep HTML.

## Mesin
- render.mjs: 4 gambar, 0 temuan, gerak 0/4.
- qc-ringkas: kata per gambar 40 / 34 / 31 / 35 (termasuk wordmark, penutup, dan label sumber).
- cek-naskah.py: lolos (naskah 219b0c12…, html 229bbcc8…, qc ce78a550…).

## Catatan jujur
- Gambar diam. Strip identik, tidak mengaku lolos aspek gerak.
- grid.png cuma menampilkan gambar 1 tiga kali (cara kerja alat); keterbacaan tiap gambar di grid dicek lewat kontak.png.
- Jumlah kata 31-40 per gambar, di atas target sekitar 30; isi mengikuti naskah beku.
- Gambar 3: kutipan "“belakangnya kayak gimana?”" terpatah dua baris (tidak muat satu baris di 96 px); tiap baris utuh, tidak ada kata terpotong. "Pembeli masih nanya" ditaruh sebagai pengantar 48 px di dalam h1 yang sama, supaya kutipan jadi jangkar.
- Gambar 2 isi 7 baris di kolom kanan (kolom 552 px), panjang tapi tidak ada yatim.
- Gambar 1 isi menulis "Instagram" sebagai kata; tidak ada logo Instagram. Panel profil adalah ikon karangan umum tanpa teks, bukan tangkapan UI asli.
- Catatan Satpam C2/C3 (kalimat "Orang lain yang baca", "ukurannya") adalah urusan Penulis; teks dipakai apa adanya.
- Palet dan font masih perkiraan sistem, belum dikonfirmasi owner. Maskot tidak dipakai.
- Belum ada kritik eksternal. Tidak posting. Tanpa skor sendiri.
