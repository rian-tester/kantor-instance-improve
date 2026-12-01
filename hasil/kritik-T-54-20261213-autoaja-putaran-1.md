# Kritik T-54-20261213 autoaja, putaran 1

Kritikus, sesi terpisah dari Desainer, 1/12/2026. Render: hasil/carousel-T-54-20261213-autoaja/ (hash disalin dari qc.json ke JSON). Naskah ec2f8c83. Dibuka: slide-01..04, hp-01..04, strip-01..04, kontak, grid, qc.json, plus kontak pembanding 3/12, 5/12 v2, 9/12 v2, 11/12, 12/12.

## Putusan: LOLOS CAKUPAN DIAM (tidak setara Ale penuh)
18 kunci wajib ya. Tujuh aspek diam 4, gerak 1. Tidak ada masalah berat.
Saran sebelum dijadwalkan (murah, tanpa ubah naskah): rapikan rak G4. Kalau render berubah, kritik ini gugur dan harus dinilai ulang.

## Skor
| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Satu judul 96 per gambar, emas cuma di inti. G2 punya dua ajakan tebal (kalimat pilihan + panel emas) yang agak berebut. |
| kebaca_hp | 4 | Semua terbaca di hp tanpa zoom. Isi G1 36 px (~14 px di layar) paling kecil di seri. Kontak: empat judul terbaca. |
| ritme | 4 | Ada 4 tipe dan 4 susunan, tiap gambar dibayar di gambar itu sendiri. Payoff G2 paling tipis. |
| konsistensi | 4 | Token, pelat, garis emas x72 di semua gambar, suara gak/udah/kamu stabil. Isi G1 36 sementara gambar lain 48. |
| orisinal | 4 | Adegan tetangga G3 baru dan pas, cincin sorotan G1 menjelaskan istilahnya. Kerangka G2 sudah ketiga kalinya di seri. |
| brand | 4 | Logo asli di keempat gambar. Dunia toko ada di G1, G2, G4, sedangkan di G3 cuma lewat teks. |
| gerak | 1 | Diam: strip identik, gerak false. |
| craft | 4 | QC 0, teks = naskah, sumber G1 mendukung, bahasa wajar. Ada catatan detail di G4 (rak, ruang kosong) dan G3 (gelembung rapat ke logo). |

## Masalah berat
Tidak ada, baik di desain maupun di naskah.

## Masalah tidak berat
### Desain (ke Desainer)
- **G4 rak**: stoples putih di rak tengah (x812-865) sama dengan stoples di postingan, letaknya di samping slot kosong emas (~50x80 px). Akibatnya rak terbaca "tinggal satu", bukan "habis". Perbaikan: hapus stoples putih itu dan jadikan rak tengah satu slot emas putus-putus ~150x90 px. Bisa juga stoplesnya diganti produk lain.
- **G4 ruang kosong**: ada ~165 px kosong (y170-335) antara pelat logo dan judul, sementara kolom isi cuma ~470 px dan terpecah jadi enam baris pendek. Perbaikan: naikkan judul ke y~215, lebarkan isi ke ~520 px (x72-592), lalu taruh HP + rak di x608-1008.
- **G3**: tenda toko tidak ada di adegan, dan gelembung cuma ~26 px di bawah pelat logo. Perbaikan: pasang tenda toko di rumah kiri, lalu turunkan adegan 20 px dengan memendekkan rumah 24 px.
- **G2**: kalimat pilihan dan panel emas sama-sama tebal 48. Opsional: kecilkan teks panel ke 44 atau ganti panelnya jadi bilah. Celemek karyawan bisa dilebarkan ~20% dan diberi tali leher, tanpa emas.
- **G2 lintas hari**: kerangka "pita ikon + kalimat pilihan + panel emas" sudah dipakai 5/12 G2 dan mirip 9/12 G4. Hari berikutnya pakai susunan lain, maksimal dua kali seminggu per kerangka.
- **G1**: isi 36 px. Tidak wajib diubah. Kalau naskah dibuka ulang, isinya bisa dipendekkan oleh Penulis lalu dinaikkan ke 40-44 px.

### Naskah (ke Penulis/Sari)
- **G2 penutup** "Kalau dipegang berdua, ceritain cara bagi tugasnya." cuma menyapa yang berdua, padahal ini elemen terkuat setelah judul. Pembaca yang menjawab "Aku sendiri" atau "belum ada" jadi tidak diajak. Perbaikan: ajak semua pembaca menjawab dulu, baru sapa yang berdua. Setelah itu lewat Satpam, cek-bahasa, cek-naskah, dan render ulang. Ini tidak menahan tayang.
- **G1 lintas hari**: keluhannya sama dengan 9/12 G3 ("Capek ngetik jawaban yang sama"). Di kalender, beri jarak minimal 7 hari.
- **Lembar sumber**: kolom batas belum sama dengan butir G1. Caption 3 masih memakai "kita". Dua-duanya tidak tampil di gambar.

## Pertanyaan wajib (semua ya)
logo, dunia_brand (G3 terlemah, tetap ada lewat teks toko), brand_tanpa_footer, cover_grid, cover_stop_scroll, cover_janji, fakta_bersumber (G1, S1 Wikipedia dibuka Satpam), jangkar_tiap_slide, penutup_payoff_brand (G2 tertipis), empat_tipe, suara_konsisten, motif_maks_dua, bahasa_alami, cek_bahasa_nol (`[]` menurut Satpam/prompt), angka_banding_jelas, teks_sesuai_naskah, sumber_satu_baris, post_brand. Bukti per kunci ada di JSON.
