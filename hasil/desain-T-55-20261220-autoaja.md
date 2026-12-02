# Desain T-55 20/12/2026 autoaja (4 gambar mandiri)

Desainer, 01/12/2026. Cakupan: DIAM (tanpa gerak, tidak mengaku lolos aspek gerak). Tanpa skor sendiri, tidak posting.

- Naskah beku: hasil/naskah-T-55-20261220-autoaja-final.json, SHA256 375056d31049e1f82607e2a857ea3f3ee8f68f9691bfa44f0cfee338a1dc027c (dicek `sha256sum`, cocok; Satpam putaran 2 LOLOS DENGAN CATATAN). Teks tidak diubah satu kata pun.
- HTML: carousel/karya/T-55-20261220-autoaja/index.html, SHA256 ae1eb708bb534f9baa9091a402765d40ec8d6cff8ad4ef4b4e5bc6ce2c439ea2
- Render final: hasil/carousel-T-55-20261220-autoaja/ (qc.json SHA256 dc1e2efb5d1df0203a7c85b164638b9a7d609055593c63001ef068b500d591ad)
- Render putaran: hasil/carousel-T-55-20261220-autoaja-putaran2/, hasil/carousel-T-55-20261220-autoaja-putaran3/ (putaran 3 = HTML final yang sama). Render putaran 1 ada di folder final lalu tertimpa render final; temuannya dicatat di bawah.

## Konsep
"Taruh di tempat yang pas". Tiap gambar menggambar satu hal yang ditaruh di tempat yang benar: info penting naik ke baris pertama caption, tiga kunci di satu gantungan, barang di rak toko bangunan (tren yang gak nyambung melayang di luar rak), paket yang diantar ke pintu yang tandanya cocok. Seri sama dengan T-52/T-54: navy, judul putih tebal 96, garis emas 140x8 di x72, ikon garis putih, pelat logo asli 320x96 radius 24 (horizontal-trans-crop-logo.png, logo 268 px) kiri atas + wordmark teks[0] span transparan. Emas cuma menandai masalah di judul dan solusi di ilustrasi.
Tanpa gelembung chat, tanpa mockup DM, tanpa ikon "@", tanpa layar tag, tanpa coretan, tanpa logo Meta/Facebook/Instagram (cukup kata), tanpa maskot, tanpa foto/fal/jaringan. Ilustrasi tanpa teks.

Skala: 96 judul / 48 isi, contoh kalimat, pengantar, penutup / 36 butir cek (dan wordmark transparan) / 28 label sumber gambar 2. Satu keluarga font (Liberation Sans lokal).

| # | Tipe | Jangkar | Motif/ilustrasi | Susunan |
|---|---|---|---|---|
| 1 | tips | "Info penting / malah nyelip di / ujung caption?" 96, emas "ujung caption" (tanda tanya putih) | blok caption navy2 (persegi, tanpa ekor, bukan chat): contoh “Sambal cumi ready hari ini, pesan lewat chat.” putih tebal sebagai baris pertama berbilah emas, sisa caption = tiga bilah redup, panah emas naik dari titik bawah ke baris pertama | judul atas, isi pengantar, blok caption lebar, isi lanjutan, penutup polos tebal |
| 2 | fakta | "Bolak-balik / buka Facebook / dan Instagram / tiap hari?" 96, emas "Bolak-balik" | gantungan kunci: paku, cincin emas lewat lubang tiga kunci berkepala beda (bulat, kotak, segi enam) = satu tempat | judul kolom kiri + gantungan kanan sejajar judul, isi lebar, panel emas, label sumber 28 di kaki |
| 3 | mitos | "“Tiap ada / tren, toko / harus ikut”" 96, kutip emas gantung | rak toko bangunan setinggi gambar (kaleng cat berisi emas, tumpukan bata, karung semen + palu), not musik redup melayang di luar rak | rak kolom kiri penuh tinggi, teks kolom kanan (bantahan "Gak semua tren cocok buat tiap toko." putih tebal), kotak navy2 lebar di kaki |
| 4 | checklist | "Udah tag / akun, ternyata / salah orang?" 96, emas "salah orang" (tanda tanya putih) | pita adegan: paket berlabel tanda bulat emas, panah putus-putus emas ke pintu bertanda bulat emas di antara pintu bertanda kotak dan segitiga, garis lantai | adegan lebar di atas, judul, pengantar, empat butir 36 berkotak cek kosong, penutup berbilah |

