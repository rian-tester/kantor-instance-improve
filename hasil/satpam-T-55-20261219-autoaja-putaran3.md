# Satpam T-55, autoaja, 19/12/2026 (hari 18), putaran 3 (terakhir)

Diperiksa 01/12/2026 oleh Satpam (sesi terpisah dari Penulis). Aturan: hasil/brief-T-54-penulis.md, hasil/brief-T-54-satpam.md, ditimpa hasil/brief-T-55-penggantian.md. Putaran sebelumnya: hasil/satpam-T-55-20261219-autoaja-putaran2.md (BELUM LOLOS: G1 penutup + cap. 1 kembar kerangka "caption terakhirmu"; G4 judul "paling bawa" + "favorit" ambigu).

## Putusan: LOLOS DENGAN CATATAN

Dua perbaikan wajib putaran 2 dikerjain. G1 udah lepas dari "caption terakhirmu" dan bukan pertanyaan ya/tidak lagi. G4 judul kebaca wajar dan "favorit" udah disambung ke "yang paling sering kamu buka". G2 dan G3 sama persis dengan putaran 2. cek-bahasa 0 temuan. Ada satu catatan kecil di G1 ("barang yang paling laku" gak punya pemilik di gambar). Gak wajib, tapi kalimat penggantinya ada di bawah dan bisa langsung dipakai.

## Berkas
- Naskah: hasil/naskah-T-55-20261219-autoaja-final.json
- SHA256 putaran 3: `ac8257073c8e19d88ceb861c0703ca96acd250cefec115950354d10cbe8cce0c`
- Pembanding putaran 2: hasil/naskah-T-55-20261219-autoaja-final-putaran2.json, SHA256 `78f65806dea01d09fc45a09857cdad1ad7b9b15623af520196e15d781a6bf84c`, sama dengan yang dicatat di lembar putaran 2. Pembandingnya asli.
- Sumber: hasil/sumber-T-55-20261219-autoaja.md

