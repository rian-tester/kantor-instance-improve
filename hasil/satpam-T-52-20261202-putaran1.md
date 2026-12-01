# Satpam T-52, naskah batch 1 tanggal 2/12, putaran 1

Tanggal cek: 2026-12-01
Naskah: hasil/eksperimen-jam-posting-naskah-batch1-20261202.md
SHA256: a7197aa8e6c90fd25dee1f3962530d7e13aa3747b3eea23b0bc4d27c1aa38885
Berkas naskah tidak diubah Satpam.

Bahan yang dibaca: .claude/agents/pemeriksa.md, brand/brief.md, brand/fakta.md, brand/selera-late30.md,
brand/selera-autoaja.md, skill/anti-slop-indo.md, kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md.
brand/pasangan-bahasa.md belum ada di folder brand, jadi belum ada bank pasangan milik owner.

## Ringkasan putusan

| # | Akun / jam | Judul | Putusan |
|---|---|---|---|
| 1 | late30 pagi | Apa itu polygon? | LOLOS DENGAN CATATAN |
| 2 | late30 siang | Rename objek sejak awal | BELUM LOLOS |
| 3 | late30 sore | "Game dev wajib jago coding" | LOLOS DENGAN CATATAN |
| 4 | late30 malam | Unity atau Unreal buat pemula? | LOLOS DENGAN CATATAN |
| 5 | autoaja pagi | Satu foto produk, cahaya jendela | LOLOS DENGAN CATATAN |
| 6 | autoaja siang | Posting tanpa ajakan apa pun | LOLOS DENGAN CATATAN |
| 7 | autoaja sore | "Harus tiap hari posting" | BELUM LOLOS |
| 8 | autoaja malam | Kendala terbesar kelola sosmed toko? | LOLOS |

Arti putusan:
- LOLOS: boleh lanjut desain apa adanya.
- LOLOS DENGAN CATATAN: perbaikan yang ditandai "wajib" harus dikerjakan Penulis dulu. Setelah itu Satpam cukup cek baris
  yang diubah, tidak perlu cek penuh lagi. Saran yang ditandai "opsional" boleh dipakai atau tidak.
- BELUM LOLOS: ada angka atau klaim tanpa sumber. Penulis wajib merevisi, lalu Satpam mengecek ulang.

Kurang dari setengah kalimat yang kena, jadi naskah cukup ditambal, tidak perlu ditulis ulang.

## Alat

- `python3 alat/cek-bahasa.py hasil/eksperimen-jam-posting-naskah-batch1-20261202.md` → "0 temuan. Nol temuan tetap perlu
  tes baca keras." Hasil nol ini belum jadi izin lolos, lihat temuan manual di bawah.
- `python3 alat/cek-naskah.py hasil/eksperimen-jam-posting-naskah-batch1-20261202.md` → exit 2: "Pakai: python3
  alat/cek-naskah.py <final.json> <index.html> [qc.json]". Alat ini baru bisa jalan setelah ada final.json dan HTML desain.
  **Status: belum dicek.**
- Sesudah revisi dan desain, wajib dijalankan: `python3 alat/cek-bahasa.py --json --naskah <final.json>` dan
  `python3 alat/cek-naskah.py <final.json> <index.html> <qc.json>` (sesuai skill carousel baris 78–79). Kalau temuannya
  lebih dari 0, naskah gagal.

## Sumber yang dibuka Satpam (WebFetch, 2026-12-01)

| Kode | URL | Kutipan yang dipakai |
|---|---|---|
| S1 | https://en.wikipedia.org/wiki/Polygon_mesh | "a polygon mesh is a collection of vertices, edges and faces that define the shape of a polyhedral object's surface." / "The faces usually consist of triangles", quads juga umum |
| S2 | https://en.wikipedia.org/wiki/Low_poly | "the more triangles in a mesh the more detailed the object is" / "the more computationally intensive it is to display" / gajah "comprising only 346 triangles" / "low poly is always a relative term" |
| S3 | https://dev.epicgames.com/documentation/en-us/unreal-engine/blueprints-visual-scripting-in-unreal-engine | Blueprint: "a complete gameplay scripting system based on the concept of using a node-based interface" |
| S4 | https://docs.unity3d.com/Packages/com.unity.visualscripting@1.9/manual/index.html | "Use Visual Scripting to create logic for games or applications without hand-coded C# scripts." (node graph, bisa dipakai programmer maupun non-programmer) |
| S5 | https://learn.unity.com/ | Unity Essentials: "New to Unity? This guided learning Pathway includes everything you need to get started." |
| S6 | https://dev.epicgames.com/community/unreal-engine/learning | Isi halaman cuma judul "Learning \| Tutorials, Courses, Demos & More". Ini bukti ada tutorial dan kursus, tapi tidak membuktikan ada materi khusus pemula. |
| S7 | https://en.wikipedia.org/wiki/Color_temperature | lampu tungsten/pijar "yellowish-orange light"; beberapa sumber cahaya dengan suhu warna berbeda bisa bikin foto punya warna bias |

