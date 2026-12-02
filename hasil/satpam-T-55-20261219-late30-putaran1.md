# Satpam T-55-20261219 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-55-20261219-late30-final.json
SHA256: d7b5447317273234ae5ec4e2b36ca4aa441c45c80829b2c8eaab38aaa8db2338
Lembar sumber: hasil/sumber-T-55-20261219-late30.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261219-late30-final.json` keluar `[]` (0 temuan).
cek-naskah: belum bisa dijalankan. Alat minta `<final.json> <index.html>` dan carousel/karya/T-55-20261219-late30/index.html belum ada (tahap sebelum desain). Wajib dijalankan Desainer/Satpam begitu index.html jadi.
Aturan: hasil/brief-T-54-satpam.md + hasil/brief-T-54-penulis.md, ditimpa hasil/brief-T-55-penggantian.md.

## Putusan: BELUM LOLOS (cuma gambar 4)
Gambar 1, 2, 3 lolos. Gambar 4 mengulang kerangka judul + penutup hari lain (cek 9). Revisi kecil: ubah judul/penutup gambar 4 dan caption 4, lalu putaran 2 cukup cek gambar 4.

## Cek per gambar

| No | Cek | G1 analogi (pagi 06.52) | G2 kesalahan (siang 12.31) | G3 definisi (sore 17.19) | G4 pertanyaan (malam 20.38) |
|---|---|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | Ya | Ya | Ya |
| 2 | Struktur: teks[0] wordmark, label sumber terakhir, `sumber` = label | Ya, "Sumber: Wikipedia, Finite-state machine" sama persis | Ya, `sumber` kosong, tanpa label | Ya, "Sumber: Godot Docs, TileMaps dan TileSets" sama persis | Ya, `sumber` kosong |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya, "Karakter kamu lompat dan nunduk barengan?" (6 kata, masalah) | Ya, "Baru main, udah disuruh hafal semua tombol?" (7) | Ya, "Level 2D digambar utuh, kapan kelarnya?" (6) | Ya secara panjang, "Game apa yang bikin kamu begadang?" (6), tapi kerangkanya kembar 4/12 (lihat 9) |
| 4 | Penutup spesifik | Ya, "Dari lompat, boleh pindah ke mana?" | Ya, langkah nyata satu tombol + tempat latihan | Ya, "Coba bikin satu tile rumput, lalu pasang berkali-kali." | Spesifik, tapi pola "Sebut judul game-nya dan ..." sudah dipakai 4/12 |
| 5 | Sumber dibuka ulang dan mendukung | Ya (S1, S2) | Tanpa sumber, wajar | Ya (S3, S4, S5) | Tanpa sumber, wajar |
| 6 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti | n/a | Ya. "yang nempel bisa cuma sedikit" pakai "bisa", pendapat lunak | n/a | Ya |
| 7 | Tanpa harga/promo/klaim produk/"terbaik"/bajakan | Ya | Ya | Ya | Ya |
| 8 | Register kamu/gak/udah, tanpa saja/tidak/sudah/Anda/lu | Ya ("kamu", "aja" di caption 1) | Ya ("udah", "gak", "dijelasin", "kenalin") | Ya ("gak" di caption 3) | Ya ("udah", "tahu-tahu" idiom, "tahu" juga dipakai di sistem-desain-late30) |
| 9 | Tidak mengulang sudut/kerangka hari lain | Ya. 14/12 game loop beda konsep | Ya, dengan catatan (lihat bawah) | Ya. 16/12 grid snapping beda (3D, Unity) | TIDAK (lihat perbaikan wajib 1) |
| 10 | Tes baca keras | Kedengaran orang ngomong | Kedengaran orang ngomong | Satu frasa kaku (saran 3) | Kedengaran orang ngomong |
| 11 | Caption maks 3 kalimat + 3-5 hashtag, urut | Ya (3 kalimat, 5 tagar) | Ya (3, 5) | Ya (3, 5) | Ya (3, 4) |

## Sumber (semua URL dibuka ulang dengan WebFetch, 1/12/2026, kutipan dicocokkan persis)
Penulis mengaku kutipan dari ringkasan model kecil. Hasil cek ulang: kelima kutipan ADA persis di halaman.
- S1 https://en.wikipedia.org/wiki/Finite-state_machine: "It is an abstract machine that can be in exactly one of a finite number of states at any given time." (persis). "An FSM is defined by a list of its states, its initial state, and the inputs that trigger each transition." (persis). "traffic lights, which change sequence when cars are waiting" (persis, dalam daftar contoh bersama vending machine, lift, kunci kombinasi).
- S2 https://gameprogrammingpatterns.com/state.html: "The machine can only be in one state at a time." (persis, "one" dimiringkan di sumber). "You draw a box for each thing the heroine can be doing: standing, jumping, ducking, and diving." (persis).
- S3 https://docs.godotengine.org/en/stable/tutorials/2d/using_tilemaps.html: "A tilemap is a grid of tiles used to create a game's layout." (persis, kalimat pertama Introduction).
- S4 https://docs.godotengine.org/en/stable/tutorials/2d/using_tilesets.html: "A TileSet is a collection of tiles that can be placed in a TileMapLayer node." (persis, didahului "To use TileMapLayer nodes, you will need to create a TileSet first.").
- S5 https://en.wikipedia.org/wiki/Tile-based_video_game: "The complete set of tiles available for use in a playing area is called a tileset." (persis, di lead, bukan di Overview seperti tulisan lembar). "Tiles allow developers to build with a set of reusable components instead of drawing everything individually." (persis, Overview).

Catatan sumber:
- S2 tidak menggambarkan bug "lompat dan nunduk barengan" persis. Yang ada: grafik berdiri muncul di tengah lompatan, dan bisa lompat lagi saat diving. Hook gambar 1 itu skenario buatan kita (wajar, bukan klaim), tapi kolom Batas di lembar sebaiknya bilang begitu.
- S2 juga bahas concurrent dan hierarchical state machine (karakter bisa punya dua mesin: gerak dan senjata). "Cuma satu keadaan yang aktif" benar untuk satu mesin dasar. Gak perlu masuk slide; cukup di Batas lembar.

## Analogi lampu lalu lintas: tidak menyesatkan
- Wikipedia sendiri memakai lampu lalu lintas sebagai contoh FSM (S1), jadi analoginya punya pijakan.
- Kalimat slide: "cuma satu keadaan (state) yang aktif, dan pindahnya ikut aturan." Yang dikatakan satu adalah KEADAAN, bukan LAMPU yang menyala. Merah+kuning menyala barengan (beberapa negara) tetap satu keadaan, jadi kalimatnya tetap benar. Batas ini sudah dicatat jujur di lembar S1.
- "pindahnya ikut aturan" sesuai: lampu gak lompat acak, ada urutan dan pemicu (S1 "inputs that trigger each transition", contoh mobil menunggu).
- Penghubung ke hook jelas: lampu gak hijau dan merah barengan, karakter gak lompat dan nunduk barengan. Penutup "Dari lompat, boleh pindah ke mana?" membayar janji judul (aturan pindah).

## Kemiripan sudut
- Gambar 2 vs 7/12 img3 ("Teman kamu bengong di 10 menit pertama?", checklist playtest): beda sudut. 7/12 soal cara NGETES (diam, amati teman, salah satu butirnya "Kontrol dasarnya ketemu sendiri?"). 19/12 soal cara NGAJARIN kontrol (satu tombol dulu, kasih tempat latihan). Diterima. Catatan Desainer: jangan pakai ilustrasi teman bengong/dua orang di depan layar seperti 7/12, dan jangan bentuk checklist. Satu lagi, 18/12 img3 (checklist menu) penuh kata "tombol" juga, tapi itu tombol UI menu; ilustrasi gambar 2 sebaiknya keyboard/gamepad, bukan layar menu, biar dua hari berurutan gak kelihatan sama.
- Gambar 4 vs 4/12 img3 ("Game apa yang bikin kamu pengin bikin game?"): topiknya beda (kecanduan main vs inspirasi bikin), tapi KERANGKANYA kembar:
  - Judul 4/12: "Game apa yang bikin kamu pengin bikin game?" / 19/12: "Game apa yang bikin kamu begadang?" Pola "Game apa yang bikin kamu ...?" sama.
  - Penutup 4/12: "Sebut judul game-nya dan momen yang bikin kamu pengin mulai." / 19/12: "Sebut judul game-nya dan jam berapa kamu akhirnya tidur." Pola "Sebut judul game-nya dan ..." sama.
  - Tambahan: 13/12 img2 penutup "Sebut judulnya, plus satu hal yang bikin kamu betah main." (dekat dengan "Yang nahan kamu ..."), dan caption 5/12 img3 udah nanya "Game grafik simpel apa yang pernah bikin kamu begadang?".
  Brief T-55 bilang mengulang kerangka antar hari itu masalah berat. Judul tema dari tabel batch3 boleh ditajamkan, jadi ini bisa diubah.

## Perbaikan WAJIB
1. Gambar 4 (malam) dan caption 4: ganti kerangka judul dan penutup supaya gak kembar 4/12 dan 13/12.
   - Kena: teks[1] "Game apa yang bikin kamu begadang?" dan teks[4] "Sebut judul game-nya dan jam berapa kamu akhirnya tidur." (juga kalimat terakhir caption 4).
   - Arah (bukan tulisan jadi): judul berangkat dari momennya, bukan pola "Game apa yang bikin kamu ...?", misalnya dari kebiasaan "satu ronde lagi" atau dari jam di layar. Penutup minta hal lain selain "sebut judul", misalnya pilih penyebabnya atau ceritain momen berhentinya. Tetap satu kalimat tanya utuh, tanpa angka/klaim.
   - Abis diubah, jalankan lagi cek-bahasa dan catat SHA256 baru.

## Saran (gak wajib)
2. Lembar sumber: kolom Batas S2 tambah "bug lompat+nunduk barengan skenario kita; Nystrom juga bahas concurrent/hierarchical state machine". S5 kalimat tileset ada di lead, bukan Overview.
3. Gambar 3 "Tilemap itu grid, alias kisi kotak, yang diisi tile" terdengar kaku pas dibaca keras ("kisi kotak" jarang diomongin). Mis. "Tilemap itu grid, kotak-kotak, yang diisi tile ...". Caption 3 "gak perlu digambar utuh satu per satu" agak tabrakan (utuh vs satu per satu); mis. "gak perlu digambar utuh dari nol".
4. Gambar 1 dan 2 isi+penutup sekitar 32-33 kata, sedikit di atas patokan 20-30. Kalau Desainer kesempitan, pangkas contoh "misalnya diam, lari, lompat" jangan dihapus (itu jangkarnya); pangkas kata sambung saja.
5. "alias" dipakai di caption 1 dan gambar 3. Gak salah, cuma kalau saran 3 dipakai, otomatis berkurang.
