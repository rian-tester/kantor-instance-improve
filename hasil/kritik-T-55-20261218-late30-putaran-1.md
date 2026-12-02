# Kritik T-55-20261218 late30, putaran 1

Kritikus, sesi terpisah dari Desainer, 01/12/2026. Cakupan: DIAM (gerak 1, bukan Ale penuh).
Render: hasil/carousel-T-55-20261218-late30/ (qc.json sha256 eeea6a39..., semua 14 PNG dibuka: slide-01..04, hp-01..04, strip-01..04, kontak, grid).
Naskah beku a67da76a. Pembanding seri dibuka: kontak 14/12, 15/12-v2, 16/12, 17/12, 19/12, 20/12-putaran2.

## Putusan: LOLOS (cakupan diam)
Tujuh aspek 4, gerak 1, tanpa masalah berat. Tidak setara Ale penuh.

| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Judul 96 jadi jangkar di keempatnya; G1 dua kalimat isi satu blok, "Perlin noise" tebal, kalimat 2 menempel ke gelombang. Jawaban judul G1 ("secara otomatis") tidak ditandai. |
| kebaca_hp | 4 | hp-01..04 terbaca tanpa zoom; butir G3 32 kebaca (47 kata, tetap ringan karena terpecah). Detail G2 (baris kuning, bayangan) dan lembah G1 sekitar 10 px di HP, masih terbaca. |
| ritme | 4 | Empat susunan dan empat posisi lockup berbeda; G2 belah vertikal beda dari semua mitos sebelumnya. G3/G4 layar gelap tapi alas dan fungsi beda. |
| konsistensi | 4 | Margin, wordmark, skala, suara stabil. Merah #C41835 di atas kuning (G1) di luar aturan token; kolom penutup G2 608 vs G3 936. |
| orisinal | 4 | G1-G3 diagram spesifik isi. G4 generik dan mirip 19/12 G4 (monitor bertiang + kapsul + busur). |
| brand | 4 | Wordmark + lockup di semua, palet dan dunia game dev jelas; dikenali tanpa footer. |
| gerak | 1 | Strip identik, gerak false. |
| craft | 4 | QC 0, teks = naskah, fakta cocok S1-S3, bahasa wajar. Catatan: logika balok T, patahan baris, gutter G2, titik G1 mepet tepi, garis ukur G3 tak jelas. |

## Masalah berat
Tidak ada.

## Masalah tidak berat (desain, ke Desainer)
1. G2: balok T tidak menyebabkan baris penuh (baris kuning sudah penuh, ada lubang di bawah sayap kiri bayangan). Kosongkan sel di kolom x 835-862 baris kuning agar batang T yang mengisinya; isi lubang kiri.
2. G2: ruang atas sumur kosong sekitar 300 px, sel sekitar 10 px di HP. Sel 36 px (8 kolom), tumpukan 7-8 baris, balok T ke y sekitar 560.
3. G2: patahan "balok yang / jatuh", "baris / itu hilang", "aturan / main"; gutter judul ke sumur sekitar 40 px. Patah manual (lihat JSON), gutter minimal 56 px.
4. G1: merah tua di kuning sekitar 3,8:1 (aturan token: krem). Judul gelap + garis bawah, atau catat pengecualian lewat Sari.
5. G1: isi selebar sekitar 900 px, "permukaan / tanah" terpatah; titik gelombang 18 px dari tepi; lembah sekitar 27 px. max-width 820, "secara otomatis" tebal, titik x 40-1040, alas batang naik 20 px.
6. G3: garis ukur abu di kiri panel tidak terbaca maknanya; ruang bawah sekitar 145 px. Garis pink berpanah dari tombol mulai ke tombol keluar di dekat butir 4; turunkan blok 24-40 px.
7. G4/seri: monitor + kapsul + busur kembar dengan 19/12 G4. Sari putuskan satu yang diubah (paling murah 19/12). Isi G4 max-width 880.

## Masalah tidak berat (naskah, ke Sari/Penulis)
8. G3 "menumu" (-mu di samping "kamu"), G1 "secara otomatis" agak formal. Tidak wajib sekarang; kalau diubah, ulang cek-bahasa, Satpam, cek-naskah.

Catatan: kalau render berubah karena perbaikan di atas, kritik ini tidak berlaku dan perlu putaran 2.
