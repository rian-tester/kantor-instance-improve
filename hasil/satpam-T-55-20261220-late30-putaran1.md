# Satpam T-55-20261220 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-55-20261220-late30-final.json
SHA256: c8d333beaaf1bfe6afef249575e73e491a063afc94929fad2d41f3304526f481
Lembar sumber: hasil/sumber-T-55-20261220-late30.md
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-54-penulis.md, hasil/brief-T-55-penggantian.md (yang terakhir menang kalau bentrok).

## Putusan: BELUM LOLOS
Semua sumber kebukti dan cek-bahasa bersih. Yang menahan ada empat:
- G4 menulis "Git" di bawah label Unity Manual, padahal Unity cuma bilang "version control". Istilah "Git" juga gak dijelaskan.
- G4 punya butir saran pribadi (texture/model/audio) di checklist berlabel sumber.
- G3 isinya 3 kalimat dan 36 kata (aturan: 1–2 kalimat, sekitar 20–30 kata).
- Kerangka kalimat G1 sama dengan 11/12 G1.

## Alat
- cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261220-late30-final.json` hasilnya `[]` (0 temuan).
- cek-naskah: `python3 alat/cek-naskah.py hasil/naskah-T-55-20261220-late30-final.json` keluar exit 2 ("Pakai: python3 alat/cek-naskah.py <final.json> <index.html> [qc.json]"). Alat ini butuh index.html dari Desainer, jadi belum bisa jalan di tahap naskah. Struktur dicek manual (cek 2). cek-naskah wajib dijalankan setelah desain ada.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur | Ya (manual) | Keempat `teks[0]` = "late30_studio". Label terakhir sama persis dengan field `sumber`: G2 "Sumber: Wikipedia Image scaling, Unity Docs", G3 "Sumber: Godot Docs, Learn to code with GDScript", G4 "Sumber: Unity Manual, Project directories". G1 `sumber` "" dan tanpa label. Caption 4 baris, urutannya sama dengan gambar. Tipe tips/fakta/mitos/checklist cocok dengan tema 20/12 di batch3. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Pengin bikin dunia luas, tapi baru mulai?" (7 kata), G2 "Pixel art kamu buram pas diperbesar?" (6), G3 "“Harus lulusan IT buat bikin game”" (6), G4 "Aset game masih nyebar di folder Downloads?" (7). Semuanya berbentuk masalah atau kejadian. |
| 4 | Penutup spesifik | Ya | G1 "Ruangan pertama di game kamu bakal kayak apa?", G2 "Di Unity, coba set Filter Mode sprite (gambar 2D) kamu ke Point." (langkah nyata), G3 "Kamu mau coba latihan pertamanya hari ini?", G4 "Folder mana yang paling berantakan minggu ini?". |
| 5 | Sumber dibuka sendiri dan mendukung | Ya untuk klaim Unity/Godot/Wikipedia; **Tidak untuk "Git" (G4)** | Kelima URL dibuka ulang dengan WebFetch 1/12/2026, lihat bagian Sumber. Minimal satu gambar bersumber: terpenuhi (G2, G3, G4). |
| 6 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti | Ya | G1 isinya saran. "udah cukup buat ngetes apakah game kamu seru" (caption 1) itu pendapat, bukan klaim. |
| 7 | Tanpa harga/promo/klaim produk/"terbaik"/bajakan; register | Ya | Gak ada harga, promo, atau game bajakan. Bentuk yang dipakai: kamu, gak, udah, nyaranin, dimainin. Gak ada saja/tidak/sudah/Anda/lu. Satu kata baku: "apakah" (caption 1), lihat catatan 3. |
| 8 | Butir checklist kalimat utuh | Ya | Keempat butir G4 berupa pertanyaan utuh dengan 7–9 kata. Gak ada gambar PERTANYAAN hari ini. |
| 9 | Gak mengulang sudut hari lain | **Tidak (G1)**; G2, G3, G4 aman dengan catatan | Lihat bagian Kemiripan. |
| 10 | Isi 1–2 kalimat, isi+penutup sekitar 20–30 kata | **Tidak (G3)**; G2 dan G4 lewat sedikit | G1 isi 2 kalimat + penutup = 31 kata. G2 isi 2 kalimat + penutup = 33 kata. G3 isi **3 kalimat** + penutup = **36 kata**. G4 (checklist) pengantar + 4 butir + penutup = 47 kata. |
| 11 | Istilah asing dijelaskan | **Tidak (G4 "Git")** | "sprite (gambar 2D)", "GDScript itu bahasa pemrograman buatan Godot", "Library (cache hasil import)", dan bilinear/nearest neighbor dijelaskan lewat cara kerjanya. "Git" di G4 muncul tanpa penjelasan. Di slide gak ada keterangannya, cuma caption yang punya "(pencatat riwayat file, misalnya Git)". |
| 12 | Label sumber satu baris, sekitar 45 karakter | G2 dan G4 ya, G3 lewat | G2 43 karakter, G4 41, G3 "Sumber: Godot Docs, Learn to code with GDScript" **47** karakter. |
| 13 | Tes baca keras | Ya, ada catatan | Umumnya kedengaran kayak orang ngomong ("Engine gak nanya ijazah." enak). Yang janggal kalau dibacakan: G4 "Minggu malam, ..." lalu penutup "...minggu ini?", jadi "Minggu" kedengaran dua kali dengan arti beda (hari dan pekan). Di G3, "latihannya bisa langsung di browser" muncul tepat setelah kalimat soal GDScript, jadi kedengarannya latihan itu milik GDScript, padahal maksudnya latihan di kursus. |

## Sumber (semua dibuka ulang dengan WebFetch, 1/12/2026)

**S1 https://en.wikipedia.org/wiki/Image_scaling**: terbuka, kutipan cocok.
- "This can preserve sharp details but also introduce jaggedness in previously smooth images." / "A common application of this can be found in pixel art." (nearest-neighbor)
- "this algorithm reduces contrast (sharp edges) in a way that may be undesirable for line art." (bilinear)
- Halaman gak pakai kata "blur" untuk bilinear, sesuai catatan Penulis. "Buram" cuma ada di judul sebagai keluhan pembaca dalam bentuk pertanyaan. Diterima.

**S2 https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/filtermode**: terbuka, kutipan cocok.
- "Filtering mode for textures. Corresponds to the settings in a texture inspector."
- "Point filtering - texture pixels become blocky up close." / "Bilinear filtering - texture samples are averaged."
- Kata "sprite" gak muncul di halaman ini. "Set Filter Mode sprite ke Point" masih wajar karena sprite di Unity diimpor sebagai texture, dan Penulis udah mencatat batas ini. Diterima.

**S3 https://docs.godotengine.org/en/stable/getting_started/introduction/learn_to_code_with_gdscript.html**: terbuka, kutipan cocok.
- "we recommend starting with GDScript because we designed it to be simpler than all-purpose languages like C#"
- "To learn GDScript, you can use the app Learn GDScript From Zero."
- "It is a complete beginner course with interactive practices you can do right in your browser."
- "This app is an open-source project." Halaman gak bilang gratis, dan naskah juga gak bilang gratis. Benar.
- Halaman gak bahas ijazah atau syarat pendidikan. Mitosnya dijawab dari sisi "mulai belajar", bukan "diterima kerja", dan itu masih jujur.
- Catatan presisi: yang "direkomendasikan" dokumen itu GDScript. Kursusnya cuma disebut "you can use". Jadi "dokumentasi Godot nyaranin kursus “Learn GDScript From Zero”" sedikit lebih kuat dari sumbernya. Masih bisa diterima, tapi lihat catatan 1.

**S4 https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html**: terbuka, kutipan cocok.
- "GDScript is a high-level, object-oriented, imperative, and gradually typed programming language built for Godot." Ini mendukung "bahasa pemrograman buatan Godot". Halaman ini masih Godot Docs, jadi tercakup label "Godot Docs".

**S5 https://docs.unity.com/en-us/engine/current/manual/get-started/project-configuration/default-directories**: terbuka, kutipan cocok.
- Judul halaman "Default project directories".
- "Use the Assets folder to store all asset files related to your project, including scripts, textures, models, audio files, and scenes."
- "The Library folder contains a local cache of imported assets and metadata. Exclude the Library folder from version control, because it's unique to your computer and is a working directory for your project."
- "Don't edit the contents of the Library folder. It contains data that might corrupt your project if you edit it."
- **Halaman gak menyebut Git sama sekali**, cuma "version control" umum.
- **Halaman gak menyarankan subfolder terpisah untuk texture/model/audio.** Jenis file itu cuma disebut sebagai contoh isi folder Assets.

## Penilaian poin yang diminta Sari

1. **"Git" di G4: gak cukup, wajib diganti.** Butir "Folder Library (cache hasil import) gak ikut masuk Git?" ada di bawah label "Sumber: Unity Manual, Project directories". Pembaca bakal ngira Unity yang bilang Git, padahal sumbernya cuma bilang "version control". Ditambah lagi, "Git" gak dijelaskan di gambar (melanggar aturan istilah asing), dan gambar diposting sendirian, jadi keterangan di caption gak ikut kebaca. Pakai istilah sumber dengan penjelasan pendek, sama kayak 11/12 G3 ("version control, alat yang nyimpen riwayat perubahan file"). Git cukup disebut di caption sebagai contoh (caption 4 udah benar).
2. **Label G3 47 karakter** (bukan 46). Lewat 2 dari patokan sekitar 45. Belum tentu patah baris di 28 px, tapi karena G3 bagaimanapun direvisi, sekalian pendekkan supaya aman, misalnya "Sumber: Godot Docs, Learn to code" (33 karakter). Kata itu masih penggalan judul halaman yang dibuka.
3. **Panjang isi.** G3 wajib dipendekkan: 3 kalimat isi melanggar aturan "isi 1–2 kalimat", dan 36 kata lewat dari patokan. G4 47 kata itu wajar untuk checklist 4 butir (5/12 G1 juga sekitar 40 kata), tapi akan turun sendiri kalau perbaikan 2 dan 4 dijalankan. G2 33 kata masih diterima.
4. **"Minggu malam" di G4: sebaiknya diganti, gak menahan lolos sendirian.** 20/12 memang hari Minggu dan slotnya malam (19.53, batch3), jadi saat ini kalimatnya benar. Risikonya dua. Kalau jadwal digeser, kalimatnya jadi salah. Lalu kalau dibacakan, "Minggu malam" bentrok dengan "minggu ini" di penutup. Caption udah pakai "Akhir pekan", jadi slide bisa ikut "Akhir pekan" atau gak pakai penanda waktu sama sekali.
5. **Butir "Texture, model, dan audio udah punya folder sendiri?": wajib dibuang atau dipisah dari label.** Penulis jujur menulis di lembar sumber bahwa ini saran sendiri, tapi di gambar butir ini duduk di checklist berlabel "Sumber: Unity Manual", dan gak ada penanda apa pun bahwa ini bukan dari Unity. Brief: label sumber berarti klaim di gambar itu bersumber. Butir ini juga mirip sudut 17/12 G2 (rapikan aset per jenis lewat awalan T_/M_/SM_), jaraknya cuma 3 hari. Pilihan paling bersih: buang butir ini, jadi checklist tinggal 3 butir yang semuanya bersumber.

## Kemiripan sudut (hasil/eksperimen-jam-posting-tabel.md, tema batch3, naskah late30 T-52/T-54/T-55 di hasil/)

**G1 (TIPS, satu ruangan dulu): MIRIP kerangka, wajib diubah.**
- 11/12 G1 (naskah-T-54-20261211-late30-final.json), juga TIPS dan juga slot pagi: "Bikin satu mekanik sampai seru dimainkan dulu, baru tambah level dan konten."
- 20/12 G1: "Coba bikin satu ruangan dulu, ... Kalau udah seru, baru tambah ruangan kedua."
- Kerangkanya sama persis: "satu X dulu, kalau udah seru, baru tambah". Topiknya memang beda (mekanik vs ruang level), tapi kedengarannya kayak nasihat yang sama diulang.
- Masih sekeluarga juga dengan 8/12 G3 (feature creep, "mulai game pertama dengan fitur sesedikit mungkin") dan 18/12 G2 ("Game kamu juga bisa mulai dari satu aturan main"). Sudah tiga kali "mulai kecil" dalam dua minggu. Ini juga sebagian karena tema batch3 sendiri, jadi catatan buat Sari.
- Arah perbaikan, tanpa menulis ulang: topik satu ruangan tetap boleh, tapi jangan pakai pola "dulu ... kalau udah seru, baru tambah". Ambil sisi yang khas level design dan belum dipakai, misalnya apa saja yang bikin satu ruangan "lengkap" (pintu masuk, satu rintangan, jalan keluar yang kelihatan) atau ngetes ruangan itu ke teman tanpa dijelasin. Penutup sekarang ("Ruangan pertama di game kamu bakal kayak apa?") boleh tetap.

**G2 (FAKTA, pixel art tajam): aman.** Belum ada judul lama soal filter atau pixel art. 17/12 G1 (sprite sheet) sama-sama soal 2D, tapi sudutnya beda (susunan frame vs filter saat diperbesar).

**G3 (MITOS, lulusan IT): aman untuk topik, ada catatan untuk kerangka.**
- 2/12 G3 "“Game dev wajib jago coding”" jawabannya "gak perlu ngetik kode (visual scripting, tim bagi tugas)". 20/12 jawabannya "ijazah gak perlu, coding bisa dipelajari dari nol lewat GDScript". Premisnya beda (gelar vs keterampilan) dan jawabannya juga beda, jadi bukan pengulangan. Keduanya juga gak saling bertentangan.
- Tapi ini mitos "harus punya X buat bikin game" yang kelima di late30: 2/12 coding, 10/12 "“Bikin game harus punya PC mahal”", 12/12 "“Gak bisa gambar, gak bisa bikin game”", 18/12 "“Game bagus harus punya cerita rumit”" (cuma 2 hari sebelumnya), lalu 20/12. Pola judulnya hampir sama dengan 10/12. Desainer wajib bikin komposisi dan ilustrasi yang beda dari mitos 2/12, 10/12, 12/12, 15/12, dan 18/12 (sesuai brief T-55). Catatan buat Sari: kalau batch berikutnya masih ada mitos, hindari bentuk "Harus X buat bikin game".

**G4 (CHECKLIST, folder proyek): aman, ada catatan.** 5/12 G1 "Baru bikin proyek Unity, cek apa dulu?" itu soal bikin proyek baru di Unity Hub. 11/12 G3 soal backup sebelum upgrade, dan version control udah dijelaskan di sana. G4 ngomongin isi folder Assets/Library, jadi sudutnya beda. Yang dekat cuma butir texture/model/audio (lihat poin 5), dan itu ikut beres kalau butirnya dibuang.

## Perbaikan WAJIB
1. **G4, cek 5 dan 11.** Butir "Folder Library (cache hasil import) gak ikut masuk Git?" diganti ke istilah sumber, yaitu "version control", dengan penjelasan singkat di slide (contoh bentuk dari 11/12: "alat yang nyimpen riwayat perubahan file"). "Git" cukup di caption.
2. **G4, cek 5 dan 9.** Butir "Texture, model, dan audio udah punya folder sendiri?" dibuang (saran sendiri di bawah label Unity, mirip 17/12 G2). Kalau Penulis tetap mau ada 4 butir, butir pengganti harus dari kutipan S5, misalnya soal isi Assets ("scripts, textures, models, audio files, and scenes" disimpan di Assets), dan gak boleh mengulang butir 1.
3. **G3, cek 10 dan 12.** Isi "Engine gak nanya ijazah. Buat yang baru belajar ngoding, dokumentasi Godot nyaranin kursus “Learn GDScript From Zero”. GDScript itu bahasa pemrograman buatan Godot, dan latihannya bisa langsung di browser." dipadatkan jadi maks 2 kalimat, isi+penutup maks sekitar 30 kata. Jangan sampai "latihannya" kebaca milik GDScript. Label "Sumber: Godot Docs, Learn to code with GDScript" (47) dipendekkan ke 45 karakter atau kurang, misalnya "Sumber: Godot Docs, Learn to code". Field `sumber` harus ikut sama persis.
4. **G1, cek 9.** Ganti kerangka "Coba bikin satu ruangan dulu, ... Kalau udah seru, baru tambah ruangan kedua." supaya gak sama dengan 11/12 G1 "Bikin satu mekanik sampai seru dimainkan dulu, baru tambah level dan konten." Caption 1 ikut disesuaikan. Tetap tanpa angka atau klaim sebab-akibat, karena gambar ini gak bersumber.
5. Sesudah revisi, jalankan lagi `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261220-late30-final.json`, catat SHA256 baru, lalu Satpam putaran 2.

## Catatan (sebaiknya sekalian, gak menahan lolos)
1. G3 dan caption 3 "dokumentasi Godot nyaranin ..." sedikit lebih kuat dari sumber. Yang direkomendasikan dokumen itu GDScript, sedangkan kursusnya cuma "you can use". Lebih dekat ke sumber: dokumentasi Godot nyaranin mulai dari GDScript, dan nunjukin kursus “Learn GDScript From Zero”.
2. G4 "Minggu malam, coba cek folder proyek Unity kamu." diganti "Akhir pekan" atau tanpa penanda waktu, supaya gak salah kalau jadwal geser dan gak bentrok dengan "minggu ini" di penutup.
3. Caption 1 "buat ngetes apakah game kamu seru": "apakah" agak baku. Lebih enak: "buat ngetes game kamu seru apa gak".
4. "cache" di G4 dan caption 4 mungkin asing buat pemula. Kalau ada ruang: "simpanan hasil import".
5. Label G4 "Unity Manual, Project directories" sedangkan judul halamannya "Default project directories". Masih bisa diterima karena lebih pendek dan halamannya tetap gampang dicari.
6. Desainer: G3 dan 18/12 G2 sama-sama mitos berkutip dengan jarak 2 hari, jadi komposisinya wajib beda. G2 bisa pakai banding kiri-kanan (bilinear vs nearest/Point) dengan label sisi yang jelas.
7. Sesudah desain jadi, cek-naskah wajib dijalankan dengan index.html dan qc.json. Kalau Desainer mengubah kalimat, Satpam cek ulang sebelum render atau penilaian.
