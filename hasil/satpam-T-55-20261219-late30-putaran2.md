# Satpam T-55-20261219 late30, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-55-20261219-late30-final.json
SHA256 baru: 66f8916556d52acfe1aa916e6795b8dba0a8b2d0502970a1665fbb6773f2c858 (putaran 1: d7b5447317273234ae5ec4e2b36ca4aa441c45c80829b2c8eaab38aaa8db2338)
Lembar sumber: hasil/sumber-T-55-20261219-late30.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261219-late30-final.json` keluar `[]` (0 temuan).
cek-naskah: belum bisa dijalankan (butuh carousel/karya/T-55-20261219-late30/index.html, belum ada desain). Struktur dicek manual di bawah. Wajib dijalankan begitu index.html jadi.
Aturan: hasil/brief-T-54-satpam.md, ditimpa hasil/brief-T-55-penggantian.md.

## Putusan: LOLOS DENGAN CATATAN
Perbaikan wajib putaran 1 (kerangka gambar 4 kembar 4/12 dan 13/12) sudah beres. Gambar 3 dan caption 3 makin enak dibaca keras. Gambar 1 dan 2 sesuai teks yang lolos di putaran 1. Ada satu perbaikan kecil yang disarankan kuat di caption 4 (catatan 1). Kalau diubah, jalankan ulang cek-bahasa dan catat SHA256; cukup cek kalimat itu, gak perlu putaran 3 penuh.

## Cek per gambar

| No | Cek | G1 analogi | G2 kesalahan | G3 definisi (berubah) | G4 pertanyaan (baru) |
|---|---|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | Ya | Ya | Ya |
| 2 | Struktur: teks[0] wordmark, label sumber terakhir, `sumber` = label atau kosong | Ya, "Sumber: Wikipedia, Finite-state machine" sama persis | Ya, kosong | Ya, "Sumber: Godot Docs, TileMaps dan TileSets" sama persis | Ya: wordmark, judul, isi, penutup; `sumber` kosong |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya (6) | Ya (7) | Ya (6) | Ya, "Niatnya satu ronde lagi, kok udah tengah malam?" pas 8 kata, momen yang dikenali gamer, bikin berhenti scroll |
| 4 | Penutup spesifik, satu kalimat tanya utuh | Ya | Ya | Ya | Ya, "Biasanya apa yang akhirnya bikin kamu berhenti main?" satu kalimat tanya utuh, nyambung ke janji judul (kok bisa lewat tengah malam, apa yang akhirnya menghentikan) |
| 5 | Sumber dibuka ulang dan mendukung | Ya (S1, S2 dibuka ulang 1/12) | Tanpa sumber | Ya (S3, S4, S5 dibuka ulang 1/12) | Tanpa sumber |
| 6 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti | n/a | Ya ("bisa cuma sedikit") | n/a | Ya, gak ada angka atau klaim. "bisa jadi bahan mikir" di caption pakai "bisa" |
| 7 | Tanpa harga/promo/klaim produk/"terbaik"/bajakan | Ya | Ya | Ya | Ya |
| 8 | Register kamu/gak/udah | Ya | Ya | Ya ("gak" di caption 3) | Ya ("udah", "bentar", "naruh", "tahu-tahu" idiom). Gak ada saja/tidak/sudah/Anda/lu |
| 9 | Gak mengulang sudut/kerangka hari lain | Ya | Ya (catatan Desainer putaran 1 tetap berlaku) | Ya | Ya, lihat bagian Kemiripan |
| 10 | Tes baca keras | Kedengaran orang ngomong | Kedengaran orang ngomong | Sekarang kedengaran orang ngomong (lihat bawah) | Kedengaran orang ngomong, satu frasa bisa lebih luwes (catatan 2) |
| 11 | Caption maks 3 kalimat + 3-5 tagar, urut gambar | Ya (3, 5) | Ya (3, 5) | Ya (3, 5) | Ya (3, 4: #Gamer #GameDev #IndieGame #late30studio) |

## Gambar 1 dan 2 tidak berubah
Tidak ada salinan JSON putaran 1 di hasil/ (berkas ditimpa), jadi dicocokkan dengan kutipan di lembar putaran 1. Judul, kalimat inti, penutup, label sumber, dan hitungan kata (G1 isi+penutup 32 kata, G2 sekitar 30) semuanya sama:
- G1: "Karakter kamu lompat dan nunduk barengan?" / "...cuma satu keadaan (state) yang aktif, dan pindahnya ikut aturan." / "...misalnya diam, lari, lompat. Dari lompat, boleh pindah ke mana?"
- G2: "Baru main, udah disuruh hafal semua tombol?" / "...yang nempel bisa cuma sedikit." / "Coba kenalin satu tombol dulu, terus kasih tempat latihan sebelum tombol berikutnya muncul."
Caption 1 dan 2 gak dikutip utuh di putaran 1, jadi gak bisa dicocokkan per huruf. Isinya sudah aku baca ulang dan tetap lolos semua cek.
Saran ke depan: simpan salinan naskah tiap putaran (mis. `-putaran1.json`) biar perbandingannya bisa per huruf.

## Gambar 3 dan caption 3 (berubah sejak putaran 1)
- Slide: "Tilemap itu grid kotak-kotak, kayak buku petak, yang diisi tile: potongan gambar kecil, misalnya rumput atau dinding. Kumpulan tile-nya disebut tileset."
  Tes baca keras: lolos. "kotak-kotak, kayak buku petak" itu cara orang ngejelasin grid ke teman, jauh lebih enak daripada "kisi kotak". Isi+penutup sekitar 29 kata, masuk patokan. Analogi buku petak buatan kita dan gak bertentangan dengan S3 ("a grid of tiles").
- Caption 3: "Tilemap itu grid yang diisi tile, potongan gambar kecil yang bisa dipasang berulang, dan kumpulan tile-nya disebut tileset. Jadi level 2D gak perlu digambar utuh dari nol. Kalau bikin satu tile duluan, kamu mulai dari rumput atau dinding?"
  Tes baca keras: lolos. Tabrakan "utuh vs satu per satu" sudah hilang. "gak perlu digambar utuh dari nol" didukung S5 ("instead of drawing everything individually"). "alias" juga udah gak ada di gambar 3, jadi saran 5 putaran 1 beres sendiri.

## Gambar 4 dan caption 4 (baru)
- Judul: "Niatnya satu ronde lagi, kok udah tengah malam?"
- Isi: "Jam di pojok layar terus jalan, tapi mulut masih bilang “bentar lagi”, apalagi pas hampir menang."
- Penutup: "Biasanya apa yang akhirnya bikin kamu berhenti main?"
- Caption 4: "Niatnya satu ronde lagi, tahu-tahu jam di pojok layar udah lewat tengah malam. Momen kamu naruh HP atau controller itu bisa jadi bahan mikir buat game yang lagi kamu bikin. Biasanya apa yang akhirnya bikin kamu berhenti main?"

### Kemiripan dengan hari lain (dicek ke semua naskah late30 + hasil/eksperimen-jam-posting-tabel.md)
- 4/12 img3: judul "Game apa yang bikin kamu pengin bikin game?", penutup "Sebut judul game-nya dan momen yang bikin kamu pengin mulai." Beda: pola "Game apa yang bikin kamu ...?" dan "Sebut judul game-nya ..." udah gak ada. Tidak kembar.
- 13/12 img2: penutup "Sebut judulnya, plus satu hal yang bikin kamu betah main." 19/12 nanya kebalikannya (apa yang bikin BERHENTI), tanpa minta sebut judul. Sudut beda. Tidak kembar.
- 5/12 img3 caption "Game grafik simpel apa yang pernah bikin kamu begadang?": kata "begadang" udah gak dipakai, dan 19/12 gak nanya judul game. Tidak kembar.
- 15/12 img3: "Bagian paling susah bikin game, menurutmu?" / "Pilih satu, lalu ceritain kapan terakhir kamu mentok di situ." Topik dan kerangka beda. Tidak kembar.
- 16/12 img4: "Blender atau Maya buat mulai modeling?" pertanyaan pilihan alat. Beda. Tidak kembar.
- 17/12 img4 (batch yang sama): "Lagu game apa yang masih nempel di kepala?" / "Tulis judul game-nya, ...". Beda. Tidak kembar.
- 16/12 autoaja img2 "Pembeli chat tengah malam, nunggu balasan?" ada "tengah malam" juga, tapi akun lain dan topik lain. Aman.
- Catatan kecil: pola judul "X, kok Y?" sudah sering dipakai late30 di tipe lain (3/12 "Model sama, kok tampilannya beda?", 4/12 dua kali, 9/12, 14/12 "Kamu diam, kok game-nya tetap jalan?"). Ini pertama kali di tipe PERTANYAAN dan momennya beda, jadi gak aku jadikan alasan belum lolos. Buat tanggal 20-31/12, Penulis sebaiknya ganti pola pembuka biar "kok" gak jadi ciri tiap minggu.

## Catatan (gak bikin gagal, tapi disarankan)
1. Caption 4, kalimat 2: "Momen kamu naruh HP atau controller itu bisa jadi bahan mikir buat game yang lagi kamu bikin."
   Iya, terlalu sempit. Pemain PC (keyboard/mouse) gak "naruh" apa-apa, padahal audiens late30 banyak yang main dan bikin game di PC. Arah: lepas dari alatnya, misalnya "Momen kamu akhirnya berhenti main itu bisa jadi bahan mikir buat game yang lagi kamu bikin." (ini arah, keputusan kata tetap di Penulis). Abis diubah, jalankan cek-bahasa lagi dan catat SHA256.
2. Isi gambar 4: "tapi mulut masih bilang “bentar lagi”" lolos tes baca keras, tapi "mulut masih bilang" agak berjarak. Pilihan yang lebih luwes: "tapi kamu masih bilang “bentar lagi”". Opsional.
3. Desainer: gambar 1 ("State machine itu kayak lampu lalu lintas") dan gambar 3 ("grid kotak-kotak, kayak buku petak") sama-sama pakai "itu kayak" di hari yang sama. Teksnya gak masalah, tapi ilustrasi gambar 3 jangan dibikin bentuk analogi berdampingan (benda nyata di sebelah benda game) kayak gambar 1. Gambar 3 cukup grid level dengan beberapa tile rumput/dinding yang diulang.
4. Desainer gambar 4: "jam di pojok layar" enak dijadikan jangkar visual (layar game + jam lewat tengah malam). Jangan pakai angka jam yang spesifik kalau gak perlu, dan jangan bentuk pilihan/checklist.
5. Catatan Desainer gambar 2 dari putaran 1 tetap berlaku: jangan ilustrasi teman bengong/dua orang di depan layar (7/12), jangan checklist, pakai keyboard/gamepad, bukan layar menu (18/12).

## Sumber (semua URL dibuka ulang dengan WebFetch, 1/12/2026)
- S1 https://en.wikipedia.org/wiki/Finite-state_machine: "It is an abstract machine that can be in exactly one of a finite number of states at any given time." ada. "An FSM is defined by a list of its states, its initial state, and the inputs that trigger each transition." ada. "traffic lights" ada, sebagai contoh perangkat yang ganti urutan saat ada mobil menunggu.
- S2 https://gameprogrammingpatterns.com/state.html: "The machine can only be in one state at a time." ada. "You draw a box for each thing the heroine can be doing: standing, jumping, ducking, and diving." ada.
- S3 https://docs.godotengine.org/en/stable/tutorials/2d/using_tilemaps.html: "A tilemap is a grid of tiles used to create a game's layout." ada, kalimat pertama Introduction.
- S4 https://docs.godotengine.org/en/stable/tutorials/2d/using_tilesets.html: "A TileSet is a collection of tiles that can be placed in a TileMapLayer node." ada, didahului "To use TileMapLayer nodes, you will need to create a TileSet first."
- S5 https://en.wikipedia.org/wiki/Tile-based_video_game: "The complete set of tiles available for use in a playing area is called a tileset." ada di lead. "Tiles allow developers to build with a set of reusable components instead of drawing everything individually." ada di Overview.

Koreksi di lembar sumber: sudah masuk semua.
- Batas S2 sekarang bilang skenario "lompat dan nunduk barengan" buatan kita (bukan bug dari Nystrom), dan ada catatan concurrent/hierarchical state machine. Ya.
- S5 sekarang bilang kalimat tileset ada di lead dan reusable components di Overview, plus dasar caption "gak perlu digambar utuh dari nol". Ya.
- Catatan revisi gambar 4 (tanpa klaim, tanpa angka, direvisi setelah putaran 1). Ya.
- Sisa kecil: baris pembuka lembar masih bilang kutipan dari ringkasan model kecil. Gak masalah, karena Satpam sudah mencocokkan langsung di dua putaran.
