# Konsep carousel late30_studio, topik game (T-07, TES, bukan naskah final)

Tanggal: 2026-11-08. Format IG 1080x1350. Akun konten, tanpa harga atau promo.
Topik owner: fitur game terbaru, mekanik GoldenEye, Cairn (render atau style stylize), "gak terlalu heavy, good to know".
Target: gamer dan pemula game dev. Suara sementara: "kamu" + "gak" (pedoman suara late30_studio belum ditulis, mohon konfirmasi).
Tanpa screenshot atau materi resmi game. Visual dibuat sendiri (SVG/HTML).

## Kepastian soal "James Bond GoldenEye"
Belum pasti. Yang benar-benar ada:
| Kemungkinan | Status | Sumber |
|---|---|---|
| GoldenEye 007 klasik (Rare, Nintendo 64). Rilis 1997: Jepang 23 Agu, Amerika Utara 25 Agu, Inggris 7 Nov. | Game lama, bukan "terbaru" | S4 |
| GoldenEye 007 rilis ulang 27 Jan 2023: versi Xbox (Xbox One dan Series X\|S, lewat Game Pass) dan versi Switch (lewat Nintendo Switch Online + Expansion Pack). Xbox disebut remaster (4K, split-screen lokal 4 pemain). Switch pada dasarnya game N64 yang dibungkus ulang, ditambah online 4 pemain. | Ada, 2023 | S5 (tanggal 27 Jan dari hasil pencarian + S5 tanggal terbit artikel) |
| 007 First Light (IO Interactive, bukan GoldenEye). PS5, Windows, Xbox Series X\|S rilis 27 Mei 2026. Switch 2 dijadwalkan 18 Mar 2027. Sempat diundur dari 27 Mar 2026. | Game Bond terbaru | S6 |

Dugaan: karena owner menulis "game terbaru" dan "GoldenEye", kemungkinan merujuk GoldenEye 007 (mekanik klasiknya) atau 007 First Light. Aku belum tahu mana. Konsep di bawah memakai GoldenEye 007 1997 (S4) karena itu satu-satunya yang disebut owner. Bond 2010 untuk Wii/PS3 tidak diriset. Perlu konfirmasi owner.

