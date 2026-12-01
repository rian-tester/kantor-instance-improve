# Kritik T-54 late30 9/12/2026, putaran 1

Kritikus, sesi terpisah dari Desainer, 1/12/2026. Cakupan: diam (bukan setara Ale penuh).
Render yang dibuka: slide-01..04, hp-01..04, strip-01..04, kontak, grid (sha dari qc.json 416037a9...). Naskah 4b3f1f00...a75be5. Pembanding: hasil/carousel-T-54-20261208-late30/slide-04.png.

## Putusan: BELUM LOLOS
Ada satu masalah berat di gambar 3 (DESAIN), sehingga ritme dan orisinal dapat 3. Gambar 1, 2, 4 sudah layak tayang. Naskah tidak perlu dibuka ulang.

## Skor
| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Satu jangkar 96 di tiap gambar. Judul gambar 4 dipecah jadi 96 + 40 kuning dengan rapi. Di gambar 3, dua baris penutup 40 sedikit berebut. |
| kebaca_hp | 4 | Semua teks terbaca di hp tanpa zoom. Judul terbaca di kontak dan grid. Jumlah kata 37-41, tapi tidak terasa padat. |
| ritme | 3 | Kerangka gambar 1 dan 3 kembar (judul atas, isi kiri, ilustrasi kanan, penutup bawah). Gambar 3 hampir menyalin 8/12 gambar 4. |
| konsistensi | 4 | Margin, wordmark, skala, palet, dan suara kamu/gak/udah stabil. Ukuran dan posisi lockup belum tetap (220-370 px). |
| orisinal | 3 | Mesh (1), lorong blockout (2), dan rig (4) spesifik. Ubin primitive + '+' + kursor (3) umum dan mengulang susunan hari sebelumnya. |
| brand | 4 | Wordmark + lockup asli ada di semua gambar, dunia 3D kuat. Lockup terang di atas kuning belum tercatat. |
| gerak | 1 | Statis. Strip identik, gerak false. |
| craft | 4 | Teks sama dengan naskah, cek-bahasa [] (dari laporan), istilah dijelaskan, fakta 1 dan 4 cocok S1/S2, sumber satu baris. Catatan: arah panah (4), garis ukur (2), kursor (3). |

## Masalah berat
- **Gambar 3 (DESAIN):** susunannya menyalin T-54 8/12 gambar 4, yang tayang sehari sebelumnya: alas krem, judul tanya 96 dengan satu kata berwarna, ubin gelap berisi ikon generik + ubin '+', baris pilihan '..., atau yang lain?' tebal 40, ajakan merah 40, dan lockup besar di kaki. Kerangkanya juga kembar dengan gambar 1. Hasilnya terasa template.
  Perbaikan, teks tetap: buang ubin 2x2, ubin '+', dan kursor. Di y sekitar 500, pasang satu jendela editor lebar 936 x 400:
  - bilah atas #1A1D27 tinggi 44 px dengan pin kuning di kiri;
  - viewport #11131A dengan lantai kisi perspektif #3A4054, ikon kamera + matahari garis krem 4 px, dan gizmo panah pink/kuning/krem;
  - batang memuat kuning 60% di dasar jendela. Maksudnya "scene kosong waktu engine pertama dibuka", tanpa logo engine.

  Isi 32 penuh lebar di bawah jendela. Pilihan 40 tebal, ajakan 40 #C41835. Lockup terang 260 px di kanan bawah (bottom 72), bukan 400 px di kiri bawah.

## Keputusan atas catatan jujur Desainer
- "kesempitan" sendirian di baris akhir judul gambar 2: **diterima sebagai pengecualian**. Kata itu jangkar hook dan sengaja diberi blok gelap berhuruf kuning. Usul ke Sari: catat aturannya di sistem desain (boleh hanya untuk kata jangkar yang diberi blok), jangan jadi kebiasaan.
- Lockup terang di atas kuning (gambar 2): diterima. Kontras '30' sekitar 3,1:1 tapi tetap terbaca. Sari perlu mencatat pasangan ini di brand/late30-logo.md.
- Ilustrasi gambar 2 hanya menunjukkan lebar lorong: boleh, karena fokusnya mengikuti judul. Garis ukurnya yang perlu dipindah (lihat di bawah).
- Ubin engine 3D umum di gambar 3, mirip 8/12: inilah masalah berat di atas.

## Masalah tidak berat
- Gambar 2 (desain): garis ukur saat ini mengukur mulut lorong (sekitar 278 px), yang lebih lebar dari kapsul (205 px). Pindahkan ke bukaan belakang: y sekitar 195, x 487-593, tik 4 px #11131A.
- Gambar 4 (desain): panah bawah berangkat dari ujung kaki tumpu. Mulai panah dari ujung garis putus-putus (x 262, y sekitar 1130) dan beri lingkaran putus-putus 14 px #B9B6AD sebagai pergelangan lama. Opsional: turunkan isi + penutup 60 px.
- Gambar 3 (desain, kalau ubin tetap dipakai): kursor menimpa tepi ubin dan celah antar-ubin. Lockup terlalu besar.
- Semua gambar (desain): tetapkan lockup di dua posisi saja, kanan atas 220 px atau kanan bawah 260 px.
- Gambar 3 (naskah/seri, untuk Sari): pola pertanyaan + baris pilihan 'atau yang lain?' dipakai dua hari berturut-turut, dan ada tiga pertanyaan dalam satu gambar. Batasi pola ini maksimal sekali per tiga hari per akun.
- Semua gambar (naskah): isi 37-41 kata, di atas patokan 30. Untuk berikutnya, maksimal dua kalimat isi.

## Putaran berikut
Desainer wajib merombak gambar 3, dan boleh sekalian mengambil catatan kecil di gambar 2 dan 4. Kalau render ulang ke folder yang sama, kritik ini tidak berlaku lagi. Kirim ke putaran 2 dengan qc.json baru.
