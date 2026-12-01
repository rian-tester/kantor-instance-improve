# Satpam T-54-20261215 autoaja, putaran 3

Tanggal cek: 1/12/2026. Ini cek singkat: yang dilihat cuma Gambar 2 dan caption 2 (berubah sesudah hasil/kritik-T-54-20261215-autoaja-putaran-1.md). Gambar 1, 3, 4 dan caption 1, 3, 4 sama dengan putaran 2. Naskah tidak diubah Satpam.
Naskah: hasil/naskah-T-54-20261215-autoaja-final.json
SHA256: 18bdd4e39b956a2f0253b13168b1a14358f95f8398b9ccc6a7d677d44d0d0283 (dicek ulang Satpam, cocok dengan yang dikirim Sari)
Lembar sumber: hasil/sumber-T-54-20261215-autoaja.md (diperbarui Satpam, lihat bagian 3)
Putaran 2: hasil/satpam-T-54-20261215-autoaja-putaran2.md (SHA256 lama cf821438…805750)

## Putusan: LOLOS DENGAN CATATAN

cek-bahasa 0 temuan. Fakta bersumber masih cocok kata per kata. Padanan foto produk terbaca sebagai perumpamaan. Sudut "bagian atas profil" sudah hilang. Catatannya cuma dua hal opsional (kata "foto" dobel, dan kedekatan tipis dengan 9/12). Gak ada perbaikan wajib.

## 1. SHA256 dan cek-bahasa

