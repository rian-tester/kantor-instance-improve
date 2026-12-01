# Kritik T-52 late30, putaran 2 (Kritikus terpisah)

Putusan: **LOLOS untuk cakupan diam saja, BUKAN setara Ale penuh** (gerak 1, statis). Tidak ada masalah berat. Tujuh aspek diam semuanya bernilai 4.
JSON: hasil/kritik-T-52-20261202-late30-putaran-2.json (skor, alasan, pertanyaan wajib, bukti, sha256 render v2).

Dibuka dengan Read: slide-01..04, hp-01..04, strip-01..04, kontak, grid dari hasil/carousel-T-52-20261202-late30-v2/. Dibaca: qc.json (total_temuan 0), naskah final (682344b5), catatan desain v2, kritik putaran 1, sistem-desain-late30, selera-late30, kitab-bahasa/ATURAN.md, dan cuplikan HTML (pil, sumber, kolom).

## Skor
| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Satu jangkar 96 per gambar. 'Cube.027' jadi titik pertama, dan penutup gambar 3 turun ke 40 regular |
| kebaca_hp | 4 | Semua isi dan sumber terbaca di hp tanpa zoom. Gambar 3 sekitar 37 kata isi tapi lega (lebar 760) |
| ritme | 4 | Empat susunan berbeda, gambar 2 dan 3 tidak kembar lagi, hook 2 bukan instruksi |
| konsistensi | 4 | Ada tiga penyimpangan kecil: sumber mono/sans, kolom x120 di gambar 3, pink #FF7A90. Satu lagi bisa jadi 3 |
| orisinal | 4 | Sudut 'Cube.027' spesifik. Batang abu sekarang berfungsi, node bermakna |
| brand | 4 | Lockup dan wordmark di semua gambar, rasa Graph/editor terasa, penutup krem sesuai sistem |
| gerak | 1 | Statis (strip identik) |
| craft | 4 | Temuan putaran 1 beres, QC 0, bahasa wajar. Pil 'atau' masih sesak, 'segi / empat' pecah |

## Status masalah putaran 1
- [berat] Naskah gagal cek-naskah: **beres** (naskah 682344b5, cek-naskah lolos menurut Sari/Desainer; qc teks_render cocok dengan teks[]).
- [berat] Hook gambar 2 instruksi polos dan kembar dengan gambar 3: **beres**. Judul jadi 'Cube.027 itu apa, ya?', panel outliner lebar dengan 8 baris rapat, dan susunannya beda dari gambar 3.
- Tanda baca di chip dan header kosong (2): **beres**. Kutip/koma di luar span mono, header berikon.
- [berat] Gambar 3 padat: **cukup beres secara visual**. Kata tidak dipangkas (naskah beku), tapi lebar isi 760, coretan 7 px, penutup 40 regular, node bermakna (petir/belah ketupat/kubus). Tidak terasa padat di hp-03.
- Tiga blok tebal (3): **beres**. Hanya 'Gak selalu.' yang tebal, tapi kalimat kedua penutup juga kuning.
- Pil 'atau' dan krem kosong (4): **sebagian**. Pil tidak menimpa kartu lagi, tapi masih sesak. Krem diagonal (balon kanan atas ke lockup kiri bawah) sudah seimbang.
- Label bola gambar 1: tidak dipakai karena naskah beku. Bisa diterima, penutupnya menjelaskan.

## Jawaban perhatian khusus
- **Chip 'Cube.027' 96 px:** penyimpangan dari saran 60-72 **diterima**. Karena jadi bagian judul, ukurannya memang harus di tingkat judul. Hook-nya sekarang yang terkuat di set ini, baik di kontak maupun di hp-02: pemakai Blender langsung kenal nama default ini. Sisa kecil: kursor ketik (sedang di-rename) sedikit bertabrakan dengan pertanyaan 'itu apa, ya?'. Opsional.
- **Gambar 3 (33 kata menurut caller; QC 45 termasuk wordmark dan sumber, isi sekitar 37):** di atas patokan 30 tapi terbaca tanpa zoom dan tidak sesak. Kutip digantung di x72 dengan teks di x120: logikanya rapi di dalam gambar (G, isi, penutup, sumber rata di 120), tapi jadi ada dua tepi kiri (node dan wordmark di 72) dan kolomnya beda dari tiga gambar lain. Catatan kecil, bukan berat.
- **Sumber sans (3) vs mono (1):** penyimpangan kecil konsistensi. Perbaiki lewat label maks 52 karakter (naskah, Sari/Satpam) lalu pakai mono, atau catat pengecualian di sistem bagian 5.
- **Kartu dan pil 'atau' (4):** kartu sama tinggi, radio kosong mengajak memilih, chip jawaban kuning jelas. Pil 80 px dengan bold 32 masih terjepit (sekitar 5 px ruang teks, sekitar 9 px ke kartu). Usulan: teks 28 bold, padding 14 (pil sekitar 90), celah 128 dengan kartu 404 px.

## Masalah tersisa (semua tidak berat)
1. Gambar 4: pil 'atau' sesak. Ukuran ada di atas.
2. Gambar 3: dua titik kuning. Usulan: kalimat kedua penutup pakai krem.
3. Gambar 3 vs 1: huruf sumber campur. Usulan ada di atas.
4. Gambar 1: 'segi / empat' terpotong baris. Usulan: '&nbsp;' atau lebar isi sekitar 800, lalu cek-naskah ulang.
5. Gambar 2: kursor vs 'itu apa', dan pink isi #FF7A90 di luar token. Opsional.

Semua catatan di atas boleh diperbaiki tanpa putaran kritik baru hanya kalau Sari menerimanya sebagai catatan. Setiap render ulang membatalkan kritik ini (hash berubah), jadi perlu kritik putaran 3.

Batas: cek-bahasa dan cek-naskah tidak aku jalankan sendiri (sesi tanpa Bash). Halaman sumber juga tidak aku buka. Sari wajib menjalankan `node alat/cek-kritik.mjs hasil/kritik-T-52-20261202-late30-putaran-2.json hasil/carousel-T-52-20261202-late30-v2`. Lolos ini hanya untuk gambar diam. Gerak tetap 1, dan karya ini belum disetujui owner.
