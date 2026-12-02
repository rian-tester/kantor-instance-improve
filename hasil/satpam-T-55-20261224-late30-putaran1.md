# Satpam T-55-20261224 late30, putaran 1

Tanggal cek: 2/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-55-20261224-late30-final.json
SHA256: 84d0bbb3044ccc18c80945e682621d35157a7b4a06cfc201263bb30ef8dd50c6
Salinan yang diperiksa (isi sama persis, SHA256 sama, dicek `sha256sum`): hasil/naskah-T-55-20261224-late30-final-putaran1.json
Lembar sumber: hasil/sumber-T-55-20261224-late30.md
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-54-penulis.md, hasil/brief-T-55-penggantian.md (yang terakhir menang kalau bentrok), kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, .claude/skills/anti-slop-indo/SKILL.md, brand/brief.md, brand/selera-late30.md.
Tema 24/12 (batch3): TIPS catat bug saat main sendiri / DEFINISI hitbox dan hurtbox / PERTANYAAN karakter game favorit / MITOS "Pixel art itu gampang".

## Putusan: BELUM LOLOS
Cek-bahasa 0 temuan. Kedua sumber terbuka dan kelima kutipan S1 serta keempat kutipan S2 ketemu persis. Struktur rapi. Yang nahan:
- G1 sekerangka dengan 18/12 G4: sama-sama TIPS, sama-sama "catat pas main", dan sama-sama bertumpu pada ingatan ("apa yang kamu ingat?" vs "masih ingat langkah sebelumnya?"). Judulnya juga berakhiran "ngapain?" seperti 13/12 G1. Judul "Bug tadi" merujuk ke bug yang gak ada konteksnya.
- G2 ditulis pasti ("Pukulan baru masuk kalau ..."), padahal sumber bilang "typically" dan "may only land", dan istilahnya gak baku. Akun ini sendiri, di 17/12 G3, menyebut kotak di badan karakter sebagai "hitbox". Tanpa pelemahan, 24/12 kelihatan membantah 17/12.
- Caption 4 memakai fakta anti-aliasing ("tepi garis yang kasar bisa dihaluskan ..."). Itu topik 27/12 FAKTA "Apa itu anti-aliasing?", jadi jatahnya kepakai tiga hari lebih awal.
- Caption 2 penutup "area kenanya" bikin pendengar nanya "maksudnya?".
Kalimat yang kena kurang dari setengah (sekitar 9 dari 27), jadi cukup ditambal, gak perlu ditulis ulang.

