# Satpam T-55-20261223 late30, putaran 1

Tanggal cek: 2/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-55-20261223-late30-final.json
SHA256: 63c5bfa25f2f2210f4a6d2612342d06bd8c392422144da80526f3c53b4ea6265
Salinan yang diperiksa (isi sama persis, SHA256 sama): hasil/naskah-T-55-20261223-late30-final-putaran1.json
Lembar sumber: hasil/sumber-T-55-20261223-late30.md
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-54-penulis.md, hasil/brief-T-55-penggantian.md (yang terakhir menang kalau bentrok), kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, .claude/skills/anti-slop-indo/SKILL.md, brand/brief.md, brand/selera-late30.md, brand/sistem-desain-late30.md (bagian 13 suara).
Tema 23/12 (batch3): CHECKLIST cek sebelum kirim game ke teman / KESALAHAN gak ada suara klik / FAKTA delta time / ANALOGI scene itu panggung teater.

## Putusan: BELUM LOLOS
Cek-bahasa 0 temuan dan kelima sumber terbuka serta cocok. Klaim G3 "lebih cepat di PC lain" cukup didukung (lihat Sumber). Yang nahan:
- G3 penutup salah logika ("Script ... udah dikali").
- G4 mengulang kerangka kalimat analogi 19/12 dan 21/12 ("X itu kayak Y: ..."). Judulnya juga kontradiktif ("ditumpuk di sebelah"), "babak lama ditutup" lebih pasti dari sumber, dan penutupnya janggal.
- G1 kena pola daftar pas tiga butir. Kerangka "teman" di judulnya juga keempat kalinya muncul di keluarga checklist "kasih game ke orang lain", ada kalimat janggal, dan "bos" di judul bisa kebaca bos kantor.
Kurang dari setengah kalimat yang kena (sekitar 12 dari 30), jadi cukup ditambal, gak perlu ditulis ulang dari awal.