Klaim soal frekuensi posting (gambar 7) **tidak ada sumbernya**. Satpam tidak mencari dan tidak mengarang sumber untuk
klaim itu.

Cek umum yang lolos untuk kedelapan gambar:
- Tidak ada harga, promo, "terbaik", atau "nomor 1".
- Tidak ada "geser" atau "slide berikutnya".
- Semua judul maksimal 8 kata. Isi tiap gambar 2–3 kalimat pendek, jadi masih terbaca di HP.

---

## Gambar 1: late30 pagi, "Apa itu polygon?" → LOLOS DENGAN CATATAN

- Cek 1 (fakta)
  - Ya, definisi dasarnya benar (S1): permukaan model tersusun dari face, biasanya segitiga, dan segi empat juga umum.
  - Kalimat yang bermasalah: "Ribuan polygon yang disambung membentuk model 3D." Kalimat ini menyesatkan, seolah model 3D
    selalu butuh ribuan polygon. Menurut S2, model low poly bisa cuma ratusan segitiga dan jumlahnya "always a relative
    term". Kubus saja cuma 6 face.
  - "bidang datar kecil": kata "kecil" tidak perlu, karena polygon tidak harus kecil.
  - Penutup "Makin banyak polygon, makin detail, tapi makin berat juga." didukung S2 (lebih detail dan lebih berat untuk
    ditampilkan). Kalimatnya perlu dilunakkan sedikit, karena lebih banyak polygon belum tentu otomatis lebih detail.
- Cek 2 (gaya): Ya. Kalimatnya rapi, dan "polygon" sebagai istilah Inggris masih wajar.
- Cek 3 (anti-slop dan kitab): tidak kena pola.
- Cek 4 (berdiri sendiri, pendek): Ya.

Perbaikan:
- Isi (wajib): `Polygon itu bidang datar, biasanya segitiga atau segi empat. Banyak polygon yang disambung membentuk permukaan model 3D.`
- Penutup (wajib): `Makin banyak polygon, model bisa makin detail, tapi juga makin berat buat ditampilkan.`

## Gambar 2: late30 siang, "Rename objek sejak awal" → BELUM LOLOS

- Cek 1 (fakta): Tidak. Penutup "Lima detik sekarang, hemat sejam nanti." memakai angka bulat tanpa sumber (anti-slop
  pola 9). Ini juga aforisme bikinan (pola 8) yang bisa ditempel ke tips mana saja.
- Cek 2 (register)
  - "bikin pusing waktu scene sudah penuh": "sudah" tidak cocok dengan suara late30 yang memakai "gak" (selera-late30,
    keputusan 08/11), jadi sebaiknya "udah". Ini bukan pelanggaran berat, tapi registernya jadi campur.
  - "Rename" dan "scene" sebagai campuran English masih takarannya pas.
- Cek 3: "Cube.027" jelas buat pengguna Blender, karena itu nama otomatis Blender. Pemula engine lain mungkin belum
  kenal. Tidak wajib diubah.
- Cek 4: Ya.

Perbaikan:
- Isi (wajib, register): `"Cube.027" bikin pusing waktu scene udah penuh. Kasih nama jelas dari awal: "Pintu_Depan", "Kursi_Kayu".`
- Penutup (wajib, buang angka): `Nanti pas scene udah rame, kamu langsung nemu objek yang dicari.`

## Gambar 3: late30 sore, "Game dev wajib jago coding" → LOLOS DENGAN CATATAN

