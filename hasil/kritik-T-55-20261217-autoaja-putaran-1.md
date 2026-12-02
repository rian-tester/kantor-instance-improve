# Kritik T-55 17/12 autoaja, putaran 1

Kritikus, sesi terpisah dari Desainer, 01/12/2026. Render yang dinilai: hasil/carousel-T-55-20261217-autoaja-putaran2/ (qc.json, hash per gambar ada di JSON). Naskah: hasil/naskah-T-55-20261217-autoaja-final.json (f5f9be99). Dibuka: slide-01..04, hp-01..04, strip-01..04, kontak, grid. Pembanding kontak: T-55 18/12 p2, 19/12, 20/12 p3; T-54 9/12 v2, 12/12, 13/12.

## Putusan: BELUM LOLOS (cakupan diam, bukan Ale penuh)
Ada dua kunci wajib yang jawabannya tidak:
- penutup_payoff_brand: penutup G4 cuma mengulang judulnya.
- cek_bahasa_nol: belum ada keluaran cek-bahasa pada naskah final f5f9be99.

Desainnya rapi, dan semua pagar Sari terpenuhi. Yang menahan ada di naskah dan proses.

## Skor
| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Tiap gambar punya satu judul jangkar (96/112). Angka "24 jam" menempel ke "Story". Banding story vs feed punya penanda: judul dan pita urutannya sama, cincin di kiri lalu kisi di kanan. |
| kebaca_hp | 4 | hp-01..04 terbaca tanpa zoom. Label sumber 28 px satu baris terbaca. Keempat judul terbaca di kontak. Ikon "produk baru" G2 ambigu di HP. |
| ritme | 3 | Ada empat tipe dan empat susunan. G1 sampai G3 membayar janjinya. Penutup G4 mengulang judul, jadi kuncinya tidak. |
| konsistensi | 4 | Token, margin 72, skala huruf dan suara (kok/udah/gak/cuma/gimana) stabil. "Coba" dipakai tiga kali, dan "tema" tiga kali di G2. |
| orisinal | 4 | Metaforanya baru: cincin story memudar vs kisi profil, kalender tanpa huruf, label harga kosong bertanda tanya, etalase dengan tas. Lintas hari, kerangka G4 sama dengan 20/12 G4. |
| brand | 3 | Logo dan dunia toko UMKM ada di keempat gambar, tanpa foto produk dan tanpa gelembung chat. Dibatasi karena penutup G4. |
| gerak | 1 | Tidak ada gerak. Strip enam bingkai identik. |
| craft | 3 | Visual rapi, QC 0 temuan, teks_render sama dengan naskah, fakta G1 didukung S1. Dibatasi karena cek-bahasa pada naskah final belum terbukti. |

## Masalah berat
1. **G4, naskah.** Judulnya "Hari paling ramai di tokomu, siapa yang belanja?", penutup panel emasnya "Di tokomu, yang paling sering belanja pas hari ramai siapa?". Pertanyaannya sama, cuma diucapkan dua kali.
   - Perbaikan (Sari yang memasang, karena Satpam sudah 3 putaran): ganti penutup jadi ajakan, misalnya "Tulis jawabanmu di komentar, sekalian sebut jenis tokomu." atau "Mereka biasanya paling sering beli apa?".
   - Kalimat ketiga caption 4 disamakan.
   - Panel emasnya tidak perlu diubah.
2. **Proses, cek-bahasa.** Hasil `[]` yang ada cuma dari salinan uji Satpam di scratchpad. Sesudah Sari memasang pengganti ke berkas final, keluaran alat tidak tercatat di mana pun.
   - Perbaikan: jalankan `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261217-autoaja-final.json`, lalu catat keluaran dan SHA256-nya.

## Masalah tidak berat
- **G2, desain.** Ikon "produk baru" (kotak + garis tegak + kilau) terbaca seperti lemari kecil atau buku. Ganti dengan kardus terbuka: badan 80x56, dua tutup miring keluar sekitar 25 derajat, tanpa garis tengah, kilau emas tetap. Toples atau tas belanja berkilau juga bisa.
- **G2, desain.** Paku di kolom 2 dan 6 cocok untuk Selasa/Sabtu hanya kalau minggu dimulai Senin. Banyak kalender Indonesia mulai Minggu. Ini opsional: kasih garis emas 4 px di bawah kolom 6–7 (akhir pekan), atau biarkan dan catat.
- **G1, desain.** Ada bulatan kecil di sel tengah kisi (sekitar x855 y752) yang terlihat seperti titik nyasar. Hapus, atau ganti dengan ikon foto. Opsional: kasih panah tipis redup di antara cincin supaya terbaca sebagai satu story yang memudar.
- **G4, desain, lintas hari.** Kerangkanya (pita adegan di atas, garis lantai, judul, isi, bidang penutup) sama dengan 20/12 G4 di slot malam, dan dekat 13/12 G3. Ubah salah satu hari. Usul untuk 17/12: judul di atas, etalase 420x300 di kanan bawah samping isi (kolom isi 560), panel emas di bawah.
- **G1, naskah.** Topiknya dekat 13/12 G1 (sorotan). Label "Sumber: Wikipedia, Instagram" kembar dengan 9/12 G2 dan bisa dibaca seperti dua sumber, padahal halaman bantuan Instagram gagal dibuka. Opsional: tulis "Sumber: Wikipedia (Instagram)".
- **G2, naskah.** Kata "tema" muncul tiga kali dalam 24 kata. Opsional kalau naskah memang sedang diubah: "Misalnya Selasa khusus produk baru, Sabtu kenalan sama orang di balik tokomu."
- **Dokumen.** Lembar sumber belum ikut naskah final:
  - catatan G2 masih menyebut "barang yang baru masuk" / "cara merawat";
  - catatan G4 masih "datang".

## Pagar Sari yang sudah terpenuhi
- **G3:** tanpa balon komentar, tanpa ikon pesan, tanpa angka harga. Tanda tanya emas digambar sebagai bentuk.
- **G4:** "pekerja kantor" dan "anak sekolah" ditulis tebal putih di dalam kalimat, tidak terlihat seperti tombol.
- **G1:** label sumber 28 px, satu baris.
- **Jumlah kata:** 32–40 per gambar.

## Sesudah perbaikan
Ubah naskah G4, catat cek-bahasa dan SHA256, jalankan cek-naskah, render ulang, lalu kritik putaran 2. Kritik ini terikat ke hash render -putaran2.
