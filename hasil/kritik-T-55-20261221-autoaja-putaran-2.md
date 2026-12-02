# Kritik T-55 21/12 autoaja, putaran 2 (v2)

Kritikus, sesi terpisah dari Desainer, 01/12/2026. Render yang dinilai: hasil/carousel-T-55-20261221-autoaja-v2/ (qc.json total_temuan 0). Folder tanpa akhiran, -v2-putaran1 dan -v2-putaran2 tidak dinilai. Cakupan diam, jadi hasil ini tidak setara Ale penuh.
Gambar yang aku buka: slide-01..04, hp-01..04, strip-01..04, kontak, grid. Untuk pembanding aku buka kontak 20/12, 19/12, 18/12, dan 17/12-v2.
Naskah: hasil/naskah-T-55-20261221-autoaja-final.json (3a8d5a7c...). teks_render qc.json sama kata per kata, catatan A/B Satpam terpasang. cek-bahasa [] menurut Sari. cek-naskah lolos menurut catatan desain v2 (html 664b489d, qc 812cd9a6). Aku tanpa Bash, jadi Sari yang konfirmasi.

## Putusan: LOLOS CAKUPAN DIAM
Masalah berat putaran 1 sudah selesai, dan tidak ada masalah berat baru. Kedelapan belas kunci wajib dijawab ya.

## Verifikasi yang diminta
- **G1, papan penunjuk.** Ya, lima papan panah di satu tiang. Papan teratas emas dengan target navy, papan 2-5 garis putih. Tidak ada panel, bilah, atau pil.
  - Tidak kembar dengan 20/12 G1, yang memakai panel navy2 lebar penuh plus bilah.
  - Letak "benda di kanan judul" memang sama dengan 20/12 G2 (kunci), 19/12 G3, dan 18/12 G4. Tapi bendanya beda, tiangnya turun sampai tanah, dan susunan bawahnya beda (kolom isi 790 plus penutup polos, bukan isi lebar plus panel emas). Ini bukan kembar, hanya dicatat.
  - Angka "lima link" sekarang punya benda, yaitu lima papan. Janda sudah hilang: baris terakhir isi 7 kata.
- **G1, ruang kosong.** Nyata, sekitar 390 px (isi selesai y~775, penutup mulai y~1170). Paling terasa di hp-01 dan kontak. Ini masalah tidak berat paling besar.
- **G2.** Garis renik dan lingkaran balasan 80 px terpasang. Jarak lingkaran pembeli ke pelat logo sekitar 33 px, paling rapat di set. Logo renik terbaca seperti bola bergaris, bukan tulisan.
- **G3.** Kuas miring dengan bulu emas bergerigi terbaca sebagai kuas di hp-03 dan kontak.
- **G4.** Alur lebih besar dan rapi. Celah dari penutup ke alur sekitar 75 px. Hati dan tanda tanya emas masih motif lintas hari (19/12 G4, 17/12 G3), tapi susunannya tidak kembar.

## Skor
| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Satu judul 96 px per gambar dengan emas di intinya. "Lima link" terhubung ke lima papan. Di G2, ilustrasi di atas sedikit menunda judul. |
| kebaca_hp | 4 | Di hp-01..04 judul ~37 px dan isi ~18 px. Label sumber 28 px satu baris terbaca. Empat judul terbaca di kontak, dan kuas terbaca. |
| ritme | 4 | Empat tipe dan empat susunan, tiap penutup membayar judulnya. G1 tidak lagi kembar. Catatan: kosong di G1 membuat penutupnya terasa jatuh. |
| konsistensi | 4 | Token, margin 72, garis emas, dan font tetap. Suara udah/ngarah/ngajarin/kamu konsisten. |
| orisinal | 4 | Papan penunjuk dan kuas di antara kue spesifik. Ada motif lintas hari: garis-sebagai-teks (G2), serta hati dan tanda tanya (G4). |
| brand | 4 | Logo asli ada di keempat gambar dan dunia sosmed UMKM terasa. Tanpa gelembung chat, mockup, atau logo pihak lain. |
| gerak | 1 | Gambar diam. Strip enam bingkai identik. |
| craft | 4 | QC 0, teks sama dengan naskah, fakta G1 didukung TechCrunch. Catatan: kosong ~390 px di G1, jarak 33 px di G2, logo renik. Satu catatan pengganggu lagi akan menurunkan craft ke 3. |

## Masalah berat
Tidak ada.

## Masalah tidak berat
- **G1 (desain).** Ruang kosong ~390 px di kiri. Perbaikan tanpa ukuran huruf kelima atau ornamen:
  - Isi diturunkan supaya mulai di y~560, dengan line-height ~1,42.
  - Penutup naik ke y~1080, label ke y~1150, dan tanah tiang ke y~1170.
  - Alternatif: papan penunjuk dibesarkan 1,25x.
- **G2 (desain).** Jarak pelat ke ilustrasi minimal 56 px. Caranya: turunkan pita 24 px dan kurangi jarak antarbaris 40 jadi 32, atau kecilkan lingkaran 64 jadi 56.
- **G2 (desain, opsional).** Ganti logo renik dengan tiga baris pendek putus-putus yang terpotong lingkaran, supaya terbaca sebagai "penuh tulisan".
- **G2 lintas hari.** Garis-sebagai-teks sudah dipakai tiga hari berturut (19/12 G2, 20/12 G1, 21/12 G2). Susunannya juga dekat dengan 20/12 G4. Istirahatkan minimal seminggu.
- **G4 lintas hari.** Hati, tanda tanya emas, dan lingkaran emas solid berisi simbol masuk daftar motif yang diistirahatkan.
- **G1 lintas hari.** Tata letak "benda di kanan judul" dipakai maksimal sekali per dua hari.
- **G1 (naskah, opsional).** Subjek di "Pas diumumkan April 2023" tersirat. Satpam meloloskan.

Kalau HTML diubah lagi untuk perbaikan G1/G2, render baru wajib dikritik ulang (putaran 3), karena kritik ini terikat ke hash render v2.
