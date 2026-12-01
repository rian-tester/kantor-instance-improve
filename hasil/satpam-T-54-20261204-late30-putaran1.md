# Satpam T-54-20261204 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261204-late30-final.json
SHA256: c162db926c1c62ed0d6e195d6e459cead89d4b6e32f39f33021a1efb30160505
Lembar sumber: hasil/sumber-T-54-20261204-late30.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261204-late30-final.json` keluar `[]` (0 temuan).
cek-naskah: butuh index.html (belum ada desain), jadi struktur dicek manual.

## Putusan: BELUM LOLOS
Paling dekat lolos dari tiga tanggal. Ada dua perbaikan kalimat (G2, G3) dan satu koreksi lembar sumber (B2). Gambar 1 dan 4 aman.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur | Ya | G2 "Sumber: Wikipedia, Normal mapping" = field. G4 "Sumber: Wikipedia, Three-point lighting" = field. G1, G3 tanpa label, `sumber` "". Caption 4 baris urut, tiap baris 3 kalimat + 5 hashtag. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Level udah detail, terus layout-nya berubah?" (6). G2 "Polygon-nya dikit, kok permukaannya penuh lekukan?" (6). G3 "Game apa yang bikin kamu pengin bikin game?" (8). G4 "Model bagus, kok hasil render-nya datar?" (6). |
| 4 | Penutup spesifik | Ya, G3 kurang lengkap | G1 langkah greybox. G2 "Coba matiin normal map di satu model, lalu bandingin hasilnya." G4 redupin fill light. G3 "momen yang bikin kamu kepikiran" menggantung (wajib 2). |
| 5 | Sumber dibuka dan mendukung | Ya | Lihat bagian Sumber. |
| 6 | Gambar tanpa sumber bersih | Ya | G1 saran greybox tanpa klaim "standar industri", tanpa angka. G3 pertanyaan tanpa klaim. |
| 7 | Tanpa harga/promo/klaim produk/terbaik/bajakan | Ya | Tidak ada. |
| 8 | Register kamu/gak/udah | Ya | grep saja/tidak/sudah/Anda/lu/namun/titik koma/tanda pisah panjang: kosong. |
| 9 | Tes baca keras | Tidak | G2 "memalsukan cahaya" dan aposisi polygon (wajib 1). G3 "kepikiran" (wajib 2). |
| 10 | Panjang | Ya | G1 25, G2 32, G3 24, G4 32 kata. |
| 11 | Pilihan gambar pertanyaan | Tidak berlaku | G3 pertanyaan terbuka, tanpa pilihan. |
| 12 | Tidak mengulang | Ya | Greybox, normal map, game pertama, fill light belum muncul di 2/12, 3/12, 5/12. "Polygon" cuma dipakai sebagai istilah bantu. |

## Sumber (dibuka ulang dengan WebFetch, 1/12/2026)
- B1 https://en.wikipedia.org/wiki/Normal_mapping: "normal mapping, or Dot3 bump mapping, is a texture mapping technique used for faking the lighting of bumps and dents" dan "It is used to add details without using more polygons." Juga "Normal maps are commonly stored as regular RGB images", jadi "gambar" didukung.
- Penjelasan polygon: https://en.wikipedia.org/wiki/Polygon_mesh dibuka ulang hari ini: "a polygon mesh is a collection of vertices, edges and faces that define the shape of a polyhedral object's surface", faces biasanya segitiga/segi empat. "Bidang datar penyusun model" didukung. Tambahkan ke lembar sumber.
- B2 https://en.wikipedia.org/wiki/Three-point_lighting: kalimat pertama "Three-point lighting is a standard method used in visual media such as theatre, video, film, still photography," lalu menyebut "computer-generated imagery and 3D computer graphics". Fill: "It balances the key by illuminating shaded surfaces" dan "A fill light that is too intense gives a flat, low-contrast image." Key: "shines directly upon the subject and serves as its principal illuminator". Semua kalimat G4 didukung.

## Putusan keraguan Penulis
- (3) G4 lighting datar: sumber cukup. Halaman Wikipedia-nya sendiri menyebut "computer-generated imagery and 3D computer graphics" di kalimat pertama, jadi penerapan ke render 3D bukan cuma tafsiran Penulis. "Bisa jadi" tetap dipakai karena fill light bukan satu-satunya penyebab gambar datar. Kolom batas B2 di lembar sumber salah dan harus dikoreksi (wajib 3).
- (6) "layout" dan "render": diterima untuk audiens late30 (gamer, pemula game dev). Dua-duanya kata serapan yang umum. Tidak wajib dijelaskan.
- (7) Judul G3 "bikin" dua kali: diterima. Dibaca keras kedengarannya kayak orang ngomong biasa, dan pengulangannya justru jadi permainan kata. Tidak wajib diubah.

## Perbaikan WAJIB
1. G2, isi: "Itu kerjaan normal map: gambar yang memalsukan cahaya di tonjolan dan lekukan. Detailnya kelihatan tanpa nambah polygon, bidang datar penyusun model."
   - "memalsukan cahaya" terjemahan langsung dari "faking the lighting", jadi orang awam bakal nanya "maksudnya?" Ceritakan efeknya: gambar yang bikin cahaya jatuh seolah ada tonjolan dan lekukan, padahal permukaannya datar. Faktanya tetap sama.
   - "polygon, bidang datar penyusun model" ditempel di ujung kalimat, kebacanya kayak daftar. Jelaskan polygon pas pertama muncul di isi, mis. "tanpa nambah polygon (bidang datar penyusun model)", atau jadikan kalimat sendiri.
   - Caption 2 "Normal map memalsukan cahaya..." ikut disesuaikan.
   - Tetap sekitar 32 kata.
2. G3, penutup: "Sebut judul game-nya dan momen yang bikin kamu kepikiran." (caption 3 sama.)
   - "kepikiran" apa? Kalimatnya menggantung. Lengkapi maksudnya (kepikiran bikin game sendiri). Hindari "bikin" ketiga, mis. "momen yang bikin kamu pengin mulai".
3. Lembar sumber B2, kolom Batas: "Halaman membahas media visual umum (teater, video, film), bukan khusus render 3D" tidak akurat. Ganti dengan kutipan bahwa kalimat pertama halaman menyebut "computer-generated imagery and 3D computer graphics". Tambahkan juga baris Polygon mesh yang dibuka hari ini (kutipan di atas).

Setelah revisi: jalankan ulang cek-bahasa dan catat SHA256 baru.

## Saran (tidak wajib)
- G1 judul "Level udah detail, terus layout-nya berubah?": "berubah" kedengarannya kayak berubah sendiri. Caption sudah lebih jelas ("layout-nya harus dirombak"). Boleh disamakan dengan caption, tetap maks 8 kata.
