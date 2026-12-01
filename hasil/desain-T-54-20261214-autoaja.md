# Desain T-54-20261214 autoaja (4 gambar mandiri, eksperimen jam posting)

Naskah beku: hasil/naskah-T-54-20261214-autoaja-final.json, SHA256 7a9275706ebc90fd4e5139be23bb64487e533aaf73d6bb402329ade4c8882ffb (dicek `sha256sum`, cocok). Lolos Satpam putaran 2. Teks tidak diubah satu kata pun.
HTML: carousel/karya/T-54-20261214-autoaja/index.html (html_sha256 2d465db5fd86f911d98b3fd0b5f4ef0dbed35111590faa133819ec998506e365).
Render: hasil/carousel-T-54-20261214-autoaja/ (slide-01..04, hp-01..04, kontak, grid, strip-01..04, qc.json; qc_sha256 9222d961c9388aa4395acf9ae7257ab572c35808e94cfe80b498e4bc4399d7d9).

## Konsep
"Hal kecil di sekitar kasir". Seri yang sama dengan hari 1 (T-52 v3): navy, judul putih tebal, garis emas 140x8 di x72, ikon garis putih, pelat logo asli 320x96 radius 24 (horizontal-trans-crop-logo.png, logo 268 px) kiri atas, wordmark teks[0] sebagai span transparan di atas pelat. Tiap gambar menggambar satu benda di toko: kotak masuk chat dengan pembeli beda umur, kartu nama bertali, papan kode di meja kasir yang dipindai dua ponsel, kanopi + pintu harmonika toko yang bilahnya berisi daftar cek. Emas hanya menandai inti.
Tanpa nomor slide, tanpa "geser", tanpa maskot, tanpa foto/fal/gambar AI/jaringan, tanpa logo QRIS/bank/pihak lain. Ilustrasi tanpa teks. Pola papan QRIS = kotak generik buatan sendiri (14 modul + 3 kotak sudut), bukan kode yang bisa dipindai.
Font Liberation Sans lokal. Skala 112 (judul 3) / 96 (judul 1, 2, 4) / 48 (isi, penutup, butir cek) / 36 (wordmark transparan); 28 hanya label sumber gambar 3 (data-sumber data-kecil, satu baris, tanpa padding, elemen terakhir sesuai urutan naskah).

## Peta per gambar (tipe | jangkar | motif)
| No | Tipe | Jangkar | Komposisi dan motif |
|---|---|---|---|
| 1 | mitos | "“Sosmed cuma / buat anak muda”" 96, kutip emas gantung (kutip di tepi kiri x72, huruf rata x~118) | pita kotak masuk chat lebar di atas: tiga baris chat, avatar anak muda bertopi, avatar polos, avatar senior (sanggul + kacamata) bercincin emas + titik belum dibaca emas; judul rendah; isi dibuka "Belum tentu" putih tebal (koma di luar tebal); penutup berbilah |
| 2 | tips | "Balasan DM / terasa kaku? / Coba sebut / nama pembelinya" 96 empat baris, "sebut nama pembelinya" emas | kartu nama bertali di kanan judul (kepala kartu emas, coretan nama putih); isi lebar dengan contoh sapaan “Halo Kak Rina, stoknya ada” putih tebal utuh (nowrap, titik di luar tebal); penutup di panel emas |
| 3 | definisi | "Pembeli nanya / “bisa QRIS?” / Maksudnya apa?" 112, "bisa QRIS" emas, tanda kutip dan tanya putih | kanan atas sejajar pelat: papan akrilik berpola kotak generik, bingkai emas (= satu kode), alas di garis meja kasir, diapit dua ponsel (ikon dompet, ikon gedung bank generik) dengan garis pindai putus-putus; isi; kotak navy2; label sumber |
| 4 | checklist | "Mau tutup toko, / sosmed udah / dicek belum?" 96, "dicek belum" emas (tanda tanya putih) | judul atas, pengantar dipatah "dimatikan, / coba cek ini:"; kanopi toko bergaris + pintu harmonika: empat bilah = empat butir cek dengan kotak centang kosong, pegangan bawah; penutup berbilah |

