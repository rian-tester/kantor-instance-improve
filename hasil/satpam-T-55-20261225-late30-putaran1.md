# Satpam T-55, late30_studio, 25/12/2026 (hari 24), putaran 1

Diperiksa 02/12/2026. Brief: hasil/brief-T-54-satpam.md + hasil/brief-T-55-penggantian.md (yang kedua menang).

## Putusan: BELUM LOLOS

Alasannya: ada klaim publik tanpa sumber (caption 2, slide 4, caption 4), satu kutipan sumber yang dilebihkan ("maksimal" untuk saran yang "not required"), label G1 kepanjangan, penutup G2 sama persis dengan caption 2 dan mengulang sudut 15/12 G4, serta pola judul dan penutup yang kerabat dengan hari-hari sebelumnya.

## Berkas
- Naskah diperiksa: hasil/naskah-T-55-20261225-late30-final.json
- SHA256: d289d6a6974f5ee57391eb9740a690a78e0d8d42570d420d0d06e01473c85499
- Salinan: hasil/naskah-T-55-20261225-late30-final-putaran1.json (SHA256 sama)
- Sumber: hasil/sumber-T-55-20261225-late30.md
- cek-bahasa (`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261225-late30-final.json`): `[]`, 0 temuan. Alat ini tidak menangkap masalah sumber dan pengulangan di bawah.
- cek-naskah: belum jalan karena carousel/karya/T-55-20261225-late30/index.html belum ada. Struktur dicek manual.
- Naskah uji Satpam (bukan versi final, hanya untuk mengetes kalimat pengganti): /tmp/claude-1001/-home-kantor-kantor/240637ea-4a17-58ac-9ce2-5c4bc2e51267/scratchpad/naskah-T-55-20261225-late30-uji-satpam1.json, cek-bahasa `[]`.

## Hasil buka ulang sumber (WebFetch 02/12/2026)
| Kode | URL | Bisa dibuka? | Kutipan yang ketemu | Mendukung? |
|---|---|---|---|---|
| S1 | https://en.wikipedia.org/wiki/Isometric_video_game_graphics | ya | "produce a three-dimensional (3D) effect through parallel projection; which angles the viewpoint to reveal facets of the environment that would otherwise not be visible from a top-down perspective or side view." / "Because parallel projected objects do not change in size as they move about an area, there is no need for the computer to scale sprites or do the complex calculations necessary to simulate visual perspective." | ya untuk G1 dan caption 1. "Walau letaknya jauh" adalah parafrase longgar dari "as they move about an area", masih bisa diterima. Versi pengganti memakai "walau digeser jauh" supaya lebih dekat ke sumber. |
| S2 | https://git-scm.com/docs/git-commit | ya | "git-commit - Record changes to the repository" / "Though not required, it’s a good idea to begin the commit message with a single short (no more than 50 characters) line summarizing the change ... The text up to the first blank line in a commit message is treated as the commit title, and that title is used throughout Git." | ya, dengan catatan: sumber menyebutnya saran ("not required"). Caption 4 menulis "maksimal 50 karakter" sehingga terbaca seperti aturan. "Simpanan versi proyek" lebih tepat ditulis "simpanan perubahan proyek" (Record changes). |
| S3 | https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History | ya | "The `oneline` value for this option prints each commit on a single line, which is useful if you’re looking at a lot of commits." / "`--oneline`: Shorthand for `--pretty=oneline --abbrev-commit` used together." | ya untuk "tiap commit tampil satu baris" dan "berguna kalau commit-nya banyak". TIDAK mendukung "versi sebelum ada yang rusak lebih gampang dicari" (itu kesimpulan Penulis sendiri, diakui di lembar sumber). |
| itch.io docs (3 URL) | 403 | tidak | – | tidak dipakai. Benar bahwa ukuran sampul tidak ditulis. |