- Cek 1 (fakta)
  - Ya, didukung S3 dan S4: Unreal punya Blueprint berbasis node, dan Unity punya Visual Scripting untuk bikin logika
    "without hand-coded C# scripts".
  - Nuansa yang perlu dijaga: visual scripting tetap butuh mikir logika, yang hilang cuma bagian ngetik kode. Kalau
    nuansa ini tidak ditulis, kalimatnya masih belum menyesatkan karena judulnya soal "jago coding".
- Cek 2 (register): Tidak. "Tidak selalu." bertabrakan dengan pilihan "gak" di selera-late30, jadi harus diganti.
- Cek 3 (kitab aturan 4): "visual scripting" muncul tanpa penjelasan, padahal targetnya pemula. Istilah ini perlu
  dijelaskan dengan kata sehari-hari.
- Cek 4: Ya. Isi versi baru tetap 2 kalimat.
- Penutup "Mulai dari bagian yang kamu suka dulu." spesifik ke daftar tugas di isi, jadi aman.

Perbaikan:
- Isi (wajib): `Gak selalu. Unreal punya Blueprint dan Unity punya Visual Scripting: logika game disusun dari kotak (node) yang disambung, tanpa ngetik kode. Banyak game juga dikerjakan tim yang bagi tugas: seni, desain, suara, kode.`
- Kalau dirasa kepanjangan di HP (opsional), bagian ini dipendekkan jadi: `Gak selalu. Di Unreal dan Unity ada visual scripting: logika disusun dari kotak yang disambung, tanpa ngetik kode. Banyak game juga dikerjakan tim yang bagi tugas.`

## Gambar 4: late30 malam, "Unity atau Unreal buat pemula?" → LOLOS DENGAN CATATAN

- Cek 1 (fakta): Ya. "Dua-duanya bisa dipakai belajar" netral dan tidak menjelekkan salah satu.
  - Unity: S5 menunjukkan jalur belajar resmi untuk pemula.
  - Unreal: S6 cuma membuktikan ada tutorial dan kursus resmi.
  - Kalimat "bisa dipakai belajar" tidak lebih kuat dari bukti S5 dan S6.
- Cek 2: Ya.
- Cek 5 (penutup): Belum pas. Pertanyaannya ada di isi, sedangkan penutup "Tulis di komentar." cuma perintah template
  (anti-slop pola 2). Pertanyaannya sebaiknya pindah ke penutup supaya penutup itu sendiri yang mengundang komentar.
- Cek 4: Ya.

Perbaikan:
- Isi (wajib): `Dua-duanya bisa dipakai belajar dari nol.`
- Penutup (wajib): `Kalau mulai hari ini, kamu pilih yang mana, dan kenapa?`

## Gambar 5: autoaja pagi, "Satu foto produk, cahaya jendela" → LOLOS DENGAN CATATAN

- Cek 1 (fakta): Sebagian ya.
  - S7 mendukung bahwa lampu pijar memberi cahaya kekuningan dan bahwa mencampur sumber cahaya bikin warna foto bias.
  - "Cahaya alami bikin warna lebih jujur" memakai kiasan "jujur" (kitab aturan 2). Maksudnya harus disebut langsung.
  - "jauh dari lampu kuning" kurang tepat. Yang bikin warna bias adalah lampu kuning yang ikut menyala, bukan jaraknya.
  - Saran "hindari matahari langsung" sering dipakai, tapi Satpam belum menemukan sumbernya, jadi jangan ditambahkan.
- Cek 2 (gaya): Ya untuk "kamu" yang membumi, meski kata "kamu" sendiri tidak muncul. Judulnya kabur: "Satu foto produk,
  cahaya jendela" itu daftar kata benda, belum terbaca sebagai tips.
- Cek 3 (kitab aturan 1 dan 6)
  - "Alas polos, satu produk saja." itu daftar kata benda, bukan kalimat.
  - "Taruh produk..." terdengar seperti perintah. Lebih enak pakai nada mengajak.
  - Penutup "Simpan buat sesi foto berikutnya." mirip template "save biar gak lupa" (pola 2), tapi masih nyambung ke isi.
    Ini opsional.
- Cek 4: Ya.

Perbaikan:
- Judul (wajib): `Foto produk pakai cahaya jendela`
- Isi (wajib): `Coba taruh produk dekat jendela, dan matikan lampu kuning di ruangan. Warna produk di foto jadi lebih mirip aslinya. Pakai alas polos dan satu produk per foto.`
- Penutup (opsional): `Coba di jendela rumahmu besok pagi.`

