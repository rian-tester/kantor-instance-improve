# Satpam T-54-20261206 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261206-late30-final.json
SHA256: 918f31a4951a73b109237ebbe2317660a35bc282c5c2af00639534ba8955c48c
Lembar sumber: hasil/sumber-T-54-20261206-late30.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261206-late30-final.json` keluar `[]` (0 temuan, exit 0).

## Putusan: LOLOS DENGAN CATATAN
Isi dan dua sumber lolos (S1 dan S2 dibuka ulang, kutipan cocok). Ada 1 perbaikan wajib kecil soal istilah (no. 1). Setelah Penulis memperbaikinya, Satpam cukup cek singkat: cek-bahasa ulang, SHA256 baru, lalu kalimat yang diubah. Gak perlu cek penuh lagi.

Keputusan Sari yang dipakai: gambar 2 boleh bergeser dari "skala tidak di-apply" ke saran patokan ukuran karena docs.blender.org gagal dibuka (403). Sudah dicek: gambar 2 gak menyebut nama fitur, gak ada angka, dan gak ada sebab-akibat pasti soal software.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur: teks[0] wordmark, judul, isi, penutup, label sumber terakhir; `sumber` = label; caption 4 baris urut | Ya | G1 dan G3: elemen terakhir sama persis dengan `sumber` ("Sumber: Wikipedia, UV mapping", "Sumber: Wikipedia, Rendering"). G2 dan G4: `sumber` kosong, gak ada label. Caption 4 baris, urut UV, skala, render, sendiri/tim. Tiap caption maks 3 kalimat, 4–5 hashtag, diakhiri pertanyaan. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "UV unwrapping itu ngapain, sih?" (5). G2 "Kursi kamu segede rumah di engine game?" (7), hook kejadian yang kuat. G3 "Kenapa render film lama, game instan?" (6). G4 "Bikin game sendiri atau bareng tim?" (6). |
| 4 | Penutup spesifik | Ya | G1 "Kamu udah pernah unwrap model sendiri?"; G2 "Sebelum export, jejerin model kamu di samping balok itu." (langkah nyata); G3 "Kamu pernah render sampai ditinggal tidur?"; G4 "Game pertamamu mau dikerjain dengan cara mana, dan kenapa?" |
| 5 | Sumber dibuka ulang dan mendukung | Ya | Lihat bagian Sumber. 2 dari 4 gambar bersumber. |
| 6 | Gambar tanpa sumber bersih dari angka/statistik/sebab-akibat pasti/algoritma | Ya | G2 "Ukuran model gampang meleset kalau kamu modeling tanpa patokan." = pendapat lunak, tanpa angka dan nama fitur. G4 pendapat dan pertanyaan. |
| 7 | Tanpa harga/promo/terbaik/bajakan | Ya | Gak ada. |
| 8 | Register kamu/gak/udah | Ya | "Kamu udah pernah", "kamu", "Game pertamamu". Gak ada saja/tidak/sudah/Anda/lu. "kalian harus sering ngobrol" (G4) merujuk anggota tim, bukan sapaan ke pembaca; diterima. |
| 9 | Istilah dijelaskan saat pertama muncul | Sebagian | Dijelaskan: seam, texture, real-time (lewat titik dua), offline (lewat "lebih lambat demi kualitas"), frame. Belum: "engine game" (G2 judul). Lihat wajib no. 1 dan keputusan istilah di bawah. |
| 10 | Tes baca keras | Ya, satu catatan | Lihat bagian Tes baca keras. |
| 11 | Pilihan gambar pertanyaan berupa elemen bersih | Ya | G4 "Sendiri" / "Bareng tim", elemen terpisah, tanpa koma. |
| 12 | Gak mengulang topik hari 1 dan tanggal lain di jatah (6–8/12) | Ya | Hari 1: polygon, rename objek, mitos coding, Unity vs Unreal. Gak ada yang sama. Catatan: tema 3/12 "Checklist sebelum export model ke engine" dekat dengan G2 penutup "Sebelum export…"; naskah late30 3/12 belum ada di hasil/, jadi belum bisa dibandingkan. |
| 13 | Panjang isi + penutup (sekitar 20–30 kata) | Sebagian | G1 33, G2 25, G3 36, G4 29 (chip pilihan gak dihitung). G3 lihat keputusan no. (4). |

## Sumber (dibuka ulang dengan WebFetch 1/12/2026)

S1 https://en.wikipedia.org/wiki/UV_mapping (G1)
- "a process for texture mapping a 3D model by projecting the model's surface coordinates onto a 2D image."
- "to unfold the triangle mesh at the seams, automatically laying out the triangles on a flat page."
- "assigning pixels in the image to surface mappings on the polygon."
Penilaian: "dibuka di garis sambungan (seam), lalu digelar rata jadi 2D" dan "ngasih tahu texture harus nempel di mana" didukung. Lolos.

S2 https://en.wikipedia.org/wiki/Rendering_(computer_graphics) (G3)
- "real-time rendering, in which images are generated and displayed immediately"
- "many times a second, in the case of real-time rendering such as games"
- "Interactive applications such as games must primarily use real-time rendering, although they may incorporate pre-rendered content."
- "offline rendering (sometimes called pre-rendering) in which images or film frames, are generated for later viewing."
- "Offline rendering can use a slower and higher-quality renderer."
- "for high-quality rendering, individual frames (which may be rendered by different computers in a cluster or render farm and may take hours or even days to render)"
Batas: hanya 100.000 karakter pertama halaman yang terbaca (sama dengan catatan Penulis); semua kutipan di atas ketemu di bagian itu.

Keputusan keraguan Penulis (2), "bisa makan waktu berjam-jam": DITERIMA. Sumber bilang frame individual pada render berkualitas tinggi "may take hours or even days". Naskah memakai "bisa" (= may) dan menulis satu frame, bukan seluruh film, dan konteksnya "film animasi … demi kualitas" sama dengan "high-quality rendering". Naskah malah lebih lunak karena "days" gak dipakai. Gak menyesatkan.

## Keputusan istilah (keraguan Penulis 3, bagian tanggal ini)
- "engine game" (G2 judul): WAJIB dijelaskan sekali di gambar, cukup contoh singkat (mis. menyebut Unity/Unreal). Gambar ini berdiri sendiri dan target late30 termasuk pemula. Aturan kitab no. 4.
- "scene" (G2 isi): diterima tanpa penjelasan. Preseden hari 1 (T-52 late30 G2 "waktu scene udah penuh") lolos Satpam dan Kritikus, dan di G2 maknanya kebaca dari konteks ("taruh balok … di scene").
- "export" (G2 penutup): diterima. Kata serapan umum, sesuai "sedikit English ala Jaksel" di brand/brief.md.
- "unwrap" (G1 penutup): sudah dijelaskan lewat judul dan isi.

## Keputusan panjang (keraguan Penulis 4, bagian tanggal ini)
G3 = 36 kata (isi 30 + penutup 6). DITERIMA DENGAN CATATAN, bukan wajib: kelebihannya sebagian besar dari penjelasan istilah yang memang diwajibkan ("(satu gambar)", "real-time: …"). Kalau Desainer atau Kritikus menilai gambar terlalu padat, pangkas lewat saran no. 2, jangan dengan membuang penjelasan istilah atau kata "bisa".

## Tes baca keras
- G3 "Film animasi pakai render offline yang lebih lambat demi kualitas, satu frame (satu gambar) bisa makan waktu berjam-jam." Dua kalimat ditempel pakai koma; dibacakan ke teman, napasnya habis. Arah: pecah jadi dua kalimat di koma itu.
- Kalimat lain kedengaran seperti orang ngomong. G2 judul paling kuat ("Kursi kamu segede rumah…").

## Perbaikan WAJIB
1. G2 judul "Kursi kamu segede rumah di engine game?": "engine game" belum dijelaskan. Tambahkan contoh singkat sekali di gambar ini (judul atau isi), mis. dengan menyebut Unity/Unreal. Jangan menambah klaim fitur.

## Saran (gak wajib)
2. G3: pecah kalimat kedua di koma (lihat tes baca keras). Kalau perlu memangkas, penutup bisa lebih pendek tanpa mengubah isi.
3. Lembar sumber S2: tambahkan kutipan "Interactive applications such as games must primarily use real-time rendering" sebagai pendukung "Game pakai render real-time".

Setelah perbaikan: jalankan lagi `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261206-late30-final.json` dan catat SHA256 baru.