## Daftar sumber yang benar-benar terbaca (dibaca 2026-11-08)
| Kode | Judul / penerbit | URL | Terbit | Yang terbaca (parafrase) | Catatan |
|---|---|---|---|---|---|
| S1 | "Technical art deep dive: How Cairn renders gameplay-specific rock materials using 3D blendmaps", Anthony Beyer (Technical Art Director, The Game Bakers), Unity Blog | https://unity.com/blog/cairn-technical-art-rendering-gameplay-rock-materials | 17 Apr 2026 | No-Piton Surfaces = area dinding yang tidak boleh dipasangi piton, bikin rute free solo lebih menantang. Piton = titik istirahat sekaligus checkpoint, pemasangannya opsional. Awalnya mask 2D dilukis lewat alat TexturePainter, presisi rendah. Versi berikutnya Texture3D (distance field) dibuat saat runtime, tapi CPU tak bisa membacanya. Compute shader memakai kode yang sama dengan rock shader untuk cek posisi piton, hasilnya "texel-perfect sample". Tim menambah beberapa sampel di sekitar pemain supaya piton tetap bisa dipasang di titik valid terdekat. | Ringkasan lewat alat baca. Artikel TIDAK menyebut "stylized" atau "painterly". Kutipan langsung perlu dicek ulang di halaman sebelum naskah final. |
| S2 | "Every Single Rock In Cairn Was Placed By Hand Without Procedural Generation", OpenCritic (merujuk TheGamer, Jack Coleman, dari postingan ArtStation Anthony Beyer) | https://opencritic.com/news/27975/every-single-rock-in-cairn-was-placed-by-hand-without-procedural-generation | 13 Mar 2026 | Kutipan Beyer: "It's all hand-placed, nothing procedural." Tekstur dan geometri membantu pemain membaca bagian dinding yang bisa dipegang. Tiap pegangan dimodel manual, retakan dan pegangan penting ditandai satu per satu di Wall Editor. | Sumber kedua (berita merujuk postingan asli). Postingan ArtStation asli belum dibaca. |
| S3 | Wawancara Emeric Thoa (creative director), Premortem Games | https://premortem.games/?p=4875 | 20 Jun 2024 (halaman menampilkan 8 Des 2025) | Tim bekerja dengan komikus Mathieu Bablet yang gaya 2D-nya khas. Kutipan: tim mencoba dekat dengan gaya 2D itu dan memakai "unique 3D features to create an outstanding mood". | Ini satu-satunya dasar untuk sisi "style". Belum ada penjelasan teknik stylize (shader, outline, dsb). |
| S4 | "GoldenEye 007 (1997 video game)", Wikipedia | https://en.wikipedia.org/wiki/GoldenEye_007_(1997_video_game) | tanpa tanggal terbit | Nintendo 64, dikembangkan Rare, diterbitkan Nintendo, direktur Martin Hollis. Tiap level punya tiga kesulitan: Agent, Secret Agent, 00 Agent. Kesulitan memengaruhi daya tahan musuh, jumlah amunisi, dan jumlah objektif. Objektif: ambil item, hancurkan objek, kalahkan musuh, selamatkan sandera. Lebih dari 20 senjata. Tembakan ke kepala damage terbesar. Suara tembakan memancing penjaga, alarm memunculkan musuh baru. Ada peredam dan scope. Split-screen sampai 4 pemain. | Sumber sekunder. Hanya 100.000 dari 196.919 karakter terbaca. Cari sumber primer (Nintendo/Rare/wawancara Martin Hollis) sebelum final. |
| S5 | "Heads up, GoldenEye 007 Is Now Available on Xbox and Nintendo Switch", Man of Many | https://manofmany.com/entertainment/gaming/goldeneye-007-xbox-nintendo-switch-release | 27 Jan 2023 (diperbarui 26 Jun 2025) | Xbox: "full-on remaster", 4K, frame rate lebih halus, split-screen lokal 4 pemain, achievement. Switch: game N64 dibungkus ulang, ditambah online 4 pemain. | Tanggal 27 Jan 2023 sama dengan tanggal terbit artikel dan hasil pencarian beberapa media. Artikel sendiri tidak menulis tanggal rilis eksplisit. |
| S6 | "007 First Light", Wikipedia | https://en.wikipedia.org/wiki/007_First_Light | tanpa tanggal terbit | PS5, Windows, Xbox Series X\|S: 27 Mei 2026. Switch 2: 18 Mar 2027. Developer IO Interactive. Glacier Engine, asap volumetrik buatan sendiri, ray tracing dan global illumination dinamis. Bond umumnya non-lethal kecuali musuh berniat membunuh. Q Watch bisa meretas perangkat. | Sekunder. Hasil pencarian menyebut sumber lain bertentangan soal Switch 2, dan tidak ada konfirmasi resmi IO Interactive yang terbaca. Jangan dipakai sebagai isi slide sebelum dicek ke situs resmi. |
| S7 | "Cairn (video game)", Wikipedia | https://en.wikipedia.org/wiki/Cairn_(video_game) | tanpa tanggal terbit | The Game Bakers (developer + publisher), rilis 29 Jan 2026 untuk PS5 dan Windows, Switch 2 awal 2027. Aava (di sumber lain tertulis Ava) manjat Gunung Kami. Pemain menaruh tiap anggota tubuh di pegangan secara manual. Stamina dan postur penting. Piton = checkpoint, kapur menambah cengkeraman. Ada survival (lapar, haus, suhu). Ulasan memuji art direction. | Sekunder. Ejaan nama karakter beda antar sumber, hindari nama karakter di slide. |

Gagal dibaca, TIDAK jadi fakta: CNN (HTTP 451), WePC (403), GamesRadar+ (isi terpotong), laman resmi/Steam Cairn dan GoldenEye (belum dibuka). Isi artikel Digital Foundry tentang Cairn: tidak ditemukan.

## Jawaban atas pertanyaan owner: teknik render atau style stylize di Cairn?
Dari sumber yang terbaca: bagian yang bisa dijelaskan dengan kuat adalah TEKNIK material yang melayani gameplay (S1, S2). Sisi gaya "mirip komik Bablet" cuma punya dasar kalimat tim di S3, belum ada penjelasan teknik stylize-nya. Jadi sudut yang aman: teknik gameplay-materialnya, gaya komik hanya disebut sebagai latar.

---

## Sudut A. Material batu di Cairn (teknik render)

**Judul kerja:** Dinding yang tahu di mana kamu boleh pasang piton

**Hook cover (7 kata):** Batu di Cairn bukan cuma tampilan

**Janji cover:** kamu bakal tahu apa tugas lain dari material batu di game panjat tebing ini.

**Payoff penutup (berpasangan):** material batunya juga menandai area terlarang piton, dan game memakai kode yang sama untuk menggambar dan untuk mengecek aturan (S1). Hubungan ke brand: satu data bisa dipakai tampilan sekaligus gameplay, ide yang berguna buat game dev pemula.

