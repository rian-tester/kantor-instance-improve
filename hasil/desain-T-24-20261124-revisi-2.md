# Desain T-24-20261124, revisi putaran 2 (v2)

HTML: carousel/karya/T-24-20261124-v2/index.html. Render: hasil/carousel-T-24-20261124-v2/. Versi lama tidak diubah.
Naskah beku hasil/naskah-T-24-20261124-v2.json, SHA256 2aa5e096...ee75, tidak disentuh.

## Yang dikerjakan
- Label sumber 36 px satu baris, lebar 936 px, letter-spacing -0.5 px. Nomor n/6 di kanan atas sejajar wordmark. Slide 2 dan 4 (teks terpanjang) muat satu baris (terlihat di render dan HP).
- Cover: plat putih berisi logo horizontal asli owner (horizontal-trans-crop.png) di kiri kartu, tanpa maskot. Plat dipakai karena logo navy tidak terbaca di latar navy. Cincin koin diganti koin dengan centang emas; gerak "stempel" (scale 1.15 ke 1, 0.5 dtk mulai 0.9 dtk), kartu naik 28 px, teks diam. Selesai 1,4 dtk.
- Slide 2: koin 400 px utuh, bawah kanan, tanpa garis. Slide 3: kartu lebar di atas, judul mulai y~640. Slide 5: judul, jendela peramban di tengah (kursor lebih besar), paragraf di bawah. Tiga komposisi berbeda.
- Slide 4: panel emas 72 sampai 1008, tinggi 200; ikon baris 1 hanya pin; jalur 6 px lurus ke pusat ikon.
- Slide 6: celah panel ke maskot 80 px, maskot 300 px.
- Ukuran 120/96/48/36 tercatat di komentar CSS (selaras empat tingkat, tidak ada 28 lagi).

## Hasil mesin
Render total_temuan 0. cek-naskah lolos (teks HTML dan DOM cocok naskah). Semua slide, kontak, grid, HP-01 dan HP-04 dibuka dengan mata.

## Catatan jujur
- Kartu slide 3: rotasi -3 derajat di CSS tertimpa animasi "naik" (akhir transform none), jadi tampil lurus. Tidak diperbaiki.
- Slide 5 dan 6 masih punya ruang kosong bawah sekitar 200 px (slide 6 lebih sedikit); slide 2 koin dan teks dipisah jarak lebar. Bisa dinilai Kritikus.
- Logo cover = kata "autoaja" sebagai gambar plus wordmark teks; ada pengulangan nama. Keputusan owner kalau ingin cuma satu.
- Cakupan gerak: CSS sekali jalan, bukan loop, tidak mengaku standar Ale penuh. Font Liberation Sans lokal; font/emas belum dikonfirmasi owner (catatan putaran 1 untuk Sari).
- Catatan kata Kritikus diabaikan sesuai perintah. Tidak diberi skor sendiri.
