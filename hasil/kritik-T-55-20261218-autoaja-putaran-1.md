# Kritik T-55 autoaja 18/12/2026, putaran 1

Kritikus, sesi terpisah dari Desainer, 01/12/2026. Render: hasil/carousel-T-55-20261218-autoaja/ (qc.json, hash di JSON). Naskah: hasil/naskah-T-55-20261218-autoaja-final.json (4cbbb97f).
Gambar dibuka: slide-01..04, hp-01..04, strip-01..04, kontak, grid. Pembanding: kontak 14/12, 16/12, 19/12, 20/12 autoaja.

## Putusan: LOLOS CAKUPAN DIAM (tidak setara Ale penuh)
18 kunci wajib ya. Tujuh aspek diam 4, gerak 1. Tidak ada masalah berat.

| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Satu jangkar 96 px per gambar, emas di kata kunci; '10 menit' terikat ke butir 1 dan irisan jam. |
| kebaca_hp | 4 | hp-01..04 terbaca tanpa zoom; butir G2 36 px (~13,7 px) dan label G3 28 px satu baris terbaca; judul jelas di kontak/grid. |
| ritme | 4 | Mitos, checklist, fakta, tips; empat susunan beda; tiap penutup membayar judulnya. G1 cover paling lemah visual. |
| konsistensi | 4 | Token, logo, garis emas, skala 96/48/36/28 dan register gak/aja/kamu stabil. |
| orisinal | 4 | Jam pasir+panah balas, jam alarm 10 menit+kopi, dua grid profil, kardus+kartu: sesuai isi, beda dari mitos 14/12, 16/12, 20/12. Catatan lintas hari: busur emas 3 hari berturut, ilustrasi di celah judul (G4) sering dipakai. |
| brand | 4 | Logo asli di keempat; dunia sosmed toko UMKM lewat teks + grid profil + kardus kiriman; tanpa foto produk/gelembung chat. |
| gerak | 1 | Tidak ada gerak, strip identik. |
| craft | 4 | QC 0, teks render = naskah, fakta G3 didukung TechCrunch 2021 + Meta Developers (dibuka Satpam). Catatan: celah kosong G1/G3/G4, busur G3 salah sasaran. |

## Masalah berat
Tidak ada.

## Masalah tidak berat (DESAIN, ke Desainer, opsional)
1. G3: celah ~145 px antara isi dan baris bawah. Naikkan baris bawah ~70 px (kotak penutup mulai y~855), label sumber ikut naik.
2. G3: busur emas menautkan pojok atas kartu, bukan dua kotak postingan emas. Mulai/akhiri busur di sisi atas kotak emas (x~128 dan x~344, y~1055), puncak y~950.
3. G1: celah ~145 px sebelum pita; ikon jam pasir + panah generik, panah bisa terbaca 'kembali'. Naikkan pita ke y~950, besarkan ikon ~12%, rapatkan panah ke jam pasir (celah ~60 px).
4. G4: celah ~120 px sebelum panel emas; kartu 'diselipkan' ambigu karena tutup kardus tampak tertutup. Rapatkan isi/panel ~40 px masing-masing; ganti tutup jadi dua sayap atas terbuka.
5. G2: uap kopi nyaris menyentuh kaki jam. Turunkan cangkir ~24 px.
6. Lintas hari: busur emas (18/12 G3, 19/12 G1, 20/12 G4) dan ilustrasi di celah judul (16/12 G1, 19/12 G3, 20/12 G2, 18/12 G4). Catat di daftar motif terpakai, jeda seminggu.

## Masalah tidak berat (NASKAH, ke Sari/Penulis)
1. Caption 3 diubah setelah Satpam putaran 2 (6dba6a76 -> 4cbbb97f). 'Dokumen Meta ... ditolak, dan tampilan di aplikasimu sekarang bisa sedikit beda.' bisa terbaca seolah Meta yang bilang tampilan beda. Pecah jadi dua kalimat, catat cek Satpam + cek-bahasa pada hash final. Render tidak perlu diulang.
2. Penutup caption 4 beda tipis dengan penutup gambar 4. Opsional disamakan.

## Yang wajib Sari konfirmasi dengan alat
- cek-bahasa pada naskah 4cbbb97f = [] (aku ambil dari catatan desain).
- cek-naskah naskah 4cbbb97f + html ee9ecaa4 + qc 56239bc0 lolos.
- node alat/cek-kritik.mjs hasil/kritik-T-55-20261218-autoaja-putaran-1.json hasil/carousel-T-55-20261218-autoaja
