# Satpam T-54-20261214 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Naskah tidak diubah Satpam.
Naskah: hasil/naskah-T-54-20261214-late30-final.json
SHA256: feab41f7f8312136ff2b2918ecc59c5296df43f657681d332f6f427c92677a3a
Lembar sumber: hasil/sumber-T-54-20261214-late30.md
Dibaca: brief Satpam/Penulis T-54, kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, anti-slop-indo, brand/selera-late30.md, hasil/naskah-T-54-20261208-late30-final.json + sumbernya (pembanding topik draw call).

## Putusan: BELUM LOLOS
Sebabnya: cek-bahasa keluar 1 temuan (exit 1). Kalimat "Mesh dengan material beda gak ikut digabung" lebih mutlak daripada yang ditulis sumber. Definisi "build" belum punya sumber di lembar. Kalimat yang kena gak sampai setengah, jadi cukup ditambal.

## cek-bahasa
`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261214-late30-final.json` → exit 1, 1 temuan:
- aturan 1, «3 kalimat ≤3 kata»: "Cek dulu / Sebelum upload, cek: / Kontrolnya tertulis jelas" (semuanya dari gambar 4).

## Tabel cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Tidak | Lihat di atas. |
| 2 | Struktur | Ya | G1 "Sumber: Unity Manual, Static batching", G2 "Sumber: Game Programming Patterns, Game Loop", G3 "Sumber: Wikipedia, Physically based rendering". Ketiganya elemen terakhir dan sama persis dengan field. G4 sumber "". Caption 4 baris urut, hashtag 5/4/5/4. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | "Tiap objek punya material sendiri?" (5), "Kamu diam, kok game-nya tetap jalan?" (6), "Beton juga memantulkan cahaya?" (4), "Build pertama mau di-upload? Cek dulu" (6). |
| 4 | Penutup spesifik | Ya | G1 "Ada material kembar di scene-mu?", G2 "Coba diam sebentar di game favoritmu. Apa yang masih bergerak?", G3 "Coba lihat tembok di dekatmu. Kelihatan pantulan tipisnya?", G4 "Mana yang hampir kamu lupa?" |
| 5 | Sumber dibuka ulang & mendukung | Sebagian | S2 dan S3 cocok. S1 cuma mendukung definisinya; kalimat "material beda gak ikut digabung" terlalu jauh (wajib 2). |
| 6 | Gambar tanpa sumber bebas angka/klaim pasti | Tidak | G4: "Build itu versi game yang bisa dimainin tanpa buka engine." Ini definisi istilah tanpa sumber di lembar (wajib 3). Sisanya saran. |
| 7 | Tanpa harga/promo/terbaik/bajakan | Ya | Tidak ada. itch.io gak disebut. |
| 8 | Register kamu/gak/udah | Ya | Cuma "gak", "kamu/-mu". Tidak ada saja/tidak/sudah/Anda/lu. |
| 9 | Pilihan PERTANYAAN | Tidak berlaku | Tidak ada gambar pertanyaan. |
| 10 | Tidak kembar | Ya | 8/12 G1 (hasil/naskah-T-54-20261208-late30-final.json) definisi draw call: "perintah CPU ... ke GPU ... buat menggambar satu mesh", "tiap mesh butuh draw call sendiri". 14/12 G1 bahas kesalahan material sendiri-sendiri yang bikin static batching gak jalan. Bedanya ada di sudut (kesalahan, bukan definisi) dan di isinya (material, bukan jumlah mesh). Gak kembar, sesuai keputusan Sari. |
| 11 | Tes baca keras | Ya, dengan catatan | Lihat bawah. |

