# Satpam T-55-20261217 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Ini cek ulang penuh, karena pemeriksaan sebelumnya terputus limit API.
Naskah: hasil/naskah-T-55-20261217-late30-final.json
SHA256: 6328cb691a22fc9dec107846c2c75000d55649c74303402dc1295f060841a23b
Lembar sumber: hasil/sumber-T-55-20261217-late30.md
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-54-penulis.md, hasil/brief-T-55-penggantian.md (menang kalau bentrok), kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, brand/selera-late30.md.
Tema 17/12 (batch3): DEFINISI sprite sheet / TIPS nama aset pola tetap / KESALAHAN hitbox kegedean / PERTANYAAN musik game. Naskah sesuai jenis dan urutan.

## Alat
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261217-late30-final.json`: exit 1, **1 temuan**:
  - aturan 7, kata "yang mana", kalimat "Tiga file bernama “Kayu”, yang mana teksturnya?", saran "kerasa terjemahan, ceritain ulang kayak ngobrol".
- `python3 alat/cek-naskah.py hasil/naskah-T-55-20261217-late30-final.json`: exit 2, "Pakai: python3 alat/cek-naskah.py <final.json> <index.html> [qc.json]". carousel/karya/T-55-20261217-late30/ belum ada. Struktur dicek manual di bawah. cek-naskah wajib dijalankan setelah Desainer bikin index.html.
- Saran perbaikan di W1-W3 sudah aku uji di berkas coba (scratchpad, bukan naskah): bagian slide 0 temuan cek-bahasa.

## Putusan: BELUM LOLOS
Penyebab: temuan cek-bahasa (G2 judul), G2 kepanjangan, dan G3 mengulang kalimat definisi 7/12 serta mencuri jatah 24/12. Gambar 1 dan 4 LOLOS DENGAN CATATAN. Perbaikan kecil, putaran 2 cukup cek G2 + G3 + caption 2/3.

## Cek per gambar

| No | Cek | G1 DEFINISI sprite sheet | G2 TIPS awalan aset | G3 KESALAHAN hitbox | G4 PERTANYAAN lagu |
|---|---|---|---|---|---|
| 1 | Anti-slop / cek-bahasa | Ya, bersih | TIDAK: "yang mana teksturnya?" (aturan 7) | Ya | Ya |
| 2 | Struktur (teks[0] wordmark, label terakhir, `sumber` = label) | Ya: "Sumber: Godot Docs, 2D sprite animation" sama persis | Ya: "Sumber: Unreal Docs, Naming Conventions" sama persis | Ya: "Sumber: Wikipedia, Hitbox dan Unity Manual" sama persis (isi label lihat W4) | Ya, `sumber` "" tanpa label |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya, 8 kata: "Animasi lari enam frame, kok file-nya cuma satu?" | Ya, 7 kata, tapi kena alat | Ya, 5 kata: "Belum nyentuh, kok karakternya udah kena?" | Ya, 8 kata: "Lagu game apa yang masih nempel di kepala?" |
| 4 | Isi 1-2 kalimat, isi+penutup sekitar 20-30 kata | Lewat dikit: 33 kata (isi 2 kalimat + 1 baris Godot) | TIDAK: 39 kata, satu kalimat 21 kata | Lewat dikit: 31 kata | Ya, 21 kata |
| 5 | Klaim didukung sumber yang dibuka ulang | Ya (S1, S2) | Ya (S3, S4) | Ya untuk definisi (S5, S6); "kena padahal belum nyentuh" turunan, ditulis "bisa jadi" | n/a, pendapat |
| 6 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat/algoritma | n/a | n/a | n/a | Ya ("beberapa detik" bukan statistik) |
| 7 | Harga/promo/klaim produk/"terbaik"/bajakan | Tidak ada | Tidak ada | Tidak ada | Tidak ada |
| 8 | Register kamu/gak/udah | Ya | Ya | Ya ("gak kelihatan", "udah kena") | Ya. Campur kecil: slide "dengar", caption "kedengeran" (C3) |
| 9 | Tes baca keras | Ya | TIDAK: kalimat "Panduan Unreal pakai T_ ... buat nyusun level." 3x "buat" + aposisi panjang (W2) | Ya | Ya, agak kaku "Tulis judul game-nya, terus..." (C4) |
| 10 | Penutup spesifik | Ya: "Animasi lari karakter kamu butuh berapa frame?" | Ya, tapi "langsung ketemu" kembar 2/12 (W2) | Ya: "Coba cek hitbox karakter kamu di editor. Udah pas sama badannya?" | Ya: "Tulis judul game-nya, terus lagu itu muncul di bagian mana?" |
| 11 | Tidak mengulang sudut hari lain | Ya (lihat C1 untuk 20/12) | Sebagian mirip 2/12 Cube.027 (W2) | TIDAK: kalimat definisi kembar 7/12, definisi hitbox jatah 24/12 (W3) | Ya |

Caption: 4 baris urut gambar; baris 1-3 tiga kalimat + 5 hashtag, baris 4 dua kalimat + 4 hashtag; semua diakhiri pertanyaan spesifik. Tanpa tanda pisah panjang. Kutip melengkung “Kayu”. Ya.

## Sumber (semua URL dibuka ulang Satpam dengan WebFetch, 1/12/2026)

S1 https://docs.godotengine.org/en/stable/tutorials/2d/2d_sprite_animation.html : kebuka.
- Frasa "a single sprite sheet containing all the animation's frames" ADA di halaman (dicek dua kali).
- "Hframes and Vframes are the number of horizontal and vertical frames in your sprite sheet." Cocok dengan "isi jumlah frame mendatar dan menurun".
- "Consider this sprite sheet, which contains 6 frames of animation" lalu "set the Hframes to 6". Jadi "enam frame" di judul memang sejalan dengan contoh halaman.
- "Frame itu satu gambar diam" tidak tertulis langsung; halaman cuma menyiratkan ("a collection of images, each containing one of your character's animation frames"). Lembar sumber sudah jujur menyebut ini penjelasan sendiri. Diterima sebagai penjelasan istilah, bukan klaim.

S2 https://en.wikipedia.org/wiki/Texture_atlas : kebuka. "a texture atlas (also called a spritesheet or an image sprite in 2D game development) is an image containing multiple smaller images". Cocok.

S3 https://dev.epicgames.com/documentation/en-us/unreal-engine/recommended-asset-naming-conventions-in-unreal-engine-projects : kebuka. Judul "Recommended Asset Naming Conventions".
- Pola "[AssetTypePrefix]_[AssetName]_[Descriptor]_[OptionalVariantLetterOrNumber]" cocok.
- "This will make it easier for you and your team to locate files and prevent potential conflicts or ambiguity." cocok.
- Tabel awalan: Static Mesh "SM_", Texture "T_", Material "M_". Cocok; awalan yang ditulis Penulis dari ringkasan ternyata benar.
- Kata "Panduan Unreal nyaranin" (caption) pas dengan kata "Recommended". Slide bilang "Panduan Unreal pakai", masih aman.

S4 https://dev.epicgames.com/documentation/en-us/unreal-engine/static-meshes : kebuka. "Static Mesh assets are the basic unit used to create world geometry for levels created in the Unreal Engine." Cocok dengan "model 3D yang dipakai buat nyusun level".

S5 https://en.wikipedia.org/wiki/Hitbox : kebuka, DIALIHKAN ke artikel "Collision detection" (ada tulisan ""Hitbox" redirects here").
- "A hitbox is an invisible shape commonly used in video games for real-time collision detection" cocok.
- Kutipan soal rectangle/cuboid yang "attached to and follows a point on a visible object" sesuai catatan Penulis.
- Halaman TIDAK membahas hitbox kegedean atau kena padahal belum nyentuh. Halaman juga bahas hurtbox ("A hurtbox is a hitbox used to detect incoming sources of damage"), itu bahan 24/12.

S6 https://docs.unity.com/en-us/engine/current/manual/physics-section/physics-overview/collision-section/colliders-overview : kebuka. Judul halaman sekarang "Introduction to collision".
- "Colliders are invisible, and do not need to be the same shape as the GameObject's mesh." cocok.
- "Primitive colliders are built-in simple shapes that you can attach to your GameObject and scale to approximately the same size and shape." cocok.

### Jawaban titik yang diminta Sari
1. Awalan T_/M_/SM_ dari ringkasan WebFetch: TERBUKTI, dicek ulang di tabel halaman S3.
2. Label G3 "Wikipedia, Hitbox" vs judul artikel "Collision detection": URL Hitbox memang sah dan mengarah ke artikel yang benar, jadi tidak salah sumber. Tapi pembaca yang cari artikel "Hitbox" gak nemu judul itu. Kalau W3 dipakai (kalimat Unity dibuang), label cukup "Sumber: Wikipedia, Collision detection" (38 karakter). Lihat W4.
3. "Kena padahal belum nyentuh": turunan logis, bukan isi sumber. Di slide ditulis sebagai judul pertanyaan + "Bisa jadi hitbox-nya kegedean", di caption "pemain bisa kena padahal di layar kelihatannya belum nyentuh". Dua-duanya pakai bentuk "bisa", bukan sebab pasti. DITERIMA, asal kata "bisa/bisa jadi" tidak dihapus saat revisi.
4. Panjang isi: hitunganku isi+penutup G1 33, G2 39, G3 31, G4 21 kata (wordmark, judul, label tidak dihitung). G2 wajib dipangkas; G1 dan G3 masih "sekitar", catatan saja.
5. Kemiripan sudut:
   - G2 vs 2/12 TIPS "Cube.027 itu apa, ya?": masalahnya beda (2/12 nama bawaan tanpa arti, 17/12 nama sama untuk jenis aset beda), dan temanya memang ditugasi Sari. Tapi bentuk ceritanya kembar: nama gak jelas, terus payoff "nemu". 2/12: "Nanti pas scene udah rame, kamu langsung nemu objek yang dicari." 17/12: "Sekarang teksturnya langsung ketemu, kan?". Payoff wajib digeser ke yang khas sumber S3, yaitu gak ketuker/gak ambigu (W2).
   - G3 vs 7/12 ANALOGI "Kenapa karakter gak nembus tembok?": 7/12 pakai sumber Unity collider yang sama dan kalimat hampir sama. 7/12: "Collider itu kayak pagar yang gak kelihatan: bentuk yang dipakai buat ngecek tabrakan. Di Unity, bentuknya gak harus sama dengan mesh (permukaan model)." 17/12: "Hitbox itu bentuk gak kelihatan buat ngecek tabrakan, dan gak harus sama persis dengan model karakter." Ini ulang kalimat, bukan cuma ulang topik (W3).
   - G3 vs 24/12 DEFINISI "Hitbox dan hurtbox bedanya apa?" (batch3): definisi hitbox jatahnya 24/12. 17/12 sebaiknya cuma sebut hitbox sekilas dan fokus ke "kegedean" (W3, C2).
   - G1 vs 20/12 FAKTA pixel art buram (Filter Mode sprite): beda sudut, aman. Lihat C1.
   - G4 vs 4/12, 13/12, 15/12 PERTANYAAN: topik lagu belum pernah. Aman.
   - Naskah T-55 late30 lain (18-21/12) tidak memakai sprite sheet, nama aset, hitbox, atau lagu game.

## Perbaikan WAJIB (sebelum desain)

W1. G2 judul, temuan cek-bahasa aturan 7. "Tiga file bernama “Kayu”, yang mana teksturnya?" Arah (lolos cek-bahasa di uji coba): "Tiga file namanya “Kayu”, teksturnya file mana?" (7 kata). Kata "bernama" juga agak baku; "namanya" lebih ngobrol.

W2. G2 isi dan penutup, 39 kata dan payoff kembar 2/12.
- Kalimat berat: "Panduan Unreal pakai T_ buat tekstur, M_ buat material, dan SM_ buat static mesh, model 3D yang dipakai buat nyusun level." Tiga "buat" + aposisi panjang; dibaca keras, "model 3D yang dipakai buat nyusun level" kedengaran nempel ke semua awalan.
- "Coba kasih awalan jenis aset di depan nama." bisa digabung ke kalimat itu.
- Penutup "Sekarang teksturnya langsung ketemu, kan?" kembar dengan 2/12 "kamu langsung nemu objek yang dicari".
- Arah (lolos cek-bahasa di uji coba, 26 kata, fakta tetap dari S3/S4): isi "Panduan Unreal nyaranin awalan jenis aset di depan nama: T_ buat tekstur, M_ buat material, SM_ buat static mesh (model 3D penyusun level)." penutup "Jadi T_Kayu, M_Kayu, dan SM_Kayu. Gak bakal ketuker lagi, kan?" ("ketuker" = "conflicts or ambiguity" di S3, dan sudah dipakai di caption 2).

W3. G3 isi, kalimat definisi kembar 7/12 dan makan jatah 24/12. "Hitbox itu bentuk gak kelihatan buat ngecek tabrakan, dan gak harus sama persis dengan model karakter." Ganti dengan sisi yang belum dipakai 7/12, dari S5: hitbox biasanya bentuk sederhana (kotak) yang nempel di karakter. Arah (lolos cek-bahasa di uji coba, 28 kata): "Bisa jadi hitbox-nya kegedean. Hitbox sering cuma kotak gak kelihatan yang nempel di karakter, bukan bentuk badannya." Jangan bahas hurtbox (jatah 24/12). Penutup tetap. Kata "bisa jadi" wajib tetap.

W4. G3 label sumber, mengikuti W3. Kalau kalimat Unity dibuang, S6 gak dipakai lagi; label jadi "Sumber: Wikipedia, Collision detection" (judul artikel asli, 38 karakter, satu baris) dan `sumber` disamakan persis. Kalau Penulis tetap pakai S6, label minimal "Sumber: Wikipedia & Unity, Collision" atau sejenis yang menyebut judul artikel, maks sekitar 45 karakter. Lembar sumber diperbarui sesuai.

W5. Caption 3 ikut W3. "Hitbox itu bentuk gak kelihatan yang dipakai game buat ngecek tabrakan, dan bentuknya gak harus sama persis dengan model karakter." juga kembar caption 7/12 ("Di Unity, bentuknya gak harus sama dengan mesh"). Samakan dengan isi baru, pertahankan "bisa kena padahal di layar kelihatannya belum nyentuh". Kalau Unity gak dipakai, #Unity diganti (mis. #TipsGameDev).

Setelah revisi: jalankan lagi cek-bahasa, catat SHA256 baru. Revisi tidak boleh menambah fakta baru.

## Catatan (tidak menahan lolos)

C1. G1 33 kata, sedikit di atas patokan. Kalau mau pas: "disusun berjejer" cukup "berjejer". Untuk 20/12 (pixel art/Filter Mode) dan 27/12 (animasi idle): jangan pakai contoh sprite sheet/frame lari lagi.
C2. Untuk Penulis 24/12 (hitbox vs hurtbox): 17/12 sudah pakai artikel Collision detection; 24/12 boleh pakai artikel yang sama tapi fokus hurtbox dan contoh game fighting, jangan ulang "kotak gak kelihatan" atau "kegedean".
C3. G4 slide "Kadang cukup dengar beberapa detik" vs caption "cukup kedengeran sebentar". Dua-duanya wajar; kalau mau seragam ngobrol, slide "denger" (lolos cek-bahasa di uji coba).
C4. G4 penutup "Tulis judul game-nya, terus lagu itu muncul di bagian mana?" agak loncat dari perintah ke tanya. Boleh dibiarkan; versi lebih halus misalnya "Game apa, dan lagunya muncul di bagian mana?" (belum diuji alat).
C5. Desainer: G3 (kesalahan) dan G2 (tips) jangan pakai komposisi yang sama dengan 7/12 G2 (collider) dan 2/12 G2 (Cube.027).
C6. cek-naskah belum bisa dijalankan (butuh index.html). Wajib dijalankan setelah Desainer bikin carousel/karya/T-55-20261217-late30/index.html. Kalau Desainer mengubah kalimat, Satpam cek lagi.
