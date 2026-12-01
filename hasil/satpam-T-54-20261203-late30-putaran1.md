# Satpam T-54-20261203 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261203-late30-final.json
SHA256: 55e8c028ce55f9ff9ae19e630a0e016e0fbdf168cf8c262e4ad56eab1e4518bf
Lembar sumber: hasil/sumber-T-54-20261203-late30.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261203-late30-final.json` keluar `[]` (0 temuan). Nol temuan belum berarti lolos (ATURAN.md), lihat tes baca keras.
cek-naskah: `alat/cek-naskah.py` butuh index.html (belum ada desain), jadi struktur dicek manual.

## Putusan: BELUM LOLOS
Gambar 4 sudah aman. Gambar 1, 2 dan 3 perlu revisi kecil (lihat perbaikan wajib 1 sampai 4). Sumber semua terbaca dan mendukung. Masalahnya ada di satu klaim yang kelewat pasti, satu logika yang bolong, dan panjang teks.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur: teks[0] wordmark, label sumber terakhir, `sumber` = label | Ya | G1 "Sumber: Wikipedia, Frame rate" = field. G2 "Sumber: Unity Manual, Max Size texture" = field. G3 "Sumber: Unity Manual, Introduction to materials" = field. G4 tanpa label, `sumber` "". Caption 4 baris, urut gambar, tiap baris 3 kalimat + 5 hashtag. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "30 atau 60 fps, bedanya di mana?" (7). G2 "Baut kecil pakai texture 4096 piksel?" (6). G3 "Model sama, kok tampilannya beda?" (5). G4 "Rapi di Blender, berantakan di engine?" (6). Semua bentuk pertanyaan/masalah. |
| 4 | Penutup spesifik | Ya | G1 "Pernah coba ganti 30 ke 60 fps di game yang sama?" G2 langkah Max Size. G3 "Coba pasang dua material beda ke satu model." G4 "Poin mana yang paling sering kamu lewatin?" |
| 5 | Sumber dibuka dan mendukung | Ya, dengan 1 klaim kelewat pasti | Lihat bagian Sumber. G1 "jadi gerakan kelihatan lebih mulus" lebih pasti dari sumber (wajib 1). |
| 6 | Gambar tanpa sumber bersih dari angka/klaim pasti | Ya | G4 cuma saran checklist, tanpa angka, tanpa klaim algoritma. |
| 7 | Tanpa harga/promo/klaim produk/terbaik/bajakan | Ya | Tidak ada. |
| 8 | Register kamu/gak/udah | Ya | grep saja/tidak/sudah/Anda/lu/gue/namun/titik koma/tanda pisah panjang: kosong. Contoh: "gak berubah", "udah dapat material", "kamu lewatin". |
| 9 | Tes baca keras | Tidak | G1 "gambarnya dua kali lipat" (wajib 1). G3 "permukaan" dua kali dalam satu kalimat (wajib 3). |
| 10 | Panjang isi + penutup sekitar 20 sampai 30 kata | Tidak | G1 37 kata, G2 33, G3 36, G4 (checklist) 45. |
| 11 | Pilihan gambar pertanyaan | Tidak berlaku | Tidak ada gambar pertanyaan. |
| 12 | Tidak mengulang 2/12 atau tanggal lain | Ya, dengan catatan | Tidak mengulang polygon/rename/coding/Unity vs Unreal. Catatan: G3 berbagi frasa persis "warna dan gambar permukaan (texture)" dengan 5/12 G2, dan analogi materialnya beda (cat vs takaran). Perbaikannya ditaruh di 5/12 (wajib 5/12 no. 2), 3/12 tetap. |

## Sumber (semua dibuka ulang dengan WebFetch, 1/12/2026)
- A1/A2 https://en.wikipedia.org/wiki/Frame_rate: ketemu "Frame rate, commonly expressed in frames per second (frame/s or FPS), is the frequency (rate) at which consecutive images", "60 frames per second is considered the minimum frame rate for smoothly animated game play" (kutipan Andy Edser, PC Gamer), "High frame rates make action scenes look less blurry", "A game could maintain an average of 60 frames per second but appear choppy because of a poor frame time." Tidak ada perbandingan langsung 30 vs 60 fps. "Dua kali lipat" hitungan dari definisi, sah.
- A3 https://docs.unity.com/en-us/engine/6000.6/manual/materials-and-shaders/textures/textures-reference/class-texture-importer/type-specific: judul "Platform-specific texture overrides panel reference". Max Size: "Sets the maximum dimensions of the imported texture in pixels." Mendukung "Itu batas ukuran texture dalam piksel." Halaman tidak bilang apa pun soal objek kecil atau detail di layar.
- A4 https://en.wikipedia.org/wiki/Texture_mapping: "A texture map is an image applied (“mapped”) to the surface of a shape or polygon." Mendukung definisi texture. Kalimat terdekat soal ukuran: "Texture streaming allows a rendering engine to use low resolution textures for objects far away from the viewer's camera" (tidak dipakai di slide).
- A5 https://docs.unity.com/en-us/engine/6000.6/manual/materials-and-shaders/materials/introduction: judul "Introduction to materials". "You use meshes to describe shapes, and materials to describe the appearance of surfaces." dan "the material can also contain data such as colors or references to textures." Mendukung G3.
- URL lama docs.unity3d.com/Manual/Materials.html: 302 ke https://docs.unity.com/en-us/engine/current/manual/materials-and-shaders/materials (dibuka): judul "Materials", isinya ringkasan dan daftar tautan, tanpa definisi mesh vs material. Benar tidak dipakai, A5 yang dipakai.

## Putusan keraguan Penulis
- (2) G2 "detailnya belum tentu kelihatan di layar": diterima sebagai penalaran yang sudah dilemahkan ("belum tentu"), bukan klaim Unity Manual. Label sumber cuma menopang Max Size. Syarat: jangan dikuatkan jadi "gak kelihatan" atau ditambah klaim memori/performa, karena halaman Max Size tidak bilang itu. Tapi logikanya masih bolong (wajib 2).
- (4) Panjang: gambar biasa target maksimal sekitar 32 kata isi + penutup. Checklist boleh sampai sekitar 40 kalau tiap butir satu baris (maks 8 sampai 9 kata). G1 dan G3 lewat batas (wajib 1, 3). G4 45 kata (wajib 4).
- (5) Label "Sumber: Unity Manual, Introduction to materials" 47 karakter: diterima. Masih "sekitar 45", dan label T-52 yang lebih panjang ("Sumber: dokumentasi Unreal Blueprint, Unity Visual Scripting") sudah lolos. Pastikan Desainer muat satu baris.
- (6) "pivot" sudah dijelaskan ("Titik pusat (pivot)"). "engine" di judul G4 dijelaskan isinya ("export ke Unity atau Unreal"). Tidak wajib diubah.

## Perbaikan WAJIB
1. G1, isi: "Di 60 fps, gambarnya dua kali lipat dari 30 fps, jadi gerakan kelihatan lebih mulus."
   - Klaim kelewat pasti. Sumber yang sama bilang game 60 fps tetap bisa "appear choppy because of a poor frame time" (dan caption 1 sendiri bilang begitu). Lemahkan: "biasanya" / "bisa" kelihatan lebih mulus.
   - Baca keras, "gambarnya dua kali lipat" kedengarannya gambarnya jadi dua kali lebih besar. Sebut jumlahnya: "jumlah gambar per detiknya dua kali lipat".
   - Total isi + penutup sekarang 37 kata. Turunkan ke sekitar 32, misalnya penutup dipendekkan. Jangan buang penjelasan "frames per second".
2. G2, isi: "Di objek sekecil itu, detailnya belum tentu kelihatan di layar."
   - Kalau dibacakan ke teman, dia bakal nanya "terus kenapa?" Gambar bertipe kesalahan, tapi akibatnya gak disebut, jadi saran turunin Max Size muncul tanpa alasan. Tambah kesimpulan dari penalaran yang sama, tanpa fakta baru, mis. "...jadi ukuran segede itu belum tentu perlu." Caption 2 sudah punya pola ini ("jadi coba turunin Max Size").
   - Jangan tambah klaim memori/performa/ukuran file kecuali ada sumber baru yang dibuka dan dicatat. Tetap sekitar 33 kata, rapikan kata lain kalau nambah.
3. G3, isi: "Material itu catnya, yang ngatur tampilan permukaan, misalnya warna dan gambar permukaan (texture)."
   - "permukaan" dua kali dalam satu kalimat, baca kerasnya berat. Sederhanakan, mis. pakai "texture (gambar yang ditempel)" atau buang salah satu "permukaan".
   - Total 36 kata, turunkan ke sekitar 32. "Bentuknya gak berubah, yang ganti cuma catnya." mengulang isi, jadi bisa dipendekkan atau digabung ke langkah "Coba pasang dua material beda ke satu model."
4. G4, baris pengantar: "Cek ini dulu sebelum export ke Unity atau Unreal:" (9 kata). Total checklist 45 kata. Pendekkan pengantar jadi sekitar 5 kata (mis. "Sebelum export ke Unity/Unreal:") supaya total sekitar 40. Butir checklist gak perlu diubah.

Setelah revisi: jalankan ulang cek-bahasa, catat SHA256 baru, dan sesuaikan caption 1 sampai 3 kalau kalimat slide-nya berubah (caption 1 sudah benar soal frame time).

## Saran (tidak wajib)
- G4 butir "Kamera dan lampu bantu gak ikut ke-export" dan caption "objek bantu": sudah jelas, boleh tetap.
