# Satpam T-54-20261210 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261210-late30-final.json
SHA256: 3adf1644754928d87b171adad58e5f9ee73e1f69dcda99c258d0843d6c6f5a3c
Lembar sumber: hasil/sumber-T-54-20261210-late30.md

## Putusan: BELUM LOLOS
Ada dua penyebab. Gambar 3 (checklist feedback) kembar di judul, penutup, dan caption dengan checklist playtest 7/12. Judul gambar 4 menjanjikan hal yang gak dibayar isinya. Sumber gambar 1 kebukti.

## Hasil cek-bahasa
`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261210-late30-final.json` keluar `[]` (0 temuan).

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur | Ya | `teks[0]` wordmark. Di G1 label "Sumber: Unity Manual, Level of detail" ada di elemen terakhir dan sama dengan `sumber`. G2 sampai G4 `sumber` kosong. Caption 4 baris urut LOD, PC mahal, feedback, kamera. Tiap caption 3 kalimat dengan 4 sampai 5 hashtag. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Gedung di kejauhan perlu detail penuh?" (6). G2 "“Bikin game harus punya PC mahal”" (6). G3 "Temanmu main game-mu, tapi bingung harus ngapain?" (7). G4 "Musuh nyerang dari belakang, kamu gak lihat" (7). |
| 4 | Penutup spesifik, janji judul dibayar | Tidak (G4) | G4 judul janji soal musuh dari belakang. Isinya: "Kamera third-person ... yang terlalu mepet bisa bikin karakter nutupin layar. Pemain jadi susah lihat sekeliling." Karakter yang nutupin layar menghalangi pandangan ke depan dan tengah, bukan ke belakang. Musuh tepat di belakang karakter tetap gak kelihatan walau kamera dimundurin. Logika judul dan isi gak nyambung. G1 sampai G3 penutupnya spesifik. |
| 5 | Sumber dibuka ulang (WebFetch 1/12/2026) | Ya, G1 | Lihat bagian Sumber. |
| 6 | Gambar tanpa sumber bebas angka, statistik, sebab-akibat pasti, klaim algoritma | Ya | G2 "Gak harus" dan caption "bukan syarat buat mulai belajar" itu pendapat, tanpa spesifikasi atau angka. G4 "bisa bikin" (lihat keraguan 4). |
| 7 | Tanpa harga, promo, "terbaik", bajakan. Register | Ya | "aja", "udah", "gak", "kamu/-mu" konsisten. Gak ada saja/tidak/sudah/Anda/lu. |
| 8 | Pilihan PERTANYAAN | Tidak berlaku | Gak ada gambar pertanyaan. |
| 9 | Gak mengulang topik | Tidak (G3) | Lihat bagian Topik. |
| 10 | Tes baca keras | Ya, dengan catatan | Umumnya kedengaran kayak ngomong. "Objek yang makin kecil di layar bisa diganti versi dengan polygon lebih sedikit" agak kaku tapi masih jelas. Isi checklist G3 gak paralel: dua butir berupa keadaan ("File game bisa dibuka...", "Kontrol udah ditulis...") dan dua butir berupa perintah ("Bilang...", "Siapin..."). |

## Sumber (dibuka ulang Satpam, 1/12/2026)
- S1 https://docs.unity3d.com/Manual/LevelOfDetail.html dialihkan (302) ke https://docs.unity.com/en-us/engine/current/manual/analysis/graphics-performance-profiling/lod/level-of-detail, dan URL akhirnya yang dibuka. Judulnya "Introduction to level of detail". Ketemu:
  - "Level of detail (LOD) is a technique that improves performance by reducing the rendering workload."
  - "as a GameObject becomes smaller on the screen, Unity can reduce the rendering workload"
  - "Reduce the number of polygons to render."
  - "a LOD with index 0 (LOD0) represents the most detailed LOD, and LODs with higher indices have progressively lower amounts of detail (LOD1, LOD2, and so on)."
  Isi G1 dan caption 1 didukung. Judul "di kejauhan" berupa pertanyaan, dan halaman bicaranya ukuran di layar, jadi masih jujur.

## Keraguan Penulis
- (3) Panjang checklist G3: isi plus penutup sekitar 37 kata, di atas target 20 sampai 30. Untuk checklist ini masih bisa diterima asal tiap butir maks 6 kata, karena butirnya pendek dan bisa dibaca sekilas. Revisi wajib no. 1 jangan bikin lebih panjang. Targetnya maks sekitar 35 kata.
- (4) G4 "bisa bikin karakter nutupin layar": ini saran atau pengamatan desain yang lunak ("bisa"), bukan klaim yang butuh sumber. Boleh tanpa sumber. Saran: "Pemain jadi susah lihat sekeliling" diubah jadi "Pemain bisa susah lihat sekeliling" supaya gak terdengar pasti.

## Topik
- 10/12 G3 (checklist sebelum minta feedback) vs 7/12 G3 (checklist playtest 10 menit). Butir checklist-nya beda: 10/12 soal persiapan, 7/12 soal pengamatan. Tapi kerangka luarnya kembar:
  - Judul 7/12 "Teman kamu bengong di 10 menit pertama?" vs 10/12 "Temanmu main game-mu, tapi bingung harus ngapain?". Skenarionya sama, teman yang main lalu bingung.
  - Penutup 7/12 "Kamu cukup diam dan catat." vs 10/12 "Abis itu, lihat dia main tanpa kamu bantu."
  - Caption 7/12 "lalu kamu cukup diam dan catat" vs caption 10/12 "Coba lihat temanmu main tanpa kamu bantu, dari situ kelihatan bagian yang bikin bingung."
  Orang yang lihat dua gambar ini dalam empat hari bakal ngerasa ini konten yang sama.

## Perbaikan WAJIB
1. G3 dan caption baris 3: bedakan dari 7/12. Judul jangan pakai skenario "teman main lalu bingung". Pakai masalah yang memang dijawab checklist persiapan, mis. feedback yang gak berguna karena teman gak tahu harus menilai apa. Penutup dan caption jangan lagi pakai "lihat dia main tanpa kamu bantu" atau "lihat temanmu main tanpa kamu bantu". Ganti dengan langkah dari checklist itu sendiri, mis. pertanyaan yang kamu siapin. Isi plus penutup maks sekitar 35 kata, tanpa fakta baru.
2. G4: judul "Musuh nyerang dari belakang, kamu gak lihat" gak dibayar isinya. Pilih judul yang memang disebabkan karakter nutupin layar (pandangan ke depan atau samping tertutup badan karakter). Kalau mau, sesuaikan caption 4, tanpa fakta baru.

## Saran (gak wajib)
- G4: "Pemain jadi susah lihat sekeliling" diubah jadi "Pemain bisa susah lihat sekeliling".
- G3: samakan bentuk butir checklist, semuanya keadaan atau semuanya ajakan.