## Gambar 6: autoaja siang, "Posting tanpa ajakan apa pun" → LOLOS DENGAN CATATAN

- Cek 1: Ya. Tidak ada angka atau klaim performa, isinya saran umum.
- Cek 2: Ya, nadanya membumi.
- Cek 3 (kitab aturan 6): "Tambahkan satu ajakan" terdengar sebagai perintah. Lebih enak pakai nada mengajak.
  "Satu postingan, satu ajakan." itu aforisme pendek (pola 8 ringan), tapi spesifik ke isi, jadi boleh tetap.
- Cek 4: Ya.

Perbaikan:
- Isi (wajib, kalimat kedua): `Coba tambahkan satu ajakan: "chat buat pesan" atau "simpan dulu".`

## Gambar 7: autoaja sore, "Harus tiap hari posting" → BELUM LOLOS

- Cek 1 (fakta): Tidak. "Tiga kali seminggu yang rutin lebih baik daripada tiap hari lalu berhenti." Kata "lebih baik"
  dibaca sebagai klaim hasil (jangkauan atau performa), dan klaim ini tidak ada sumbernya.
- Catatan strategi untuk Sari dan owner (bukan soal bahasa): selama 60 hari, @autoaja.agency sendiri akan posting
  4 gambar per hari (T-52). Nasihat "gak harus tiap hari" yang tayang di akun yang posting 4x sehari bisa terlihat
  bertentangan. Usul Satpam: tunda topik ini ke luar masa eksperimen, atau ganti dengan tema lain dari
  hasil/eksperimen-jam-posting-tema-batch1-20261201.md. Keputusannya ada di Sari atau owner.
- Cek 3: Penutup "Pilih jadwal yang realistis." bisa ditempel ke konten apa saja, jadi kena klise (pola 2 dan 4).
- Cek 4: Ya.

Perbaikan (kalau topiknya tetap dipakai):
- Isi (wajib, buang klaim performa): `Gak harus. Pilih jadwal yang sanggup kamu jaga, misalnya tiga kali seminggu. Jadwal yang kamu sanggupi lebih gampang dijalani daripada maksa tiap hari lalu berhenti.`
- Penutup (wajib): `Jadwal posting mana yang sanggup kamu jaga sebulan ke depan?`

## Gambar 8: autoaja malam, "Kendala terbesar kelola sosmed toko?" → LOLOS

- Cek 1: Ya, tidak ada klaim.
- Cek 2: Ya. Pakai "kamu" dan nadanya membumi.
- Cek 3: "Waktu, ide, atau foto?" adalah daftar tiga (pola 6). Daftar ini wajar sebagai pilihan jawaban, jadi tidak
  perlu diubah.
- Cek 5: Ya. "Kamu paling mentok di mana?" lalu "Cerita di komentar." Pertanyaannya spesifik dan gampang dijawab dari
  pengalaman sendiri.
- Cek 4: Ya.

---

## Tes baca keras

Semua kalimat dibaca seperti diucapkan ke teman. Yang bikin pembaca bertanya "maksudnya?":
- Gambar 3, "visual scripting": pembaca awam belum tahu artinya.
- Gambar 5, judul "Satu foto produk, cahaya jendela": belum jelas ini tips apa.
- Gambar 5, "warna lebih jujur": "jujur" itu kiasan, maksud aslinya warna yang mirip aslinya.

Versi perbaikan untuk ketiganya ada di bagian gambar masing-masing. Kalimat lain terdengar seperti orang ngobrol.

## Langkah berikutnya

1. Penulis (Sari) merevisi gambar 1–7 sesuai baris wajib di atas, lalu memutuskan nasib topik gambar 7.
2. Penulis menyimpan naskah final sebagai JSON. Satpam lalu menjalankan `cek-bahasa.py --json --naskah`. Setelah
   desain, Satpam menjalankan `cek-naskah.py` dengan final.json, index.html, dan qc.json.
3. Satpam mengecek ulang gambar 2 dan 7 dari awal, dan mengecek baris yang diubah di gambar lain.
4. Kalau Desainer mengubah kalimat, versi barunya dicek lagi sebelum render.
