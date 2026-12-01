# Kritik T-54 late30 3/12/2026, putaran 1 (Kritikus, sesi terpisah)

Putusan: **LOLOS untuk cakupan diam saja, BUKAN setara Ale penuh** (gerak 1, statis). Tidak ada masalah berat.
JSON: hasil/kritik-T-54-20261203-late30-putaran-1.json (skor, alasan, pertanyaan wajib, bukti, sha256 render).

Yang aku buka dengan Read dari hasil/carousel-T-54-20261203-late30/: slide-01..04, hp-01..04, strip-01..04, kontak, dan grid. Yang aku baca: qc.json (0 temuan, sha256), naskah final (477d0bdc), catatan desain, lembar Satpam putaran 2, lembar sumber, sistem-desain-late30, selera-late30, kitab-bahasa/ATURAN.md, serta kritik dan kontak T-52 late30 v2 sebagai pembanding.

## Skor
| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Satu jangkar 96 di tiap gambar. Chip 30/60 nyambung ke strip lewat warna. Catatan: kuning gambar 2 menunjuk texture yang salah, dan kurung strip gambar 1 tanpa arti |
| kebaca_hp | 4 | Semua teks terbaca di hp-01..04 tanpa zoom. Checklist gambar 4 padat tapi rapi, satu baris per butir |
| ritme | 4 | Empat susunan berbeda dan tiap judul dibayar di gambarnya sendiri. Catatan seri: polanya sama dengan T-52 2/12 |
| konsistensi | 4 | Token, margin, dan suara stabil. Ada tiga penyimpangan kecil: penutup gambar 2 regular, dua kuning di gambar 2, chip '30' di x56 |
| orisinal | 4 | Ilustrasinya baru dan pas dengan isi (bidak tanah liat/cat, kursi rusak yang memetakan empat butir cek). Kerangkanya masih ikut T-52 |
| brand | 4 | Wordmark dan lockup di keempat gambar, dunia 3D/game dev kuat. Tapi tidak ada node/kabel Graph sama sekali |
| gerak | 1 | Statis (strip identik, qc gerak false) |
| craft | 4 | QC 0, teks = naskah, bahasa wajar, fakta cocok dengan A1/A3/A5. Ada tiga patahan baris kurang pas. Satu lagi, skor turun ke 3 |

Pertanyaan wajib: semua 18 dijawab ya, buktinya ada di JSON. Brand dan cover dinilai per gambar, dan keempatnya lolos.

## Masalah berat
Tidak ada, baik dari desain maupun naskah.

## Masalah tidak berat
DESAIN (ke Desainer):
1. Gambar 2: kode warnanya terbalik. Judul '4096 piksel?' kuning, tapi bingkai kuning ada di texture kecil. Perbaikan: bingkai texture besar jadi #FFC93C 4 px, bingkai texture kecil krem #F5F2EA 3 px. Texture kecil diperbesar ke 96 px dan ditaruh di bawah lingkaran baut (pusat x836, y sekitar 470).
2. Gambar 1: kurung di bawah strip pink tidak berlabel dan cuma menempel ke satu strip. Perbaikan: strip dipendekkan ke x72-942, lalu pasang kurung vertikal di x960-972 yang menjepit kedua strip (y640-952) dengan ikon stopwatch 40 px #11131A tanpa teks. Kalau tidak sempat, kurungnya dihapus saja.
3. Gambar 2: penutup memakai 40 regular, sedangkan gambar lain 40 bold. Kurungnya juga terbelah ('(batas ukuran / texture)'). Perbaikan: pakai bold 40, max-width 936, dan nbsp 'ukuran&nbsp;texture)'.
4. Gambar 1: 'di' menggantung di akhir baris penutup. Perbaikan: 'di&nbsp;game'.
5. Gambar 3: 'material / beda' terbelah. Perbaikan: 'material&nbsp;beda' atau max-width sekitar 640.
6. Gambar 1 dan 3: kaki terlalu kosong (sekitar 125-130 px di atas sumber). Perbaikan: di gambar 1, strip dibuat 160 tinggi dan turun 24 px. Di gambar 3, penutup turun 40 px. Chip '30' di x56 boleh dibiarkan sebagai hanging chip.

Perbaikan 3-5 memakai nbsp/patahan dan tidak mengubah kata, tapi cek-naskah tetap harus dijalankan ulang.

SERI (ke Sari):
7. Ritme hari ini sama dengan T-52 2/12, dan tidak ada node/kabel Graph. Untuk hari-hari berikutnya: putar slot kuning/krem, dan pakai node + kabel bermakna di minimal satu gambar setiap dua hari, supaya grid tidak jadi template.

NASKAH (ke Penulis/Sari, opsional):
8. Gambar 2: 'texture 4096 piksel' maksudnya 4096×4096. Judul jangan diubah. Kalau mau, tambahkan '(4096×4096)' di caption lewat Satpam.

## Batas
cek-bahasa dan cek-naskah tidak aku jalankan sendiri karena sesi ini tanpa Bash. Angkanya aku ambil dari prompt Sari dan lembar Satpam. Halaman sumber asli juga tidak aku buka, hanya kutipan di lembar sumber. Sari wajib menjalankan `node alat/cek-kritik.mjs hasil/kritik-T-54-20261203-late30-putaran-1.json hasil/carousel-T-54-20261203-late30`. Render ulang membatalkan kritik ini. Lolos ini hanya untuk gambar diam dan belum disetujui owner.
