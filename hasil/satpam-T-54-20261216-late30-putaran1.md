# Satpam T-54-20261216 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Naskah tidak diubah Satpam.
Naskah: hasil/naskah-T-54-20261216-late30-final.json
SHA256: 500c0739046403fc0e6d638aeb37561048026109ec4dd42a287c3ad53ea84306
Lembar sumber: hasil/sumber-T-54-20261216-late30.md
Pembanding topik: hasil/naskah-T-52-20261202-late30-final.json (SHA256 682344b51bf0af72ce2997e1f63d547c5b13a97ab5db8c13a1fe1940f3dbc00e)
Dibaca: brief Satpam/Penulis T-54, kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, anti-slop-indo, brand/selera-late30.md.

## Putusan: BELUM LOLOS
Sebabnya: cek-bahasa keluar 1 temuan, dan ada "biasanya segitiga" yang motong isi sumber. Sumber lain kebuka dan mendukung. Kalimat yang kena gak sampai setengah, jadi cukup ditambal.

## cek-bahasa
`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261216-late30-final.json` → exit 1, 1 temuan:
- aturan 7, «yang mana», G4: "Kalau hari ini harus pilih satu, kamu ambil yang mana?"

## Tabel cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Tidak | Lihat di atas. |
| 2 | Struktur | Ya | G1 "Sumber: Wikipedia, Polygon mesh", G2 "Sumber: Wikipedia, Back-face culling", G3 "Sumber: Unity Manual, Grid snapping". Semuanya elemen terakhir dan sama persis dengan field. G4 sumber "". Caption 4 baris urut, hashtag 5/5/5/5. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | "Vertex, edge, face: bedanya apa?" (5), "Model kamu bolong dari satu sisi?" (6), "Dinding level kamu sering gak pas nyambung?" (7), "Blender atau Maya buat mulai modeling?" (6). |
| 4 | Penutup spesifik | Ya | G1 "Coba geser satu vertex di model kamu. Edge dan face mana yang ikut berubah?", G2 "Cek arah normal di bagian yang bolong. Ketemu face yang kebalik?", G3 "Coba susun satu ruangan pakai grid. Celahnya masih ada?", G4 pertanyaan alasan. |
| 5 | Sumber dibuka ulang & mendukung | Sebagian | S2, S3, S4 cocok. S1: vertex dan edge didukung, "biasanya segitiga" motong sumber (wajib 2). |
| 6 | Gambar tanpa sumber bebas angka/klaim pasti | Ya | G4 pertanyaan, tanpa klaim fitur/harga. |
| 7 | Tanpa harga/promo/terbaik/bajakan | Ya | Tidak ada. Maya disebut tanpa harga atau lisensi. |
| 8 | Register kamu/gak/udah | Ya | "gak", "kamu", "temen". Tidak ada saja/tidak/sudah/Anda/lu. |
| 9 | Pilihan PERTANYAAN elemen bersih | Ya | "Blender", "Maya" elemen terpisah dan bersih. |
| 10 | Tidak kembar dengan 2/12 | Ya | 2/12 G1: "Polygon itu bidang datar, biasanya segitiga atau segi empat. Banyak polygon yang disambung membentuk permukaan model 3D." + "Makin banyak polygon, model bisa makin detail, tapi juga makin berat". Jadi 2/12 bahas apa itu polygon dan soal detail vs berat. 16/12 G1 bahas tiga bagian mesh (titik, garis, bidang) dan ngajak geser vertex. Ada irisan di "face ≈ polygon", tapi sudut dan isinya beda. Gak kembar, sesuai keputusan Sari. Pakai halaman Wikipedia yang sama itu boleh. |
| 11 | Tes baca keras | Ya, dengan catatan | Lihat bawah. |