Kerangka "judul di bawah pelat + ilustrasi": gambar 2 dan 4 saja (2 dengan ilustrasi di samping judul). Gambar 1 ilustrasi di atas judul rendah, gambar 3 ilustrasi di samping pelat.
Motif (maks 2 gambar): bilah penutup = 1 dan 4; panel emas = 2; kotak navy2 = 3; kutip gantung = 1; avatar orang = 1; kartu nama = 2; ponsel/papan kode = 3; kanopi/pintu = 4. Garis emas 140x8 = elemen tetap, semua di x72.
Lintas hari (kontak 3/12-12/12 dibuka): tidak ada ilustrasi yang dipakai ulang. Kotak masuk berderet avatar, kartu nama bertali, papan kode + dua ponsel, dan kanopi + pintu harmonika belum pernah dipakai di seri ini.

## Kritik diri (3 render, folder yang sama)
- Putaran 1 (mesin 1 temuan + mata): gambar 3 label sumber keluar area aman (bawah 1299 px), isi menempel ke kotak; papan kode dengan kaki trapesium terbaca seperti monitor komputer. Gambar 2 ruang kosong ~150 px antara isi dan panel. Gambar 4 daftar di dalam bingkai terbaca sebagai kotak daftar biasa, bukan toko.
  Perbaikan: gambar 3 ilustrasi 300 -> 264 tinggi, papan jadi akrilik dengan alas lebar di meja kasir, garis 30, isi line-height 1.25, kotak padding 32. Gambar 2 judul turun 32 px, garis 56, panel padding 44 (kosong tinggal ~90 px). Gambar 4 rumah gulungan diganti kanopi bergaris bertepi gelombang supaya terbaca toko, bilah 76 px.
- Putaran 2 (mesin 0 + mata hp-01..04, kontak): gambar 1 garis pemisah baris chat menembus cincin emas avatar senior, kacamata terlalu kecil di HP, topi anak muda kurang jelas. Gambar 4 pengantar patah "coba / cek ini:" memisah frasa.
  Perbaikan: pemisah mulai x190 (sesudah avatar), kepala senior r21 + kacamata r8, kubah topi lebih tinggi + lidah topi 9 px; pengantar dipatah manual sesudah "dimatikan," (br, tanpa ubah kata).
- Putaran 3 (mesin 0 + mata slide-01..04, hp-01..04, kontak, grid, strip-03): teks utuh, tidak ada yang terpotong/numpuk, judul tanpa baris terakhir satu kata, tanda baca tidak ikut emas/tebal, label sumber satu baris terbaca di hp-03, celah terbesar ~90 px (gambar 2 isi ke panel).

## Mesin
- render.mjs: 4 gambar, 0 temuan, gerak 0/4.
- qc-ringkas: kata per gambar 33 / 36 / 41 / 38 (termasuk wordmark, penutup, label sumber).
- cek-naskah.py: lolos (naskah 7a927570…, html 2d465db5…, qc 9222d961…).

## Catatan jujur
- Gambar diam. Strip identik, tidak mengaku lolos aspek gerak.
- grid.png cuma menampilkan gambar 1 tiga kali (cara kerja alat); keterbacaan tiap gambar di grid dicek lewat kontak.png.
- Kata 33-41 per gambar, di atas target sekitar 30; mengikuti naskah beku.
- Gambar 1: kutip pembuka gantung, glif kutip tampak mulai x~78 (jarak sisi bawaan glif), bukan tepat x72. Topi avatar anak muda masih ikon kecil; kalau Kritikus menilai kurang terbaca, bisa diganti ciri lain tanpa teks.
- Gambar 2: "Coba" muncul di judul dan awal isi (catatan opsional Satpam, urusan Penulis). Contoh sapaan pindah ke baris sendiri karena nowrap, baris "pakai nama pembeli, misalnya" lebih pendek.
- Gambar 2: kartu nama bertali bisa terbaca sebagai kartu identitas; maksudnya "nama", tetap tanpa teks.
- Gambar 3: dua ponsel hanya ikon dompet dan gedung bank generik, tanpa logo/merek. Pola kode bukan kode yang bisa dipindai.
- Gambar 4 tiga baris pertama memakai kerangka judul atas; pengantar dipatah dengan br (cek-naskah tetap lolos).
- Palet dan font masih perkiraan sistem, belum dikonfirmasi owner. Maskot tidak dipakai.
- Belum ada kritik eksternal. Tidak posting. Tanpa skor sendiri.