**Outline (6 slide):**
1. Cover: hook + wordmark late30_studio.
2. Cairn = game panjat tebing, The Game Bakers, rilis 29 Jan 2026 (S7). Piton = pengait yang jadi checkpoint (S7, S1).
3. Ada dinding "No-Piton Surfaces": piton gak boleh dipasang, jadi rute free solo lebih menantang (S1).
4. Pertama, area itu dilukis sebagai mask 2D. Cepat, tapi kurang presisi (S1).
5. Lalu dibuat tekstur 3D saat game jalan. Masalahnya CPU gak bisa membacanya, jadi pakai compute shader yang berbagi kode dengan shader batu (S1). Jelaskan compute shader = program kecil yang jalan di GPU.
6. Penutup: bayar janji + ajakan.

**Ajakan penutup:** "Kalau kamu bikin game panjat sendiri, bagian dinding mana yang kamu tutup buat piton?"

**Caption:** Batu di Cairn ikut menentukan di mana pemain boleh pasang piton. Ini cerita teknisnya, versi singkat. Sumber: Unity Blog, 17 Apr 2026. #gamedev #technicalart #Cairn #shader

**Kenapa cocok:** gamer penasaran kenapa dinding terasa "adil", pemula game dev dapat contoh nyata shader yang bukan cuma soal cantik.

**Usaha produksi:** sedang-tinggi. Perlu diagram dinding dengan zona merah (SVG), alur "mask 2D, lalu 3D, lalu compute shader". Tanpa screenshot game. Risiko: slide 5 padat istilah, jaga maks 25 kata.

**Cek anti-slop:** hook langsung ke isi, tanpa "tau gak sih". Tanpa "terbaik". Tes baca keras: "Batu di Cairn bukan cuma tampilan" wajar diucapkan. Kata "texel", "distance field", "blendmap" jangan masuk slide, cukup "peta area 3D".

**Masih butuh sumber:** gaya stylize Cairn (belum ada teknik), sumber primer ArtStation Beyer, kutipan langsung S1 dicek ulang.

---

## Sudut B. Mekanik khas GoldenEye: tiga kesulitan, tugas bertambah

**Judul kerja:** Level GoldenEye yang sama, tugasnya bertambah

**Hook cover (7 kata):** Kesulitan di GoldenEye bukan cuma musuh

**Janji cover:** kamu tahu apa lagi yang berubah di GoldenEye saat kesulitan dinaikkan.

**Payoff penutup (berpasangan):** selain musuh yang lebih tahan dan amunisi, jumlah objektif misi juga ikut berubah (S4). Hubungan ke brand: satu level bisa dipakai tiga kali kalau kesulitan mengubah tugas, bukan cuma angka, pelajaran ringan buat game dev.

**Outline (6 slide):**
1. Cover: hook + wordmark.
2. GoldenEye 007: Rare, Nintendo 64, 1997 (S4). Tiap level punya tiga kesulitan: Agent, Secret Agent, 00 Agent (S4).
3. Kesulitan memengaruhi tiga hal: daya tahan musuh, amunisi, dan jumlah objektif (S4).
4. Objektif bisa berupa ambil item, hancurkan objek, kalahkan musuh, atau selamatkan sandera (S4).
5. Stealth ikut main: suara tembakan memancing penjaga, alarm memunculkan musuh baru (S4).
6. Penutup: bayar janji + ajakan.

**Ajakan penutup:** "Level favoritmu di game mana yang paling terasa beda saat kesulitannya naik, dan apa yang berubah selain musuh?"

**Caption:** Di GoldenEye, naik kesulitan berarti tugas ikut bertambah. Ini pelajaran desain level yang masih relevan. Sumber: Wikipedia, dibaca 8 Nov 2026. #GoldenEye #gamedesign #leveldesign #gamedev

**Kenapa cocok:** gamer lama dapat nostalgia, pemula game dev dapat satu ide desain konkret. Paling ringan dibaca.

**Usaha produksi:** rendah. Cukup tipografi, tabel tiga kolom (Agent / Secret Agent / 00 Agent), ikon sederhana buatan sendiri. Catatan: S4 tidak merinci objektif apa yang bertambah di tiap tingkat, jadi jangan menulis contoh misi tertentu.

**Cek anti-slop:** hook tanpa pembuka pasaran. Hindari kata "legendaris" dan "terbaik". Risiko: terasa nostalgia, bukan "game terbaru" seperti permintaan owner. Tes baca keras: "Kesulitan di GoldenEye bukan cuma musuh" wajar.

**Masih butuh sumber:** sumber primer GoldenEye (Rare/Nintendo/Martin Hollis), rincian objektif per kesulitan, sisa 96.919 karakter halaman belum terbaca.

---

