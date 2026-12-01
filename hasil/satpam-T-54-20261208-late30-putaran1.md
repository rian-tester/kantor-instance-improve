# Satpam T-54-20261208 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261208-late30-final.json
SHA256: a34ac3697bfe2ab4415d26330adf34b3810d37f0b0bcebb268317ba0c34fb453
Lembar sumber: hasil/sumber-T-54-20261208-late30.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261208-late30-final.json` keluar exit 1, 1 temuan:
```
aturan 1, "5 kalimat ≤3 kata": "Cek fiturnya / Platformer / Puzzle / Horor / Lainnya"
saran alat: kalimat dipadetin kayak telegram, lengkapin (siapa ngapain)
```

## Putusan: BELUM LOLOS
Dua sumber (S1 Unity, S2 Wikipedia) dibuka ulang dan mendukung isi. Yang menahan: temuan cek-bahasa (exit 1) dan G1 yang kepanjangan dengan istilah "mesh" belum dijelaskan. Balik ke Penulis.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Tidak | 1 temuan aturan 1 (lihat atas). Wajib no. 1. |
| 2 | Struktur | Ya | G1 dan G3 elemen terakhir = `sumber` ("Sumber: Unity Manual, Optimizing draw calls" 43 karakter, "Sumber: Wikipedia, Feature creep"). G2, G4 `sumber` kosong tanpa label. Caption 4 baris urut, maks 3 kalimat, 4–5 hashtag, diakhiri pertanyaan/ajakan. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Draw call itu apa, kok bikin berat?" (7). G2 "Modeling dari ingatan, hasilnya kok aneh?" (6). G3 "Game pertama gak kelar-kelar? Cek fiturnya" (6). G4 "Genre apa yang paling pengin kamu bikin?" (7). |
| 4 | Penutup spesifik | Ya | G1 "Objek kecil mana di scene kamu yang bisa digabung?"; G2 "Model berikutnya mau kamu bikin dari foto apa?"; G3 "Fitur mana yang rela kamu coret dari game pertamamu?"; G4 "Tulis genrenya plus satu game yang jadi patokan kamu." |
| 5 | Sumber dibuka ulang dan mendukung | Ya | Lihat bagian Sumber. 2 dari 4 gambar bersumber. |
| 6 | Gambar tanpa sumber bersih | Ya | G2 saran, G4 pertanyaan. Tanpa angka. |
| 7 | Tanpa harga/promo/terbaik/bajakan | Ya | Gak ada. |
| 8 | Register kamu/gak/udah | Ya | "kamu", "gak kelar-kelar", "game pertamamu". Gak ada saja/tidak/sudah/Anda/lu. |
| 9 | Istilah dijelaskan | Tidak | G1: CPU "(prosesor)", GPU "(kartu grafis)" dijelaskan, tapi "mesh" muncul tiga kali tanpa penjelasan; "scene" di penutup. G3 feature creep dijelaskan. G4 "Platformer" lihat keputusan istilah. |
| 10 | Tes baca keras | Tidak | Lihat bawah. |
| 11 | Pilihan gambar pertanyaan berupa elemen bersih | Ya | "Platformer" / "Puzzle" / "Horor" / "Lainnya" terpisah. Tapi inilah yang memicu temuan cek-bahasa (lihat wajib no. 1). |
| 12 | Gak mengulang hari 1 dan tanggal lain di jatah | Ya | Draw call, referensi foto, feature creep, genre: gak ada di hari 1, 6/12, 7/12. |
| 13 | Panjang isi + penutup | Tidak | G1 40 kata (isi 31 + penutup 9), jauh di atas 20–30. G2 29, G3 26, G4 21 (tanpa chip). |

## Sumber (dibuka ulang dengan WebFetch 1/12/2026)

S1 https://docs.unity3d.com/Manual/optimizing-draw-calls.html menjawab 302 ke https://docs.unity.com/en-us/engine/current/manual/analysis/graphics-performance-profiling/reduce-draw-calls/optimizing-draw-calls. URL akhir dibuka langsung. Kutipan yang ketemu:
- "By default, each mesh needs its own draw call. A draw call has the following steps:"
- "Update the render state. The CPU uses the graphics API to prepare and send everything the GPU needs to draw the mesh. … This is the most CPU-intensive step."
- "Submit a draw call. The CPU uses the graphics API to tell the GPU what to draw."
- "If you optimize draw calls, Unity groups data and meshes that use the same render state. As a result, Unity updates the render state less often, and submits multiple objects in single draw calls."
- "Combining meshes that use the same render state and drawing them together. This is batching."
Penilaian: "perintah CPU ke GPU" (langkah submit), "secara bawaan tiap mesh butuh draw call sendiri", dan "makin banyak mesh, CPU makin sibuk" (turunan langsung: tiap mesh = satu draw call, tiap draw call punya langkah paling berat buat CPU) didukung. Catatan akurasi: "buat menggambar satu mesh" di kalimat definisi cuma benar secara bawaan; halaman juga bilang satu draw call bisa memuat banyak objek setelah dioptimasi. Kalimat kedua sudah menyebut "secara bawaan", jadi gak menyesatkan, tapi ikut dirapikan saat memangkas (wajib no. 2).

S2 https://en.wikipedia.org/wiki/Feature_creep (G3)
- "Feature creep is the excessive ongoing expansion or addition of new features in a product"
- "Feature creep is considered the most common sources of cost and schedule overruns."
- "especially in computer software, video games"
Penilaian: "fitur terus ditambah di tengah jalan" dan "sering bikin jadwal molor dan biaya bengkak" didukung. Judul "gak kelar-kelar?" berbentuk pertanyaan, sejalan dengan "schedule overruns". Lolos.

## Keputusan istilah (keraguan Penulis 3, bagian tanggal ini)
- "mesh" (G1, tiga kali): WAJIB dijelaskan sekali. Ini inti definisi draw call, dan gambar ini berdiri sendiri. Samakan penjelasannya dengan 7/12 G2 setelah saran no. 3 di lembar 7/12 diputuskan.
- "scene" (G1 penutup): diterima, preseden hari 1.
- "Platformer" (G4 chip): diterima sebagai label genre untuk audiens gamer; menjelaskannya di dalam chip bikin chip gak bersih lagi. Kalau chip dihapus (lihat wajib no. 1), boleh disebut biasa di kalimat.

## Keputusan panjang (keraguan Penulis 4, bagian tanggal ini)
G1 = 40 kata dan masih harus ditambah penjelasan "mesh". WAJIB dipangkas ke sekitar 30 kata (wajib no. 2). Gak bisa diloloskan dengan catatan karena selisihnya sepertiga dari batas.

## Tes baca keras
- G1 "Di Unity, secara bawaan tiap mesh butuh draw call sendiri, jadi makin banyak mesh, CPU makin sibuk." Tiga koma, dua "mesh", "secara bawaan" agak kaku. Dibacakan ke teman, terdengar seperti terjemahan manual.
- G1 penutup "Objek kecil mana di scene kamu yang bisa digabung?" Isi gak pernah bilang apa-apa soal menggabung; teman yang dengar akan nanya "digabung buat apa?". Ini ide baru (batching) yang muncul di penutup tanpa dijanjikan (kitab no. 8).
- G3 "Namanya feature creep: …" "Namanya" merujuk ke apa? Judul berakhir "Cek fiturnya", jadi rujukannya kabur. Saran no. 5.
- Caption 3 "Feature creep itu fitur yang terus ditambah di tengah jalan" keliru secara arti: feature creep itu penambahan fiturnya (kebiasaannya), bukan fiturnya. Wajib no. 3.

## Perbaikan WAJIB
1. Temuan cek-bahasa "5 kalimat ≤3 kata": "Cek fiturnya / Platformer / Puzzle / Horor / Lainnya". Dua sumbernya:
   a. G3 judul "Game pertama gak kelar-kelar? Cek fiturnya": potongan "Cek fiturnya" kebaca sebagai kalimat telegram. Ubah judul jadi satu pertanyaan utuh (maks 8 kata) atau bagian kedua yang lengkap.
   b. G4 empat chip pilihan. Pilihan arah (Penulis yang memutuskan): kurangi chip jadi maks 2, atau hapus chip dan pindahkan pilihan ke satu kalimat pertanyaan utuh di isi (caption 4 sudah punya bentuknya: "Platformer, puzzle, horor, atau yang lain?"). Jangan memotong kalimat jadi chip berkoma.
   Lalu jalankan lagi cek-bahasa sampai `[]`.
   Catatan untuk Sari/Builder: aturan chip bersih (brief no. 8) dan aturan alat (≥3 kalimat ≤3 kata di seluruh naskah = temuan) bentrok kalau chip ≥3. Selama alat belum diubah, maks 2 chip per naskah aman.
2. G1: pangkas isi + penutup ke sekitar 30 kata, sekalian jelaskan "mesh" sekali, dan rapikan definisi supaya "satu mesh" jelas berlaku secara bawaan. Penutup jangan memunculkan "digabung" tanpa dasar di isi: pilih pertanyaan yang gak butuh konsep baru, atau kalau mau menyebut penggabungan, pakai kutipan S1 ("Combining meshes that use the same render state … This is batching") tanpa janji "pasti lebih ringan". Jangan menambah fakta lain.
3. Caption 3: "Feature creep itu fitur yang terus ditambah di tengah jalan" ubah supaya yang didefinisikan adalah kebiasaan/penambahannya (sesuai G3 isi dan S2). Kalimat caption "Game pertama lebih gampang kelar kalau fiturnya sedikit." adalah klaim sebab-akibat tanpa sumber; ubah jadi saran (mis. bentuk "coba mulai dengan …"), bukan pernyataan fakta.

## Saran (gak wajib)
4. G4 chip "Lainnya" bukan genre; kalau chip dipertahankan (maks 2), pilih dua genre nyata dan biarkan "atau yang lain" di kalimat.
5. G3 "Namanya feature creep:" ganti rujukan yang jelas, mis. sebut langsung "Bisa jadi kamu kena feature creep: …".
6. Lembar sumber S1 sudah rapi; tambahkan baris "URL akhir dibuka langsung" bila belum.

Setelah perbaikan: jalankan lagi `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261208-late30-final.json`, catat SHA256 baru, lalu kirim ke Satpam untuk putaran 2.
