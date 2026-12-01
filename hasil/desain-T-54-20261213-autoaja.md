# Desain T-54-20261213 autoaja (4 gambar mandiri, eksperimen jam posting)

Naskah beku: hasil/naskah-T-54-20261213-autoaja-final.json, SHA256 ec2f8c83d3072bc60b49aa3e5dc2c77d5d86004face3be5db0611683ed0e7f9c (dicek `sha256sum`, cocok). Lolos Satpam putaran 2. Teks tidak diubah satu kata pun.
HTML: carousel/karya/T-54-20261213-autoaja/index.html (html_sha256 11aa365cfa3cc0fc055ec6ac314e900deba1176026cb53bf15119c66fa7de86a).
Render: hasil/carousel-T-54-20261213-autoaja/ (slide-01..04, hp-01..04, kontak, grid, strip-01..04, qc.json; qc_sha256 98e7e92b700e47277a21ae83291472edd2cb101b379d885ca2c90c0a3b923303).
Agen sebelumnya belum sempat menulis apa pun (folder karya dan render belum ada), jadi dikerjakan dari awal.

## Konsep
"Siapa dan apa di sekitar akun toko". Seri sama dengan hari 1 (T-52 v3) dan 12/12: navy, judul putih tebal, garis emas 140x8 di x72, ikon garis putih, pelat logo asli 320x96 radius 24 (horizontal-trans-crop-logo.png, logo 268 px) kiri atas, wordmark teks[0] span transparan di atas pelat. Tiap gambar menggambar subjek judulnya sendiri. Emas cuma menandai inti; tanda baca (koma, tanda tanya) di luar span emas.
Tanpa nomor slide, tanpa "geser", tanpa maskot, tanpa foto/fal/gambar AI/jaringan, tanpa logo pihak lain. Ilustrasi tanpa teks.
Font Liberation Sans lokal. Skala 96 (judul) / 48 (isi, butir, pilihan, penutup) / 36 (isi gambar 1, wordmark transparan) / 28 (label sumber gambar 1, data-sumber data-kecil, satu baris, tanpa padding, elemen terakhir).

## Peta per gambar (tipe | jangkar | motif)
| No | Tipe | Jangkar | Komposisi dan motif |
|---|---|---|---|
| 1 | checklist | "Ditanya itu-itu terus? / Simpan jawabannya / di sorotan" 96, tiga baris, "sorotan" emas | judul atas; isi 36 (kalimat definisi + "Coba isi..." di baris sendiri tepat di atas daftar); empat butir 48 tebal, masing-masing satu baris, diawali lingkaran sorotan bercincin emas (ikon chat, daftar, truk, tanda tanya); penutup berbilah; label sumber di kaki |
| 2 | pertanyaan | "Siapa yang pegang / sosmed tokomu?" 96, "Siapa" emas | judul atas, isi, pita: HP toko (kamera, baris caption, gelembung komentar) lalu empat sosok netral tanpa emas: satu orang, orang + anak (celah 20 px), orang bercelemek, sosok putus-putus redup; kalimat pilihan utuh 48 tebal; penutup di panel emas |
| 3 | analogi | "Tetangga / bilang enak, / kamu ikut beli?" 96, "bilang enak" emas | adegan lebar di atas judul: dua rumah, tetangga di pagar rendah dengan gelembung bertepi emas berisi mangkuk mengepul, kamu dengan tas belanja; judul di tengah; penutup di kotak navy2 |
| 4 | tips | "Udah posting, / ternyata / stoknya habis?" 96, "stoknya habis" emas | blok judul turun (ruang kosong di atas judul); dua kolom: isi kiri, kanan HP berisi postingan stoples + rak tiga susun dengan tempat stoples kosong bergaris putus emas; penutup berbilah |

Motif (maks 2 gambar): bilah penutup = 1 dan 4; panel emas = 2; kotak navy2 = 3; sosok orang = 2 dan 3; HP = 2 dan 4; lingkaran sorotan = 1; rumah/pagar = 3; rak/stoples = 4.
Komposisi: 1 judul atas + daftar berlingkaran; 2 judul atas + pita sosok + kalimat pilihan; 3 adegan atas + judul tengah; 4 judul turun + dua kolom. Empat susunan beda.
Lintas hari (dicek terhadap kontak 3/12-12/12): checklist 3/12 (panel + kotak centang), 5/12 (centang), 6/12 (2x2), 8/12 (ikon + pemisah), 10/12 (ikon bulat bertaut garis) tidak dipakai ulang; gambar 1 pakai cincin sorotan tanpa garis taut dan butir 48 tebal. Panel profil kanan atas 12/12 sengaja tidak dipakai. Rumah, pagar, sosok bercelemek, rak dengan tempat kosong belum pernah dipakai di seri ini.

