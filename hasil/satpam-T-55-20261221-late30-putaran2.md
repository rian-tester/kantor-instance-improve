# Satpam T-55-20261221 late30, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-55-20261221-late30-final.json
SHA256: 27a1d0e467799b27fb0d0551d834a57b23b54a4d2bfae900d4d7ae92f31b7e2b
Pembanding putaran 1: hasil/naskah-T-55-20261221-late30-final-putaran1.json, SHA256 eca3109ad3b48d853c98054881760edd8a2903f34845d8ff946231e80f8a1330 (cocok dengan lembar putaran 1)
Lembar sumber: hasil/sumber-T-55-20261221-late30.md
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-54-penulis.md, hasil/brief-T-55-penggantian.md (yang terakhir menang).

## Putusan: BELUM LOLOS (ringan, 2 kalimat)
Bahasa bersih (cek-bahasa 0 temuan), semua sumber dibuka ulang dan cocok, G4 sudah pindah sudut dan "crafting" sudah dijelasin di slide. Yang masih nahan cuma dua kalimat:
1. Penutup G1 "Nanti pas main, coba jalan ke gunung paling jauh. Makin dekat, gak?" menghidupkan lagi sudut 10/12 G1 ("Pernah lihat pohon jauh berubah bentuk pas kamu mendekat?"). Judulnya udah beda, tapi penutupnya balik ke gerak "dekati benda jauh, lihat apa yang terjadi". Ini catatan saya sendiri di putaran 1 yang ternyata kurang teliti.
2. G2 "cuma bisa nampilin 25 warna ..., padahal pilihan warnanya puluhan" kontrasnya patah pas dibaca keras: 25 itu sendiri udah puluhan.
Kurang dari setengah kalimat yang kena. Cukup ditambal pakai kalimat pengganti di bawah, gak perlu ditulis ulang.

