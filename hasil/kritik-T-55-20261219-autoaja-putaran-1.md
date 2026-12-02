# Kritik T-55 19/12/2026 autoaja, putaran 1

Kritikus (sesi terpisah dari Desainer), 01/12/2026. Render: hasil/carousel-T-55-20261219-autoaja/ (qc.json total_temuan 0). Naskah: hasil/naskah-T-55-20261219-autoaja-final.json (efd8b153 menurut catatan desain; hash tidak bisa aku hitung).
Dibuka: slide-01..04, hp-01..04, strip-01..04, kontak, grid. Pembanding: kontak 13/12, 14/12, 15/12 v2, 16/12, 17/12, 18/12, 20/12 autoaja.

## Putusan: LOLOS CAKUPAN DIAM (tidak setara Ale penuh)
18 kunci wajib ya. Tujuh aspek diam 4, gerak 1. Tidak ada masalah berat.

| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Satu judul 96 per gambar, emas cuma di inti. Banding G2 dan G4 dimengerti tanpa caption. Catatan: G4 isi dan penutup sama berat (tebal putih 48); jawaban 'UGC' di G3 cuma tebal di paragraf. |
| kebaca_hp | 4 | Semua teks terbaca di hp-01..04, label sumber G3 satu baris 28 px. Kontak: keempat judul jadi fokus. G2/G3 41 kata, padat tapi lega. |
| ritme | 4 | Empat tipe (analogi, kesalahan, definisi, pertanyaan), empat susunan. Tiap gambar membayar janjinya. Panel emas di G1 dan G3 (batas dua). |
| konsistensi | 4 | Token, margin, garis emas, logo stabil. Suara gak/jelasin/bandingin. Catatan: G2 'platform' vs 'aplikasi'. |
| orisinal | 4 | Metafora baru: label di kain jadi garis emas di caption, kolom cari sebelum/sesudah, timbangan favorit vs pembeli. Catatan lintas hari: busur putus-putus emas tiga hari beruntun (18, 19, 20/12), kipas kartu mirip 15/12 G4, tas belanja mirip 16/12 G3. |
| brand | 4 | Logo di keempatnya, dunia sosmed toko UMKM, tanpa logo platform, harga, gelembung chat, foto produk. |
| gerak | 1 | Tidak ada gerak, strip identik. |
| craft | 4 | QC 0, teks render sama dengan naskah, sumber G3 didukung S1, bahasa lolos baca keras. Catatan: celemek G1 kayak tas, badan G1 terbuka di bawah, tas G3 melayang, kosong G3 ~125 px. |

## Masalah berat
Tidak ada.

## Masalah tidak berat
Desain (ke Desainer):
1. G1: celemek kebaca seperti tas jinjing yang dipeluk, badan terbuka di bawah (y~985). Perbaikan: celemek hampir selebar badan, tanpa lengkung pegangan, tali pinggang horizontal di y~925, kantong kecil. Tambah garis lantai redup 2 px x72-560 di y~988.
2. G3: tas melayang di bawah badan setengah badan, sosok mepet tepi kanan. Perbaikan: tas ke samping badan (x~840-930 y~360-450), lengan turun ke tali, sosok geser 24 px ke kiri.
3. G3: kosong ~125 px antara isi dan panel. Perbaikan: turunkan blok isi ~40 px, line-height 1,36, celah <=70 px. Opsional 'UGC' emas.
4. G4: isi dan penutup sama tebal putih 48. Opsional: penutup reguler 44 dengan 'Sama atau beda?' tebal.
5. G2: bilah nama 1 dan 3 (sebelum) hampir sama. Perbaikan: 200 px / dua potong / 90 px + titik.
6. Lintas hari: busur putus-putus emas (18 G3, 19 G1, 20 G4), kipas kartu (15/12 G4), tas belanja (16/12 G3). Opsional: G1 panah jadi garis lurus putus-putus tanpa busur; catat di daftar motif terpakai.

Naskah (ke Penulis/Sari):
7. G3 tema 'konten buatan pembeli' bersebelahan dengan 18/12 G4. Tidak menahan tayang; catat di tabel eksperimen.
8. G2 'platform' vs 'aplikasi'; G1 penutup ganti peran di tengah kalimat (kamu = pembeli, -mu = penjual). Opsional, kalimat pengganti di JSON.

## Wajib dikonfirmasi Sari
- cek-bahasa [] dan cek-naskah lolos pada naskah efd8b153 (aku tanpa Bash; Satpam putaran 3 cek pada ac825707).
- node alat/cek-kritik.mjs hasil/kritik-T-55-20261219-autoaja-putaran-1.json hasil/carousel-T-55-20261219-autoaja