## Sumber (dibuka Satpam dengan WebFetch, 1/12/2026)
- S1 https://docs.unity.com/en-us/engine/current/manual/analysis/graphics-performance-profiling/reduce-draw-calls/draw-call-batching/draw-call-batching (alihan dari https://docs.unity3d.com/Manual/DrawCallBatching.html, 302). Ketemu: "Static batching is a draw call optimization method that combines meshes that use the same material, so that Unity can render them using fewer updates to the render state." Isi G1 ("menggabungkan mesh ... diam yang materialnya sama, jadi render-nya lebih jarang ganti setting") didukung.
- Keraguan 2: "Mesh dengan material beda gak ikut digabung." Di halaman itu gak ada kalimat aturan soal material beda. Satpam juga cek https://docs.unity.com/en-us/engine/6000.6/manual/analysis/graphics-performance-profiling/reduce-draw-calls/draw-call-batching/set-up, yang isinya: "Share materials among as many GameObjects as possible." dan "If you have two material assets that are identical apart from their textures, combine the textures into a single, larger texture." (di bawah "Get the best results from batching", sifatnya saran). Syarat batch di sana: "The GameObject uses the same mesh, shader variant, texture samplers, lightmap, and layer as other meshes you want to batch." Putusan: **terlalu jauh**. Sumber gak bilang mutlak "gak ikut digabung". Unity cuma menyarankan berbagi material. Kalimatnya perlu dilemahkan ke versi yang ditulis sumber (wajib 2).
- S2 https://gameprogrammingpatterns.com/game-loop.html. Ketemu: "Each turn of the loop, it processes user input without blocking, updates the game state, and renders the game." dan "Unlike most other software, games keep moving even when the user isn't providing input." Didukung. Kiasan "detak jantung" gak ada di halaman (keraguan 7). Putusan: tetap terbaca sebagai kiasan karena bentuknya "Game loop itu detak jantung game." dan tipe slidenya "analogi", lalu kalimat berikutnya langsung kasih arti harfiahnya. Diterima. Lembar sumber udah nyatet kalau ini analogi kami.
- S3 https://en.wikipedia.org/wiki/Physically_based_rendering. Ketemu: "Physically based rendering (PBR) is a computer graphics approach that seeks to render images..." (kalimatnya lanjut "...models the lights and surfaces with optics in the real world"), "Even "flat" or "matte" surfaces in the real world such as concrete will reflect a small degree of light", dan "...such as video games or movie making." Didukung.
- Keraguan 5 ("build"): halaman Unity build-settings gak punya definisi build. Satpam ketemu https://en.wikipedia.org/wiki/Software_build: "the process of converting source code files into standalone software artifact(s)", istilahnya juga dipakai untuk "the result of doing so". Ada juga Unity Game view: "test how it works as it would in a built application". Definisi di naskah ("versi game yang bisa dimainin tanpa buka engine") sejalan sama "standalone". Diterima kalau dicatat di lembar sumber (wajib 3).
- Keraguan 6: label G3 "Sumber: Wikipedia, Physically based rendering" panjangnya 45 karakter, bukan 46. Masih dalam batas sekitar 45. Desainer tinggal cek muat satu baris di HP.

## Perbaikan WAJIB
1. Gambar 4, hasil cek-bahasa: tiga kalimat ≤3 kata. "Cek dulu" (ekor judul "Build pertama mau di-upload? Cek dulu"), "Sebelum upload, cek:", "Kontrolnya tertulis jelas". Lengkapi minimal dua dari tiga. Arah: judul jadi satu pertanyaan utuh, mis. "Build pertama mau di-upload, udah dicek?". Pengantar dibikin kalimat lengkap tanpa "hal ini", mis. "Sebelum di-upload, coba cek daftar ini:". Item jadi "Kontrol game udah ditulis jelas". Abis itu cek-bahasa harus 0.
2. Gambar 1 penutup "Mesh dengan material beda gak ikut digabung." dan caption baris 1 "Kalau tiap objek pakai material sendiri, mesh-nya gak ikut digabung lewat cara ini." Dua-duanya terlalu mutlak dibanding sumber. Lemahkan ke yang ditulis Unity, mis. "Unity sendiri nyaranin pakai material yang sama di sebanyak mungkin objek." Tambah URL set-up di atas ke lembar sumber, berikut kutipan "Share materials among as many GameObjects as possible." Judul dan pertanyaan "Ada material kembar di scene-mu?" boleh tetap.
3. Lembar sumber: tambah https://en.wikipedia.org/wiki/Software_build (kutipan "standalone software artifact(s)", akses 1/12/2026) sebagai pendukung definisi "build" di G4. Field `sumber` G4 boleh tetap "" karena ini penjelasan istilah di checklist saran, bukan klaim inti.

## Tes baca keras dan catatan (opsional)
- G3 isi: "Menurut PBR (physically based rendering), iya, sedikit." Beton memantulkan cahaya itu fakta dunia nyata, bukan pendapat PBR. Jadi "Menurut PBR" kedengarannya kayak PBR yang menentukan. Usul: "Iya, sedikit. PBR (physically based rendering) ikut ngitung pantulan itu karena meniru optik dunia nyata." Faktanya gak nambah, masih S3.
- G2: isi gak bilang langsung kenapa game tetap jalan pas kamu diam. Kuncinya ada di sumber ("without blocking"). Usul: "...game baca input tanpa nunggu kamu pencet tombol, update keadaan dunia, lalu gambar layar." Caption baris 2 udah bilang ini.
- Panjang: G1 31, G2 31, G3 25 kata (isi + penutup). Diterima sebagai "sekitar 30".