## Hasil alat
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261219-autoaja-final.json` → `[]`, 0 temuan.
- `cek-naskah.py` belum bisa jalan karena butuh index.html (desain belum ada). Struktur dicek manual (cek 7). Wajib dijalankan setelah Desainer selesai: `python3 alat/cek-naskah.py hasil/naskah-T-55-20261219-autoaja-final.json carousel/karya/T-55-20261219-autoaja/index.html`.

## Yang berubah dari putaran 2 (dibanding baris per baris)
| Bagian | Putaran 2 | Putaran 3 |
|---|---|---|
| G1 penutup | "Baca lagi caption terakhirmu, anggap kamu pembeli yang gak sempat nanya. Masih ada yang bikin bingung?" | "Kalau kamu pembeli yang gak sempat nanya, apa yang belum dijelasin caption barang yang paling laku?" |
| Cap. 1 kalimat 3 | "Coba baca lagi caption terakhirmu sebagai pembeli, masih ada yang bikin bingung?" | "Kalau kamu pembeli itu, apa yang belum dijelasin caption barang yang paling laku di tokomu?" |
| G4 judul | "Aplikasi favoritmu juga yang paling bawa pembeli?" | "Aplikasi favoritmu juga yang paling banyak bawa pembeli?" |
| G4 penutup | "Sekarang bandingin sama aplikasi yang paling sering kamu buka tiap hari. Sama atau beda?" | "Sekarang bandingin sama aplikasi favoritmu, yang paling sering kamu buka tiap hari. Sama atau beda?" |
| Cap. 4 | "Aplikasi yang paling sering kamu buka belum tentu … Kalau ternyata beda sama aplikasi favoritmu, ceritain di komentar." | "Aplikasi favoritmu, yang paling sering kamu buka, belum tentu yang paling banyak bawa pembeli. Di tokomu, juaranya Instagram, TikTok, atau Facebook? Kalau ternyata beda, ceritain di komentar." |
| G1 judul + isi, G2 (judul/isi/penutup/cap. 2), G3 (judul/isi/penutup/label/sumber/cap. 3), G4 isi | — | **Gak berubah**, sama persis dengan putaran 2. |

## Tabel cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | Pola anti-slop | Ya, bersih | Kalimat baru gak pakai pembuka pasaran, terjemahan, "Anda/Namun", titik koma, atau tanda pisah panjang. |
| 2 | Harga/promo/klaim produk | Ya, gak ada | Gak ada harga, promo, Auto Aja, "terbaik". "paling laku" dan "paling banyak bawa pembeli" itu pertanyaan ke pembaca soal tokonya sendiri, bukan klaim. |
| 3 | Register kamu/gak/udah, akhiran -in | Ya, konsisten | Kalimat baru: "gak sempat nanya", "dijelasin" (G1, cap. 1), "bandingin" (G4), "ceritain" (cap. 4). Gak ada saja/tidak/sudah/Anda/lu, gak ada "jelaskan/bandingkan/ceritakan". |
| 4 | Gaul maks satu per kalimat | Ya | Cap. 4 "Di tokomu, juaranya Instagram, TikTok, atau Facebook?" tetap cuma "juaranya". Kalimat baru G1 dan G4 gak nambah ekspresi gaul. |
| 5 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Postinganmu dilihat, siapa yang jelasin barangnya?" (6), G2 (7), G3 (7), G4 "Aplikasi favoritmu juga yang paling banyak bawa pembeli?" (8, pas di batas). Semua pertanyaan, bukan perintah. |
| 6 | Penutup spesifik + isi+penutup ~20–30 kata | Ya | G1 isi 15 + penutup 16 = 31 kata (sedikit di atas 30, masih "sekitar"). G4 isi 12 + penutup 16 = 28. Dua penutup nyambung langsung ke isi gambar masing-masing. |
| 7 | Struktur teks[0] wordmark, judul, isi, penutup, label terakhir | Ya (manual) | Keempat gambar diawali "autoaja.agency". G3 elemen terakhir "Sumber: Wikipedia, User-generated content" = field `sumber` persis. G1, G2, G4 `sumber` kosong, gak ada label. Tipe analogi, kesalahan, definisi, pertanyaan gak berubah. |
| 8 | Caption 4 baris urut, maks 3 kalimat + 3–5 hashtag | Ya | Cap. 1: 3 kalimat + 5 hashtag. Cap. 4: 3 kalimat + 5 hashtag. Cap. 2 dan 3 gak berubah. |
| 9 | Minimal 1 gambar bersumber, URL dibuka ulang | Ya (G3) | Lihat bagian Sumber. |
| 10 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat/algoritma | Ya | Cap. 4 "belum tentu yang paling banyak bawa pembeli" cuma kemungkinan. Gak ada angka di G1/G2/G4. |
| 11 | Pilihan PERTANYAAN satu kalimat tanya utuh | Ya | G4 isi gak berubah: "Instagram, TikTok, atau Facebook, mana yang paling banyak bawa pembeli ke tokomu?" satu elemen, satu kalimat tanya. |
| 12 | Gak ngulang sudut/kerangka hari lain | Ya | Lihat bagian Kemiripan. |
| 13 | Tes baca keras | Ya, satu catatan | Lihat bagian Tes baca keras. |
| 14 | Tanpa foto produk / gelembung chat / coretan | Ya | Usul ilustrasi di lembar sumber gak berubah dan gak pakai keduanya. |

## Sumber (dibuka ulang dengan WebFetch, 01/12/2026)
S1 https://en.wikipedia.org/wiki/User-generated_content berhasil dibuka. Kutipan yang ketemu lagi:
- "User-generated content (UGC), alternatively known as user-created content (UCC)" … "is content generated by users of the Internet such as images, videos, audio, text, testimonials, and software."
- "These creators are not contractually bonded to a company."
- "User-generated content is generally created outside professional routines and practices."

G3 gak berubah. Klaim "konten buatan pengguna biasa, misalnya pembeli, bukan buatan tokonya" dan "Bentuknya bisa video, tulisan, atau testimoni" tetap didukung. Klaim UGC naikin penjualan/kepercayaan tetap gak dipakai. Benar.

Catatan lembar sumber (buat Penulis, gak menggagalkan): baris "Gambar 1 (revisi): penutup diganti jadi langkah ngecek caption terakhir…" (baris 16) masih nyeritain versi putaran 2, padahal "caption terakhir" udah dibuang. Terus di baris 12, "paling sering ditanya" itu judul 11/12 **G3** ("Produk paling sering ditanya, jarang diposting?"), bukan G4. Rapikan biar Desainer gak salah baca.

## Kemiripan sudut (dibanding naskah 4/12, 10/12, 11/12, 20/12 autoaja + daftar di putaran 2)
- **G1 vs 4/12 G1** "Buka caption terakhirmu, lalu tambah enter tiap ganti ide.": beda. Gak ada "Buka/Baca", gak ada "caption terakhirmu", sudutnya isi yang belum dijelasin, bukan jeda baris.
- **G1 vs 10/12 G1** "Coba bacakan caption terakhirmu. Udah kayak ngobrol belum?": beda. Bukan pertanyaan ya/tidak lagi, dan sudutnya kelengkapan info, bukan nada ngobrol.
- **G1 vs 20/12 G1** "Kalimat pertama caption terakhirmu isinya apa?": dua-duanya pertanyaan terbuka "apa" soal caption, di slot pagi hari berturut-turut. Tapi objeknya beda (kalimat pertama caption terakhir vs info yang kurang di caption barang paling laku) dan 19/12 gak pakai "caption terakhirmu". Bisa diterima. Buat Sari: topik caption dua pagi beruntun tetap ada (catatan putaran 2), itu soal rencana, bukan soal kalimat.
- **G1 vs 11/12 G3** "Produk paling sering ditanya, jarang diposting?" dan 4/12 G2 / 13/12 G1 (pertanyaan pembeli jadi bahan konten): beda. "paling laku" bukan "paling sering ditanya", dan G1 gak nyuruh bikin konten dari pertanyaan pembeli.
- **G1 vs 7/12 G2** (cara pesan): gak nyebut cara pesan. Aman.
- **G4:** kata "favorit" gak muncul di naskah autoaja tanggal lain (grep semua naskah-*autoaja*.json). Catatan putaran 2 soal komposisi beda dari 7/12 G4 tetap berlaku buat Desainer.
- **Penutup G1 vs cap. 1:** bentuknya sama ("Kalau kamu pembeli…, apa yang belum dijelasin caption barang yang paling laku…?"). Ini bukan pengulangan yang salah: semua naskah autoaja lain juga nutup caption dengan versi penutup gambarnya (mis. 20/12 G1 dan cap. 1 sama persis). Cap. 1 malah lebih lengkap ("di tokomu"). Aman.

## Tes baca keras
- G1 penutup "Kalau kamu pembeli yang gak sempat nanya, apa yang belum dijelasin caption barang yang paling laku?" Kalau dibacain ke teman, masih kedengaran kayak ngomong. Tapi **"barang yang paling laku" gak punya pemilik** di gambar: gak ada "-mu" atau "di tokomu", jadi bisa kebaca "barang yang paling laku (di Instagram secara umum)". Di cap. 1 udah ada "di tokomu", di gambar belum. Ada tiga "yang" dalam satu kalimat ("pembeli yang", "apa yang", "barang yang"), agak berat tapi masih bisa diucapin. Catatan 1.
- Logika "paling laku": barang paling laku biasanya captionnya udah lumayan, jadi pertanyaannya sedikit kebalik. Tapi masih masuk akal, karena barang itu yang paling sering dilihat orang baru. Gak wajib diubah.
- G1 "jelasin" muncul 4 kali (judul, isi 2x, penutup "dijelasin"). Ini benang merah analoginya, jadi gak ganggu.
- G4 judul "Aplikasi favoritmu juga yang paling banyak bawa pembeli?" udah wajar. "paling banyak bawa" sama dengan isi dan caption. Beres.
- G4 penutup "Sekarang bandingin sama aplikasi favoritmu, yang paling sering kamu buka tiap hari. Sama atau beda?" Ambigu "favorit" (buat jualan atau buat pribadi) udah ketutup karena "favoritmu" langsung dijelasin "yang paling sering kamu buka tiap hari". Cap. 4 juga sama. Beres. "sama" dua kali dengan arti beda masih wajar diucapin (catatan putaran 2, gak wajib).

## Perbaikan WAJIB
Gak ada.

## Catatan (gak wajib, kalimat siap pakai)
1. **G1 penutup, kasih pemilik ke barangnya.** Ganti:
   - "Kalau kamu pembeli yang gak sempat nanya, apa yang belum dijelasin caption barang yang paling laku?"
   - jadi: **"Kalau kamu pembeli yang gak sempat nanya, apa yang belum dijelasin caption barang andalanmu?"** (14 kata. Isi + penutup jadi 29, masuk batas 20–30. Cuma satu "yang" yang berat hilang.)
   - Cap. 1 disamain: **"Kalau kamu pembeli itu, apa yang belum dijelasin caption barang andalanmu?"**
   - "andalan" pernah dipakai 11/12 G2 ("produk andalan atau testimoni pembeli", soal pin postingan). Itu cuma kata yang sama, kerangkanya beda, jadi aman.
   - Kalau Sari mau tetap "paling laku": **"…, apa yang belum dijelasin caption barang paling laku di tokomu?"** (17 kata, isi + penutup 32, sedikit lewat batas).
   - Kalau catatan ini dipakai, jalankan lagi `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261219-autoaja-final.json` dan catat SHA256 baru di task. Gak perlu Satpam putaran 4: perubahannya satu frasa, gak ada klaim baru.
2. Rapikan lembar sumber (baris 12 dan 16, lihat bagian Sumber).
3. Desainer: G1 jangan etalase/rak/papan nama; G3 jangan mirip 18/12 G4; G4 komposisi beda dari 7/12 G4 (timbangan dua sisi, ikon generik, bukan tombol jajak pendapat).
4. Setelah desain: jalankan cek-naskah dengan index.html (dan qc.json). Kalau Desainer ngubah kalimat, cek ulang sebelum render.
