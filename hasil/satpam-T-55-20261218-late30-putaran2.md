# Satpam T-55-20261218 late30, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-55-20261218-late30-final.json
SHA256 baru: a67da76a3266fe0361ea34895e146b23267e98124b011827ee99066f377e33fd
(putaran 1: ce686f49350d212a6a6f30d4a62663357bdad35a61d00eee41e74f713662663c)
Lembar sumber: hasil/sumber-T-55-20261218-late30.md
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-55-penggantian.md (menang kalau bentrok), kitab-bahasa/ATURAN.md, lembar putaran 1.

## Alat
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261218-late30-final.json` keluar `[]` (0 temuan).
- cek-naskah belum bisa jalan: butuh index.html (carousel/karya/T-55-20261218-late30/ belum ada). Struktur dicek manual di bawah. Wajib dijalankan setelah Desainer bikin index.html.
- Nol temuan alat bukan izin lolos. Tes baca keras di bawah.

## Putusan: LOLOS DENGAN CATATAN
W1-W6 beres semua. Tidak ada fakta baru. Catatan di bawah tidak menahan desain.

## Cek W1-W6

| W | Yang dicek | Ya/Tidak | Bukti |
|---|---|---|---|
| W1 | G1 isi maks 2 kalimat, isi+penutup 20-30 kata | Ya | Isi 2 kalimat: "Perlin noise sering dipakai buat bikin terrain, alias permukaan tanah, secara otomatis." (12 kata) + "Angka dari Perlin noise naik-turun pelan kayak gelombang, lalu jadi tinggi tanah." (12 kata). Penutup "Coba perhatiin bukitnya. Mirip gelombang, gak?" (6 kata). Total 30, pas di batas atas. "Gak selalu." dibuang; jawaban judul "Bukit di game dibentuk satu per satu?" tersirat lewat "secara otomatis". Ya, kebaca sebagai jawaban "bukan, dibikin otomatis". |
| W2 | Subjek klaim Perlin noise, bukan terrain | Ya | Kalimat 1 sekarang searah S1 "It is also frequently used in video games to make procedurally generated terrain that looks natural." "Sering" = "frequently". |
| W2b | "di game" hanya di judul: jelas dibaca sendirian? | Ya | Judul dan isi ada di gambar yang sama, jadi konteks game kebawa. Dibaca tanpa judul pun "terrain, alias permukaan tanah" + akun game dev sudah cukup jelas. |
| W3 | Tes baca keras "lalu jadi tinggi tanah" | Ya, dengan catatan | "Angka dari Perlin noise" menjawab "angka yang mana?" dari putaran 1; satu "jadi" saja. Dibacakan ke teman terdengar wajar. Catatan K1: "lalu jadi" kesannya selalu begitu, sedangkan S2 bilang "can be used ... generating terrain heightmaps". Tidak menyesatkan dalam konteks bikin terrain, jadi tidak wajib. |
| W4 | G3 penutup + caption 3 "tanpa mouse, cuma pakai keyboard atau gamepad" | Ya | Penutup: "Coba jalanin menumu tanpa mouse, cuma pakai keyboard atau gamepad. Semua tombol masih bisa dipilih?" Caption 3: "Menu game kamu udah bisa dijalanin tanpa mouse, cuma pakai keyboard atau gamepad?" Sama, tidak ambigu lagi. |
| W5 | G3 judul tanpa bingung/bengong, beda dari 7/12 | Ya | "Pemain mau mulai, malah kepencet tombol keluar?" (7 kata). Kejadian khas menu, orang asing bisa ngebayangin. Dibayar butir "Tombol keluar gak nempel sama tombol mulai?". Tidak ada kata bingung/bengong. |
| W5b | G3 panjang ~40 kata wajar untuk checklist? | Ya | 4 butir (5, 5, 7, 7 kata) + penutup 15 kata = 39 kata. Butirnya pendek-pendek pertanyaan utuh, jadi tetap ringan dibaca. Wajar untuk checklist (putaran 1 juga menerima 33). |
| W5c | G3 tidak terlalu dekat 14/12 | Ya | 14/12 (naskah-T-54-20261214-late30-final.json) checklist "Build pertama mau di-upload, udah dicek?" butir "Ada cara keluar dari game" = ada/tidaknya jalan keluar sebelum upload. 18/12 soal letak tombol keluar di menu (jangan nempel tombol mulai). Objek dan pertanyaannya beda. Aman. |
| C3 | Butir jarak baca | Ya | "Tulisannya kebaca dari jarak kamu biasa main?" lebih jelas dari "jarak main". |
| W6 | Label sumber G1 sama persis dengan field `sumber` | Ya | Elemen terakhir teks G1 dan field `sumber` dua-duanya "Sumber: Wikipedia & Unity Docs, Perlin noise" (44 karakter, satu baris). Menyebut S1 + S2 dan nama artikelnya. |
| C1 | #ProceduralGeneration diganti | Ya | Caption 1 pakai #PerlinNoise. |

## Cek umum (daftar brief T-54)

| No | Cek | G1 FAKTA | G2 MITOS | G3 CHECKLIST | G4 TIPS |
|---|---|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | Ya | Ya | Ya |
| 2 | Struktur teks[0] wordmark, label terakhir, `sumber` = label/kosong | Ya | Ya ("Sumber: Wikipedia, Tetris") | Ya (`sumber` "") | Ya (`sumber` "") |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya, 6 | Ya, 7 | Ya, 7 | Ya, 8 |
| 4 | Klaim didukung sumber yang dibuka ulang | Ya (S1, S2) | Ya (S3) | Tanpa klaim | Tanpa klaim |
| 5 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti | n/a | n/a | Ya | Ya |
| 6 | Tanpa harga/promo/klaim produk/"terbaik"/bajakan | Ya | Ya | Ya | Ya |
| 7 | Register kamu/gak/aja, tanpa saja/tidak/Anda/lu | Ya ("gak?") | Ya ("Gak harus", "cuma") | Ya ("gak nempel", "cuma", "menumu") | Ya ("Abis", "Pas main") |
| 8 | Tes baca keras | Ya (K1 catatan) | Ya | Ya | Ya |
| 9 | Tidak berubah dari putaran 1 | Berubah (revisi) | Tidak berubah, sama kata per kata | Berubah (revisi) | Tidak berubah, sama kata per kata |

Caption: 4 baris urut gambar, tiap baris diakhiri pertanyaan + hashtag. Baris 1 tetap searah sumber ("sering dipakai di game buat bikin terrain otomatis"; "Di Unity, nilainya ... bisa dipakai buat heightmap"). Batas Unity ada di caption dan lembar sumber. Ya.

## Sumber (dibuka ulang Satpam dengan WebFetch, 1/12/2026)
- S1 https://en.wikipedia.org/wiki/Perlin_noise : kebuka. "Perlin noise is a type of gradient noise developed by Ken Perlin in 1983." / "It is also frequently used in video games to make procedurally generated terrain that looks natural." / "Its application include procedurally generating terrain". Kata "wave", "height", "heightmap" tidak ada.
- S2 https://docs.unity.com/en-us/engine/current/script-reference/unityengine/mathf/perlinnoise : kebuka, judul "PerlinNoise(float, float)". "The noise does not contain a completely random value at each point but rather consists of "waves" whose values gradually increase and decrease across the pattern." / "The noise can be used as the basis for texture effects but also for animation, generating terrain heightmaps and many other things."
- S3 https://en.wikipedia.org/wiki/Tetris : kebuka (100.000 karakter pertama). "Tetris ... is a puzzle video game created by Alexey Pajitnov, a Soviet software engineer, in the mid-1980s." / "In Tetris, falling pieces made up of four connected blocks, known as tetrominoes, must be arranged into a stack." / "Once a horizontal line of the playfield is filled with blocks, the line disappears, granting points and clearing space."
Kutipan Penulis cocok kata per kata. Pemetaan kalimat G1 ke S1/S2 di lembar sumber benar.

## Perbaikan WAJIB
Tidak ada.

## Catatan (tidak menahan lolos)
K1. G1 "Angka dari Perlin noise naik-turun pelan kayak gelombang, lalu jadi tinggi tanah." Lebih setia ke S2 ("can be used"): "..., lalu bisa dipakai jadi tinggi tanah." Tapi itu bikin 32 kata (lewat batas 30). Kalau mau diubah, potong "Coba" di penutup. Boleh dibiarkan.
K2. G1 istilah "Perlin noise" baru dijelasin di kalimat kedua (angka yang naik-turun kayak gelombang). Masih memenuhi ATURAN no. 4 secara longgar. Desainer jangan memisahkan dua kalimat isi ke posisi yang jauh.
K3. C2 putaran 1 (penutup G2 mirip pelajaran 12/12) tidak diubah. Tetap boleh. Desainer wajib bikin komposisi mitos beda dari 2/12, 7/12, 10/12, 12/12, 15/12.
K4. Kalau Desainer mengubah kalimat apa pun, cek-bahasa dan Satpam wajib cek ulang versi baru sebelum render/penilaian. cek-naskah wajib jalan setelah index.html ada.