## Alat
- cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261223-late30-final.json` hasilnya `[]` (0 temuan).
- cek-naskah belum bisa jalan karena index.html belum ada. Struktur dicek manual (cek 2). Setelah Desainer selesai, cek-naskah wajib dijalankan.
- Semua kalimat pengganti di bawah sudah diuji dalam naskah uji (scratchpad). Hasil cek-bahasa versi uji: `[]` (0 temuan). Kalau Penulis memakainya persis, cek-bahasa tetap wajib dijalankan lagi di berkas final, lalu catat SHA256 barunya.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur | Ya (manual) | Keempat `teks[0]` = "late30_studio". G3 label terakhir "Sumber: Unity Docs & Wikipedia, delta time" (42 karakter) sama persis dengan `sumber`. G4 "Sumber: Unity Docs, Scenes" (26) juga sama persis. G1 dan G2 `sumber` "" tanpa label. Caption 4 baris urut gambar, masing-masing 3 kalimat + 4–5 hashtag. Tipe checklist/kesalahan/fakta/analogi sesuai tema 23/12. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya, ada catatan | G1 "Teman buka game, langsung muncul di depan bos?" (8), G2 "Ambil koin tanpa bunyi “cling” sama sekali?" (7), G3 "Karakter kamu lari lebih cepat di PC lain?" (8), G4 "Level dua ditumpuk di sebelah level satu?" (7). G3 kuat. G4 kontradiktif: "ditumpuk" artinya di atas, "di sebelah" artinya di samping. G1: "muncul di depan bos" bisa kebaca bos kantor, karena subjeknya "teman", bukan karakter. |
| 4 | Penutup spesifik | Tidak (G3, G4) | G3 "Script gerak kamu udah dikali Time.deltaTime?": yang dikali itu kecepatan, bukan script-nya. Salah logika. G4 "Kalau game kamu itu pertunjukan, ada berapa babak?" kebaca terjemahan ("if your game were a show"), dan pembaca harus menerjemahkan balik "babak" ke "scene". G1 "Sisa ngetes apa yang pernah ikut kekirim ke teman?" janggal (lihat cek 13). G2 "Aksi mana di game kamu yang masih sepi?" oke. |
| 5 | Sumber dibuka sendiri dan mendukung | Ya | S1–S5 dibuka ulang dengan WebFetch 2/12/2026. Semuanya terbuka dan kutipannya ketemu. Lihat bagian Sumber. |
| 6 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti | Ya | G1 cuma pertanyaan saran. G2 "pemain bisa ragu aksinya berhasil atau gak" sudah dilemahkan pakai "bisa". Gak ada angka. |
| 7 | Tanpa harga/promo/klaim produk/"terbaik"/bajakan; register | Ya, ada catatan | Gak ada harga atau promo. Register kamu/gak/udah konsisten, gak ada saja/tidak/sudah/Anda/lu. Agak resmi tapi gak menyalahi: caption 2 "tanda bahwa", caption 4 "menutup ... membuka", "masing-masing dengan". |
| 8 | Butir checklist kalimat utuh | Ya | Tiga butir G1 berbentuk pertanyaan utuh dengan "?". |
| 9 | Gak mengulang sudut/kerangka hari lain | **Tidak** | G4 sekerangka dengan analogi 19/12 dan 21/12. G1 berada di keluarga checklist "kasih game ke orang lain" untuk keempat kalinya. Lihat Kemiripan. |
| 10 | Isi 1–2 kalimat, isi+penutup sekitar 20–30 kata | Ya, ada catatan | G1 33, G2 31, G3 36, G4 32 kata. Sedikit lewat, tapi masih wajar. Setelah perbaikan: G1 37, G3 41, G4 38 (lihat catatan 2). |
| 11 | Istilah asing dijelaskan | Ya, ada catatan | "frame (gambar di layar)", "delta time, alias jeda waktu antar frame", "debug (catatan buat ngecek kode)". "Scene" di G4 gak dijelasin di slide. Analogi teater bukan definisi, dan gambar harus bisa dimengerti sendirian. Perbaikan wajib 3 menambah "(wadah isi game)", sesuai S4 "Scenes are where you work with content ... contain all or part of a game". |
| 12 | Label sumber satu baris, sekitar 45 karakter | Ya | 42 / 26 karakter. |
| 13 | Tes baca keras | **Tidak** | Lihat daftar kalimat janggal di bawah. |
| 14 | Klaim di slide bersumber sesuai kutipan | Tidak (kecil, G4) | G4 "pas ganti level, babak lama ditutup" ditulis pasti. Sumber S5 cuma berlaku untuk LoadSceneMode.Single ("Closes all current loaded Scenes and loads a Scene"), dan mode Additive gak menutup scene lama. Lembar sumber Penulis sendiri mencatat batas ini, dan caption 4 udah pakai "bisa menutup". Slide harus ikut pakai "bisa". |
| 15 | Anti-slop | Tidak (G1) | Pola 6 "Tiap daftar isinya pas 3": G1 tiga butir, caption 1 juga daftar tiga ("titik mulai karakter, mode kebal, dan tulisan debug"). Checklist late30 sebelumnya juga banyak yang pas tiga: 7/12 G3, 10/12 G3 (3 butir + saran), 14/12 G4, dan 20/12 G4. Pola 8 (kiasan rapi): analogi teater adalah tema yang ditetapkan, jadi masih diterima asal kerangka kalimatnya diganti. |

### Tes baca keras: kalimat janggal dan versi perbaikannya
1. G1 judul "Teman buka game, langsung muncul di depan bos?": subjeknya "teman", jadi kebaca temannya yang muncul di depan bos (kantor). Ganti jadi "Game baru dibuka, karakternya langsung di depan bos?"
2. G1 "Tulisan debug (catatan buat ngecek kode) di layar udah disembunyiin?": "disembunyiin" kepanjangan, dan tulisan debug itu biasanya dimatiin/dihapus, bukan disembunyiin. Ganti jadi "Tulisan debug (catatan ngecek kode) udah hilang dari layar?"
3. G1 dan caption 1 "Sisa ngetes apa yang pernah ikut kekirim ke teman?": "kekirim" sebenarnya wajar di obrolan. Yang bikin janggal itu gabungannya dengan "sisa ngetes", istilah bikinan yang belum jelas wujudnya. Ganti jadi "Pernah lupa matiin apa sebelum kirim game ke teman?"
4. G3 "PC dengan frame lebih banyak bikin karakter lebih cepat": "frame lebih banyak" kurang jelas tanpa "tiap detik". Ganti jadi "PC yang frame-nya lebih banyak tiap detik bikin karakter lebih cepat."
5. G3 "Kecepatan yang dikali delta time, alias jeda waktu antar frame, jadi dihitung per detik.": "jadi" kebaca rancu antara "menjadi" dan "sehingga", dan kalimatnya kayak definisi terjemahan. Ganti jadi "Kecepatannya bisa dikali delta time, alias jeda waktu antar frame, biar geraknya dihitung per detik."
6. G3 "Script gerak kamu udah dikali Time.deltaTime?": salah logika (cek 4).
7. G4 "Level dua ditumpuk di sebelah level satu?": kontradiktif (cek 3).
8. G4 dan caption 4 "Kalau game kamu itu pertunjukan, ada berapa babak?": kebaca terjemahan (cek 4).
9. Caption 3 "Contoh di dokumentasi Unity memutar objek ...": yang memutar objek itu kode, bukan "contoh". Polanya mirip pola laporan "X menulis bahwa". Ganti jadi "Di contoh dokumentasi Unity, objek diputar pakai ..." (tidak wajib).
Yang masih wajar: G2 seluruhnya, G3 judul, dan caption 2 (agak resmi di "tanda bahwa", tapi masih ngobrol).

## Kemiripan (hasil/eksperimen-jam-posting-tabel.md, naskah late30 T-54 3–16/12, naskah T-55 late30 17–22/12, tema batch3 24–31/12)

**G4 sekerangka dengan analogi 19/12 dan 21/12 (wajib).**
- 19/12 G1: "State machine itu kayak lampu lalu lintas: cuma satu keadaan (state) yang aktif, ..."
- 21/12 G3: "Object pooling itu kayak cuci piring: abis dipakai, dicuci lalu dipakai lagi, ..."
- 23/12 G4: "Scene itu kayak panggung teater: tiap babak punya dekorasi dan pemainnya sendiri."
- Bentuk kalimatnya sama persis ("[istilah] itu kayak [benda sehari-hari]: [penjelasan]"), dan ini analogi ketiga berturut-turut dalam 5 hari. Sebelumnya 7/12 "Collider itu kayak pagar yang gak kelihatan:" dan 14/12 "Game loop itu detak jantung game." juga sekerangka. Ini juga kerabat bentuk definisi "Itu X:" di 17/12 ("Itu sprite sheet: ..."). Perbaikan wajib 3 membalik urutannya jadi dunia nyata dulu, baru Unity, tanpa "itu kayak ...:".

**G1 masuk keluarga "kasih/kirim game ke orang lain" (wajib, sebagian).**
- 7/12 G3 "Teman kamu bengong di 10 menit pertama?" (checklist playtest teman, 3 butir)
- 10/12 G3 "Masukan temanmu cuma “seru kok”?" (checklist sebelum nunjukin game ke teman: bisa dibuka, kontrol ditulis, tahap apa)
- 14/12 G4 "Build pertama mau di-upload, udah dicek?" (checklist 3 butir: laptop lain, cara keluar, kontrol)
- 22/12 G3 rekam layar playtest teman
- 25/12 (batch3) CHECKLIST "Mau upload game ke itch.io?" akan datang
- 23/12 G1 "Teman buka game, langsung muncul di depan bos?" (checklist 3 butir)
- Isi 23/12 sebenarnya baru, karena alat ngetes yang ketinggalan (titik mulai, mode kebal, debug) belum pernah dibahas. Yang berulang itu bingkainya: judul dengan subjek "teman", checklist pas 3 butir, dan momen "sebelum dikasih ke orang". Temanya memang dari Sari, jadi isinya tetap. Yang wajib: judul fokus ke gejala alat ngetes (bukan "teman"), dan daftar jangan pas tiga.

**G3 dekat 3/12 dan 14/12 (aman, catatan Desainer).**
- 3/12 G1 FAKTA "30 atau 60 fps, bedanya di mana?" bahas kemulusan, dan caption-nya "jarak antar frame gak rata". 14/12 G2 game loop ("Tiap putaran, game baca input, update ...").
- 23/12 G3 sudutnya beda: kecepatan gerak yang ikut frame rate, plus cara benerinnya. Gak ada kalimat yang kembar. Tipenya FAKTA sama dengan 3/12 G1, tapi judulnya berbentuk kejadian, bukan "A atau B, bedanya?". Aman.
- Desainer: jangan pakai strip 30 vs 60 fps berdampingan (3/12) atau lingkaran loop (14/12). Pakai dua karakter di dua layar/PC dengan jarak lari beda.

**G2 audio.** Belum pernah ada sudut ini di 3–22/12. Yang terdekat 17/12 G4 (pertanyaan lagu game), dan sudutnya beda. Catatan untuk Sari: 25/12 sore "KESALAHAN: Volume suara bikin kaget pemain" adalah KESALAHAN audio lagi, cuma dua hari setelahnya. Jangan pakai kerangka "aksi + bunyi" atau koin lagi.

**Pola lain yang diminta dicek.**
- "X, kok Y?": gak ada di 23/12. Aman. Judul pengganti sengaja dibuat tanpa "kok" dan tanpa "Baru X, udah Y?" (19/12 G2 "Baru main, udah disuruh hafal semua tombol?").
- "X, tapi Y?": gak ada. Aman.
- Penutup "sebut judul": slide gak ada. Caption 3 "Kamu pernah main game yang kecepatannya beda di PC lain?" itu kerabat ringan "pernah main/lihat game yang ..." (10/12 G1, 17/12 G4). Ini cuma di caption, jadi masih diterima.
- "Mulai kecil": gak ada. Aman.
- Definisi "Itu X:": G4 kena (di atas). G3 "delta time, alias jeda waktu antar frame" berbentuk aposisi, bukan "Itu X:". Aman.
- Analogi "cuci piring" (21/12) dan "lampu lalu lintas" (19/12): topiknya beda, tapi kerangka kalimatnya sama (wajib 3). Desainer wajib bikin komposisi analogi yang beda dari 19/12 dan 21/12: panggung dengan tirai, babak 1 → babak 2.
- Batch3 ke depan: 26/12 "Event system itu bel pintu" dan 28/12 "Save game itu pembatas buku" adalah analogi berikutnya. Penulis wajib pakai bentuk kalimat lain lagi selain "X itu kayak Y:" dan selain urutan "Di dunia nyata ..., di Unity ..." yang dipakai di sini. Contohnya mulai dari kejadian main game.

## Sumber (dibuka ulang dengan WebFetch, 2/12/2026)

**S1 https://docs.unity.com/en-us/engine/current/script-reference/unityengine/time/deltatime**: terbuka.
- "The interval in seconds from the last frame to the current one (Read Only)."
- "The following example rotates a GameObject around its z axis at a constant speed."
- Kode: `public float degreesPerSecond = 2.0f;` … `transform.Rotate(0, 0, degreesPerSecond * Time.deltaTime);`
- Halaman gak bilang "kalikan dengan deltaTime" dan gak menyebut beda kecepatan antar mesin, sesuai catatan Penulis. Ini mendukung "delta time, alias jeda waktu antar frame" dan caption 3 (contoh kecepatan per detik × deltaTime = "constant speed"). Cocok.

**S2 https://docs.unity.com/en-us/engine/current/manual/scripting/managing-time-and-frame-rate**: terbuka.
- "If your code makes changes in the wrong update loop or doesn't allow for variations in time, effects like movement might be too fast, too slow, or jumpy instead of smooth."
- "Updates which happen once per frame and whose frequency therefore depends on frame rate."
- Ini mendukung "kalau gerak ditambah tiap frame ... karakter lebih cepat" (update per frame frekuensinya ikut frame rate, dan gerak bisa "too fast"). Cocok.

**S3 https://en.wikipedia.org/wiki/Delta_timing**: terbuka.
- "Delta time or delta timing is a concept used by programmers in relation to hardware and network responsiveness."
- "In graphics programming, this avoids the gameplay slowing down or speeding up" (konteksnya tergantung seberapa banyak yang terjadi di layar).
- Delta time dipakai buat menghitung seberapa jauh karakter bergerak di jeda itu ("the same amount of real world time to move across the screen").
- **Kutipan yang gak dicatat Penulis, tapi justru paling langsung:** "Frame rate Dependent games have a frame rate that varies based on the computer running the software." Kalimat berikutnya berisi contoh game 300 fps "on a computer with a refresh rate of 120 hertz (Hz)" yang jadi 150 fps di layar 60 Hz.
- Jadi catatan batas Penulis ("Wikipedia mengaitkan ke beban kerja/refresh rate, bukan PC lain") terlalu hati-hati. Wikipedia memang menyebut frame rate beda tergantung komputer yang menjalankan.

**Putusan klaim G3 "lebih cepat di PC lain": CUKUP didukung.** Rantainya:
- frame rate beda antar komputer (S3 "varies based on the computer running the software");
- update per frame frekuensinya ikut frame rate (S2);
- kalau gak memperhitungkan variasi waktu, gerak bisa terlalu cepat (S2 "too fast");
- delta timing mencegah gameplay jadi cepat/lambat (S3).
Kalimat slide-nya kalimat bersyarat ("Kalau gerak ditambah tiap frame ..."), bukan klaim bahwa semua game begitu. Catatan: S1 cuma contoh rotasi, jadi gak bisa jadi sandaran klaim "lari". Lari itu contoh buatan kita, dan ditopang S2 + S3. Penulis sebaiknya menambah kutipan S3 di atas ke lembar sumber (catatan, gak menahan lolos).

**S4 https://docs.unity.com/en-us/engine/current/manual/working-with-scenes/creating-scenes**: terbuka.
- "Scenes are where you work with content in Unity. They are assets that contain all or part of a game or application."
- "For example, you might build a simple game in a single scene, while for a more complex game, you might use one scene per level, each with its own environments, characters, obstacles, decorations, and UI."
- Ini mendukung "satu level bisa jadi satu scene", caption 4, dan "(wadah isi game)" di kalimat pengganti. Cocok.

**S5 https://docs.unity.com/en-us/engine/current/script-reference/unityengine/scenemanagement/loadscenemode/single**: terbuka.
- "Closes all current loaded Scenes and loads a Scene."
- Komentar di contoh kode: "The SceneManager loads your new Scene as a single Scene (not overlapping). This is Single mode." Ini komentar kode, bukan kalimat deskripsi, tapi isinya ada di halaman.
- Ini mendukung "scene lama bisa ditutup". Kata "bisa" wajib dipakai, karena ini hanya berlaku di mode Single (cek 14).

## Perbaikan WAJIB

1. **G3 penutup salah logika (cek 4) dan dua kalimat isi janggal (cek 13).** Kalimat pengganti siap pakai:
   - Isi: "Kalau gerak ditambah tiap frame (gambar di layar), PC yang frame-nya lebih banyak tiap detik bikin karakter lebih cepat. Kecepatannya bisa dikali delta time, alias jeda waktu antar frame, biar geraknya dihitung per detik."
   - Penutup: "Di script gerak kamu, kecepatannya udah dikali Time.deltaTime?"
   - Judul, label sumber, dan `sumber` tetap.
   - Caption 3 kalimat 2 (tidak wajib, sekalian): "Di contoh dokumentasi Unity, objek diputar pakai kecepatan per detik yang dikali Time.deltaTime, jadi putarannya tetap rata walau jumlah frame naik-turun."
2. **G1: judul ganti ke gejala alat ngetes (cek 3, 9), daftar jangan pas tiga (cek 15), kalimat janggal (cek 13).** Isinya saran tanpa fakta, jadi tetap tanpa sumber. Kalimat pengganti siap pakai:
   - Judul: "Game baru dibuka, karakternya langsung di depan bos?" (8 kata)
   - Butir 1: "Karakter mulai dari titik awal level?"
   - Butir 2: "Mode kebal buat ngetes udah dimatiin?" (tetap)
   - Butir 3: "Tulisan debug (catatan ngecek kode) udah hilang dari layar?"
   - Butir 4 (baru, saran, tanpa fakta): "Tombol pintas buat lompat level udah dihapus?"
   - Penutup: "Pernah lupa matiin apa sebelum kirim game ke teman?"
   - Caption 1: "Sebelum kirim game ke teman, cek dulu alat ngetes yang masih nyangkut, misalnya titik mulai karakter, mode kebal, tulisan debug (catatan buat ngecek kode), dan tombol pintas lompat level. Kalau kelewat, teman kamu bisa langsung muncul di depan bos dalam keadaan gak bisa mati. Pernah lupa matiin apa sebelum kirim game ke teman? #GameDev #IndieGameDev #PemulaGameDev #late30studio"
3. **G4: ganti kerangka kalimat analogi (cek 9), judul kontradiktif (cek 3), "bisa ditutup" (cek 14), jelasin "scene" (cek 11), dan penutup janggal (cek 4).** Kalimat pengganti siap pakai:
   - Judul: "Level dua masih satu scene sama level satu?" (8 kata)
   - Isi: "Di teater, tiap babak punya dekorasi dan pemainnya sendiri. Di Unity, satu level bisa jadi satu scene (wadah isi game), dan scene lama bisa ditutup pas ganti level."
   - Penutup: "Kalau dipecah per level, game kamu butuh berapa scene?"
   - Label sumber dan `sumber` tetap ("Sumber: Unity Docs, Scenes").
   - Caption 4, kalimat terakhir: "Kalau dipecah per level, game kamu butuh berapa scene?" Dua kalimat pertama tetap.
G2 tetap, gak ada perbaikan wajib.

## Catatan (gak menahan lolos)
1. **Lembar sumber:** tambahkan kutipan S3 "Frame rate Dependent games have a frame rate that varies based on the computer running the software." sebagai dasar judul G3. Perbaiki juga catatan batasnya.
2. **Panjang setelah perbaikan:** G1 37, G3 41, dan G4 38 kata, lewat dari patokan 20–30. Kalau Desainer kesempitan di G3, kalimat "Kecepatannya bisa dikali ..." tetap di slide karena itu payoff judul. Yang boleh dipendekkan "(gambar di layar)" jadi "(gambar)". Jangan hapus penjelasan delta time.
3. **Desainer:**
   - G1 checklist harus beda komposisi dari 7/12, 10/12, 14/12, dan 20/12. Ide: layar game dengan tempelan label alat ngetes yang dicabut satu per satu, bukan daftar centang di kertas.
   - G3 dua layar dengan jarak lari beda. Jangan strip fps (3/12) dan jangan loop (14/12).
   - G4 panggung dengan tirai babak 1 → babak 2, beda dari lampu lalu lintas (19/12) dan tumpukan piring (21/12).
4. **Untuk Sari:**
   - 25/12 sore (volume suara) adalah KESALAHAN audio kedua dalam tiga hari.
   - 25/12 siang (checklist itch.io) adalah kemunculan kelima keluarga "kasih game ke orang lain". Sebaiknya sudutnya halaman rilis (judul, gambar sampul, deskripsi), bukan cek build.
   - Analogi 26/12 dan 28/12 wajib pakai bentuk kalimat baru.
5. Kalau Desainer mengubah kalimat, Satpam wajib cek ulang versi baru sebelum render atau penilaian. Putaran 2: jalankan cek-bahasa lagi pada berkas final dan catat SHA256 barunya.