## Sumber (dibuka Satpam dengan WebFetch, 1/12/2026)
- S1 https://en.wikipedia.org/wiki/Polygon_mesh (keraguan 3). Ketemu: "In 3D computer graphics and solid modeling, a polygon mesh is a collection of vertices, edges and faces" (lanjut: yang membentuk permukaan objek); "A vertex in computer graphics terms is a data structure that describes the position of a point in 2, 3 or 4D space"; bagian Winged-edge: "The total data for an edge consists of 2 vertices (endpoints), 2 faces (on each side), and 4 edges (winged-edge)."; "The faces usually consist of triangles (triangle mesh), quadrilaterals (quads), or other simple convex polygons (n-gons)." Halaman memang gak punya definisi formal edge dan face, Penulis benar.
  - "Edge: garis yang nyambungin dua vertex" didukung oleh "consists of 2 vertices (endpoints)". Diterima.
  - "Face: bidang yang diapit edge" didukung secara tidak langsung: face itu polygon (segitiga/segi empat), dan tiap edge punya "2 faces (on each side)". Ini penjelasan sederhana yang gak nambah fakta. Diterima.
  - "biasanya segitiga" **motong sumber**. Sumber bilang biasanya segitiga, segi empat (quads), atau n-gon. Naskah 2/12 aja nulis "segitiga atau segi empat". Wajib 2.
- S2 https://en.wikipedia.org/wiki/Back-face_culling. Ketemu: "the normal direction is dependent on the vertex order (winding)" dan "it has been rotated to face away from the camera and will not be drawn". Halaman gak bahas model "bolong", tapi kalau face gak digambar, otomatis kelihatan tembus. Naskah juga pakai "Bisa jadi". Batasnya (culling harus aktif) udah dicatat di lembar sumber. Diterima.
- S3 https://en.wikipedia.org/wiki/Normal_(geometry). Ketemu: normal dipakai "to determine a surface's orientation toward a light source for flat shading". Mendukung "arah hadap". Diterima.
- S4 https://docs.unity.com/en-us/engine/current/manual/working-with-scenes/scenes-manage-gameobjects/grid-snapping (alihan docs.unity3d.com). Ketemu: "You can use the visual grid in the Scene view to precisely align GameObjects by snapping (moving) them to the nearest grid location." Didukung.

## Perbaikan WAJIB
1. G4, hasil cek-bahasa: "Kalau hari ini harus pilih satu, kamu ambil yang mana?" kena «yang mana» (ATURAN 7). Arah: "Kalau hari ini harus pilih satu, kamu ambil apa, dan kenapa: tutorial, temen, atau target kerja?" atau pecah jadi dua pertanyaan pendek tanpa "yang mana". Abis itu jalankan cek-bahasa lagi.
2. G1 "Face: bidang yang diapit edge, biasanya segitiga." dan caption baris 1 "face itu bidang yang biasanya berbentuk segitiga". Sumber nyebut segitiga, segi empat, atau n-gon. Ganti jadi "biasanya segitiga atau segi empat" di slide dan caption. Perbaiki juga kolom kutipan di lembar sumber S1 biar kutipannya lengkap ("triangles ..., quadrilaterals (quads), or other simple convex polygons").

## Tes baca keras dan catatan (opsional)
- G2: istilah "back-face culling" muncul tanpa dijelasin (ATURAN 4). Kalimat "face dianggap menghadap belakang, dan back-face culling gak menggambarnya" sebenernya udah ngasih tau akibatnya, jadi gak wajib. Kalau mau lebih jelas: "...dan fitur back-face culling (yang skip sisi yang membelakangi kamera) gak menggambarnya", asal panjangnya masih muat.
- G2: isinya 3 kalimat (brief 1–2) dan 32 kata. Kalau Kritikus minta dipangkas, "Normal itu arah hadap face." bisa digabung ke kalimat pertama.
- G2 batas: di viewport Blender, back-face culling bawaannya mati. Jadi "bolong" biasanya kelihatan setelah model masuk engine. "Bisa jadi" udah cukup jujur, gak wajib.
- G1 32 kata, G3 sekitar 26 kata. Diterima.
