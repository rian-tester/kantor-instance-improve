# Kritik T-54 late30_studio 15/12/2026, putaran 1

Kritikus, sesi terpisah dari Desainer, 1/12/2026. Cakupan: diam (4 gambar mandiri). Semua gambar sudah kubuka: slide-01..04, hp-01..04, strip-01..04, kontak, grid. Pembanding seri: kontak 09-v2, 10, 11, 12-v2, 13, 14/12.
Render: hasil/carousel-T-54-20261215-late30/ (qc.json 629fd98c, 0 temuan). Naskah 45c2cc4b.

## Putusan: BELUM LOLOS
Craft 3 karena dua kalimat naskah, jadi bahasa_alami = tidak. Desainnya sendiri tidak punya masalah berat. Kalau naskah sudah diperbaiki, lalu Satpam ulang, cek-naskah, dan render ulang, putaran 2 bisa lolos cakupan diam. Itu tetap bukan setara Ale penuh karena gerak 1.

## Skor
| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Satu judul 96 per gambar. 'katanya' regular sudah cukup menandai mitos (judul 1 terbaca benar tanpa coretan). Empat pilihan di gambar 3 sama rata. Catatan: bantahan gambar 1 tidak punya penanda visual sendiri. |
| kebaca_hp | 4 | hp-01..04 terbaca tanpa zoom. Gambar 1 paling padat (34 kata) tapi masih aman. Empat judul terbaca di kontak. |
| ritme | 4 | Empat susunan berbeda dan tiap judul dibayar di gambar yang sama. Catatan seri: gambar 3 hampir kembar dengan 11/12 gambar 4, dan ada dua kuning beruntun di feed (14/12 gambar 4 lalu 15/12 gambar 1). |
| konsistensi | 4 | Margin, skala 96/40/32/28, token warna, dan suara kamu/gak stabil. Posisi lockup sengaja berbeda per gambar. |
| orisinal | 4 | Metafora spesifik. Denah occlusion geometrinya benar (objek putus-putus ada di dalam frustum tapi ketutup tembok). Pohon dengan sisi terpilih, node empat tahap, tikus kurir. |
| brand | 4 | Lockup dan wordmark di keempat gambar, dunia 3D di keempatnya. Lockup terang di kuning sekitar 3,1:1 (hitungan hex), pas di batas. |
| gerak | 1 | Statis, strip identik, gerak false. |
| craft | 3 | Visual rapi, QC 0, teks render sama dengan naskah, sumber satu baris. Tapi 'Level kamu begitu?' (pola kalimat mesin di pasangan.md) dan 'Tapi dengan polygon sedikit, bentuk, cahaya, ...' tersandung saat dibaca keras. Satpam sendiri mencatat keduanya. |

## Masalah berat (keduanya NASKAH, ke Penulis, lalu Satpam ulang)
1. **Gambar 2, penutup** 'Level kamu begitu?': rujukannya menggantung dan pertanyaannya tidak lengkap (aturan 8; pasangan.md 'Barangmu bisa ikut begitu.').
   Perbaikan: 'Level yang lagi kamu bikin bentuknya kayak gitu gak?' (sama dengan caption) atau 'Level kamu juga ruangan yang disambung lorong?'. Desainer: tetap 40 bold kiri, maksimal 5 baris, jarak ke lockup minimal 48 px.
2. **Gambar 1, isi** 'Tapi dengan polygon sedikit, bentuk, cahaya, dan tekstur jadi sorotan, dan tiap pilihanmu ikut kelihatan.': terdengar seperti daftar 'polygon sedikit, bentuk, cahaya', ditambah dua 'dan' beruntun. Bagian inilah yang ditebalkan.
   Perbaikan: 'Tapi polygon yang sedikit bikin bentuk, cahaya, dan tekstur jadi sorotan. Tiap pilihanmu ikut kelihatan.' Desainer: tebal hanya 'polygon yang sedikit bikin bentuk, cahaya, dan tekstur jadi sorotan', 32 px, tiga baris.

Masalah berat DESAIN: tidak ada.

## Masalah tidak berat
DESAIN (Desainer):
- G2: patahan judul 'Objek di / balik tembok' memisahkan 'di'. Ganti jadi 'Objek di balik / tembok tetap / digambar?' (kuning tetap di 'tetap digambar?').
- G1: sinar bawah berakhir di tingkat pink (sekitar x430 y880). Pindahkan ke sisi krem terpilih (sekitar x446 y833).
- G1: lockup terang di kuning sekitar 3,1:1. Opsional: plat gelap #11131A radius 12, padding 16, atau versi gelap.
- G1: pohon merah bisa terbaca seperti pohon Natal/topi di grid. Boleh dibiarkan. Opsional: batang sekitar 70 px.
- G4: telinga tikus masih terbaca seperti tombol merah. Ganti jadi oval/segitiga low poly krem sekitar 48x56 menempel ke kepala.

NASKAH/SERI (Sari):
- G3: pola krem + pilih + 'Pilih satu, lalu ceritain...' kembar dengan 11/12 gambar 4. Batasi tipe ini satu per minggu dan ganti rumus ajakannya.
- Feed: dua kuning beruntun (14/12 gambar 4 lalu 15/12 gambar 1). Opsional: tukar urutan slot.

## Yang sudah benar (jangan diubah)
- Judul mitos G1 dengan 'katanya' regular terbaca sebagai omongan orang. Tidak perlu coretan (sesuai keputusan Sari).
- G3: empat node sama rata, radio kosong, tidak ada pilihan yang ditonjolkan.
- G2: denahnya akurat secara teknis untuk occlusion culling.