## Tabel cek
| No | Cek | G1 pagi FAKTA | G2 siang CHECKLIST | G3 sore KESALAHAN | G4 malam TIPS |
|---|---|---|---|---|---|
| 1 | Struktur teks[0] wordmark, judul, isi, penutup, label terakhir | ya | ya (judul, 4 butir, penutup) | ya | ya |
| 2 | Field `sumber` sama persis dengan label / kosong | ya | ya (kosong) | ya (kosong) | ya |
| 3 | Judul maks 8 kata, bukan instruksi polos | ya, 8 kata ("Peti di ujung peta segede peti di depan?"). Kata "segede" kerabat 6/12 G2 "Kursi kamu segede rumah…" | ya, 8 kata | ya, 6 kata, tapi bentuk "X, Y?" (lihat W6) | ya, 6 kata |
| 4 | Penutup spesifik, nyambung ke janji judul | TIDAK: polling A-atau-B, tidak melunasi soal peti (W4) | TIDAK: sama persis dengan caption 2, sudut pitch 15/12 G4 (W5) | ya ("Coba main pakai headset…") | ya ("Commit terakhir kamu judulnya apa?") |
| 5 | Klaim publik bersumber terbaca | ya (S1) | caption 2: TIDAK (W2) | slide: "suara sering dicek satu-satu" = generalisasi tanpa sumber (W7) | slide + caption: TIDAK untuk "versi sebelumnya lebih gampang dicari" (W3); caption "maksimal" melebihkan sumber (W8) |
| 6 | Label sumber ≤ ~45 karakter | TIDAK: 48 karakter (W1) | – | – | ya, 41 karakter |
| 7 | Tanpa harga/promo/klaim produk/bajakan | ya | ya | ya | ya |
| 8 | Register kamu/gak/udah, tanpa saja/tidak/sudah/Anda/lu | ya | ya | ya | ya |
| 9 | Istilah asing dijelaskan | "isometric" dijelaskan; "proyeksi paralel" di caption 1 tidak dijelaskan | itch.io tidak dijelaskan di slide (caption menjelaskan dengan klaim tanpa sumber) | ya | commit dijelaskan |
| 10 | Panjang isi + penutup ~20–30 kata | ya | – | ya | TIDAK, sekitar 37 kata |
| 11 | Caption maks 3 kalimat + 3–5 hashtag | ya | ya | ya | ya |
| 12 | Tidak mengulang sudut/kerangka (tabel 2–16/12, late30 17–24/12, tema 26–31/12) | catatan W4/W9 | catatan W5/W10 | catatan W6/W11 | catatan W12 |

## Tes baca keras
- Caption 1: "biar sisi yang gak kelihatan dari atas atau samping ikut kelihatan" terdengar seperti terjemahan "to reveal facets…" kata per kata. Perbaikan: "jadi sisi benda yang gak kelihatan dari atas lurus atau dari samping ikut kelihatan."
- Caption 1: "lewat proyeksi paralel" adalah istilah tanpa penjelasan. Buang saja, karena "sudut pandang miring dari atas" sudah cukup.
- Caption 2: "situs tempat banyak game indie dirilis, orang biasanya lihat halaman game kamu dulu" terdengar seperti laporan, dan klaimnya tidak bersumber.
- Slide 4: kalimat isi kepanjangan (kurung + contoh + kalimat kedua). Kalau dibacakan ke teman, napasnya habis di tengah.
- Selebihnya terdengar wajar, seperti orang ngomong.

## Perbaikan WAJIB
W1. G1 label "Sumber: Wikipedia, Isometric video game graphics" = 48 karakter. Ganti jadi "Sumber: Wikipedia, Isometric game graphics" (42). Field `sumber` harus ikut sama persis. URL lengkap tetap ada di lembar sumber.

W2. Caption 2: "Di itch.io, situs tempat banyak game indie dirilis, orang biasanya lihat halaman game kamu dulu sebelum download." mengandung dua klaim tanpa sumber (soal "banyak game indie" dan perilaku "orang biasanya…"). Docs itch.io 403, jadi kalimat ini harus dibuang atau diganti kalimat saran tanpa klaim. Kalau mau menjelaskan itch.io, Penulis wajib membaca sumber baru (mis. Wikipedia itch.io) dan mencatatnya di lembar sumber. Satpam tidak menambah fakta.

W3. G4 slide: "Kalau lompatannya jadi rusak, versi sebelumnya lebih gampang dicari di riwayat." dan caption 4 "jadi versi sebelum ada yang rusak lebih gampang dicari" adalah kesimpulan sendiri yang tidak ada di S2/S3, dan sudutnya ("proyek rusak, balik ke versi lama") kerabat 7/12 G1 "Proyek rusak, backup terakhir minggu lalu?" serta version control 20/12 G4 (Library). Ganti dengan isi yang bersumber: judul commit dipakai Git (S2), dan --oneline menampilkan satu baris per commit yang berguna kalau commit-nya banyak (S3).

