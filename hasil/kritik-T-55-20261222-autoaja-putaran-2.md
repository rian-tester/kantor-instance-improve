# Kritik T-55 22/12 autoaja, putaran 2

Kritikus (sesi terpisah dari Desainer), 02/12/2026. Render yang dinilai cuma hasil/carousel-T-55-20261222-autoaja-v2/ (qc.json, 0 temuan). Folder tanpa akhiran dan folder -v2-putaran1/2/3 tidak dinilai.
Gambar yang dibuka: slide-01..04, hp-01..04, strip-01..04, kontak, grid. Pembanding yang dibuka: slide-04 dan kontak 19/12, kontak 17/12-v2, 18/12, 20/12, 21/12-v2.
Cakupan: diam (gerak 1). Lolos di sini tidak setara Ale penuh.

## Putusan: LOLOS CAKUPAN DIAM

Dua masalah berat putaran 1 sudah selesai:
1. **G1 tidak lagi kembar dengan 19/12 G4.** Susunan 19/12 G4: paragraf putih tebal, lalu timbangan selebar slide, lalu bilah. Di G1 v2: kalimat reguler dengan papan ketik dan gagang yang menempel di ujung kata pilihannya, lalu panel emas besar. Tidak ada lagi deret benda, garis meja, atau bilah.
2. **Satpam putaran 2 LOLOS DENGAN CATATAN.** cek-bahasa [], dan teks render sama kata per kata dengan naskah 88969c84.

Tidak ada masalah berat baru. Delapan belas kunci wajib dijawab "ya".

## Skor
| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Satu judul 96 per gambar dengan inti emas. Kalimat pilihan G1 sekarang reguler, cuma "ngetik panjang" dan "langsung nelpon?" yang tebal, jadi panel emas satu-satunya blok berat kedua. |
| kebaca_hp | 4 | hp-01..04 terbaca tanpa zoom. Label sumber G3 28 px satu baris. Di kontak, keempat judul terbaca. G2 lebih lega (jarak baris 1,4). |
| ritme | 4 | Empat tipe, empat susunan bawah (ikon di kata + panel, kancing tembus pojok, kartu putih, label + butir). Tiap penutup membayar judulnya. Catatan: slot judul sama di keempat gambar. |
| konsistensi | 4 | Token, margin 72, font 96/48/28, dan suara (gak/udah/aja/kamu) stabil. Siluet padat di G1 beda dari ikon garis, tapi disengaja supaya bobotnya sama. |
| orisinal | 4 | Ikon menempel di kata (cara rebus) baru di feed. Kancing tembus pojok dan kerumunan dalam kartu juga segar. Label harga G4 pernah dipakai di 17/12 G3, tapi susunannya baru. |
| brand | 4 | Logo asli di keempat gambar, dunia toko UMKM, palet dan ikon keluarga feed. Tanpa chat, mockup, atau foto produk. |
| gerak | 1 | Gambar diam, strip identik. |
| craft | 4 | QC 0, teks = naskah, Satpam lolos, cek-bahasa []. Hasil verifikasi: gagang terbaca gagang telepon klasik (bukan headphone atau jembatan), peniti klasik terbaca, bingkai G3 di tengah (x~420-662, tengah kartu 540). Sisa catatannya kecil dan tidak mengganggu baca. |

## Verifikasi permintaan putaran 1
- G1, ikon menempel di kata: ya. Papan ketik ada di ujung baris "sering ngetik panjang atau", gagang di ujung "langsung nelpon?".
- G1, kalimat pilihan 4 baris dengan patah manual: ya. Bunyinya "...pesanannya / ...pembelimu lebih / sering ngetik panjang atau / langsung nelpon?". Tidak ada kata yang berubah.
- G1, gagang: busurnya pipih, bantalan besar, kabel spiral. Terbaca sebagai gagang telepon. Di hp-01 kabelnya kecil.
- G2, peniti klasik: ya, ada pegas, dua kaki, dan tudung. Ruang kosong kiri tinggal sekitar 90 px, karena penutup naik ke y~985.
- G3, bingkai emas: sudah di tengah, kerumunan kiri dan kanan sama-sama 4 kolom.
- G4, label harga: tidak diubah. Dicatat sebagai motif lintas hari (17/12 G3).

## Masalah berat
Tidak ada.

## Masalah tidak berat (opsional, tidak menahan tayang)
- G1 (desain): papan ketik jatuh sesudah "atau", bukan langsung sesudah "ngetik panjang". Kalau HTML dibuka lagi: pindahkan ikon (130x56) ke sesudah "panjang", lalu besarkan lingkaran kabel 22 -> 28 px.
- G1 (desain): jarak kalimat pilihan ke panel sekitar 110 px, lebih longgar dari jarak lain. Pilihannya: panel min-height 232 -> 200 dan naikkan 30 px, atau dibiarkan.
- G3 (desain): sosok abu muda nyaris hilang di kontak. Gelapkan sekitar 15% (misalnya #b9b9d0).
- G4 (desain, lintas hari): label harga sudah dipakai 17/12 G3. Masukkan ke daftar motif terpakai dan beri jeda seminggu.
- Set: keempat judul ada di slot kiri atas yang sama. Di hari berikutnya, minimal satu gambar memindah jangkarnya.
- G1 (naskah): "pembelimu" muncul 3 kali. Saran S-G1 dari Satpam cuma dipakai kalau G1 memang dirender ulang.

## Berikutnya
Sari menjalankan `node alat/cek-kritik.mjs hasil/kritik-T-55-20261222-autoaja-putaran-2.json hasil/carousel-T-55-20261222-autoaja-v2`, lalu mengonfirmasi cek-naskah (naskah 88969c84, html 1d14ca4a, qc 74dd18b1). Kritik ini terikat hash render v2. Kalau HTML atau naskah berubah (termasuk S-G1), wajib Kritikus putaran 3.