## Sudut C. Perbandingan ringan: dua cara menaikkan tantangan (GoldenEye vs Cairn)

**Judul kerja:** GoldenEye menambah tugas, Cairn menutup pijakan

**Hook cover (7 kata):** Dua game, dua cara bikin level sulit

**Janji cover:** kamu bakal lihat cara GoldenEye dan Cairn menaikkan tantangan, dan beda cara mainnya.

**Payoff penutup (berpasangan):** GoldenEye menaikkan tantangan lewat tambahan objektif (S4), sedangkan Cairn lewat area dinding yang tidak boleh dipasangi piton (S1). Hubungan ke brand: tantangan bisa dibuat dari aturan misi atau dari material level, dua alat game designer yang berbeda.

**Outline (7 slide):**
1. Cover: hook + wordmark.
2. GoldenEye (Rare, N64, 1997): tiga kesulitan per level (S4).
3. Di GoldenEye, naik kesulitan = musuh lebih tahan, amunisi, dan objektif bertambah (S4).
4. Cairn (The Game Bakers, 29 Jan 2026): pemain menaruh anggota tubuh di pegangan, piton jadi checkpoint (S7).
5. Cairn menaikkan tantangan dengan No-Piton Surfaces: piton gak boleh dipasang, rute free solo lebih sulit (S1).
6. Tampilan batu dan aturan piton memakai data yang sama (S1), jadi aturan terasa dari dindingnya (hindari klaim "adil").
7. Penutup: bayar janji + ajakan.

**Ajakan penutup:** "Kamu lebih suka tantangan yang datang dari tugas bertambah atau dari jalur yang makin sempit?"

**Caption:** GoldenEye dan Cairn sama-sama membuat level makin sulit, tapi lewat jalan yang beda. Kami bandingkan dua cara itu secara singkat. Sumber: Unity Blog, 17 Apr 2026. #gamedesign #gamedev #GoldenEye #Cairn

**Kenapa cocok:** menyentuh dua game yang disebut owner, ada sudut gamer dan sudut game dev, tanpa menjelekkan keduanya.

**Usaha produksi:** sedang. Layout dua kolom (SVG), diagram dinding zona merah dan tabel tiga kesulitan. Tanpa screenshot. 7 slide, risiko terlalu padat.

**Cek anti-slop:** perbandingan harus netral, tidak ada "yang satu lebih bagus". Tes baca keras: "Dua game, dua cara bikin level sulit" wajar. Risiko: slide 6 jadi penjelasan teknis, jaga satu kalimat.

**Masih butuh sumber:** semua catatan sudut A dan B ikut berlaku. Kalimat "sama-sama menaikkan tantangan" adalah tafsir penulis, bukan klaim sumber; kalau owner mau aman, tulis sebagai "dua contoh".

---

## Rekomendasi: Sudut C, cadangan Sudut A

Alasan:
1. Memuat dua game yang disebut owner dalam satu carousel, plus ada sisi teknis (gamer dan game dev).
2. Semua klaim bersumber dari S1 dan S4, tanpa menyentuh klaim style yang belum terbukti.
3. Hook dan penutup berpasangan jelas ("dua cara" dibayar "tambah objektif" dan "area tanpa piton").
Yang paling ringan ("not too heavy, good to know"): Sudut B. Satu game, satu ide, produksi paling mudah. Kelemahannya terasa nostalgia, kurang "game terbaru".
Kalau owner ingin jawaban langsung soal Cairn, pilih A, tapi pertanyaan "stylize" belum bisa dijawab dari sumber.

## Yang masih butuh sumber
- Game yang dimaksud owner (GoldenEye 1997, rilis ulang 2023, atau 007 First Light).
- Sumber primer GoldenEye (Rare/Nintendo/wawancara Martin Hollis); S4 sekunder dan baru separuh terbaca.
- Tanggal rilis ulang GoldenEye 27 Jan 2023 dari artikel resmi (CNN dan WePC gagal dibuka).
- Gaya stylize/painterly Cairn: belum ada penjelasan teknik. Cek postingan ArtStation Beyer, laman resmi The Game Bakers, atau Digital Foundry.
- Kutipan langsung S1 dan konfirmasi ejaan nama karakter Cairn (Aava atau Ava).
- 007 First Light: tanggal Switch 2 dan fitur teknis (belum cek situs IO Interactive).
- Pedoman suara late30_studio (aja/saja, gak/tidak, kamu/lu): konsep ini pakai "kamu" dan "gak" sementara.
- Tidak boleh ditulis: klaim "terbaik/nomor 1", detail bajakan, kritik pada game atau developer, dan nama karakter Cairn sampai ejaannya pasti.
