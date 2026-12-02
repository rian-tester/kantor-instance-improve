# Satpam T-55-20261220 autoaja, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-55-20261220-autoaja-final.json
SHA256: 812deea553deb3485db2e7a696a0ceadbfe4d0f6af11590ab36e445a61b55d3a
Lembar sumber: hasil/sumber-T-55-20261220-autoaja.md
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-54-penulis.md, hasil/brief-T-55-penggantian.md (yang terakhir menang kalau bentrok).

## Putusan: BELUM LOLOS
Penyebabnya cuma gambar 1: sudut dan kerangkanya mengulang 5/12 gambar 1 dan 17/12 gambar 2 (lihat cek 9). Gambar 2, 3, 4 lolos, ada catatan kecil yang gak wajib.

## Alat
- cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261220-autoaja-final.json` hasilnya `[]` (0 temuan).
- cek-naskah: `python3 alat/cek-naskah.py hasil/naskah-T-55-20261220-autoaja-final.json` keluar exit 2 ("Pakai: python3 alat/cek-naskah.py <final.json> <index.html> [qc.json]"). Alat ini butuh index.html dari Desainer, jadi belum bisa jalan di tahap naskah. Struktur dicek manual (cek 2), dan cek-naskah wajib dijalankan setelah desain ada.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur | Ya (manual) | Keempat gambar `teks[0]` = "autoaja.agency". Gambar 2: elemen terakhir "Sumber: Meta for Business, Business Suite" sama persis dengan field `sumber`. Gambar 1, 3, 4: `sumber` "" dan gak ada label. Caption 4 baris, urutannya sama dengan gambar 1–4 (bahan konten, Business Suite, tren, tag). Tipe tips, fakta, mitos, checklist sama dengan tema 20/12 di batch3. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Mau posting, bahan kontennya baru dicari?" (6 kata). G2 "Bolak-balik buka Facebook dan Instagram tiap hari?" (7). G3 "“Tiap ada tren, toko harus ikut”" (6). G4 "Udah tag akun, ternyata salah orang?" (6). Semuanya berbentuk masalah atau kejadian. |
| 4 | Penutup spesifik | Ya | G1 "Minggu ini, hari apa yang bisa kamu pakai?", G2 "Udah pernah coba jadwalin satu postingan dari situ?", G3 "Tren apa yang belakangan pas buat tokomu?", G4 "Kamu pernah salah tag akun orang?". Semua nyambung ke isi gambarnya masing-masing. |
| 5 | Sumber dibuka sendiri dan mendukung | Ya (G2) | S1 dibuka dengan WebFetch 1/12/2026, lihat bagian Sumber. Minimal satu gambar bersumber per berkas: terpenuhi. |
| 6 | Gambar tanpa sumber bebas angka, statistik, sebab-akibat pasti, klaim algoritma | Ya | G1, G3, G4 isinya saran atau pendapat. "Tren joget belum tentu pas buat toko bangunan" itu contoh pendapat dan bentuknya udah lunak ("belum tentu"). "Seminggu" di G1 itu rentang rencana, bukan statistik. |
| 7 | Tanpa harga/promo/klaim produk/"terbaik"; register kamu/gak/udah | Ya | Gak ada harga, promo, atau Auto Aja. Bentuk yang dipakai: "kamu", "gak", "udah", "tokomu", "jualanmu". Gak ada "Anda", "lu", "saja", "tidak", atau "sudah". Kata baku yang muncul: "menandai" (G4) dan "pastikan" (caption 4). Masih wajar, lihat catatan 3. |
| 8 | Butir checklist kalimat utuh | Ya | G4: "Ejaan nama akunnya udah persis benar", "Akunnya asli, bukan akun tiruan", "Pemilik akun udah setuju ditandai", "Postingannya memang ada hubungannya dengan dia". Semuanya lebih dari 4 kata dan utuh. Gak ada gambar PERTANYAAN di hari ini. |
| 9 | Gak mengulang sudut hari lain | **Tidak (G1)** | Lihat bagian Kemiripan. G2, G3, G4: aman. |
| 10 | Tes baca keras | Ya, dua catatan kecil | Secara umum kedengarannya kayak orang ngomong. Catatannya ada di nomor 2 dan 3 di bawah. |
| 11 | Autoaja: tanpa foto produk, tanpa gelembung chat, tanpa coretan | Ya | Gak ada topik foto produk. G1 nyebut "foto suasana toko", itu bukan foto produk. Gak ada chat atau coretan. Catatan buat Desainer: G4 soal tag akun, jangan diilustrasikan pakai gelembung chat atau mockup DM. |

## Sumber S1 (https://www.facebook.com/business/tools/meta-business-suite, dibuka 1/12/2026)
Kutipan yang ketemu:
- "Manage all your business activity on Facebook, Messenger and Instagram from one place with Meta Business Suite."
- "You can also create or schedule posts, stories and ads for your business"
- "Meta Business Suite makes it easy to view notifications and respond to messages quickly."
- "you’ll find helpful insights to optimize your efforts as you go."
- Halaman gak bilang alat ini gratis, dan naskah juga gak bilang gratis. Benar.

Penilaian:
- G2 "alat dari Meta buat ngurus Facebook, Instagram, dan Messenger dari satu tempat": didukung kalimat pertama.
- "bikin atau jadwalin postingan, juga balas pesan": didukung ("create or schedule posts", "respond to messages").
- Caption 2 "lihat data hasil postingan": sumbernya cuma bilang "helpful insights", gak bilang "data hasil postingan". Arahnya masih sama, tapi agak lebih spesifik dari sumber. Diterima dengan catatan 1.
- Batas sumber: halaman ini dari pembuat alatnya sendiri. Buat klaim fungsi alat, ini masih wajar dan Penulis udah mencatatnya.
- URL yang gagal dibuka (Wikipedia 404, Meta help kosong, Instagram help kosong) gak dipakai buat klaim apa pun. Benar.

## Kemiripan sudut (hasil/eksperimen-jam-posting-tabel.md + tema 17–19/12 batch3 + naskah 17/12 dan 19/12)

**G1 (TIPS, bahan konten seminggu): MIRIP, wajib diubah.** Keraguan Penulis benar. Kenanya ke dua tanggal:
- 17/12 G2 (naskah-T-55-20261217-autoaja-final.json) judulnya "Ide posting baru dicari pas mau posting?", dan caption-nya "Ide posting baru dicari pas mau posting?". Bandingkan dengan 20/12 G1 "Mau posting, bahan kontennya baru dicari?" dan caption "Bahan konten gak harus dicari pas mau posting." Kerangka judulnya sama ("X baru dicari pas mau posting"), padahal jaraknya cuma 3 hari. Penutupnya juga mirip: 17/12 "Hari Senin tokomu mau diisi tema apa?" dan 20/12 "Minggu ini, hari apa yang bisa kamu pakai?". Dua-duanya nanya soal hari.
- 5/12 G1 (naskah-T-54-20261205-autoaja-final.json, "Tiap hari bingung mau posting apa?"): "siapkan konten buat seminggu dalam sekali duduk", "Kumpulkan foto yang dibutuhkan", "Simpan semua di satu folder", penutup "Minggu ini, ide pertamamu apa?". Bandingkan dengan 20/12 G1: "sisihkan satu hari buat ngumpulin bahan seminggu", "foto suasana toko, lalu simpan di satu folder", "Minggu ini, hari apa...". Sarannya sama (kerjain seminggu sekaligus, taruh di satu folder) dan bentuk penutupnya juga sama.
- Catatan buat Sari: tema 17/12 siang ("Jadwalin ide posting seminggu sekali duduk") dan tema 20/12 pagi ("Sehari khusus siapin bahan konten seminggu") dari tabel batch3 sendiri udah tumpang tindih, dan dua-duanya dekat sama 5/12 G1. Jadi masalahnya gak cuma di kata-kata Penulis.

**G2 (FAKTA, Meta Business Suite): aman.** Topik ini belum pernah dipakai. Hasil grep "business suite" di semua naskah T-5x cuma nemu berkas ini. Ada tema dekat 10/12 G4 "Insight Instagram itu apa, sih?", tapi G2 cuma nyebut insight sekilas di caption, dan sudutnya beda (alat satu tempat vs arti insight).

**G3 (MITOS, tren): aman, ada catatan.** Mitos sebelumnya: 2/12 "Konten harus selalu baru", 4/12 "Followers banyak...", 7/12 "Konten harus viral biar jualan jalan", 14/12 "Sosmed cuma buat anak muda", 16/12 "Akun baru gak bakal dilihat orang". "Ikut tren" dekat sama "harus viral" (7/12), tapi pokoknya beda: cocok-tidaknya tren buat toko, bukan soal ngejar viral. Kerangka visualnya sama-sama mitos berkutip, jadi Desainer wajib bikin komposisi yang beda dari 7/12, 14/12, dan 16/12.

**G4 (CHECKLIST, sebelum menandai akun): aman, ada catatan.** Belum ada judul lama soal tag. Tema 18/12 malam "Ajak pembeli tag akun tokomu" arahnya kebalikan (pembeli yang nge-tag kamu). Naskah 18/12 belum ada di hasil/, jadi Penulis 18/12 harus jaga biar gak balik ke soal salah tag atau izin ditandai. Checklist sebelumnya (5/12, 6/12, 8/12, 10/12, 13/12, 14/12, 16/12) topiknya beda semua.

## Perbaikan WAJIB
1. **G1, cek 9.** Ganti sudut dan kerangka. Yang kena:
   - judul "Mau posting, bahan kontennya baru dicari?" (kerangka sama dengan 17/12 "Ide posting baru dicari pas mau posting?");
   - isi "Coba sisihkan satu hari buat ngumpulin bahan seminggu. ... lalu simpan di satu folder." (saran sama dengan 5/12 "siapkan konten buat seminggu dalam sekali duduk ... Simpan semua di satu folder");
   - penutup "Minggu ini, hari apa yang bisa kamu pakai?" (bentuknya sama dengan 5/12 "Minggu ini, ide pertamamu apa?" dan 17/12 "Hari Senin tokomu mau diisi tema apa?");
   - caption 1 "Bahan konten gak harus dicari pas mau posting. ... simpan di satu folder. Minggu ini, hari apa yang bisa kamu pakai?".
   Arahnya, tanpa nulis ulang: jenis tetap TIPS, tapi judul jangan pakai pola "baru dicari pas mau posting", dan jangan pakai "seminggu", "satu folder", atau "Minggu ini". Ambil sudut yang belum dipakai, misalnya kejadian konkret waktu bahan gak ada pas dibutuhkan, atau cara ngerekam bahan di sela kerja tanpa harus nyisihin hari khusus. Kalau sudut "satu hari khusus buat bahan" gak bisa dibikin beda dari 5/12 dan 17/12, minta Sari ganti topik TIPS 20/12 pagi (jenis dan jam tetap). Tetap tanpa angka atau klaim sebab-akibat, karena gambar ini gak bersumber.
2. Sesudah revisi, jalankan lagi `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261220-autoaja-final.json` dan catat SHA256 baru.

## Catatan (gak wajib, gak menahan lolos)
1. Caption 2 "lihat data hasil postingan": biar lebih dekat ke sumber ("insights"), bisa ditulis "lihat insight, yaitu data performa postinganmu". Ini cuma pilihan kata, bukan fakta baru.
2. G3 penutup "Tren apa yang belakangan pas buat tokomu?": kata "belakangan" agak kaku kalau dibacakan. Lebih enak: "Tren apa yang lagi pas buat tokomu?" (sama di caption 3).
3. G4 judul pakai "tag", sedangkan isinya pakai "Sebelum menandai akun orang" dan "setuju ditandai". Pilih satu istilah biar konsisten, misalnya "Sebelum tag akun orang, coba cek dulu:" (caption 4 juga udah pakai "tag"). Butir "Pemilik akun udah setuju ditandai" bisa dibiarkan, atau diganti "udah oke di-tag".
4. G2 isi + penutup sekitar 34 kata, sedikit di atas patokan 20–30. Kalau Desainer kesempitan, "juga balas pesan" tetap dipertahankan dan yang dipendekkan bagian lain.
5. Sesudah desain jadi, cek-naskah wajib dijalankan dengan index.html dan qc.json. Kalau Desainer mengubah kalimat, Satpam cek ulang sebelum render atau penilaian.
