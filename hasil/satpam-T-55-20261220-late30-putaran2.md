# Satpam T-55-20261220 late30, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-55-20261220-late30-final.json
SHA256 baru: 7d524b13b322086ac5b476d0ef49bdc663b5163121b7ce7487c1638b5cb30df5
(putaran 1: c8d333beaaf1bfe6afef249575e73e491a063afc94929fad2d41f3304526f481)
Lembar sumber: hasil/sumber-T-55-20261220-late30.md
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-54-penulis.md, hasil/brief-T-55-penggantian.md (yang terakhir menang kalau bentrok).

## Putusan: LOLOS DENGAN CATATAN
Keempat perbaikan wajib putaran 1 sudah dijalankan. cek-bahasa 0 temuan. Kutipan yang berubah (S3, S4, S5) dicek ulang langsung ke halamannya dan semuanya cocok. Catatan di bawah gak menahan lolos.

## Alat
- cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261220-late30-final.json` hasilnya `[]` (0 temuan).
- cek-naskah: belum bisa jalan karena butuh index.html dari Desainer (sama seperti putaran 1). Struktur dicek manual (cek 2). Setelah desain jadi, cek-naskah wajib dijalankan dengan index.html dan qc.json.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur | Ya (manual) | Keempat `teks[0]` = "late30_studio". Label terakhir sama persis dengan field `sumber`: G2 "Sumber: Wikipedia Image scaling, Unity Docs", G3 "Sumber: Godot Docs, Learn to code", G4 "Sumber: Unity Manual, Project directories". G1 `sumber` "" dan tanpa label. Caption 4 baris, urutannya sama dengan gambar. Tipe tips/fakta/mitos/checklist sesuai tema 20/12 di batch3. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | Gak berubah dari putaran 1: G1 (7 kata), G2 (6), G3 (6), G4 (7). |
| 4 | Penutup spesifik | Ya | G1 "Ruangan pertama di game kamu bakal kayak apa?", G2 "Di Unity, coba set Filter Mode sprite (gambar 2D) kamu ke Point.", G3 "Coba kursus “Learn GDScript From Zero”, latihannya langsung di browser.", G4 "Folder mana yang paling berantakan minggu ini?". Penutup G3 sekarang berupa ajakan, dan itu boleh: brief penulis baris 32 bilang penutup boleh "langkah nyata atau pertanyaan". |
| 5 | Sumber dibuka sendiri dan mendukung | Ya | S3, S4, dan S5 dibuka ulang dengan WebFetch 1/12/2026 karena kalimatnya berubah. S1 dan S2 (G2) gak berubah sejak putaran 1, waktu itu juga sudah dibuka di hari yang sama. Lihat bagian Sumber. |
| 6 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti | Ya | G1 "Satu ruangan udah bisa jadi latihan nyusun level yang utuh. Isinya pintu masuk, satu rintangan, dan jalan keluar yang kelihatan dari awal." Ini saran, gak ada angka. Ada catatan kecil untuk caption 1 (catatan 2). |
| 7 | Tanpa harga/promo/klaim produk/"terbaik"/bajakan; register | Ya | Gak ada harga atau promo, dan naskah gak bilang kursusnya gratis. Register konsisten pakai kamu/gak/udah/nyaranin/nunjukin. Gak ada saja/tidak/sudah/Anda/lu. "apakah" di caption 1 sudah diganti jadi "seru apa gak". |
| 8 | Butir checklist kalimat utuh | Ya | G4 punya 3 butir, semuanya pertanyaan utuh (7, 11, dan 11 kata). |
| 9 | Gak mengulang sudut hari lain | Ya, ada catatan | Lihat bagian Kemiripan. |
| 10 | Isi 1–2 kalimat, isi+penutup sekitar 20–30 kata | Ya | G1: 2 kalimat, 22+7 = 29 kata. G2: gak berubah, 33 kata, sudah diterima di putaran 1. G3: 2 kalimat ("Engine gak nanya ijazah." / "Dokumentasi Godot nyaranin pemula mulai dari GDScript, bahasa coding buatan Godot."), 15+10 = 25 kata. G4 (checklist): pengantar 9 + butir 7/11/11 + penutup 7 = 45 kata, turun dari 47 dan wajar untuk checklist. |
| 11 | Istilah asing dijelaskan | Ya | "version control (alat penyimpan riwayat file)", "Library (simpanan hasil import)", "sprite (gambar 2D)", "GDScript, bahasa coding buatan Godot". "Git" sudah gak ada di slide, cuma di caption 4 sebagai contoh ("pencatat riwayat file, misalnya Git"). |
| 12 | Label sumber satu baris, sekitar 45 karakter | Ya | G2 43 karakter, G3 33, G4 41. |
| 13 | Tes baca keras | Ya, ada catatan | G3 sekarang enak dibaca. "Latihannya" ada di penutup sesudah "kursus", jadi jelas milik kursus, bukan milik GDScript. G4 gak lagi kedengaran "Minggu" dua kali. Satu yang agak janggal: polaritas butir G4 campur, lihat catatan 1. |

## Perbaikan wajib putaran 1, satu per satu

1. **G4 "Git" diganti istilah sumber: BERES.** Butirnya sekarang "Folder Library gak ikut masuk version control (alat penyimpan riwayat file)?". Istilahnya sama dengan sumber ("Exclude the Library folder from version control") dan dijelaskan langsung di slide. "Git" cuma muncul di caption 4 sebagai contoh. Git memang salah satu jenis version control, dan Unity gak diklaim menyebutnya.
2. **G4 butir texture/model/audio dibuang: BERES.** Ketiga butir yang tersisa semuanya dari S5:
   - "Aset hasil download udah masuk folder Assets?" didukung "Use the Assets folder to store all asset files related to your project". Halaman gak menyebut aset download secara khusus, tapi aset download termasuk "all asset files", jadi masih wajar.
   - "Isi folder Library (simpanan hasil import) gak kamu edit manual, kan?" didukung "Don't edit the contents of the Library folder." dan "a local cache of imported assets and metadata".
   - "Folder Library gak ikut masuk version control (alat penyimpan riwayat file)?" didukung "Exclude the Library folder from version control".
   - Totalnya 45 kata (patokan dari Sari sekitar 42), dan "Minggu malam" sudah hilang. Pengantarnya sekarang "Coba cek folder proyek Unity kamu pakai daftar ini." tanpa penanda waktu.
3. **G3 dipadatkan: BERES.**
   - Isinya 2 kalimat, dan isi+penutup 25 kata.
   - Penutupnya "Coba kursus “Learn GDScript From Zero”, latihannya langsung di browser." didukung "It is a complete beginner course with interactive practices you can do right in your browser."
   - Label dan field `sumber` sama persis: "Sumber: Godot Docs, Learn to code" (33 karakter). Itu penggalan judul halaman "Learn to code with GDScript".
   - **Apakah "bahasa coding buatan Godot" setara dengan "built for Godot"?** Ya, bisa diterima. Secara harfiah "built for" artinya "dibuat untuk", sedangkan "buatan" artinya "dibuat oleh". Tapi halaman yang ada di label (S3) sendiri bilang "we designed it to be simpler than all-purpose languages like C#", dan "we" di situ tim Godot. Jadi "buatan Godot" didukung langsung oleh halaman berlabel, gak cuma oleh S4. S4 menambah "optimized for and tightly integrated with Godot Engine".
   - Catatan 1 putaran 1 juga sudah dijalankan. Slide sekarang bilang dokumentasi "nyaranin pemula mulai dari GDScript" (sumber: "If you are new to programming, we recommend starting with GDScript"). Kursusnya muncul sebagai ajakan dari kita, bukan sebagai rekomendasi dokumen. Caption 3 pakai "nunjukin kursus". Ini sudah pas dengan sumber.
   - **Penutup ajakan, bukan pertanyaan: boleh.** Lihat cek 4. Ajakannya juga gak berbau promo, karena kursusnya open-source pihak ketiga dan naskah gak bilang gratis.
4. **G1 kerangka baru: BERES.** Isi lama "Coba bikin satu ruangan dulu, ... Kalau udah seru, baru tambah ruangan kedua." sudah diganti jadi "Satu ruangan udah bisa jadi latihan nyusun level yang utuh. Isinya pintu masuk, satu rintangan, dan jalan keluar yang kelihatan dari awal." Pola "X dulu, kalau udah ..., baru ..." sudah gak ada. Lihat bagian Kemiripan.
5. **Caption: BERES.**
   - Caption 1 ikut kerangka baru dan "apakah" sudah diganti "seru apa gak".
   - Caption 3 pakai "nunjukin kursus" sesuai catatan 1 putaran 1.
   - Caption 4 pakai "Akhir pekan" dan "simpanan (cache)", dan Git cuma jadi contoh. Isinya didukung S5: "unik di tiap komputer" dari "it's unique to your computer", lalu "jangan diedit manual" dari "Don't edit the contents".

## Sumber (dibuka ulang dengan WebFetch, 1/12/2026)

**S3 https://docs.godotengine.org/en/stable/getting_started/introduction/learn_to_code_with_gdscript.html**: terbuka, judulnya "Learn to code with GDScript".
- Ada "we recommend starting with GDScript" untuk orang yang baru belajar pemrograman, dengan alasan GDScript dirancang lebih sederhana.
- "It is a complete beginner course with interactive practices you can do right in your browser."
- "This app is an open-source project." Halaman gak bilang gratis, dan naskah juga gak bilang gratis.
- Halaman gak menyebut prasyarat ijazah atau pengalaman. "Engine gak nanya ijazah" itu framing mitos, dan jawabannya tetap dari sisi "mulai belajar" (sama seperti putaran 1).

**S4 https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html**: terbuka.
- "GDScript is a high-level, object-oriented, imperative, and gradually typed programming language built for Godot."
- Lanjutannya: "optimized for and tightly integrated with Godot Engine".

**S5 https://docs.unity.com/en-us/engine/current/manual/get-started/project-configuration/default-directories**: terbuka, judulnya "Default project directories".
- "Use the Assets folder to store all asset files related to your project, including scripts, textures, models, audio files, and scenes."
- "The Library folder contains a local cache of imported assets and metadata."
- "Exclude the Library folder from version control, because it's unique to your computer and is a working directory for your project."
- "Don't edit the contents of the Library folder. It contains data that might corrupt your project if you edit it."
- Halaman gak menyebut Git dan gak menyebut "downloaded assets". Naskah juga gak mengklaim dua hal itu atas nama Unity.

**S1 dan S2 (G2)**: kalimat gak berubah sejak putaran 1. Bukti kutipannya ada di hasil/satpam-T-55-20261220-late30-putaran1.md, dibuka 1/12/2026.

## Kemiripan sudut G1 (hasil/eksperimen-jam-posting-tabel.md + naskah late30 T-54)
Bentuk "X dulu, kalau udah enak/seru, baru ..." sudah gak dipakai. Jadi G1 sekarang gak sekerangka lagi dengan tiga naskah ini:
- 4/12 G1 greybox: "Coba bikin greybox dulu ... Kalau alurnya udah enak, baru kotaknya diganti model detail."
- 11/12 G1: "Bikin satu mekanik sampai seru dimainkan dulu, baru tambah level dan konten."
- 8/12 G3 (feature creep). Sudutnya "fitur sesedikit mungkin", sedangkan G1 sekarang soal isi ruangan.

Sudut barunya (isi ruangan yang utuh: masuk, rintangan, keluar) belum pernah dipakai. Yang cuma bersinggungan:
- 16/12 G3 "Coba susun satu ruangan pakai grid. Celahnya masih ada?" itu soal grid snapping, sudutnya beda.
- 15/12 G2 occlusion culling ("ruangan yang disambung lorong") itu soal render.
- 9/12 G2 soal lebar lorong.

Masih ada gaung "mulai kecil" di judul G1 ("Pengin bikin dunia luas, tapi baru mulai?"). Itu bawaan tema batch3 ("Mulai dari satu ruangan, bukan satu dunia"). Ada juga di 10/12 G2 ("atau satu ruangan aja") dan 18/12 G2 ("mulai dari satu aturan main"). Karena isinya sudah beda, ini gak menahan lolos. Lihat catatan 3.

## Catatan (gak menahan lolos)
1. **Polaritas butir G4 campur.** Butir 1 dijawab "udah" kalau benar, sedangkan butir 2 ("gak kamu edit manual, kan?") dan butir 3 ("gak ikut masuk version control?") berbentuk negatif. Kalau dibacakan, jawaban "iya" untuk butir 3 bisa ambigu: iya ikut, atau iya gak ikut? Kalau Penulis atau Sari mau merapikan, contoh bentuk yang sama arah: "Folder Library udah dikecualiin dari version control (alat penyimpan riwayat file)?". Artinya tetap sama dengan sumber dan gak menambah fakta.
2. **Caption 1** "udah cukup buat ngetes game kamu seru apa gak" bentuknya agak pasti untuk gambar yang gak bersumber. Masih bisa diterima sebagai pendapat. Kalau mau lebih aman: "udah bisa dipakai buat ngetes ...".
3. **Untuk Sari (tema batch berikutnya):** "mulai kecil" sudah muncul di 4/12, 8/12, 10/12, 11/12, 18/12, dan 20/12. Hindari tema ini di batch berikutnya. Hindari juga mitos berbentuk "Harus X buat bikin game" (catatan putaran 1 masih berlaku).
4. **Caption 4** "Akhir pekan" itu penanda waktu yang cuma benar kalau slot tetap di 20/12 (Minggu). Kalau jadwal digeser ke hari kerja, kalimat ini ikut diganti.
5. **Desainer:** G3 dan 18/12 G2 sama-sama mitos berkutip dengan jarak 2 hari, jadi komposisinya wajib beda (juga beda dari mitos 2/12, 10/12, 12/12, dan 15/12). G2 bisa pakai banding kiri-kanan (bilinear vs nearest/Point) dengan label sisi yang jelas. G4 sekarang 3 butir, jadi jangan bikin kotak kosong untuk butir keempat.
6. Kalau Desainer mengubah kalimat, Satpam wajib cek ulang versi baru sebelum render atau penilaian. cek-naskah wajib dijalankan setelah index.html dan qc.json ada.
