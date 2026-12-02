# Satpam T-55-20261221 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-55-20261221-late30-final.json
SHA256: eca3109ad3b48d853c98054881760edd8a2903f34845d8ff946231e80f8a1330
Salinan pembanding (isi sama persis, SHA256 sama): hasil/naskah-T-55-20261221-late30-final-putaran1.json
Lembar sumber: hasil/sumber-T-55-20261221-late30.md
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-54-penulis.md, hasil/brief-T-55-penggantian.md (yang terakhir menang kalau bentrok).
Tema 21/12 (batch3): DEFINISI skybox / TIPS palet terbatas / ANALOGI object pooling cuci piring / KESALAHAN fitur kebanyakan sebelum intinya seru.

## Putusan: BELUM LOLOS
Bahasa bersih (cek-bahasa 0 temuan) dan semua sumber terbuka serta cocok. Yang nahan: G4 mengulang sudut dan kerangka 11/12 G1 (plus 8/12 G3), dan judul G1 sekerangka dengan 10/12 G1. Ada juga dua perbaikan kecil di G1 dan G4 (klaim "sering kali" dan "crafting" yang belum dijelasin di slide). Kurang dari setengah kalimat yang kena, jadi cukup ditambal, gak perlu ditulis ulang dari awal.

## Alat
- cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261221-late30-final.json` hasilnya `[]` (0 temuan).
- cek-naskah: belum bisa jalan karena butuh index.html dari Desainer. Struktur dicek manual (cek 2). Setelah desain jadi, cek-naskah wajib dijalankan dengan index.html dan qc.json.
- Kalimat pengganti di bawah sudah diuji dalam naskah uji di scratchpad. Hasil cek-bahasa versi uji: `[]` (0 temuan). Kalau Penulis memakai kalimat pengganti persis, cek-bahasa tetap wajib dijalankan lagi di berkas final.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur | Ya (manual) | Keempat `teks[0]` = "late30_studio". Label terakhir sama persis dengan `sumber`: G1 "Sumber: Unity Manual dan Wikipedia, Skybox" (42 karakter), G2 "Sumber: Wikipedia, Console palettes" (35), G3 "Sumber: Unity Scripting API, ObjectPool" (39). G4 `sumber` "" dan tanpa label. Caption 4 baris, urut gambar, masing-masing 3 kalimat + 5 hashtag. Tipe definisi/tips/analogi/kesalahan sesuai tema 21/12. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Gunung di kejauhan itu bisa didaki, gak?" (7), G2 "Warna game kamu rame, tapi gak nyatu?" (7), G3 "Tiap peluru ditembak, game bikin objek baru?" (7), G4 "Udah ada toko dan crafting, tapi mainnya ngebosenin?" (8). Semua berbentuk masalah/pertanyaan. |
| 4 | Penutup spesifik | Ya, ada catatan | G1 "Gunung mana di game favoritmu yang ternyata cuma gambar?" (pola "sebut judul game", lihat Kemiripan), G2 "Delapan warna, mana yang kamu kasih ke karakter utama?", G3 "Objek apa di game kamu yang paling sering muncul dan hilang?", G4 "Coba matiin dulu fitur tambahannya, terus main sebentar. Masih pengin lanjut?". |
| 5 | Sumber dibuka sendiri dan mendukung | Ya | S1 sampai S6 dibuka ulang dengan WebFetch 1/12/2026, semua terbuka dan kutipannya ketemu. Lihat bagian Sumber. |
| 6 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti | Ya | G4 "Bisa jadi intinya belum seru." sudah dilemahkan, gak ada angka. Definisi "Inti game itu aksi yang paling sering diulang pemain" berupa pembingkaian desain, bukan fakta yang diklaim dari sumber, masih bisa diterima. |
| 7 | Tanpa harga/promo/klaim produk/"terbaik"/bajakan; register | Ya | Gak ada harga atau promo. Register kamu/gak/aja/abis/kelar konsisten. Gak ada saja/tidak/sudah/Anda/lu. "yaitu" di caption 4 agak resmi tapi gak menyalahi. |
| 8 | Butir checklist kalimat utuh | Gak berlaku | Hari ini gak ada checklist atau pertanyaan pilihan. |
| 9 | Gak mengulang sudut hari lain | **Tidak** | G4 kembar dengan 11/12 G1 dan bersinggungan dengan 8/12 G3. Judul G1 sekerangka dengan 10/12 G1. Lihat Kemiripan. |
| 10 | Isi 1–2 kalimat, isi+penutup sekitar 20–30 kata | Ya, ada catatan | G1: 2 kalimat isi, 17+10+9 = 36 kata (agak lewat). G2: 13+12+9 = 34. G3: 14+11+11 = 36. G4: 2 kalimat isi, 19+11 = 30. |
| 11 | Istilah asing dijelaskan | **Tidak (G4)** | G1 "skybox: kubus pembungkus level", "tekstur, alias gambar". G2 "palet, alias daftar warna". G3 "pool, alias tumpukan objek siap pakai". G4: "crafting" di judul gak dijelasin di slide. Penjelasannya ("alias bikin barang dari bahan") cuma ada di caption 4. Gambar harus bisa dimengerti sendirian. |
| 12 | Label sumber satu baris, sekitar 45 karakter | Ya | 42 / 35 / 39 karakter. |
| 13 | Tes baca keras | Ya, ada catatan | Mayoritas kedengaran kayak ngobrol. Yang janggal: caption 4 "game kamu masih pengin dimainin?" (yang pengin itu pemainnya, bukan game-nya). G2 penutup "Delapan warna, mana yang kamu kasih ke karakter utama?" agak dipotong. Versi caption ("Kalau cuma boleh pakai delapan warna, ...") lebih enak. |
| 14 | Klaim di slide bersumber sesuai kutipan | Tidak (kecil, G1) | G1 "Sering kali itu cuma gambar di skybox" adalah klaim seberapa sering, dan itu gak ada di sumber. Sumber cuma bilang gunung jauh diproyeksikan ke sisi kubus ("The sky, distant mountains, distant buildings ... are projected onto the cube's faces") dan "Traditionally, these are simple cubes". Lembar sumber Penulis sendiri mencatat ada game yang gunungnya model 3D. |

## Kemiripan (hasil/eksperimen-jam-posting-tabel.md, naskah late30 T-54, naskah T-55 late30 17–20/12, tema batch3 22–31/12)

**G4 kembar dengan 11/12 G1 (wajib diganti sudutnya).**
- 11/12 G1: "Level udah banyak, tapi lompatannya masih gak enak?" / "Mekanik itu aksi utama pemain, misalnya lompat atau nembak. Bikin satu mekanik sampai seru dimainkan dulu, baru tambah level dan konten."
- 21/12 G4: "Udah ada toko dan crafting, tapi mainnya ngebosenin?" / "Inti game itu aksi yang paling sering diulang pemain, misalnya nembak atau menghindar." / "Coba matiin dulu fitur tambahannya ..."
- Kerangka judul sama ("[udah ada banyak X], tapi [inti] gak enak?"), definisinya sama ("aksi utama pemain, misalnya ... nembak"), pesannya juga sama (inti seru dulu, tambahan belakangan).
- Ada juga 8/12 G3 feature creep ("Fitur mana yang rela kamu coret dari game pertamamu?"), yang sudutnya sama dengan "matiin dulu fitur tambahannya".
- Gaung "mulai kecil" yang sudah muncul di 4, 8, 10, 11, 18, dan 20/12 jadi makin tebal.

**Judul G1 sekerangka dengan 10/12 G1.**
- 10/12 G1 (definisi LOD): "Gedung di kejauhan perlu detail penuh?" dan penutupnya "Pernah lihat pohon jauh berubah bentuk pas kamu mendekat?"
- 21/12 G1: "Gunung di kejauhan itu bisa didaki, gak?"
- Pembukanya sama ("[benda] di kejauhan"), tipenya sama (DEFINISI pagi), sudutnya juga sama ("benda jauh di game itu ternyata disederhanakan"). Materinya beda (LOD vs skybox), tapi orang yang ngikutin akun ini bakal ngerasa deja vu.

**Pola lain yang diminta dicek.**
- "X, kok Y?": gak ada di 21/12. Aman.
- "X, tapi Y?": dipakai dua kali hari ini (G2 dan G4). Pola ini juga ada di 11/12 G1, 11/12 G2, dan 20/12 G1. Kalau G4 diganti, G2 tinggal sendiri dan itu masih wajar.
- Penutup "sebut judul": G1 "Gunung mana di game favoritmu yang ternyata cuma gambar?" ngajak nyebut game. Ini kerabat 4/12 G3 "Sebut judul game-nya", 17/12 G4 "Tulis judul game-nya", dan 10/12 G1 ("Pernah lihat pohon jauh ..."). Karena judul G1 sudah diganti, penutupnya sekalian diganti (wajib 2).
- Tombol/onboarding (7/12, 18/12 G3, 19/12 G2): gak ada. Aman.
- Mitos "Harus X buat bikin game": gak ada (hari ini tanpa mitos). Aman.
- G2 palet vs 20/12 G2 pixel art (filter Point): sama-sama soal pixel art, tapi sudutnya beda (jumlah warna vs ketajaman). Aman.
- G3 analogi cuci piring vs 19/12 G1 analogi lampu lalu lintas: topiknya beda. Desainer wajib bikin komposisi analogi yang beda.
- Batch3 ke depan: 24/12 "Kasar dulu, poles belakangan" dan 29/12 "Coba bikin game satu tombol" itu kerabat "mulai kecil/inti dulu". 26/12 "rendering pipeline" jangan pakai skybox atau urutan gambar langit sebagai contoh. 24/12 "Pixel art itu gampang" jangan pakai sudut palet. Lihat catatan untuk Sari.

## Sumber (dibuka ulang dengan WebFetch, 1/12/2026)

**S1 https://docs.unity.com/en-us/engine/6000.6/manual/creating-environments/sky/sky**: terbuka, bagian "Skyboxes".
- "A skybox is a cube with a different texture on each face."
- "When you use a skybox to render a sky, Unity essentially places your Scene inside the skybox cube."
- "Unity renders the skybox first, so the sky always renders at the back."
- Ini mendukung G1 "kubus pembungkus level yang tiap sisinya ditempeli tekstur" dan "Unity menggambar skybox paling dulu, jadi selalu tampil paling belakang". Cocok.

**S2 https://en.wikipedia.org/wiki/Skybox_(video_games)**: terbuka.
- "A skybox is a method of creating backgrounds to make a video game level appear larger than it really is."
- "The sky, distant mountains, distant buildings, and other unreachable objects are projected onto the cube's faces"
- "Traditionally, these are simple cubes with up to six different textures placed on the faces." Kutipan Penulis "simple cubes with up to six different textures" itu potongan dari kalimat ini.
- Ini mendukung caption 1 ("level kelihatan lebih luas dari aslinya", "gunung, atau gedung yang jauh"). Kata "Sering kali" di G1 gak didukung (cek 14). Kata "Traditionally" mendukung "biasanya".

**S3 https://en.wikipedia.org/wiki/List_of_video_game_console_palettes (NES)**: terbuka.
- "one common backdrop color and four subpalettes of three colors"
- "Sprites have an additional set of four 3-color subpalettes (with color 0 being transparent in each)"
- "every 8×8 or 8×16 pixels can have their own subpalette, allowing for a total of 12 different colors"
- "or a total of 25 on-screen colors."
- Palet induk: "The 54-colors can be created based on four luma values".
- Ini mendukung G2 "cuma bisa nampilin 25 warna sekaligus di satu layar" dan caption 2 "satu layar maksimal 25 warna". Caption 2 "tiap sprite cuma kebagian tiga warna plus satu warna transparan" adalah penyederhanaan dari subpalet per 8×8/8×16 piksel. Batasnya sudah dicatat Penulis dan masih jujur. "Delapan warna" itu contoh dari kita, dan naskah gak mengklaimnya dari sumber.

**S4 https://docs.unity.com/en-us/engine/current/script-reference/unityengine/pool/objectpool1**: terbuka.
- "A stack-based pool of object instances of type T"
- "Use this class to create a pool of object instances that can be reused to reduce the overhead of instantiating and destroying objects frequently."
- "Use ObjectPool<T>.Get to get an instance from the pool." / "Use ObjectPool<T>.Release to return an instance back to the pool."
- Ini mendukung G3 dan caption 3. "Tumpukan" juga pas dengan "stack-based". Catatan kecil: halaman juga bilang objek dihancurkan kalau pool sudah penuh. Naskah gak mengklaim objek "gak pernah" dihapus. "gak dibuang" itu ada di analogi piring, jadi masih wajar.

**S5 https://en.wikipedia.org/wiki/Object_pool_pattern**: terbuka. Ketemu "uses a set of initialized objects kept ready to use" dan "When the client has finished, it returns the object to the pool rather than destroying it." Cocok.

**S6 https://gameprogrammingpatterns.com/object-pool.html**: terbuka. Ketemu "Improve performance and memory use by reusing objects from a fixed pool instead of allocating and freeing them individually." Contoh di halamannya partikel efek mantra, bukan peluru, sesuai catatan Penulis. Contoh peluru itu buatan kita, dan naskah gak mengklaimnya dari sumber.

## Perbaikan WAJIB

1. **G4 ganti sudut (cek 9) dan jelasin "crafting" di slide (cek 11).** Sudutnya jangan "inti seru dulu, matiin tambahan". Pakai sudut **urutan ngerjain**: fitur pendukung dibikin duluan padahal yang mau dihadapi pemain belum ada. Tema batch3 ("Fitur kebanyakan sebelum intinya seru") tetap terpenuhi. Kalimat pengganti siap pakai (sudah lolos cek-bahasa di versi uji):
   - Judul: "Toko udah jadi, musuhnya belum bisa dilawan?" (7 kata, tanpa pola "tapi")
   - Isi: "Toko dan crafting (bikin barang dari bahan) itu fitur pendukung. Belanja baru kerasa gunanya kalau ada yang mau dihadapi, misalnya musuh."
   - Penutup: "Coba urutin fitur game kamu. Mana yang harus bisa dimainin paling dulu?"
   - Caption 4: "Toko dan crafting, alias bikin barang dari bahan, baru kerasa gunanya kalau pemain punya alasan buat belanja, misalnya musuh yang susah dikalahin. Jadi aksi yang paling sering dilakuin pemain enaknya bisa dimainin duluan. Kalau fitur game kamu diurutin, mana yang harus jadi paling dulu? #GameDesign #GameDev #IndieGameDev #PemulaGameDev #late30studio" (sekalian membuang "game kamu masih pengin dimainin?")
   - Tetap tanpa sumber, tanpa angka, dan tanpa klaim pasti.
2. **G1 ganti kerangka judul (cek 9), lemahkan "Sering kali" (cek 14), dan ganti penutup "sebut game".** Kalimat pengganti siap pakai (sudah lolos cek-bahasa di versi uji):
   - Judul: "Langit di game itu ternyata kubus?" (6 kata)
   - Isi: "Biasanya iya, namanya skybox: kubus pembungkus level yang tiap sisinya ditempeli gambar langit, gunung, atau gedung jauh." (didukung S1 "a cube with a different texture on each face", S2 "Traditionally, these are simple cubes" dan "distant mountains, distant buildings ... projected onto the cube's faces")
   - Kalimat kedua tetap: "Unity menggambar skybox paling dulu, jadi selalu tampil paling belakang."
   - Penutup: "Nanti pas main, coba jalan ke gunung paling jauh. Makin dekat, gak?" (ajakan mengamati, bukan klaim)
   - Caption 1, kalimat terakhir: "Kamu pernah jalan ke gunung paling jauh di game, terus gak nyampe-nyampe?"
   - Label sumber tetap.

## Catatan (gak menahan lolos)
1. **G2 logika 25 vs 8.** Saran "delapan warna aja" ditaruh tepat sebelum "NES cuma bisa 25 warna". Pembaca bisa mikir "lho, kok kita disuruh lebih sedikit dari NES?". Supaya fakta NES kebaca sebagai bukti bahwa membatasi warna itu wajar, boleh diganti jadi: "Konsol NES dulu cuma bisa nampilin 25 warna sekaligus di satu layar, padahal pilihan warnanya puluhan." (S3: "The 54-colors", "a total of 25 on-screen colors"). Penutup G2 juga boleh pakai versi caption: "Kalau cuma boleh delapan warna, mana yang kamu kasih ke karakter utama?". Dua kalimat ini sudah ikut diuji, dan cek-bahasa 0 temuan.
2. **Panjang.** G1 dan G3 masing-masing 36 kata, lewat dari patokan 20–30. Setelah perbaikan wajib 2, G1 jadi 18+10+12 = 40 kata. Kalau Desainer kesempitan, kalimat "Unity menggambar skybox paling dulu ..." boleh pindah ke caption, dan label sumber tetap karena S2 masih menopang slide.
3. **Untuk Sari (tema ke depan):**
   - 24/12 "Kasar dulu, poles belakangan" dan 29/12 "Coba bikin game satu tombol" itu kerabat "mulai kecil/inti dulu", yang sudah muncul di 4, 8, 10, 11, 18, 20, dan 21/12. Kalau G4 pakai sudut "urutan fitur", 24/12 jangan pakai sudut urutan juga. Sebaiknya 24/12 atau 29/12 ditinjau ulang temanya.
   - 26/12 rendering pipeline jangan pakai contoh urutan gambar langit.
   - 24/12 mitos pixel art jangan pakai sudut palet.
4. **Desainer:**
   - G1 jangan meniru komposisi 10/12 (objek jauh/dekat). Pakai bentuk kubus terbuka atau jaring kubus yang membungkus level.
   - G3 analogi harus beda komposisi dari 19/12 (lampu lalu lintas).
   - G2 boleh pakai bilah palet. Kalau angka 25 ditampilkan, angkanya menempel di layar NES/bilah warna yang dimaksud.
5. Kalau Desainer mengubah kalimat, Satpam wajib cek ulang versi baru sebelum render atau penilaian. Putaran berikutnya: jalankan cek-bahasa lagi pada berkas final dan catat SHA256 barunya.