W4. G1 penutup "Kamu lebih betah main dari sudut miring, atau dari samping?" (dan caption 1 yang sama persis) adalah polling A-atau-B, kerangkanya kerabat 22/12 G1 ("pilih game santai atau menantang?" / "capek atau yang pengin ditantang?"). Penutup ini juga tidak melunasi janji judul soal peti. Ganti dengan penutup yang memakai fakta S1 (gambar gak perlu diubah ukurannya) dan memberi langkah buat orang yang bikin game.

W5. G2 penutup "Satu kalimat buat jelasin game kamu, bunyinya gimana?" sama persis dengan kalimat terakhir caption 2. Sudutnya (pitch satu kalimat) juga mengulang 15/12 G4 "Ide game kamu susah dijelasin?", dan bentuknya "X, Y?". Ganti dengan penutup yang merujuk ke checklist ini, lalu bedakan dengan caption.

W6. G3 judul "Musiknya pelan, ledakannya bikin kuping kaget?" memakai bentuk "X, Y?" yang sudah dipakai berkali-kali: 23/12 G1 "Game baru dibuka, karakternya langsung di depan bos?", 21/12 G4 "Toko udah jadi, musuhnya belum bisa dilawan?", 19/12 G2 "Baru main, udah disuruh hafal semua tombol?", 20/12 G1, 22/12 G1. Ganti bentuk judulnya.

W7. G3 slide: "Pas ngetes, suara sering dicek satu-satu." adalah generalisasi perilaku tanpa sumber ("sering"). "ledakannya bisa jauh lebih keras dari musik" masih aman karena pakai "bisa". Ubah jadi kalimat bersyarat ("Kalau tiap suara dicek satu-satu…"). Caption 3 kalimat 1 juga perlu ikut diubah.

W8. Caption 4: "pesannya bisa diawali satu baris pendek, maksimal 50 karakter" padahal sumbernya bilang "Though not required, it’s a good idea… (no more than 50 characters)". Tulis sebagai saran dokumentasi: "dokumentasinya nyaranin … gak lebih dari 50 karakter". "Simpanan versi proyek" ganti jadi "simpanan perubahan proyek" (Record changes).

## Catatan kemiripan (tidak wajib diubah di naskah, tapi wajib diperhatikan Desainer/Sari)
W9. G1 judul "segede" kerabat kata dengan 6/12 G2 "Kursi kamu segede rumah di engine game?". Di pengganti, kata itu diganti.
W10. G2 masih masuk keluarga "kasih game ke orang lain" + checklist (14/12 G4 build sebelum upload, 23/12 G1 cek sebelum kirim ke teman, 7/12 G3, 10/12 G3). Sudut halaman rilis (judul, sampul, deskripsi, screenshot) sudah dipilih Sari dan memang beda dari cek build, jadi bisa diterima. Tapi kerangkanya (judul tanya + 4 butir tanya + penutup tanya) sama dengan 23/12 G1 dan 18/12 G3, yang tayang hanya dua hari sebelumnya. Desainer WAJIB memakai komposisi lain (mis. mockup halaman itch.io dengan 4 penanda), jangan daftar centang lagi.
W11. G3 adalah KESALAHAN audio kedua dalam 3 hari (23/12 G2 "Ambil koin tanpa bunyi “cling”…"). Sudutnya beda (keras-pelan vs tanpa bunyi), jadi masih bisa diterima, tapi ilustrasinya jangan pakai koin/speaker yang sama. Caption 3 soal pengaturan volume terpisah juga bersinggungan dengan 26/12 KESALAHAN "Game tanpa tombol pause" (sama-sama menu pengaturan). Sari perlu mencatat ini supaya 26/12 nanti tidak menyebut menu volume.
W12. G4 masuk keluarga "catat": 13/12 G1 "Besok buka scene, lupa lagi ngapain?", 18/12 G4 catat momen, 24/12 G1 catat bug, nanti juga 29/12 CHECKLIST daftar proyek dan 31/12 TIPS catat tiga pelajaran. Sudut judul commit Git cukup beda, jadi diterima, asal payoff "proyek rusak" (W3) dibuang. 28/12 ANALOGI "Save game itu pembatas buku" jangan dibikin soal versi/commit.
W13. Pola penutup "sebut judul" (17/12 G4 "Tulis judul game-nya", 24/12 G3) tidak muncul di naskah ini. Penutup G4 "Commit terakhir kamu judulnya apa?" beda konteks (judul commit, bukan judul game), jadi aman. Tidak ada pola judul "X, kok Y?" di naskah ini. Tidak ada tumpang tindih dengan tema 26–31/12 selain W11/W12. Tidak mengulang hari 1 (2/12).