## Alat
- cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261221-late30-final.json` hasilnya `[]` (0 temuan).
- cek-naskah: belum bisa jalan karena index.html belum ada. Struktur dicek manual (cek 2). Setelah desain jadi, cek-naskah wajib dijalankan.
- Versi uji berisi semua kalimat pengganti di bawah (wajib + saran): /tmp/claude-1001/-home-kantor-kantor/240637ea-4a17-58ac-9ce2-5c4bc2e51267/scratchpad/uji-T-55-20261221-late30-p2.json. Hasil cek-bahasa versi uji: `[]` (0 temuan). Berkas final tetap wajib dicek lagi setelah ditempel.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur | Ya (manual) | Keempat `teks[0]` = "late30_studio". Label terakhir sama persis dengan `sumber`: G1 "Sumber: Unity Manual dan Wikipedia, Skybox", G2 "Sumber: Wikipedia, Console palettes", G3 "Sumber: Unity Scripting API, ObjectPool". G4 `sumber` "" tanpa label. Caption 4 baris urut, masing-masing 3 kalimat + 5 hashtag. Tipe definisi/tips/analogi/kesalahan sesuai tema 21/12. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Langit di game itu ternyata kubus?" (6), G2 "Warna game kamu rame, tapi gak nyatu?" (7), G3 "Tiap peluru ditembak, game bikin objek baru?" (7), G4 "Toko udah jadi, musuhnya belum bisa dilawan?" (7). Semua pertanyaan/masalah. Orang asing berhenti scroll: G1 ya (kejutan "kubus"), G4 ya (situasi yang dikenal pemula). |
| 4 | Penutup spesifik dan melunasi judul | Ya, ada catatan | G1 dijawab "Biasanya iya, namanya skybox"; penutup spesifik tapi sudutnya kembar 10/12 (lihat cek 9). G2 penutup nyambung. G3 tetap. G4 "Coba urutin fitur game kamu. Mana yang harus bisa dimainin paling dulu?" melunasi judul "Toko udah jadi, musuhnya belum bisa dilawan?". |
| 5 | Sumber dibuka sendiri dan mendukung | Ya | S1 sampai S6 dibuka ulang dengan WebFetch 1/12/2026, semua terbuka, kutipan ketemu. Lihat bagian Sumber. |
| 6 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti | Ya | G4 tanpa angka. "Belanja baru kerasa gunanya kalau ada yang mau dihadapi" itu pendapat desain, ditulis sebagai pendapat, bukan fakta bersumber. |
| 7 | Tanpa harga/promo/klaim produk/"terbaik"/bajakan; register | Ya | Gak ada harga/promo. Register kamu/gak/aja/udah/dimainin/urutin konsisten. Gak ada saja/tidak/sudah/Anda/lu. "yaitu" di caption 4 putaran 1 sudah hilang. |
| 8 | Butir checklist kalimat utuh | Gak berlaku | Hari ini gak ada checklist/pertanyaan pilihan. |
| 9 | Gak mengulang sudut hari lain | **Tidak (G1 penutup)** | Judul G1 sudah lepas dari 10/12, tapi penutup "coba jalan ke gunung paling jauh. Makin dekat, gak?" sekerangka dengan 10/12 G1 "Pernah lihat pohon jauh berubah bentuk pas kamu mendekat?". G4 sudah gak kembar 11/12 G1 dari segi isi dan pesan (urutan fitur, bukan "inti seru dulu") dan gak kembar 8/12 G3 (urutin vs coret). Sisa kemiripan ringan ada di Catatan. |
| 10 | Isi 1–2 kalimat, isi+penutup sekitar 20–30 kata | Ya, ada catatan | G1 17+12 = 29. G2 14+16+12 = 42 (lewat jauh). G3 14+11+11 = 36 (tetap). G4 10+11+12 = 33. |
| 11 | Istilah asing dijelaskan | Ya | G1 "skybox: kubus pembungkus level ...". G2 "palet, alias daftar warna". G3 "pool, alias tumpukan objek siap pakai". G4 "crafting (bikin barang dari bahan)" sekarang ada di slide. |
| 12 | Label sumber satu baris, sekitar 45 karakter | Ya | 42 / 35 / 39 karakter. Label G1 masih sesuai: slide sekarang bertumpu pada S1 ("a cube with a different texture on each face", "places your Scene inside the skybox cube") dan S2 ("distant mountains, distant buildings ... projected onto the cube's faces", "Traditionally"). Dua-duanya masih kepakai, jadi "Unity Manual dan Wikipedia" tetap benar walau kalimat "Unity menggambar skybox paling dulu" pindah ke caption. |
| 13 | Tes baca keras | **Tidak (G2), ada catatan G4** | G2 "Konsol NES dulu cuma bisa nampilin 25 warna sekaligus di satu layar, padahal pilihan warnanya puluhan." Dibacain ke teman, reaksinya "lho, 25 kan juga puluhan?". Caption 4 "Jadi aksi yang paling sering dilakuin pemain enaknya bisa dimainin duluan. Kalau fitur game kamu diurutin, mana yang harus jadi paling dulu?" Kata "jadi" muncul dua kali di dua kalimat berturut (plus "Toko udah jadi" di judul), dan "duluan" lalu "paling dulu" nempel. Kedengaran muter. Sisanya kedengaran kayak ngobrol. |
| 14 | Klaim di slide bersumber sesuai kutipan | Ya | G1 "Biasanya iya" cocok dengan S2 "Traditionally, these are simple cubes ...". "Sering kali" sudah dibuang. G2 25 warna cocok S3 "a total of 25 on-screen colors"; "puluhan" benar (S3: 54 warna, dilaporkan 52 sampai 55), cuma logikanya lemah (cek 13). Penutup G1 berupa ajakan/pertanyaan, bukan klaim, jadi gak melanggar "biasanya". Tapi pertanyaannya mengarahkan ke jawaban "gak makin dekat", padahal S2 sendiri mencatat sejak akhir 1990-an ada desainer yang menaruh "small amounts of 3D geometry" di skybox, dan banyak game open world gunungnya bisa didatangi. Ini alasan tambahan buat ganti penutup. |

## Dua perbaikan wajib yang diminta Sari

**G1 baru**
- Judul "Langit di game itu ternyata kubus?": Ya, lepas dari kerangka "[benda] di kejauhan" 10/12.
- Isi "Biasanya iya, namanya skybox: ...": Ya, jujur terhadap S2 "Traditionally".
- Kalimat Unity dipindah ke caption: Ya. Caption 1 kalimat 2 "Di Unity, skybox digambar paling dulu, jadi selalu tampil paling belakang." cocok S1 "Unity renders the skybox first, so the sky always renders at the back."
- Penutup jujur terhadap "biasanya": Setengah. Bentuknya pertanyaan, jadi bukan klaim palsu, tapi mengarahkan jawaban dan kembar 10/12. Wajib ganti.
- Label sumber masih sesuai S1: Ya (cek 12).
- Tidak kembar 10/12 G1: judul ya, penutup tidak.

**G4 baru**
- Judul "Toko udah jadi, musuhnya belum bisa dilawan?": Ya, 7 kata, tanpa "tapi".
- "crafting" dijelaskan di slide: Ya, "(bikin barang dari bahan)".
- "jadi" berulang saat dibaca keras: di slide cuma sekali (judul), aman. Di caption 4 iya (cek 13), saran ganti.
- Tidak kembar 11/12 G1: isi dan pesan ya. Kerangka judul masih agak mirip ("Level udah banyak, tapi lompatannya masih gak enak?" vs "Toko udah jadi, musuhnya belum bisa dilawan?", sama-sama "X udah ..., Y masih/belum ...?"). Ini kalimat usulan saya di putaran 1. Gak menahan, tapi ada pilihan judul yang lebih lepas (Catatan 2).
- Caption 4 kalimat 2 "aksi yang paling sering dilakuin pemain enaknya bisa dimainin duluan" masih membawa pesan 11/12 ("bikin satu mekanik sampai seru dulu"). Saran ganti, sekalian membuang "jadi" ganda.
- Tidak kembar 8/12 G3: Ya ("urutin" vs "coret").

**G2 yang diubah**
- "padahal pilihan warnanya puluhan" dengan S3 54 warna: angka didukung (S3 "The 54-colors ...", "reported to have 52 to 55 colors"), tapi kontrasnya patah. Wajib ganti ke "lebih dari 50" (semua angka 52 sampai 55 memenuhi).
- Penutup G2 vs caption 2: hampir sama persis ("Kalau cuma boleh delapan warna, mana yang kamu kasih ke karakter utama?" vs "Kalau cuma boleh pakai delapan warna, warna mana yang kamu kasih ke karakter utama?"). Caption mengulang slide, gak nambah apa-apa. Saran ganti pertanyaan caption.
- Panjang 42 kata (hitungan saya; Sari 41): lewat jauh dari 20–30. Saran pangkas di bawah (jadi 34). "Delapan warna" pindah ke penutup sebagai tantangan, jadi soal logika 25 vs 8 dari putaran 1 sekalian beres.

**G3**: tidak berubah, teks slide dan caption 3 sama persis dengan putaran 1 (dibandingkan langsung dengan berkas pembanding). Sumber S4 sampai S6 tetap cocok.

## Sumber (dibuka ulang dengan WebFetch, 1/12/2026)
- **S1** https://docs.unity.com/en-us/engine/6000.6/manual/creating-environments/sky/sky: terbuka. "A skybox is a cube with a different texture on each face." / "When you use a skybox to render a sky, Unity essentially places your Scene inside the skybox cube." / "Unity renders the skybox first, so the sky always renders at the back." Mendukung isi G1 dan caption 1.
- **S2** https://en.wikipedia.org/wiki/Skybox_(video_games): terbuka. "A skybox is a method of creating backgrounds to make a video game level appear larger than it really is." / "The sky, distant mountains, distant buildings, and other unreachable objects are projected onto the cube's faces." / "Traditionally, these are simple cubes with up to six different textures placed on the faces." Juga: sejak akhir 1990-an sebagian desainer "built small amounts of 3D geometry to appear in the skybox". Mendukung "Biasanya iya" dan caption 1 kalimat 1.
- **S3** https://en.wikipedia.org/wiki/List_of_video_game_console_palettes (NES): terbuka. "The 54-colors can be created based on four luma values" / "so sometimes the palette has been reported to have 52 to 55 colors." / "one common backdrop color and four subpalettes of three colors" / sprite punya empat subpalet 3 warna dengan warna 0 transparan / "or a total of 25 on-screen colors." Mendukung 25 dan "lebih dari 50".
- **S4** https://docs.unity.com/en-us/engine/current/script-reference/unityengine/pool/objectpool1: terbuka. "A stack-based pool of object instances of type T ..." / "Use this class to create a pool of object instances that can be reused to reduce the overhead of instantiating and destroying objects frequently." / Get dan Release sesuai caption 3.
- **S5** https://en.wikipedia.org/wiki/Object_pool_pattern: terbuka. "uses a set of initialized objects kept ready to use" / "returns the object to the pool rather than destroying it". Cocok.
- **S6** https://gameprogrammingpatterns.com/object-pool.html: terbuka. "Improve performance and memory use by reusing objects from a fixed pool instead of allocating and freeing them individually." Contohnya partikel, bukan peluru, sesuai catatan Penulis.

## Perbaikan WAJIB (kalimat siap pakai, sudah 0 temuan di versi uji)
1. **G1 penutup (cek 9, 14).** Ganti
   "Nanti pas main, coba jalan ke gunung paling jauh. Makin dekat, gak?"
   jadi
   "Pas main nanti, coba lihat langitnya. Kebayang kamu lagi di dalam kubus?"
   (12 kata, total G1 29. Ajakan membayangkan, bukan klaim. Nyambung ke S1 "places your Scene inside the skybox cube".) Caption 1 tetap, karena pertanyaan gunung di caption sekarang beda dari penutup slide.
2. **G2 isi kedua (cek 13).** Ganti
   "Konsol NES dulu cuma bisa nampilin 25 warna sekaligus di satu layar, padahal pilihan warnanya puluhan."
   jadi
   "Konsol NES dulu cuma bisa nampilin 25 warna di satu layar, padahal pilihannya lebih dari 50."
   (S3: 25 on-screen; 54, dilaporkan 52 sampai 55. Label sumber tetap.)

## Saran (gak menahan, tapi dianjurkan, sudah ikut diuji)
1. **G2 pangkas jadi 34 kata dan pisahkan dari caption.**
   - Isi 1: "Coba batasi palet, alias daftar warna yang boleh dipakai."
   - Isi 2: kalimat wajib 2 di atas.
   - Penutup: "Kalau cuma delapan warna, mana yang buat karakter utama?"
   - Caption 2 kalimat terakhir: "Kalau palet kamu cuma delapan warna, berapa yang kamu sisain buat latar?"
2. **G4 judul lebih lepas dari 11/12:** "Bikin toko dulu, musuhnya nyusul?" (5 kata, langsung ke sudut urutan, kata "jadi" hilang dari slide). Isi dan penutup G4 tetap. Jangan pakai "belakangan" karena 24/12 bertema "Kasar dulu, poles belakangan".
3. **Caption 4 kalimat 2 dan 3:** ganti
   "Jadi aksi yang paling sering dilakuin pemain enaknya bisa dimainin duluan. Kalau fitur game kamu diurutin, mana yang harus jadi paling dulu?"
   jadi
   "Makanya, musuh atau rintangannya enaknya dibikin lebih awal. Kalau fitur game kamu diurutin, mana yang kamu kerjain pertama?"
   (buang "jadi" ganda, "duluan/paling dulu", dan gaung 11/12.)

## Catatan
1. G1 judul vs 18/12 G1 "Bukit di game dibentuk satu per satu?": pembukanya mirip ("[alam] di game ...?"), slot sama (DEFINISI pagi), topiknya beda (skybox vs Perlin noise). Gak menahan. Desainer bikin komposisi beda: G1 pakai kubus terbuka/jaring kubus yang membungkus level, jangan lanskap bukit, jangan objek jauh/dekat ala 10/12.
2. 13/12 G3 "Kubusmu gak jatuh waktu di-Play?" juga punya kata "kubus", tapi topik dan kerangkanya beda. Aman.
3. G3 tetap 36 kata (sedikit lewat), sudah dicatat putaran 1, gak menahan.
4. Desainer: G2 kalau angka 25 dan 50 tampil, angka 25 menempel di layar/bilah warna yang tampil sekaligus, angka 50 di bilah palet penuh. Jangan dua angka melayang tanpa jangkar.
5. Putaran 3 (terakhir, batas owner): Penulis tempel kalimat wajib persis, jalankan cek-bahasa di berkas final, catat SHA256 baru. Satpam cuma cek kalimat yang berubah. Kalau Desainer mengubah kalimat, Satpam wajib cek ulang sebelum render.
