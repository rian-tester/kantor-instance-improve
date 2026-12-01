# Satpam T-54-20261216 late30, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Naskah tidak diubah Satpam. Putaran ini cuma ngecek bagian yang berubah.
Naskah: hasil/naskah-T-54-20261216-late30-final.json
SHA256: 0a65af7a8338a2e92bc8762e99254214c58f55624bb5c0cb9f17455465b83bfb
Lembar sumber: hasil/sumber-T-54-20261216-late30.md
Pembanding: hasil/satpam-T-54-20261216-late30-putaran1.md (SHA256 naskah putaran 1: 500c0739...4306)

## Putusan: LOLOS DENGAN CATATAN
Semua wajib beres. Catatannya opsional (judul dan pilihan G4 nyebut Blender/Maya dua kali), gak menahan.

## cek-bahasa
`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261216-late30-final.json` → `[]`, 0 temuan, JSON valid.

## Perbaikan wajib putaran 1

| No | Wajib putaran 1 | Beres? | Kalimat baru / bukti |
|---|---|---|---|
| 1 | G4 «yang mana» | Ya | "Kalau hari ini harus pilih satu, kamu ambil Blender atau Maya?" lalu "Alasannya apa: tutorial, temen, atau target kerja?" cek-bahasa 0. Pilihan jadi satu kalimat tanya utuh (sesuai ralat brief no. 8). |
| 2 | G1/caption "biasanya segitiga" motong sumber | Ya | Slide: "Face: bidang yang diapit edge, biasanya segitiga atau segi empat." Caption 1: "face itu bidang yang biasanya berbentuk segitiga atau segi empat." Lembar sumber S1 sekarang mencatat kalimat lengkap. |

## Klaim baru: cek sumber (dibuka Satpam dengan WebFetch, 1/12/2026)
- URL: https://en.wikipedia.org/wiki/Polygon_mesh
- Satpam dapat kalimat lengkap kata per kata: "The faces usually consist of triangles (triangle mesh), quadrilaterals (quads), or other simple convex polygons (n-gons)."
- Kutipan di lembar sumber S1 **sama persis** dengan teks halaman. Catatan Penulis (WebFetch-nya cuma dapat potongan) udah tertutup karena Satpam udah nyocokin langsung.
- "biasanya segitiga atau segi empat": n-gon gak disebut, tapi masih jujur karena dibungkus "biasanya". Kalimat 2/12 juga begitu. Diterima.

## Cek 5: Blender/Maya dobel di G4?
- Judul: "Blender atau Maya buat mulai modeling?" Pilihan: "Kalau hari ini harus pilih satu, kamu ambil Blender atau Maya?"
- Pas dibacain beruntun, pertanyaan yang sama kedengeran dua kali. Tapi kalimat kedua nambah batasan ("hari ini", "harus pilih satu"), dan bentuk gambar pertanyaan memang butuh elemen pilihan. Kalimat ketiga juga lanjut ke alasan. Putusan: **wajar, agak dobel, gak menahan**.
- Saran opsional biar gak dobel (judul tanpa nama software, tetap 6 kata, gak nambah fakta): "Mulai belajar modeling, pakai software apa?" Pilihan tetap "Kalau hari ini harus pilih satu, kamu ambil Blender atau Maya?"

## Tes baca keras (kalimat yang berubah)
- "Face: bidang yang diapit edge, biasanya segitiga atau segi empat." Wajar.
- "Kalau hari ini harus pilih satu, kamu ambil Blender atau Maya?" Wajar.
- "Alasannya apa: tutorial, temen, atau target kerja?" Wajar.
- Caption 4: "Kalau mulai belajar modeling hari ini, kamu pilih Blender atau Maya? Tulis juga alasannya: tutorial, temen, atau target kerja." Wajar.

## Panjang G1
Isi 21 kata + penutup 13 kata = 34 kata. Naik 2 kata karena "atau segi empat" yang memang wajib. Diterima.

## Cek ulang lain
- Register: "gak", "kamu", "temen", "nyambungin". Gak ada saja/tidak/sudah/Anda/lu.
- G4 tanpa klaim fitur, harga, atau lisensi Blender/Maya.
- Label sumber gak berubah, sama persis dengan field `sumber`.