## Kalimat pengganti siap pakai (sudah lolos cek-bahasa `[]` di naskah uji)
G1 (fakta)
- judul: Peti di ujung peta gak ikut mengecil?
- isi: Di game isometric, dunia dilihat miring dari atas biar kerasa 3D. Benda gak mengecil walau digeser jauh, jadi gambarnya gak perlu diubah ukurannya.
- penutup: Benda pertama yang mau kamu gambar buat peta isometric apa?
- label + field sumber: Sumber: Wikipedia, Isometric game graphics

G2 (checklist): judul dan 4 butir TETAP.
- penutup: Butir mana yang belum ada di halaman game kamu?

G3 (kesalahan)
- judul: Ledakan di game kamu bikin pemain copot headset?
- isi: Kalau tiap suara dicek satu-satu, beda keras-pelannya baru ketahuan pas musik dan ledakan bunyi bareng.
- penutup: TETAP "Coba main pakai headset. Suara mana yang bikin kamu kaget?"

G4 (tips)
- judul: TETAP "Riwayat commit kamu isinya “update” semua?"
- isi: Coba awali pesan commit (simpanan perubahan proyek di Git) dengan satu baris soal yang berubah, misalnya “Lompatan dibikin lebih tinggi”. Git pakai baris itu sebagai judul commit.
- penutup: TETAP "Commit terakhir kamu judulnya apa?"
- label + field sumber: Sumber: git-scm.com, git-commit (isi slide sekarang cuma bersandar ke S2. S3 tetap dipakai di caption dan lembar sumber.)

Caption 1: Isometric itu gaya gambar game yang ngasih kesan 3D lewat sudut pandang miring dari atas, jadi sisi benda yang gak kelihatan dari atas lurus atau dari samping ikut kelihatan. Karena benda gak berubah ukuran pas digeser, komputer gak perlu ngecilin gambarnya atau ngitung perspektif. Game isometric pertama yang kamu inget apa? #GameDev #Isometric #GameArt #PemulaGameDev #late30studio

Caption 2: Sebelum rilis di itch.io, halaman game kamu bisa dirapiin dulu: judul, sampul, deskripsi, dan screenshot. Halaman ini bisa kamu cicil dari sekarang, walau game-nya belum kelar. Bagian mana yang mau kamu isi duluan? #itchio #IndieGame #GameDev #PemulaGameDev #late30studio

Caption 3: Kalau tiap suara dicek satu-satu, beda keras-pelannya baru ketahuan waktu semuanya bunyi bareng. Coba juga kasih pengaturan volume musik dan efek suara yang terpisah, biar pemain bisa nyetel sendiri. Suara mana di game kamu yang paling sering bikin kaget? #GameAudio #SoundDesign #GameDev #PemulaGameDev #late30studio

Caption 4: Commit itu simpanan perubahan proyek di Git, dan dokumentasinya nyaranin pesan commit diawali satu baris pendek, gak lebih dari 50 karakter, yang ngerangkum perubahannya. Git pakai baris itu sebagai judul commit, dan lewat git log --oneline tiap commit tampil satu baris, jadi riwayat yang panjang lebih enak dibaca. Ada berapa commit di riwayat kamu yang judulnya cuma “update”? #Git #VersionControl #GameDev #PemulaGameDev #late30studio

Tugas Penulis setelah mengganti kalimat: perbarui lembar sumber (S1 label baru dan parafrase "digeser jauh"; S2 "simpanan perubahan"; S3 hanya di caption 4, dengan baris "riwayat yang panjang lebih enak dibaca" = "useful if you’re looking at a lot of commits"; hapus catatan "versi sebelum rusak"). Setelah itu Satpam putaran 2 menjalankan ulang cek-bahasa pada berkas final dan mencatat SHA256 baru.