## Alat
- cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261224-late30-final.json` hasilnya `[]` (0 temuan).
- cek-naskah belum bisa jalan karena index.html belum ada. Struktur dicek manual (cek 2). Setelah Desainer selesai, cek-naskah wajib dijalankan.
- Semua kalimat pengganti di bawah (wajib + yang disarankan) sudah diuji di naskah uji scratchpad. Hasil cek-bahasa versi uji: `[]` (0 temuan). Kalau Penulis memakainya persis, cek-bahasa tetap wajib dijalankan lagi di berkas final, lalu catat SHA256 barunya.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur | Ya (manual) | Keempat `teks[0]` = "late30_studio". G2 label terakhir "Sumber: Wikipedia, Collision detection" (38 karakter) sama persis dengan `sumber`. G4 "Sumber: Wikipedia, Pixel art" (28) juga sama persis. G1 dan G3 `sumber` "" tanpa label. Caption 4 baris urut gambar: 3/3/2/2 kalimat, hashtag 5/5/4/5. Tipe tips/definisi/pertanyaan/mitos sesuai tema 24/12. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya, ada catatan | G1 "Bug tadi muncul gara-gara kamu ngapain?" (6), G2 "Gimana game tahu pukulan kamu kena?" (6), G3 "Kalau bisa nongkrong bareng satu karakter game, siapa?" (8), G4 "“Pixel art cuma kotak-kotak, pasti gampang”" (6). G2 kuat. G1: "tadi" merujuk ke bug tertentu yang gak ada di gambar, padahal gambar ini harus bisa dimengerti sendirian. Kata "bug" baru dijelasin di isi, bukan di judul. Ini masih wajar karena "nge-bug" udah umum di kalangan gamer, dan penjelasannya ada di kalimat pertama isi. |
| 4 | Penutup spesifik, membayar janji cover | Ya, ada catatan | G1: judul nanya "ngapain?", isi jawab "catat langkah terakhir", lalu penutup nanya ingatan lagi ("masih ingat langkah sebelumnya?"). Penutupnya ngulang judul, bukan hasil baru. G2 "Kalau dua pukulan saling tabrakan, di game kamu siapa yang kena?" spesifik dan berdasar "trading or cancelling blows". G3 oke. G4 "Coba gambar muka senyum, lalu geser satu piksel di mulutnya. Masih senyum?" bagus: membantah mitos lewat percobaan. |
| 5 | Sumber dibuka sendiri dan mendukung | Ya | S1 dan S2 dibuka ulang dengan WebFetch 2/12/2026. Keduanya terbuka dan semua kutipan ketemu. Lihat bagian Sumber. |
| 6 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti | Ya | G1 "bug-nya bisa kamu munculin lagi" sudah dilemahkan pakai "bisa". G3 cuma pertanyaan. Gak ada angka. |
| 7 | Tanpa harga/promo/klaim produk/"terbaik"/bajakan; register | Ya, ada catatan | Gak ada harga, promo, atau bajakan. Register kamu/gak/aja konsisten, gak ada saja/tidak/sudah/Anda/lu. Catatan: G3 penutup "Kira-kira kalian bakal ngobrolin apa?" Maksudnya "kamu dan karakternya", tapi di gambar mandiri "kalian" bisa kebaca sapaan ke penonton, padahal register brand "kamu". Caption 2 "sedangkan" dan G1 "Dengan catatan itu" agak resmi. |
| 8 | Pilihan/butir kalimat utuh | Ya | Gak ada pilihan atau checklist hari ini. G3 kalimat tanya utuh. |
| 9 | Gak mengulang sudut/kerangka hari lain | **Tidak** | G1 sekerangka dengan 18/12 G4 (wajib). Caption 4 menyerobot topik 27/12 (wajib). G2 dan G4 aman, dengan catatan Desainer. Lihat Kemiripan. |
| 10 | Isi 1–2 kalimat, isi+penutup sekitar 20–30 kata | Ya, ada catatan | G1 33, G2 27, G3 25, G4 32 kata. Setelah perbaikan: G1 35, G2 28, G3 26, G4 tetap 32. |
| 11 | Istilah asing dijelaskan | Ya | "bug (kesalahan di game)", "hitbox (area serangan, misalnya tinju)", "hurtbox (area badan lawan yang bisa kena)". "Pixel art" dan "piksel" gak dijelasin, tapi umum dan udah dipakai di 20/12 serta 21/12. |
| 12 | Label sumber satu baris, sekitar 45 karakter | Ya | 38 / 28 karakter. Label G2 sama persis dengan 17/12 G3. Wajar, karena sumbernya memang artikel yang sama, tapi topiknya beda (lihat Kemiripan). |
| 13 | Tes baca keras | **Tidak** (kecil) | Lihat daftar kalimat janggal di bawah. |
| 14 | Klaim di slide bersumber sesuai kutipan | **Tidak** (G2) | G2 "Pukulan baru masuk kalau hitbox ... nyentuh hurtbox ..." ditulis sebagai aturan pasti. Sumber S1: "the term hitbox is typically reserved for those which deal damage", "an attack **may** only land if ...", dan "The term is not standardized across the industry; some games reverse their definitions". Batas ini penting supaya gak menyesatkan, karena 17/12 G3 di akun yang sama menyebut kotak di badan sebagai "hitbox". Jadi kalimat utamanya wajib dilemahkan ("Biasanya, ..."). Batas lengkapnya cukup di caption 2, dan itu udah ada. G4 cocok dengan S2. |
| 15 | Anti-slop | Ya | Gak ada pembuka pasaran, ajakan template, atau daftar pas tiga. G4 "Kelihatannya simpel, padahal ..." masih wajar. |

### Tes baca keras: kalimat janggal dan versi perbaikannya
1. G1 judul "Bug tadi muncul gara-gara kamu ngapain?": "tadi" bikin pembaca nanya "bug yang mana?". Ganti: "Bug-nya gak muncul lagi pas mau dibenerin?"
2. G1 "Dengan catatan itu, bug-nya bisa kamu munculin lagi buat dicek.": "Dengan catatan itu" kebaca terjemahan "With that note". Ganti: "Dari catatan itu, kamu bisa ngulang langkahnya sampai bug-nya muncul lagi."
3. G1 "coba catat langkah terakhir sebelum bug itu muncul": "langkah terakhir" masih abstrak, padahal caption 1 udah punya detail nyata (tombol yang ditekan, posisi karakter). Pindahkan detail itu ke slide.
4. Caption 1 "Bug, alias kesalahan di game, yang cuma muncul sekali bikin bingung pas mau dibenerin.": subjeknya panjang dan kalimatnya numpuk. Kalimat berikutnya "tulis tombol ..." perintah ketus, padahal ATURAN 6 minta "coba".
5. Caption 2 "Serangan mana di game kamu yang area kenanya paling susah diatur?": "area kenanya" gak jelas, apakah area yang mukul atau area yang dipukul. Ganti pakai istilah yang baru dijelasin: "hitbox-nya".
6. G3 "Gak harus jagoan utamanya.": kalimat 4 kata tanpa subjek. Kalau diucapkan masih wajar, tapi pembuka isi kebaca kayak sambungan dari kalimat yang gak ada. Saran (tidak wajib): "Karakternya gak harus jagoan utama."
7. G3 "Kira-kira kalian bakal ngobrolin apa?": lihat cek 7. Saran (tidak wajib): "Kira-kira kamu bakal ngobrolin apa sama dia?"
Yang masih wajar: G2 judul dan penutup, G4 seluruhnya, caption 3.

## Kemiripan (hasil/eksperimen-jam-posting-tabel.md, naskah late30 T-54 3–16/12, naskah T-55 late30 17–23/12, tema batch3 25–31/12)

**G1 sekerangka dengan 18/12 G4 (wajib).**
- 18/12 G4 TIPS "Abis main game orang, apa yang kamu ingat?": "Pas main, siapin catatan di HP ...", penutup "Malam ini, momen apa yang mau kamu catat?"
- 24/12 G1 TIPS "Bug tadi muncul gara-gara kamu ngapain?": "coba catat langkah terakhir ...", penutup "masih ingat langkah sebelumnya?"
- Jenisnya sama (TIPS), sarannya sama (catat pas main), dan bingkainya sama (ingatan). Judul "...kamu ngapain?" juga kerabat 13/12 G1 "Besok buka scene, lupa lagi ngapain?" (catatan sesi). Ke depan, 25/12 malam TIPS "Tulis catatan perubahan tiap sesi kerja" masuk keluarga yang sama.
- Isinya baru, karena ngulang bug supaya bisa dicek belum pernah dibahas, dan temanya memang dari Sari. Yang wajib diganti bingkainya: pakai gejala "bug yang gak mau muncul lagi" (reproduksi), bukan "kamu ingat/ngapain".
- Beda dari 23/12 G1 (sisa alat ngetes sebelum kirim game): itu soal bersih-bersih, ini soal ngulang bug. Aman.
- Beda dari 29/12 MITOS "Ada bug berarti kamu gagal" dan 29/12 FAKTA asal-usul "bug": G1 gak menyentuh asal-usul atau perasaan gagal. Aman. Catatan untuk Sari ada di bawah.

**Caption 4 menyerobot 27/12 FAKTA anti-aliasing (wajib).**
- Caption 4: "tepi garis yang kasar bisa dihaluskan dengan nambahin piksel satu per satu pakai tangan" = kutipan S2 "anti-aliasing (AA) where strong edges are softened by manually placing pixels".
- 27/12 siang FAKTA "Apa itu anti-aliasing?". Kalau caption 24/12 udah ngasih jawabannya, 27/12 mengulang. Ganti dengan isi S2 yang udah dipakai slide.

**G2 vs 17/12 G3 dan 7/12 G2 (aman, catatan Desainer).**
- 7/12 G2 collider ("Kenapa karakter gak nembus tembok?", pagar gak kelihatan). 17/12 G3 KESALAHAN hitbox kegedean ("kotak gak kelihatan"). 24/12 G2 DEFINISI pembagian hitbox vs hurtbox. Ini kemunculan ketiga keluarga deteksi tabrakan, tapi sudutnya baru: dua jenis area dan kapan pukulan masuk. Kalimatnya gak ada yang kembar, dan Penulis sengaja gak pakai "kotak gak kelihatan".
- Label sumber sama dengan 17/12 G3 karena artikelnya sama. Ini wajar.
- Risiko konsistensi istilah ditangani lewat perbaikan wajib 2 ("Biasanya, ...").
- Desainer: jangan pakai kotak besar di badan karakter (17/12) atau pagar (7/12). Pakai dua petarung, area merah di tinju dengan label "hitbox", area lain di badan lawan dengan label "hurtbox", dan titik sentuhnya disorot.

**G4 vs mitos berkutip 18/12, 20/12, 22/12 (aman, catatan Desainer).**
- 18/12 "“Game bagus harus punya cerita rumit”", 20/12 "“Harus lulusan IT buat bikin game”", 22/12 "“Kerja seharian, mana sempat bikin game”". Ketiganya mitos soal "siapa yang boleh/bisa mulai". 24/12 mitos soal teknik, dan bantahannya lewat cara kerja plus percobaan, bukan "Gak harus." (18/12), bukan "Engine gak nanya ijazah." (20/12), dan bukan contoh tokoh (22/12). Sudutnya beda.
- Bentuk judul "X, Y" berkoma mirip 22/12 dan 12/12 ("“Gak bisa gambar, gak bisa bikin game”"). Masih diterima.
- Kepadatan pixel art: 20/12 G2 (filter Point), 21/12 G2 (palet NES), 24/12 G4, lalu 27/12 anti-aliasing. Sudut 24/12 baru (penempatan piksel), dan palet atau filter gak dipakai.
- Desainer: jangan pakai perbandingan buram vs tajam (20/12) atau deretan kotak palet (21/12). Pakai dua muka senyum 8x8 berdampingan dengan satu piksel mulut digeser dan panah ke piksel itu, beda dari komposisi mitos 18/12, 20/12, dan 22/12.

**G3 (aman).** PERTANYAAN karakter belum pernah muncul di 3–23/12. Yang terdekat: 17/12 G4 lagu game, 19/12 G4 begadang, 22/12 G1 santai/menantang. Bingkai "nongkrong" baru. Catatan untuk Sari: contoh "Pedagang yang cuma muncul sebentar" itu NPC, dan 28/12 siang DEFINISI "Apa itu NPC?" sebaiknya gak pakai contoh pedagang.

**Pola lain yang diminta dicek.**
- "X, kok Y?": gak ada di 24/12. Aman. Judul pengganti G1 juga tanpa "kok" dan tanpa "Baru X, udah Y?".
- Penutup "sebut judul" (17/12 G4 "Tulis judul game-nya"): gak ada. G3 nanya nama karakter lewat judul, tapi penutupnya soal obrolan. Aman.
- "Mulai kecil": gak ada. Aman.
- Definisi "Itu X:" (17/12) dan "namanya X" (21/12 G1): G2 pakai kalimat syarat "Pukulan baru masuk kalau ...". Aman.
- "Di Rogue ... caranya pakai ..." (22/12 G2): G2 gak pakai urutan contoh lalu "caranya pakai". Aman.
- "X itu kayak Y:" (19/12, 21/12, 23/12): gak ada. Aman.

## Sumber (dibuka ulang dengan WebFetch, 2/12/2026)

**S1 https://en.wikipedia.org/wiki/Hitbox**: terbuka. Halaman ini dialihkan ke artikel "Collision detection", bagian Hitbox di bawah Video games. Semua kutipan ketemu:
- "A hurtbox is a hitbox used to detect incoming sources of damage."
- "In this context, the term hitbox is typically reserved for those which deal damage."
- "For example, an attack may only land if the hitbox around an attacker's punch connects with one of the opponent's hurtboxes on their body"
- "opposing hitboxes colliding may result in the players trading or cancelling blows"
- "The term is not standardized across the industry; some games reverse their definitions of hitbox and hurtbox, while others only use "hitbox" for both sides."
- Ini mendukung definisi G2, contoh tinju, penutup G2 (pertanyaan, berdasar "trading or cancelling blows"), dan caption 2. Kata "typically" dan "may" yang jadi alasan perbaikan wajib 2.

**S2 https://en.wikipedia.org/wiki/Pixel_art**: terbuka. Semua kutipan ketemu:
- "images are built using pixels as the only building block."
- "usually requiring deliberate control over the placement of each individual pixel."
- "When purposefully editing in this way, changing the position of a few pixels can have a large effect on the image."
- "Other common techniques include anti-aliasing (AA) where strong edges are softened by manually placing pixels"
- Artikel gak menyebut pixel art gampang atau susah. Artikel cuma bilang prosesnya "more careful and deliberate placement of pixels compared to other forms of digital art". Slide gak mengklaim "susah" dan cuma membantah "pasti gampang" lewat cara kerjanya. Cocok.

## Perbaikan WAJIB

1. **G1: ganti bingkai ingatan jadi reproduksi bug (cek 9), judul "tadi" (cek 3, 13), penutup yang ngulang judul (cek 4), dan "Dengan catatan itu" (cek 13).** Tanpa sumber, tanpa angka. Kalimat pengganti siap pakai:
   - Judul: "Bug-nya gak muncul lagi pas mau dibenerin?" (7 kata)
   - Isi 1: "Begitu nemu bug (kesalahan di game), coba catat tombol yang barusan kamu tekan dan posisi karakternya."
   - Isi 2: "Dari catatan itu, kamu bisa ngulang langkahnya sampai bug-nya muncul lagi."
   - Penutup: "Bug mana yang paling susah kamu munculin lagi?"
   - `sumber` tetap "".
   - Caption 1: "Bug, alias kesalahan di game, paling bikin bingung kalau cuma muncul sekali, terus hilang pas mau dibenerin. Pas main game kamu sendiri, coba tulis tombol yang kamu tekan dan posisi karakter sebelum bug-nya muncul. Bug mana yang paling susah kamu munculin lagi? #GameDev #Debugging #PemulaGameDev #IndieGameDev #late30studio"
2. **G2: lemahkan klaim utama sesuai "typically/may" (cek 14).** Kalimat pengganti siap pakai:
   - Isi: "Biasanya, pukulan baru masuk kalau hitbox (area serangan, misalnya tinju) nyentuh hurtbox (area badan lawan yang bisa kena)."
   - Judul, penutup, label sumber, dan `sumber` tetap.
3. **Caption 2: "area kenanya" (cek 13).** Kalimat terakhir sebelum hashtag diganti jadi: "Di game kamu, serangan mana yang hitbox-nya paling susah diatur?" Dua kalimat pertama dan hashtag tetap.
4. **Caption 4: buang anti-aliasing supaya 27/12 gak kepakai duluan (cek 9).** Caption 4 utuh: "Di pixel art, piksel jadi satu-satunya bahan gambar, jadi tiap piksel biasanya dipasang satu per satu dengan sengaja. Geser beberapa piksel aja, gambarnya bisa berubah jauh. Pernah coba bikin pixel art, bagian mana yang paling lama kamu utak-atik? #PixelArt #GameArt #GameDev #PemulaGameDev #late30studio" (didukung kutipan S2 1–3). Kutipan AA di lembar sumber S2 boleh tetap ada sebagai catatan, tapi tandai "tidak dipakai, jatah 27/12".

G4 slide tetap, gak ada perbaikan wajib.

## Disarankan (gak menahan lolos, sudah diuji cek-bahasa)
- G3 isi: "Karakternya gak harus jagoan utama. Pedagang yang cuma muncul sebentar juga boleh, asal kamu betah lama-lama bareng dia."
- G3 penutup: "Kira-kira kamu bakal ngobrolin apa sama dia?"
- G3 judul, `sumber` "", dan caption 3 tetap.

## Catatan
1. **Panjang setelah perbaikan:** G1 35, G2 28, G3 26, dan G4 32 kata. G1 sedikit lewat patokan. Kalau Desainer kesempitan, "barusan" boleh dibuang, tapi "tombol ... dan posisi karakternya" jangan dibuang karena itu payoff judul.
2. **Desainer:** G1 jangan pakai catatan HP (18/12 G4) atau kertas checklist. Pakai layar game dengan karakter di satu titik dan jejak tombol (← ← A) yang ditulis di pinggir. G2 dan G4 lihat Kemiripan.
3. **Untuk Sari:**
   - Bug muncul tiga kali dalam enam hari: 24/12 G1, 29/12 siang MITOS "Ada bug berarti kamu gagal", dan 29/12 sore FAKTA asal-usul "bug". Dua yang di 29/12 jatuh di hari yang sama. Sebaiknya salah satu digeser.
   - 25/12 malam TIPS "Tulis catatan perubahan tiap sesi kerja" adalah kemunculan keempat keluarga "catat" (13/12, 18/12, 24/12). Sebaiknya bingkainya bukan ingatan atau "catat pas main".
   - 27/12 FAKTA anti-aliasing: setelah perbaikan 4, jatahnya aman. Sebaiknya ambil sudut tepi bergerigi di game 3D, bukan pixel art manual (pixel art sudah 20, 21, dan 24/12).
   - 28/12 DEFINISI NPC: jangan pakai contoh pedagang (dipakai 24/12 G3).
4. Putaran 2: jalankan cek-bahasa lagi di berkas final, catat SHA256 baru, dan simpan salinan putaran2. Kalau Desainer mengubah kalimat, Satpam wajib cek ulang versi baru sebelum render atau penilaian. Batas owner: maksimal 3 putaran.
