# Naskah T-07 late30_studio (DRAF revisi 1, belum dibekukan, belum lolos Satpam)

Tanggal: 2026-11-08. Sudut A (dipilih owner). Suara (dikonfirmasi owner): "kamu" + "gak", satu register santai-rapi di semua slide, maksimal satu ekspresi gaul per kalimat. Versi mesin: hasil/naskah-T-07-final.json.
Sumber S1: NVIDIA Developer, "Ray Tracing", https://developer.nvidia.com/discover/ray-tracing, dibaca 8 Nov 2026 (tanpa tanggal terbit; satu halaman). Dibaca ulang via WebFetch untuk revisi ini (rasterization, segitiga ke piksel, ray tracing realistis, hybrid "uses rasterization and ray tracing concurrently", "Used together, they are very effective at attaining high quality with good frame rates").

## Pasangan janji dan payoff
- Janji cover (slide 1): "Game 3D bisa digambar dari segitiga. Lalu cahayanya? Kamu bakal tahu dua cara menggambarnya dan kenapa keduanya dipakai bareng."
- Payoff (slide 6): gabungan keduanya (hybrid) bisa menghasilkan kualitas tinggi dengan frame rate bagus (S1). Fakta ini sudah dijanjikan cover dan diperkenalkan di slide 5.

## Slide
| # | Tipe | Jangkar | Isi publik | Sumber |
|---|---|---|---|---|
| 1 | cover | Game 3D bisa digambar dari segitiga | Sub: "Lalu cahayanya? Kamu bakal tahu dua cara menggambarnya dan kenapa keduanya dipakai bareng." | - |
| 2 | poin | Objek 3D dibentuk dari segitiga | "Di game, objek 3D dibentuk dari segitiga berbagai bentuk dan ukuran. Kumpulan segitiga ini namanya mesh." | S1 |
| 3 | poin | Layarnya sendiri cuma 2D | "Cara pertama, rasterization, menampilkan objek 3D di layar 2D. Komputer mengubah segitiganya jadi piksel, yaitu titik-titik gambar di layar." | S1 |
| 4 | poin (tidak ada angka) | Ray tracing menelusuri jalur cahaya | "Cara kedua, ray tracing, menelusuri jalur cahaya dari kamera di game sampai ke sumber cahaya. Pantulan dan bayangan pun tampak realistis." | S1 |
| 5 | banding | Rasterization vs ray tracing: mana yang lebih berat? | Dua kolom ("Segitiga diubah jadi piksel..." dan "Komputer menghitung jalur cahaya...") + "Ada juga cara hybrid yang memakai keduanya sekaligus." | S1 |
| 6 | penutup | Dipakai bareng, gambarnya bagus dan tetap lancar | "Menurut NVIDIA, gabungan keduanya bisa menghasilkan kualitas tinggi dengan frame rate bagus, yaitu jumlah gambar per detik. Kalau game kamu punya opsi ray tracing, pernah coba menyalakannya?" | S1 |

## Caption
Game 3D bisa digambar dari segitiga, dan ada dua cara menggambarnya ke layar. Sumber: NVIDIA Developer, "Ray Tracing", dibaca 8 Nov 2026. Batas bukti: halaman itu tanpa tanggal terbit dan hanya satu halaman yang dibaca.
#3D #gamedev #rendering #belajar3D

## Revisi 2 (cek ulang Satpam, 8 Nov 2026; belum dicek ulang, belum lolos, tanpa SHA)
Alat tidak bisa dijalankan di sesi ini; cek-bahasa dijalankan Sari. Tes baca keras dilakukan sendiri.
1. Slide 1 sub: "bakal" jadi "akan"; sisa satu ekspresi santai ("bareng", pasangan dengan judul slide 6). Sekarang: "Lalu cahayanya? Kamu akan tahu dua cara menggambarnya dan kenapa keduanya dipakai bareng."
2. Cover vs slide 3: pilih tambah klausa bersumber (S1 "changing color based on how lights in the scene hit"), cover tetap. Slide 3 kini ditutup "Warna piksel juga diubah menurut cahaya yang mengenainya." Isi slide 3 sekitar 28 kata.
3. Judul slide 6: "Dipakai bareng: kualitas tinggi, frame rate bagus" (setia ke "high quality with good frame rates"; "tetap lancar" dibuang). Isi tidak berubah.
4. Slide 4: "pun" dibuang jadi "Pantulan dan bayangannya tampak realistis."; "kamera di game" jadi "kamera virtual di game".
5. Slide 2: "Di game" jadi "Di grafik real-time seperti game".
Atribusi "Menurut NVIDIA", label sumber satu baris, dan caption (batas bukti) tidak diubah. Tabel slide di bawah masih versi revisi 1; teks resmi ada di JSON.

Ragu: (a) "real-time" di slide 2 tidak dijelaskan; (b) "frame rate" di judul slide 6 baru dijelaskan di isi; (c) "diubah menurut cahaya yang mengenainya" parafrase longgar dari shading; (d) "kamera virtual di game" masih tambahan "di game"; (e) "akan" lebih kaku dari "bakal" di suara kamu+gak.

