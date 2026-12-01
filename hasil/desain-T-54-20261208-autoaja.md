# Desain T-54 8/12/2026 autoaja: 4 gambar mandiri

Desainer, 01/12/2026. Cakupan: gambar diam. Gerak tidak ada, jadi aspek gerak tidak diklaim lolos.

- Naskah beku: `hasil/naskah-T-54-20261208-autoaja-final.json`, SHA256 `39c6c684e990c7cb2ca97007ebee1c462535f430ef0a7cfd3413bb90504ea4a5` (dicek dengan sha256sum sebelum mulai, cocok). Tidak ada kata yang diubah.
- HTML: `carousel/karya/T-54-20261208-autoaja/index.html`
- Render final: `hasil/carousel-T-54-20261208-autoaja/` (slide-01..04, hp-01..04, strip-01..04, kontak, grid, qc.json)

## Konsep
"Catatan rutin akun toko". Tiap gambar satu alat bantu kecil buat ngurus akun toko: cara baca angka (reach vs impresi), pola caption di catatan HP, jadwal buka yang tetap, cek akhir bulan. Seri sama dengan hari 1 (T-52 v3): navy, judul putih tebal 96, garis emas 140x8, ikon garis putih, pelat logo asli 320x96 + wordmark teks[0] span transparan, isi redup #C9CBEF. Emas cuma menandai inti. Tanpa nomor, tanpa "geser", tanpa maskot, tanpa foto/fal/AI/jaringan, tanpa teks di ilustrasi. Font Liberation Sans lokal; skala 96 / 48 / 36 (wordmark transparan) / 28 (label sumber).

## Peta per gambar
| Gambar | Tipe | Jangkar | Motif / ilustrasi | Komposisi |
|---|---|---|---|---|
| 1 | definisi | "Reach dan impresi, bedanya apa?" 96, emas "Reach" dan "impresi," | kotak navy2: SATU orang (putih) dengan garis pandang ke TIGA kartu postingan yang sama (tepi emas). Di kalimat contoh, "satu orang" dan "satu reach" putih tebal (warna orangnya), "tiga kali," dan "tiga impresi." emas tebal (warna tiga kartunya), diletakkan tepat di samping diagram | judul atas, definisi lebar, kotak diagram + contoh, penutup berbilah, label sumber di kaki |
| 2 | tips | "Tiap posting, / bingung nulis / caption dari nol?" 96, emas "dari nol?" | HP berisi catatan pola tiga baris: ikon produk, kaca pembesar, gelembung chat (lingkar emas) + garis isian putus-putus, ikon salin. Di isi, "pembuka soal produk," "satu detail," "cara pesan." putih tebal, sejajar tiga baris ikon | judul atas, dua kolom HP kiri / isi kanan (tengah vertikal), kotak navy2 penutup |
| 3 | analogi | "Akunmu kayak toko / yang bukanya / gak tentu?" 96, emas "gak tentu?" | pita atas: toko dengan jam emas, disambung ke kalender seminggu; hari yang sama (2, 4, 6) terisi emas dengan jarum jam yang sama | ilustrasi atas, judul rendah-kiri, isi lebar, panel emas |
| 4 | checklist | "Sosmed tokomu / dicek tiap / akhir bulan?" 96, emas "tiap akhir bulan?" | lembar kalender sebulan kanan atas, tanggal terakhir dilingkari emas; daftar empat butir bergaris pemisah dengan ikon garis (simpan, chat, gelembung kosong putus-putus untuk "sepi", pensil) | kalender sejajar pelat, judul tiga baris, daftar, penutup berbilah |

Pembagian motif (maks 2 gambar): kotak navy2 = 1 dan 2; bilah emas = 1 dan 4; panel emas = 3; kartu postingan = 1; HP/catatan = 2; gelembung chat = 2 dan 4; kalender = 3 (minggu) dan 4 (bulan); toko = 3. Garis emas 140x8 elemen tetap.

## Putaran kritik diri (dibuka: slide-01..04, hp-01..04, kontak, grid)
1. Render 1: mesin 1 temuan, "numpuk" di gambar 1 (span "tiga impresi." terpatah dua baris, kotaknya menimpa "satu reach"). Mata: gambar 4 kalender menempel ke ujung "tokomu" dan butir 1 menyisakan "disimpan" sendirian; gambar 3 deret hari terbaca seperti penggaris/kartu, bukan kalender. Perbaikan: frasa angka di gambar 1 dibuat tidak terpatah (nowrap); kalender gambar 4 diperkecil ke 224 px dan judul turun ke y296, butir daftar seimbang (balance), jarak butir 14 px; deret hari gambar 3 dibungkus bingkai kalender berkepala + dua cincin; frasa tiga bagian pola di gambar 2 diberi putih tebal biar nempel ke tiga ikon di HP.
2. Render 2: mesin nol. Mata: penutup gambar 2 terpatah "Simpan polanya di / catatan HP biar..." (timpang). Perbaikan: patah manual sesudah "catatan HP".
3. Render 3 (final): mesin nol, dicek ulang di slide, hp, kontak. Tidak ada teks kepotong/numpuk, baris terakhir judul tidak satu kata, sumber satu baris.

## Hasil mesin (render final)
- Render QC: 4 slide, 0 temuan, gerak 0/4. Kata per gambar: 44 / 34 / 35 / 37.
- cek-naskah: lolos, 4 slide, teks HTML dan teks render cocok dengan final, sumber gambar 1 satu baris.
- naskah_sha256 `39c6c684e990c7cb2ca97007ebee1c462535f430ef0a7cfd3413bb90504ea4a5`
- html_sha256 `8ec85ecb405886b1f9b019cd372d968f05c6714fcbd23a58a4330433729ffdb2`
- qc_sha256 `e06b201b4dff99b9c6cba1cb2c84343d74cac0cf9b0beff728ad1574005b175e`

## Catatan jujur
- Jumlah kata tiap gambar 34–44, di atas patokan "sekitar 30". Itu dari naskah beku; tidak dipendekkan. Gambar 1 paling padat (44 kata) karena definisi + contoh + sumber.
- Gambar 2: isi di kolom kanan menyisakan baris pendek "(template):" dan frasa tebal tiap baris terbaca agak seperti daftar. Sengaja dibiarkan karena sejajar dengan tiga ikon di HP, tapi Kritikus bisa menilai kolomnya sempit.
- Gambar 1 dan 4 sama-sama judul di atas; dibedakan oleh kalender kanan atas + daftar (4) vs kotak diagram (1).
- Render tiap putaran ditimpa di folder yang sama (putaran diri); hanya render final yang tersimpan. Catatan temuan tiap putaran ada di atas.
- grid.png hanya menampilkan gambar 1 berulang (cara alat render); keterbacaan cover tiap gambar dicek lewat kontak.png.
- Diam; tidak ada gerak, tidak mengaku lolos aspek gerak. Belum dinilai Kritikus. Tidak diposting.