Empat komposisi berbeda: (1) blok kartu lebar di tengah alur teks, (2) judul + ilustrasi berdampingan, (3) dua kolom penuh tinggi dengan ilustrasi di kiri, (4) pita adegan di atas judul.
Motif (maks 2 gambar): bidang navy2 = 1 (blok caption) dan 3 (kotak penutup); panel emas = 2; bilah emas = 1 (baris pertama) dan 4 (penutup); panah emas = 1 dan 4. Benda tidak berulang antargambar.
Lintas hari: mitos 14/12 (ilustrasi lebar di atas, judul rendah) dan 16/12 (judul atas, isi kiri / nota kanan) berbeda dari mitos ini (ilustrasi rak di KIRI penuh tinggi, judul berkutip di kolom kanan). Gantungan kunci, rak toko bangunan, paket ke pintu, blok caption berpanah belum pernah dipakai di seri ini (dicek kontak 14/12 dan 16/12 + catatan desain). Karya T-55 17–19/12 autoaja belum ada di carousel/karya saat aku kerja, jadi kemiripan dengan 18/12 dan 19/12 belum bisa dicek mata; gambar 4 sengaja tanpa "@", tanpa layar, tanpa avatar.

## Putaran kritik diri
1. (render awal, mesin 1 temuan) Gambar 1 penutup keluar area aman bawah (61 px) dan menempel ke isi. Gambar 2 kepala kunci saling tumpuk sampai bentuknya gak kebaca, gigi kunci kanan kepotong tepi SVG. Gambar 3 celah kosong ~200 px antara rak dan kotak penutup. Gambar 4 butir terakhir patah dengan "dia" sendirian dan penutup menempel ke daftar.
   Perbaikan: gambar 1 garis 28, blok caption lebih pendek (bilah 72 tinggi, panah 204), jarak min 36 sebelum penutup. Gambar 2 kunci digambar ulang: tiga kepala berjejer di cincin r70, kemiringan 12 derajat, SVG 260 lebar. Gambar 3 rak 916 tinggi, isi rak turun mengikuti papan. Gambar 4 butir text-wrap balance (jadi "Postingannya memang ada / hubungannya dengan dia"), kotak cek rata atas, jarak dirapatkan, min 36 sebelum penutup.
2. (putaran2, mesin 0) Gambar 2 kepala kiri/kanan masih ketutup kepala tengah. Di hp-01 judul gambar 1 terlalu mepet ke pelat. Gambar 3 dan 4 oke di slide dan hp.
   Perbaikan: kunci kiri/kanan dipindah ke x66/x194 supaya tiga kepala kelihatan, cincin melewati lubang tiap kepala; judul gambar 1 turun ke margin 128.
3. (putaran3 = final, mesin 0) Dibuka slide-01..04, hp-01..04, kontak, grid, strip-03: tiga kepala kunci kebaca, semua teks utuh, gak ada yang kepotong atau numpuk, baris terakhir judul gak satu kata, label sumber satu baris terbaca di hp-02.

## Hasil mesin
- Render final: 4 slide, 0 temuan, gerak 0/4 (diam). Kata per gambar: 37 / 49 / 35 / 42.
- cek-naskah: lolos (naskah 375056d3…, html ae1eb708…, qc dc1e2efb…).
- Label sumber gambar 2 "Sumber: Meta for Business, Business Suite" 28 px, satu baris, data-sumber data-kecil, elemen terakhir.

## Catatan jujur
- Kata per gambar 35–49, di atas patokan ~30; mengikuti naskah beku.
- Gambar 1: isi "Coba taruh ... misalnya" dipecah jadi tiga elemen (pengantar, blok contoh, kalimat lanjutan) tanpa ubah kata; cek-naskah lolos. "Cerita soal produknya bisa nyusul / di bawah." jadi dua baris. Penutup polos tebal tanpa bidang, paling sederhana di set ini. Catatan Satpam soal "caption terakhirmu" (pola berulang 4/12, 10/12, 19/12) dan kata "ready" tetap ada di naskah, bukan urusan desain; kalau mau diganti, balik ke Penulis/Satpam.
- Gambar 1: blok contoh berbentuk persegi membulat dengan bilah redup di bawahnya; maksudnya potongan caption, bukan chat. Kalau Kritikus tetap membacanya sebagai chat, opsinya buang sudut bulat atau ganti jadi baris caption di bawah kotak foto.
- Gambar 2: kunci berkepala beda melambangkan tiga aplikasi tanpa logo; hubungan kunci = aplikasi harus dibaca dari judul dan isi.
- Gambar 3: kolom kanan di bawah isi kosong ~170 px di samping rak bagian bawah. Not musik = tren joget; hubungan "gak nyambung" cuma lewat jarak dari rak, tanpa coretan.
- Gambar 4: pintu dan paket = "tag ke orang yang benar", metafora; butir cek 36 px (bukan 48) supaya adegan + daftar + penutup muat.
- grid.png cuma menampilkan gambar 1 tiga kali (cara kerja alat); keterbacaan tiap gambar di grid dicek lewat kontak.png.
- Palet dan font masih perkiraan sistem, belum dikonfirmasi owner. Maskot tidak dipakai.
- Diam saja; strip enam bingkai identik. Tidak setara Ale penuh. Belum ada kritik eksternal.
