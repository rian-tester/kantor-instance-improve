# Satpam T-55, autoaja, 19/12/2026 (hari 18), putaran 2

Diperiksa 01/12/2026 oleh Satpam (sesi terpisah dari Penulis). Aturan: hasil/brief-T-54-penulis.md, hasil/brief-T-54-satpam.md, ditimpa hasil/brief-T-55-penggantian.md. Putaran sebelumnya: hasil/satpam-T-55-20261219-autoaja-putaran1.md (BELUM LOLOS: G1 penutup, G4 seluruhnya).

## Putusan: BELUM LOLOS (perbaikannya kecil, 2 kalimat)

Dua perbaikan wajib putaran 1 udah dikerjain dan gak kembar lagi dengan tanggal yang disebut (4/12, 7/12, 11/12, 13/12). G2 dan G3 lolos. Tapi penutup G1 yang baru kena tanggal lain: pola "[baca/buka] caption terakhirmu + cek ya/tidak" udah dipakai 4/12 G1, 10/12 G1, dan 20/12 G1 (sehari sesudahnya). Arah yang aku kasih di putaran 1 ("ngecek caption terakhir dari sisi pembeli") ikut nyebabin ini, karena aku belum ngecek 10/12 dan 20/12. Itu kelalaianku, bukan Penulis. G4 judulnya ada satu frasa janggal.

## Berkas
- Naskah: hasil/naskah-T-55-20261219-autoaja-final.json
- SHA256 putaran 2: `78f65806dea01d09fc45a09857cdad1ad7b9b15623af520196e15d781a6bf84c` (putaran 1: `db9d2aad…b78ba131`)
- Sumber: hasil/sumber-T-55-20261219-autoaja.md

