# Kritik T-54 autoaja 6/12/2026, putaran 1

Kritikus, sesi terpisah dari Desainer. Cakupan **diam** (4 gambar mandiri). Render: hasil/carousel-T-54-20261206-autoaja/ (hash di JSON).
Naskah 220edbb1, cek-bahasa `[]`, cek-naskah lolos, QC 0 temuan (angka dari Sari/Satpam, aku tanpa Bash).
Dibuka: slide-01..04, hp-01..04, strip-01..04, kontak, grid, qc.json, index.html, serta kontak pembanding 3/12, 5/12, 9/12, 12/12.

## Putusan
**LOLOS CAKUPAN DIAM**, tidak setara Ale penuh. 18 kunci wajib ya, tujuh aspek diam 4, gerak 1. Tidak ada masalah berat.

## Skor
| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Satu judul 96 per gambar, emas cuma di inti. 'empat hal' G4 langsung dibuktikan empat butir. G1 paling padat. |
| kebaca_hp | 4 | hp-01..04 terbaca tanpa zoom, sumber 28 px satu baris terbaca. Judul jadi fokus di kontak/grid. |
| ritme | 4 | Analogi, tips, definisi, checklist, dengan empat susunan. Tiap gambar membayar janjinya. Penutup G1/G2 berupa ajakan, bukan pertanyaan. |
| konsistensi | 4 | Token, margin 72, garis emas x72 di keempatnya, suara gak/udah/kamu stabil. 'Dalam pemasaran' agak baku. |
| orisinal | 4 | Ilustrasi spesifik isi (papan petunjuk, pita film proses, jari+tombol, cek 2x2). Kerangka G1/G3 kembar 3/12 G1 dan 5/12 G3, mulai terasa cetakan. |
| brand | 4 | Logo asli di keempatnya, dunia toko UMKM di tiap gambar, palet/garis/ikon jelas keluarga feed. |
| gerak | 1 | Tidak ada gerak (strip identik, gerak false). |
| craft | 4 | Teks = naskah, sumber S1/S2 mendukung, istilah dijelaskan. Catatan: kotak ke-3 G1 terpotong, ikon kue/adonan kurang terbaca, sambung koma G3. |

## Masalah berat
Tidak ada.

## Masalah tidak berat
**Desain (ke Desainer)**
1. G1: kotak postingan ketiga lebih sempit (rect 176 vs 184) dan tepi kanannya terpotong ~3 px oleh viewBox 936. Samakan width 184 dan lebarkan viewBox ke `0 26 948 200`, atau geser ketiga kotak 8 unit ke kiri.
2. G1: ikon "kue" di tiga kotak terbaca sebagai nampan/kasur. Ganti dengan potongan kue lapis miring 3 lapis (emas di lapis tengah), ukuran ~110x60.
3. G2: bingkai adonan+penggilas terbaca seperti topi/setrika. Bikin penggilas jadi batang panjang dengan dua gagang bulat di atas gumpalan adonan yang tidak simetris.

**Naskah (ke Penulis/Sari, opsional)**
4. G3: "Dalam pemasaran, kalimat ajakan disebut CTA (call to action), tujuannya bikin orang langsung bertindak." Ini sambung koma bernada laporan, ditambah "biasanya pakai" yang sudah ada di judul diulang lagi di isi. Usulan: "Di pemasaran, kalimat ajakan disebut CTA (call to action). Tujuannya bikin orang langsung bertindak. CTA biasanya pakai kata kerja perintah, misalnya “telepon sekarang”."
5. Penutup G1 dan G2 berupa ajakan, bukan pertanyaan, jadi pertanyaannya cuma ada di caption. Pertimbangkan untuk hari berikutnya.

**Seri (ke Sari)**
6. Kerangka G1 kembar dengan 3/12 G1, G3 kembar dengan 5/12 G3, dan G2 mirip 3/12 G3 dan 9/12 G2. Catat peta kerangka per minggu, maksimal 2x per kerangka.
7. Topik hashtag muncul di 6/12 G1 dan 12/12 G4 dengan payoff hampir sama. Istilah "hashtag" dan "tagar" juga belum seragam. G4 "miring" dekat dengan 9/12 G1.

Kalau ada yang diubah, render baru wajib dikritik ulang karena kritik ini terikat hash render.