## Kritik diri (4 render, folder yang sama, naskah tidak berubah)
- Putaran 1 (mata, slide + kontak): gambar 3 judul "Tetangga bilang enak," tidak muat satu baris di 96 px, jadi patah "Tetangga bilang / enak, / ..." (memisah frasa "bilang enak"), dan isi menempel ke kotak penutup. Gambar 2 sosok anak menempel ke sosok dewasa (~4 px). Gambar 4 kosong ~230 px antara kolom dan penutup.
  Perbaikan: judul 3 dipatah manual "Tetangga / bilang enak, / kamu ikut beli?", adegan naik 16 px, kotak padding 28, jarak minimal 24 px. Sosok 2 digeser, celah anak-dewasa ~20 px. Gambar 4 ilustrasi diperbesar.
- Putaran 2 (mata): gambar 4 kutipan “maaf, habis” terpatah dua baris ("“maaf," / "habis”"), kosong masih besar.
  Perbaikan: kutipan dibungkus nowrap (kata tetap), blok judul diturunkan (spasi di atas judul), penutup 64 px di bawah kolom.
- Putaran 3 (mata): "dijawab" sendirian di satu baris lalu kutipan turun, tepi kanan bolong. Perbaikan: ilustrasi 400 px, kolom isi 496 px.
- Putaran 4: dibuka slide-01..04, hp-01..04, kontak, grid. Tidak ada teks terpotong/bertumpuk; kutipan utuh satu baris; empat butir gambar 1 satu baris masing-masing dengan jarak 14 px; ikon tidak menempel di hp; label sumber terbaca di hp-01; tepi kiri teks, garis emas, bilah, HP gambar 2, rumah gambar 3 di x72.

## Mesin
- render.mjs: 4 gambar, 0 temuan, gerak 0/4.
- qc-ringkas: kata per gambar 55 / 34 / 33 / 31 (termasuk wordmark, penutup, label sumber).
- cek-naskah.py: lolos (naskah ec2f8c83…, html 11aa365c…, qc 98e7e92b…).

## Catatan jujur
- Gambar diam. Strip identik, tidak mengaku lolos aspek gerak.
- Gambar 1 paling padat (55 kata menurut alat, 49 menurut Sari). Supaya empat butir 48 tebal tetap lega dan penutup + sumber muat, isi definisi dipasang 36 px (tingkat skala sistem yang sah), bukan 48. Terbaca di hp-01, tapi lebih kecil dari isi gambar lain. Kalau Kritikus menilai terlalu kecil, jalan murah dari Satpam: buang "(highlight)" lewat Penulis/Satpam, bukan oleh Desainer.
- Gambar 2: kalimat pilihan "Aku sendiri, anak atau saudara, karyawan, atau belum ada?" tidak muat satu baris di 48 px (lebar ~1500 px). Ditampilkan sebagai satu kalimat utuh dua baris, patah sesudah "saudara,", tanpa tombol/kartu per pilihan.
- Gambar 2: HP berdiri di samping sosok, tidak dipegang salah satu (supaya netral, tidak menyarankan jawaban). Sosok karyawan ditandai celemek; di ukuran HP terbaca sebagai celemek/kantong, belum diuji ke orang lain.
- Gambar 4: tempat stoples kosong cukup kecil (garis putus emas); terbaca di hp-04 tapi bukan elemen terbesar.
- grid.png cuma menampilkan gambar 1 tiga kali (cara kerja alat); keterbacaan tiap gambar di grid dicek lewat kontak.png.
- Catatan opsional Satpam (caption 3 "kita", lembar sumber) urusan Penulis/Sari; teks dipakai apa adanya.
- Palet dan font masih perkiraan sistem. Maskot tidak dipakai. Belum ada kritik eksternal. Tidak posting. Tanpa skor sendiri.
