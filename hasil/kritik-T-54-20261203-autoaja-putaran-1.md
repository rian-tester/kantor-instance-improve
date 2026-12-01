# Kritik T-54-20261203 autoaja, putaran 1

Kritikus, sesi terpisah dari Desainer, 1/12/2026. Render: hasil/carousel-T-54-20261203-autoaja/ (qc 105656ba...). Naskah beku cc7772cb...
Dibuka: slide-01..04, hp-01..04, strip-01..04, kontak, grid, qc.json; pembanding hasil/carousel-T-52-20261202-autoaja-v3/kontak.png.
Cakupan: diam (4 gambar mandiri). JSON lengkap: hasil/kritik-T-54-20261203-autoaja-putaran-1.json

## Putusan: LOLOS CAKUPAN DIAM (tidak setara Ale penuh)
Tujuh aspek diam semuanya 4, 18 kunci wajib ya, tanpa masalah berat. Gerak 1 (strip identik, gerak 0/4).
Render ini boleh tayang apa adanya. Kalau catatan di bawah diperbaiki dan dirender ulang, perlu kritik putaran 2 pada hash baru.

## Skor
| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Satu judul 96 tebal per gambar dengan satu bagian emas; isi 48 redup tunduk. Banding ikon gambar 1 tanpa label kata, maknanya ditopang kalimat isi. |
| kebaca_hp | 4 | hp-01..04 terbaca tanpa zoom, kontras aman. Label sumber 28 px kecil tapi terbaca. Judul gambar 2-4 terbaca di kontak. |
| ritme | 4 | Empat susunan beda (baris ikon, kartu checklist, etalase, gelembung+bulan), tiap judul dibayar di gambar yang sama. Gambar 3 dan 4 kerangkanya mirip; skala semua 96/48. |
| konsistensi | 4 | Pelat, garis emas, margin 72, font, warna, suara santai stabil. Label 28 px di bawah token 36. |
| orisinal | 4 | Metafora etalase dengan ubin terdepan emas, mata vs ubin interaksi, bulan untuk "malam ini". Ubin etalase berisi bentuk generik; kartu checklist menggemakan jajak pendapat T-52. |
| brand | 4 | Logo asli di keempat gambar, navy/emas/ikon garis, dunia akun IG toko UMKM, tanpa harga/merek lain. |
| gerak | 1 | Tidak ada gerak. |
| craft | 4 | Teks = naskah, istilah dijelaskan, sumber gambar 1 mendukung klaim, QC 0, cek-bahasa []. Catatan: "tutup toko." dua kata, label 28 px, ruang kosong gambar 3. |

## Masalah berat
Tidak ada, di gambar mana pun (desain maupun naskah).

## Masalah tidak berat
DESAIN (ke Desainer):
- Gambar 4: baris terakhir isi "tutup toko." dua kata. Kecilkan max-width isi ke ~860-880 px atau text-wrap: balance supaya jadi "sebelum tutup toko.". Kata jangan diubah.
- Gambar 1: label sumber 28 px di bawah batas 36 px sistem. Naikkan ke 32-36 px redup (tetap satu baris); ambil ruang dari jarak garis emas ke baris ikon (~120 px).
- Gambar 3: ruang kosong ~430x230 di bawah pelat. Boleh dibiarkan; atau perbesar etalase ~10% rata kanan x1008, atau tambah 2-3 sosok pembeli garis redup kecil (~120 px) di trotoar kiri, tanpa teks.
- Gambar 3: ubin etalase berisi bentuk geometri generik. Ganti dengan ikon garis barang toko (kemasan, gelas, baju, toples, foto produk, tas); ubin emas tetap.
- Gambar 4: gelembung berisi garis abstrak. Aku nilai bukan "gelembung chat karangan" karena tanpa kata dan memang menggambarkan topik. Pertahankan tanpa teks.
- Gambar 2: kartu baris ikon + penanda kanan mirip jajak pendapat T-52 gambar 4 (sehari sebelumnya). Tidak wajib; hindari format sama dua hari berturut di seri berikutnya.

NASKAH (ke Penulis/Sari, tidak wajib):
- Gambar 1: "setelah melihatnya" agak bahasa tulis; usul "setelah lihat". Kalau diubah, bekukan ulang + cek-bahasa + cek-naskah.

## Catatan jujur Kritikus
Tanpa Bash: hasil cek-bahasa/cek-naskah diambil dari prompt Sari dan lembar Satpam, tidak dijalankan ulang. URL sumber tidak dibuka ulang. Sari wajib menjalankan node alat/cek-kritik.mjs.
