# Kritik T-54-20261204 autoaja, putaran 1

Kritikus (sesi terpisah dari Desainer). Cakupan: diam, 4 gambar mandiri. Tidak setara Ale penuh.
JSON lengkap (skor, alasan, pertanyaan/bukti wajib, sha256): hasil/kritik-T-54-20261204-autoaja-putaran-1.json

Dibuka dengan Read: slide-01..04, hp-01..04, strip-01..04, kontak.png, grid.png, qc.json, naskah beku, catatan desain, lembar sumber, Satpam putaran 2, sistem-desain-autoaja.md, selera-autoaja.md, arah-autoaja-edukasi.md, kitab-bahasa (ATURAN, pasangan), kritik T-52 autoaja putaran 2 sebagai pembanding.
Tanpa Bash: cek-bahasa `[]` dan cek-naskah lolos diambil dari prompt Sari. Sari wajib jalankan `node alat/cek-kritik.mjs` sendiri.

## Putusan: LOLOS CAKUPAN DIAM (bukan setara Ale penuh)

| Aspek | Skor | Inti alasan |
|---|---|---|
| hierarki | 4 | Satu judul jangkar per gambar, emas di inti; G2 empat baris berat tapi terarah |
| kebaca_hp | 4 | Semua terbaca di 412 px; isi 39-45 kata penuh tapi bertingkat; label sumber G3 kecil |
| ritme | 4 | Empat susunan beda, tiga bentuk penutup, tiap gambar bayar judulnya, tak ada instruksi polos |
| konsistensi | 4 | Token, margin, suara stabil; label 28 px menyimpang dari batas 36 sistem |
| orisinal | 4 | Ilustrasi G1, G3, G4 spesifik isi; G2 paling generik |
| brand | 4 | Logo asli, navy+emas+ikon garis, dunia sosmed UMKM |
| gerak | 1 | Diam, strip identik |
| craft | 4 | Teks = naskah, sumber G3 mendukung, bahasa wajar; tas G4 menempel tetangga, patahan judul G1 |

Semua 18 kunci wajib: ya.

## Masalah berat
Tidak ada.

## Masalah tidak berat

### Desain (ke Desainer)
1. **G4, tas belanja menimpa orang sebelah.** Tiga tas (x~765-800, x~333-368, x~908-943) menempel bahu orang garis di kanannya; di hp-04 jadi gumpalan. Kecilkan tas ~20% (lebar ~28 px) dan taruh di depan badan orang emas, atau beri celah >= 6 px ke orang sebelah.
2. **G1, patahan judul.** "Caption kamu satu / paragraf rapat / tanpa enter?" memisahkan "satu" dari "paragraf". Patah jadi "Caption kamu / satu paragraf rapat / tanpa enter?" 96 px. Kata tetap.
3. **G3, label sumber 28 px.** Di bawah batas 36 px sistem (anti-pola di dua dokumen brand); ~11 px di hp-03. Naikkan ke 32-36 px, kotak penutup naik ~12 px. Atau Sari tetapkan 28 px sebagai token label sumber seri ini secara tertulis.
4. **G2, gelembung dan buku catatan tidak terhubung.** Ganti titik emas di dua baris pertama buku catatan dengan tanda tanya emas kecil (~28 px) yang sama bentuknya dengan gelembung. Tanpa panah.
5. **G2, dicatat saja.** "Bingung" sendirian di baris 1 diterima (ditemani gelembung). Gelembung hanya tanda tanya, jadi tidak melanggar "gelembung chat karangan"; arah edukasi menulis "gelembung chat" tanpa syarat, Sari yang putuskan kalau mau ketat (ganti ikon komentar garis).

### Naskah (ke Penulis/Sari, tidak perlu buka ulang untuk 4/12)
6. **G2 penutup.** "Hari ini" + "paling sering" agak bertabrakan dan beda dengan caption. Kalau dibuka ulang, buang "Hari ini,".
7. **Seri harian.** "cara pesan" muncul di G1, G3, G4; G1 dan G3 sama-sama menutup isi dengan baris pendek "cara pesan.". Kata 39-45 di atas target ~30. Untuk hari berikutnya variasikan contoh dan pangkas.

## Catatan
- Kalau Desainer membereskan butir 1-4, render dan hash berubah, jadi kritik ini tidak berlaku lagi. Perlu putaran 2 singkat untuk mengikat hash baru.
- Lolos cakupan diam saja. Gerak 1, tidak ada MP4.