## Revisi 3 (bahasa_alami dari kritik putaran 1, 8 Nov 2026; DRAF, belum dicek Sari/Satpam, tanpa SHA)
Hanya slide 3 dan 5 isi. Judul, sumber, caption, slide lain tidak diubah. Fakta tetap S1 (dibaca ulang via WebFetch: "convert the triangles ... into pixels, or dots, on a 2D screen"; "changing color based on how lights in the scene hit"; "computationally intensive, it is less so compared to Ray Tracing"; "very computationally intensive").
1. Slide 3, lama: "menampilkan objek 3D di layar 2D". Baru: "mengubah objek 3D jadi gambar di layar 2D". Alasan: "menampilkan" terasa kamus; "jadi gambar" menjelaskan rasterization dengan kata sehari-hari.
2. Slide 3, lama: "Warna piksel juga diubah menurut cahaya yang mengenainya." Baru: "Warnanya ikut menyesuaikan cahaya yang mengenainya." Alasan: pasif "diubah menurut" kaku; "piksel" tak perlu diulang; makna shading S1 sama. Isi slide 3 turun dari sekitar 41 ke sekitar 27 kata (sedikit di bawah target 30-35, karena kalimat yang kaku dibuang bukan ditambah).
3. Slide 5 kolom rasterization, lama: "Kerja hitungnya tetap berat, tapi kurang berat dari ray tracing." Baru: "Hitungannya tetap berat, tapi gak seberat ray tracing." Alasan: "kurang berat dari" terjemahan dari "less so"; "gak seberat" cara orang bilang. Tetap berat, bukan ringan (S1).
4. Slide 5 kolom ray tracing, lama: "Kerja hitungnya lebih berat dari rasterization." Baru: "Hitungannya lebih berat dari rasterization." Alasan: "kerja hitung" kaku; paralel dengan kolom kiri. Makna sama (S1 "very computationally intensive").
Isi slide 5 turun dari sekitar 53 ke sekitar 45 kata termasuk judul dan label (isi tanpa judul sekitar 30). Fakta hybrid tidak diubah.
Ragu: (a) "Hitungannya" dua kali jadi pola paralel, mungkin terdengar berulang; (b) "gak" muncul sekali di slide yang lain santai-rapi tanpa "gak"; (c) "Warnanya ikut menyesuaikan" tetap parafrase longgar shading; (d) "mengubah" muncul dua kali di slide 3 (objek jadi gambar, segitiga jadi piksel); (e) "Hitungannya" tanpa objek bisa kurang jelas kalau judul tidak dibaca.

## Yang diubah per butir (revisi tertarget, revisi 1)
1. Register: semua slide kini santai-rapi ("kamu", "gak" tidak dipakai di teks karena tak perlu; tidak ada "komputasi", tidak ada "mainin/nyalain/matiin"). Satu ekspresi gaul per kalimat ("dipakai bareng" hanya di cover dan judul slide 6).
2. Slide 1: judul diganti jadi pernyataan yang dibatasi ("bisa digambar", tidak lagi "semua gambar 3D itu segitiga"); instruksi "geser" diganti hasil: dua cara + kenapa dipakai bareng.
3. Slide 2: "kecil" dibuang, jadi "berbagai bentuk dan ukuran" (S1).
4. Slide 3: piksel dijelaskan ("titik-titik gambar di layar", dekat S1 "pixels, or dots"); rasterization dijelaskan ("menampilkan objek 3D di layar 2D", S1). Kalimat shading/tekstur dibuang (glosa buatan saya dan melebihi 25 kata), jadi tidak ada lagi glosa "terang-gelap/gambar yang ditempel".
5. Slide 4: "di dalam adegan" dan "lebih" dibuang; pakai "realistis" saja; kalimat dipecah; tipe diubah jadi poin.
6. Slide 5: judul sebut yang dibandingkan dengan "vs"; kolom kalimat lengkap; "harga" dan "komputasi" dibuang; "tetap berat, tapi kurang berat dari ray tracing"; "Banyak game..." diganti hybrid bersumber S1.
7. Slide 6: payoff memakai fakta hybrid S1 (kualitas tinggi + frame rate bagus), yang dijanjikan cover; menu grafis dibuang, diganti bersyarat "kalau game kamu punya opsi ray tracing"; satu pertanyaan lengkap. Slide ini kini bersumber, jadi diberi label S1 satu baris.
8. Caption: batas bukti ditambahkan (tanpa tanggal terbit, satu halaman).
9. Label sumber: satu baris per slide fakta.

## Kalimat yang masih diragukan
- Slide 1 "Game 3D bisa digambar dari segitiga": masih satu langkah di atas S1 (S1 memasangkan segitiga hanya dengan rasterization); "bisa" melunakkannya.
- Slide 2 "Di game": S1 menyebut objek di layar; kata "di game" dari konteks halaman.
- Slide 4 "dari kamera di game": parafrase "view camera"; "pun" sedikit sastra.
- Judul slide 3 diubah jadi "Layarnya sendiri cuma 2D" dan kolom ray tracing jadi "Komputer menghitung jalur cahaya..." supaya tidak kena aturan kalimat pendek; alat belum bisa dijalankan (lihat laporan).
- Slide 6 "tetap lancar" untuk "good frame rates", dan "gabungan keduanya" untuk hybrid.
- Slide 6 panjang (sekitar 30 kata di isi).