## Hasil alat
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261219-autoaja-final.json` → `[]`, 0 temuan.
- `cek-naskah.py` belum bisa jalan karena butuh index.html (belum ada desain). Struktur aku cek manual. Wajib dijalankan setelah Desainer selesai: `python3 alat/cek-naskah.py hasil/naskah-T-55-20261219-autoaja-final.json carousel/karya/T-55-20261219-autoaja/index.html`.

## Tabel cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | Pola anti-slop | Ya, bersih | Gak ada pembuka pasaran, terjemahan, "Anda/Namun", titik koma, atau tanda pisah panjang. |
| 2 | Harga/promo/klaim produk | Ya, gak ada | Gak ada harga, promo, Auto Aja, atau "terbaik". |
| 3 | Register kamu/gak/udah, akhiran -in | Ya, konsisten | "gak sempat nanya" (G1), "Udah coba cari" (cap. 2). Akhiran -in dipakai terus: "jelasin" (G1, cap. 1), "bandingin" (G4), "ceritain" (cap. 4). Gak ada "jelaskan/bandingkan/ceritakan", jadi ejaannya gak campur (ATURAN.md no. 3). Gak ada saja/tidak/sudah/Anda/lu. |
| 4 | Gaul maks satu per kalimat (ATURAN no. 3) | Ya | Cap. 4 "Di tokomu, juaranya Instagram, TikTok, atau Facebook?" cuma satu ("juaranya"). "Kalau ternyata beda sama aplikasi favoritmu, ceritain di komentar." cuma "ceritain"; "beda sama" itu register santai biasa, bukan ekspresi gaul. G4 "Sekarang bandingin sama aplikasi…" satu. "Juaranya" kiasan ringan tapi maksudnya langsung kebaca (yang paling banyak bawa pembeli), jadi aman. |
| 5 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Postinganmu dilihat, siapa yang jelasin barangnya?" (6), G2 "Nama akunmu beda di Instagram dan TikTok?" (7), G3 "Pembeli bikin konten soal tokomu, namanya apa?" (7), G4 "Aplikasi favoritmu juga yang paling bawa pembeli?" (7). Ada catatan frasa di G4, lihat perbaikan 2. |
| 6 | Penutup spesifik | Ya | G1 "Baca lagi caption terakhirmu, anggap kamu pembeli yang gak sempat nanya. Masih ada yang bikin bingung?", G2 "Coba ketik nama tokomu di kolom cari tiap aplikasi.", G3 "Pernah ada pembeli yang bikin konten soal tokomu? Isinya apa?", G4 "Sekarang bandingin sama aplikasi yang paling sering kamu buka tiap hari. Sama atau beda?" Spesifik semua, tapi G1 kembar tanggal lain (cek 12). |
| 7 | Struktur teks[0] wordmark, judul, isi, penutup, label terakhir | Ya (manual) | Keempat gambar diawali "autoaja.agency". G3 elemen terakhir "Sumber: Wikipedia, User-generated content" sama persis dengan field `sumber`. G1, G2, G4 `sumber` kosong dan gak ada label. Tipe analogi, kesalahan, definisi, pertanyaan sesuai tema 19/12 di batch3. |
| 8 | Caption 4 baris urut, maks 3 kalimat + 3–5 hashtag | Ya | 4 baris urut G1–G4, masing-masing 3 kalimat + 5 hashtag. |
| 9 | Minimal 1 gambar bersumber, URL dibuka ulang | Ya (G3) | Lihat bagian Sumber. |
| 10 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat/algoritma | Ya | G2 "bisa bingung" gak dipastikan. Cap. 4 "belum tentu yang paling banyak bawa pembeli" cuma kemungkinan. Gak ada angka. |
| 11 | Pilihan PERTANYAAN satu kalimat tanya utuh | Ya | G4 "Instagram, TikTok, atau Facebook, mana yang paling banyak bawa pembeli ke tokomu?" satu elemen, satu kalimat tanya. "Sama atau beda?" (3 kata, bertanda tanya) nempel di elemen penutup yang sama, bukan elemen sendiri; cek-bahasa gak nandai. Aman. |
| 12 | Gak ngulang sudut/kerangka hari lain | **Tidak (G1 penutup + cap. 1)**; G2, G3, G4 ya | Lihat bagian Kemiripan. |
| 13 | Tes baca keras | Ya, dua catatan | Lihat bagian Tes baca keras. |
| 14 | Tanpa foto produk / gelembung chat / coretan | Ya | Usul ilustrasi di lembar sumber (penjaga toko + label, kolom cari, ikon UGC, timbangan dua sisi) gak pakai keduanya. |

## Sumber (dibuka ulang dengan WebFetch, 01/12/2026)
S1 https://en.wikipedia.org/wiki/User-generated_content berhasil dibuka. Kutipan yang ketemu lagi:
- "User-generated content (UGC), alternatively known as user-created content (UCC), is content generated by users"
- "such as images, videos, audio, text, testimonials, and software"
- "typically do not collaborate with specific brands"; "These creators are not contractually bonded to a company."
- "User-generated content is generally created outside professional routines and practices."

G3 gak berubah dari putaran 1 (judul, isi, penutup, label sama). Klaim "konten buatan pengguna biasa, misalnya pembeli, bukan buatan tokonya" dan "Bentuknya bisa video, tulisan, atau testimoni" tetap didukung. Batas (UGC naikin penjualan/kepercayaan) tetap gak dipakai. Benar.

## Kemiripan sudut (dibanding hasil/eksperimen-jam-posting-tabel.md, naskah T-54 4/12, 7/12, 10/12, 11/12, 13/12, naskah T-55 18/12 dan 20/12 autoaja)

- **G1, yang diminta Sari dicek:** gak kembar 4/12 G2, 11/12 G3, 13/12 G1 (pola "pertanyaan pembeli jadi bahan konten" udah hilang) dan gak nyebut "cara pesan" (7/12 G2). Itu beres.
- **G1, temuan baru: kembar kerangka penutup "caption terakhirmu".** Grep naskah autoaja nemu pola yang sama di tiga tanggal lain:
  - 4/12 G1: "Buka caption terakhirmu, lalu tambah enter tiap ganti ide." (cap.: "Caption terakhirmu udah ada jedanya belum?")
  - 10/12 G1: "Coba bacakan caption terakhirmu. Udah kayak ngobrol belum?" (cap.: "Caption terakhirmu udah kayak ngobrol belum?")
  - 20/12 G1 (sehari sesudahnya, slot pagi juga, topik caption juga): "Kalimat pertama caption terakhirmu isinya apa?"
  - 19/12 G1 sekarang: "Baca lagi caption terakhirmu, anggap kamu pembeli yang gak sempat nanya. Masih ada yang bikin bingung?" (cap.: "Coba baca lagi caption terakhirmu sebagai pembeli, masih ada yang bikin bingung?")
  Yang paling dekat 10/12: tindakannya sama (baca ulang caption terakhir) dan ditutup pertanyaan ya/tidak. Sudut "pembeli yang gak sempat nanya" memang baru, tapi pembaca yang ngikutin akun bakal ngerasa ini ajakan yang sama keempat kalinya, apalagi 20/12 nyusul besok paginya.
- **G2:** gak berubah selain "Kalau namanya belum dipakai orang". Aman. Catatan lama buat 22/12 tetap: jangan ulang saran "samakan nama di semua platform".
- **G3:** gak berubah, aman. Desainer jangan mirip ilustrasi 18/12 gambar 4.
- **G4:** gak kembar 4/12 (pembeli pertama datang dari mana, followers atau kenalan) karena sudutnya sekarang bandingin aplikasi yang bawa pembeli dengan aplikasi yang sering dibuka. Pilihan "cerita teman"/"kenalan" udah dibuang. Susunan beda dari 7/12: gak ada "Coba ingat…" dan gak ada "Jawab di komentar" di gambar; urutannya judul → pilihan → ajakan banding. Bentuk pilihan "X, Y, atau Z" memang mirip 7/12 "Lewat DM…, WhatsApp, atau kolom komentar?", tapi itu bawaan jenis PERTANYAAN pilihan dan isinya beda (tempat pesan vs aplikasi asal pembeli). Masih bisa diterima, syaratnya Desainer bikin komposisi beda dari 7/12 (usul timbangan dua sisi di lembar sumber udah tepat; jangan bikin deretan tiga pilihan kayak jajak pendapat).

## Tes baca keras
- G1 isi "Di Instagram, yang jelasin itu caption." Udah kedengaran kayak ngomong. Perbaikan opsional putaran 1 dikerjain.
- G2 "Kalau namanya belum dipakai orang, pakai nama yang sama di semua platform." Jelas sekarang. "dipakai … pakai" berdekatan, tapi gak ganggu.
- G4 judul "Aplikasi favoritmu juga yang paling bawa pembeli?" Kalau dibacain, "paling bawa pembeli" kedengaran kurang satu kata; orang ngomongnya "paling banyak bawa pembeli" (isi G4 dan cap. 4 juga pakai "paling banyak bawa"). Lihat perbaikan 2.
- G4 "favoritmu" (judul, cap. 4) vs "yang paling sering kamu buka tiap hari" (penutup, cap. 4): ambigu. Buat penjual, "aplikasi favorit" bisa kebaca "aplikasi favorit buat jualan", padahal yang dimaksud aplikasi yang paling sering dia buka sendiri. Penutup baru ngejelasin di ujung, dan kata "favorit" sendiri gak pernah disambung ke "sering dibuka". Lihat perbaikan 2.
- G4 penutup "Sekarang bandingin sama aplikasi … Sama atau beda?" Ada "sama" dua kali dengan arti beda (dengan / serupa). Masih wajar diucapin, gak wajib diubah.

## Perbaikan WAJIB
1. **G1 penutup + caption 1 (cek 12).** Kalimat yang kena:
   - G1: "Baca lagi caption terakhirmu, anggap kamu pembeli yang gak sempat nanya. Masih ada yang bikin bingung?"
   - Cap. 1: "Coba baca lagi caption terakhirmu sebagai pembeli, masih ada yang bikin bingung?"
   Kembar kerangka 10/12 G1 "Coba bacakan caption terakhirmu. Udah kayak ngobrol belum?", 4/12 G1 "Buka caption terakhirmu…", dan 20/12 G1 "Kalimat pertama caption terakhirmu isinya apa?". Arah (Penulis yang nulis): pertahankan sudut "pembeli yang gak bisa nanya ke penjaga toko", tapi jangan pakai frasa "caption terakhirmu" dan jangan ditutup pertanyaan ya/tidak "masih ada…?/udah… belum?". Misalnya pilih objek lain (caption barang yang paling laku, atau postingan yang paling sering bikin pembeli nanya lagi) atau ganti bentuk penutup jadi pertanyaan terbuka soal hal yang belum dijelasin captionnya. Jangan balik ke "pertanyaan pembeli jadi bahan konten" (4/12, 11/12, 13/12) atau "cara pesan" (7/12). Tanpa angka/klaim.
2. **G4 judul (tes baca keras).** "Aplikasi favoritmu juga yang paling bawa pembeli?" Dua hal, satu kalimat: (a) "paling bawa" jadi "paling banyak bawa" biar sama dengan isi dan kebaca wajar; (b) sambungin "favorit" dengan "yang paling sering kamu buka", di judul atau di penutup, biar pembaca gak ngira maksudnya "aplikasi favorit buat jualan". Contoh arah, bukan teks jadi: judul tetap pakai "favoritmu" lalu penutup nyebut "aplikasi favoritmu, yang paling sering kamu buka tiap hari"; atau sebaliknya pakai satu istilah aja di judul, penutup, dan cap. 4. Judul tetap maks 8 kata.
3. Setelah revisi, jalankan lagi `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261219-autoaja-final.json` dan catat SHA256 baru. Putaran 3 = putaran terakhir (batas owner 01/12).

## Catatan (gak wajib)
- Buat Sari: 19/12 G1 dan 20/12 G1 sama-sama topik caption di slot pagi, hari berturut-turut. Kalau perbaikan 1 di 19/12 susah dibikin beda, opsi lain ganti penutup 20/12 G1 ("Kalimat pertama caption terakhirmu isinya apa?"), tapi salah satunya tetap harus lepas dari "caption terakhirmu".
- Desainer: G1 jangan etalase/rak/papan nama; G3 jangan mirip 18/12 G4; G4 komposisi beda dari 7/12 G4, logo platform pakai ikon generik.
- Setelah desain: jalankan cek-naskah dengan index.html (dan qc.json). Kalau Desainer ngubah kalimat, Satpam cek ulang sebelum render.