- `sha256sum hasil/naskah-T-54-20261215-autoaja-final.json` → `18bdd4e39b956a2f0253b13168b1a14358f95f8398b9ccc6a7d677d44d0d0283`
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261215-autoaja-final.json` → `[]`, 0 temuan.

## 2. Gambar 2 baru

Teks G2 (tipe `analogi`):
- Judul: "Barang paling dicari ditaruh di rak bawah?" (7 kata, tetap)
- Isi: "Di toko, barang yang sejajar mata pembeli lebih banyak dilirik. Di foto produk, posisi itu kira-kira bagian tengah foto, bukan pojok bawah."
- Penutup: "Produk di foto terakhirmu ada di bagian mana?"
- Label: "Sumber: Wikipedia, Visual merchandising" = field `sumber`. Ya.

| Cek | Ya/Tidak | Bukti |
|---|---|---|
| (a) Fakta bersumber masih cocok | Ya | WebFetch ulang 1/12/2026, https://en.wikipedia.org/wiki/Visual_merchandising, bagian Methodology > Techniques > Point of purchase display: "Products at eye level also get more attention." ketemu kata per kata. Konteksnya penataan barang di toko fisik. Kalimat "Di toko, barang yang sejajar mata pembeli lebih banyak dilirik." gak berubah dan gak dinaikkan jadi "lebih laku". "Eye level is buy level" tetap gak dipakai. |
| (b) Padanan foto produk = analogi lunak, bukan fakta/sebab-akibat | Ya | "Di foto produk, posisi itu kira-kira bagian tengah foto, bukan pojok bawah." Ada "kira-kira" dan "posisi itu", jadi kebaca sebagai padanan. Gak ada angka, gak ada "bikin lebih laku/lebih dilihat", gak ada klaim algoritma/jangkauan. Sumber gak bahas foto, dan lembar sumber sekarang menulisnya terang-terangan sebagai analogi. |
| (c) Judul dibayar isi | Ya | Judul nyindir "rak bawah". Isi jawab: yang sejajar mata lebih dilirik, dan di foto padanannya tengah, "bukan pojok bawah". Kata "bawah" di judul dibalas "pojok bawah" di isi, jadi nyambung rapi, lebih rapat daripada versi profil. |
| (d) Gak mirip penutup/sudut autoaja lain | Ya, dengan catatan | Lihat tabel pembanding di bawah. |
| (e) Tes baca keras | Ya | "posisi itu" jelas merujuk ke "sejajar mata" di kalimat sebelumnya. Lihat tabel baca keras. |
| (f) Caption 2 dan hashtag | Ya | Caption 2: "Di toko, barang yang sejajar mata pembeli lebih banyak dilirik. Di foto produk, posisi itu kira-kira bagian tengah foto, bukan pojok bawah. Produk di foto terakhirmu ada di bagian mana? #UMKM #TipsSosmed #FotoProduk #UMKMIndonesia #autoaja". Isi sama dengan gambar, gak nambah fakta. 5 hashtag, pola sama dengan baris lain; #FotoProduk sekarang pas dengan topik. Caption tetap 4 baris urut gambar. |

### Pembanding sudut (d)

| Tanggal / gambar | Sudut | Beda dengan 15/12 G2 |
|---|---|---|
| T-52 2/12 "Foto produk kekuningan? Coba cahaya jendela" | Cahaya/warna | Beda: 15/12 soal letak produk di bingkai, bukan cahaya. |
| 6/12 "Foto udah siap posting? Cek empat hal dulu" (tajam, latar, gak miring, gak kepotong) | Checklist kualitas foto | Beda: gak ada butir letak tengah/pojok. "Gak ada bagian yang kepotong" soal pinggir bingkai, bukan letak. |
| 9/12 "Foto produkmu sering kelihatan miring?" (grid kamera, "posisi produk di foto gak miring") | Kemiringan | Paling dekat. Dua-duanya pakai kata "posisi produk di foto", tapi 9/12 soal miring/lurus, 15/12 soal tengah/pojok. Penutup beda: "Coba foto ulang satu produk, lalu bandingkan." vs "Produk di foto terakhirmu ada di bagian mana?". Cukup beda. |
| 12/12 "belakangnya kayak gimana?" (depan, samping, belakang) | Sudut pengambilan | Beda: banyak sudut vs letak dalam satu foto. |
| 10/12 "Jualan online harus punya kamera bagus" | Mitos kamera, lap lensa | Beda. |
| 3/12 G3 feed = etalase, 11/12 G2 pin di bagian atas profil | Bagian atas profil | Udah gak nyentuh: kata "profil", "baris paling atas", "paling depan" hilang dari G2 dan caption 2. |
| Penutup lain yang pakai "postingan/foto terakhirmu" (3/12 G1, 4/12 G1, 10/12 G1, 10/12 G4, 12/12 G4, 7/12 G2) | Pola "cek yang terakhir" | Pola pembukanya mirip ("terakhirmu"), tapi objeknya beda (komentar, enter, caption, insight, tagar, cara pesan vs letak produk). Bukan pengulangan isi. |

Catatan buat Sari: sesudah 2/12, 6/12, 9/12, 10/12, 12/12, dan 15/12, topik foto produk udah enam kali di autoaja. Tanggal lain dalam T-54 sebaiknya gak nambah topik foto lagi.

### Tes baca keras (kalimat yang berubah)

| Kalimat | Hasil |
|---|---|
| "Di foto produk, posisi itu kira-kira bagian tengah foto, bukan pojok bawah." | Kedengaran kayak ngobrol, "posisi itu" nyambung ke "sejajar mata". Kata "foto" muncul dua kali dalam satu kalimat, agak berulang kalau dibacakan. Opsional: "Di foto produk, posisi itu kira-kira bagian tengah, bukan pojok bawah." Gak wajib. |
| "Produk di foto terakhirmu ada di bagian mana?" | Wajar, spesifik, gampang dijawab di komentar. |

### Register
"-mu", "gak" konsisten dengan gambar lain. Gak ada Anda/saja/tidak/sudah/lu di G2 dan caption 2.

## 3. Lembar sumber

Sebelum putaran 3, kolom batas sumber S1 masih menulis padanan lama: "Kalimat 'di Instagram, posisi itu kira-kira baris postingan paling atas di profil' adalah analogi/pendapat..." dan "Tidak ada klaim bahwa susunan profil menaikkan penjualan atau jangkauan." Ini gak cocok lagi dengan naskah.
Satpam sudah memperbaruinya langsung (cuma catatan sumber, gak menyentuh naskah):
- Kalimat analogi diganti ke "Di foto produk, posisi itu kira-kira bagian tengah foto, bukan pojok bawah", ditulis sebagai analogi/pendapat.
- Ditambah: "Sumber tidak membahas foto, komposisi, atau letak produk di dalam gambar."
- Batas klaim diganti: "Tidak ada klaim bahwa letak produk di foto menaikkan penjualan, perhatian, atau jangkauan."
- Tanggal buka ulang Satpam putaran 3 dan bagian halaman dicatat, plus catatan alasan ganti padanan.

## Perbaikan WAJIB

Tidak ada.

## Opsional

1. Buang "foto" yang kedua di isi G2 dan caption 2: "Di foto produk, posisi itu kira-kira bagian tengah, bukan pojok bawah." Kalau diubah, jalankan cek-bahasa lagi dan catat SHA256 baru.
