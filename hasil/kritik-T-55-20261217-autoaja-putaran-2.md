# Kritik T-55 17/12 autoaja, putaran 2

Kritikus, sesi terpisah dari Desainer, 01/12/2026. Yang dinilai: render v2 di hasil/carousel-T-55-20261217-autoaja-v2/ (hash per gambar dari qc.json ada di JSON). Naskah: hasil/naskah-T-55-20261217-autoaja-final.json, SHA256 627489237b…c28c. Cek-bahasa `[]` dijalankan Sari. Gambar yang dibuka: slide-01..04, hp-01..04, strip-01..04, kontak, grid. Pembanding: kontak 20/12 (putaran 1 dan putaran 3) dan kontak 13/12.

## Putusan: LOLOS CAKUPAN DIAM (tidak setara Ale penuh)
Dua masalah berat dari putaran 1 sudah beres:
- **Penutup G4.** Sekarang bunyinya "Mereka biasanya paling sering beli apa?". Judul menanya siapa yang belanja, isi menjawab bahwa tiap toko beda, lalu penutup melangkah ke barang yang mereka beli. Jadi penutup tidak lagi mengulang judul.
- **Cek-bahasa.** Hasil `[]` sudah tercatat pada hash naskah final.

Tidak ada masalah berat baru. Kedelapan belas kunci wajib dijawab ya.

## Skor
| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Tiap gambar punya satu judul jangkar 96/112. "24 jam" menempel ke "Story", dan banding story vs feed punya penanda (cincin berpanah \| kisi). G4 emasnya kebanyakan: setengah judul emas. |
| kebaca_hp | 4 | hp-01..04 terbaca tanpa zoom. Kardus G2 sekarang jelas kardus. Sumber 28 px satu baris. Keempat judul terbaca di kontak. |
| ritme | 4 | Ada empat tipe dan empat susunan. Penutup G4 sekarang payoff. Dua kolom dipakai di dua gambar (G3, G4, dicerminkan). |
| konsistensi | 4 | Token, margin 72, skala huruf dan suara (kok/udah/gak/aja/gimana/sama) stabil. "tema" muncul tiga kali di G2. |
| orisinal | 4 | Kerangka G4 baru, beda dari 20/12 G4, 13/12 G3 dan 13/12 G4. Ada beberapa kemiripan lintas hari, tapi tidak berat. |
| brand | 4 | Logo dan dunia toko UMKM ada di keempat gambar, tanpa foto produk dan tanpa gelembung chat. Penutup G4 sekarang nyambung ke barang dagangan. |
| gerak | 1 | Tidak ada gerak. Strip enam bingkai identik. |
| craft | 4 | QC 0 temuan, teks render sama dengan naskah, cek-bahasa []. Catatan: di G4 kata "sekolah." sendirian di baris terakhir dan "anak sekolah" patah dua baris. Kolom kanan G4 juga kosong sekitar 200 px. |

## Hal yang diminta Sari untuk dicek
- **G4 payoff:** ya. Penutupnya menambah satu langkah, dari siapa yang belanja ke barang yang mereka beli.
- **G4 kerangka:** baru. Fasad toko di kiri, isi di kanan, panel emas penuh di bawah, dan tidak ada lagi pita adegan di atas.
  - Beda dari 20/12 G4: pita pintu dan panah di atas, checklist, bilah.
  - Beda dari 13/12 G3: adegan rumah di atas.
  - Beda dari 13/12 G4: isi kiri, ponsel dan rak kanan.
- **Motif dua kolom:** dipakai G3 dan G4 saja, jadi masih dalam batas maksimal dua. Kotak penutup lebar juga dua: G2 (navy2) dan G4 (emas).
- **G2 kardus:** terbaca sebagai kardus terbuka di hp-02.
- **G1 panah:** ada, tapi kecil sekali. Di HP lebarnya sekitar 5 px, jadi hampir tidak terlihat (lihat catatan).
- **G4 ruang kosong:** nyata, sekitar 200 px di kanan bawah. Tidak mengganggu baca (lihat catatan).

## Masalah berat
Tidak ada.

## Masalah tidak berat
- **G4, desain, disarankan sebelum jadwal.**
  - Masalahnya: kata "sekolah." berdiri sendiri di baris terakhir, dan frasa tebal "anak sekolah" terbelah dua baris.
  - Perbaikan: pasang `&nbsp;` di "anak&nbsp;sekolah" dan "pekerja&nbsp;kantor". Kalau perlu, lebarkan kolom isi 24 px (mulai x~470) atau turunkan isi ke 46 px.
- **G4, desain.**
  - Masalahnya: kolom kanan kosong dari y~855 sampai y~1090.
  - Perbaikan opsional: pusatkan isi secara vertikal terhadap fasad (mulai y~640), atau naikkan line-height ke 1,4. Jangan tambah ornamen.
- **G4, desain.**
  - Masalahnya: emas menandai "siapa yang belanja?" sekaligus panel penutup, jadi emasnya kebanyakan.
  - Perbaikan opsional: emas cukup di "siapa".
- **G2, desain.**
  - Masalahnya: garis emas akhir pekan di bawah kolom 6–7 tanpa keterangan, jadi terbaca sebagai hiasan.
  - Perbaikan: boleh dibiarkan atau dihapus.
- **G1, desain.**
  - Masalahnya: panah antar cincin hampir hilang di HP.
  - Perbaikan opsional: panah 20 px, redup 70%.
- **Lintas hari, desain.**
  - Masalahnya: susunan G3 (isi kiri | benda kanan | bilah) dekat dengan 13/12 G4. Susunan G4 dekat dengan 20/12 G3 (rak kiri | isi kanan | kotak).
  - Perbaikan: catat "dua kolom benda+isi" sebagai kerangka terpakai, lalu hindari dulu di 18–24/12.
- **G4, naskah.**
  - Masalahnya: pola "paling sering …" mirip penutup 13/12 G4.
  - Perbaikan: catat di tabel judul.
- **G1/G2, naskah (sisa putaran 1, opsional).**
  - Label "Sumber: Wikipedia, Instagram" bisa dibaca sebagai dua sumber.
  - Topik G1 dekat dengan 13/12 G1 (sorotan).
  - "tema" muncul tiga kali di G2.
- **Dokumen.** Lembar sumber hasil/sumber-T-55-20261217-autoaja.md belum mengikuti naskah final:
  - catatan G4 masih "datang" dan belum menyebut penutup baru;
  - catatan G2 masih "barang yang baru masuk" / "cara merawat".

## Catatan proses
- Aku tidak punya Bash. Hasil cek-bahasa dan cek-naskah aku ambil dari keterangan Sari dan catatan desain v2 (naskah 62748923, html 0c88ed60, qc 9f1f1197).
- Sari wajib menjalankan cek-naskah dan `node alat/cek-kritik.mjs hasil/kritik-T-55-20261217-autoaja-putaran-2.json hasil/carousel-T-55-20261217-autoaja-v2`.
- Kalau `&nbsp;` di G4 dipasang, render jadi baru dan wajib dinilai ulang (putaran 3), karena kritik ini terikat ke hash render v2.
