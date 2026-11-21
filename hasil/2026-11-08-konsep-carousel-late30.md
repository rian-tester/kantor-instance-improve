# Konsep carousel late30_studio (T-07, TES, bukan naskah final)

Tanggal: 2026-11-08. Format IG 1080x1350. Sumber kebenaran: brand/brief.md dan brand/fakta.md.
late30_studio akun konten, tanpa harga atau promo. Angka performa per postingan belum ada (sosmed/performa/terbaru.md: akun 93 followers, reach 6, views 7), jadi tidak dipakai sebagai dasar sudut.

## Daftar sumber yang benar-benar dibaca (dibaca 2026-11-08)
| Kode | Judul / penerbit | URL | Yang terbaca | Catatan |
|---|---|---|---|---|
| S1 | Ray Tracing, NVIDIA Developer | https://developer.nvidia.com/discover/ray-tracing | Ray tracing mensimulasikan pencahayaan adegan secara realistis. Rasterization menampilkan objek 3D di layar 2D lewat mesh segitiga. Praktiknya sering dipadukan (hybrid). | Halaman tanpa tanggal terbit. Sebut "dibaca 8 Nov 2026". |
| S2 | Blueprints Visual Scripting, Unreal Engine Documentation (versi 5.8), Epic Games | https://dev.epicgames.com/documentation/en-us/unreal-engine/blueprints-visual-scripting-in-unreal-engine | Blueprint disebut "a complete gameplay scripting system based on the concept of using a node-based interface". | Halaman tidak menyatakan "tanpa kode" secara eksplisit. Jangan tulis "tanpa kode". Tulis "pakai node". |
| S3 | Unreal Engine 5.8 Release Notes, Epic Games | https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-8-release-notes | MegaLights "is now entering Production Ready status with Unreal Engine 5.8". Juga tercatat Lumen Lite (Beta) dan Mesh Terrain (Experimental). | Baru 100.000 dari 357.000 karakter halaman terbaca. Tanggal rilis tidak tertulis. Kutipan harus dicek ulang langsung di halaman saat naskah. |

Tidak dijadikan fakta: tanggal rilis UE 5.8, "Lumen Lite dua kali lebih cepat" (hasil ringkasan alat, belum kutipan langsung), isi UE 5.7 (hanya dari cuplikan hasil pencarian, halaman penuh belum dibaca).

---

## Sudut A. Explainer 3D pemula

**Judul kerja:** Gambar 3D di layar itu sebenarnya segitiga

**Hook cover (7 kata):** Gambar 3D di layarmu itu sebenarnya segitiga

**Janji cover:** kamu bakal ngerti dari apa benda 3D di game dibentuk, dan apa bedanya dua cara menggambarnya ke layar.

**Payoff penutup (berpasangan):** dua cara itu rasterization (segitiga dijadikan piksel, cepat) dan ray tracing (cahaya dihitung jalurnya, lebih berat), dan game sering memakai campuran keduanya (S1). Terhubung ke dunia brand: ini alasan menu grafis di game punya opsi "ray tracing" yang kadang bikin FPS turun.
Catatan: bagian "bikin FPS turun" belum bersumber di S1 selain kata "komputasinya berat". Tulis "lebih berat" saja.

**Outline (6 slide, satu poin per slide):**
1. Cover: hook + wordmark late30_studio.
2. Benda 3D di game itu kerangka dari banyak segitiga (mesh). Jelaskan "mesh" sebagai kerangka segitiga. Sumber S1.
3. Layar cuma 2D. Rasterization mengubah segitiga itu jadi piksel, lalu warna ditentukan lewat shading dan tekstur (jelaskan: shading = hitung terang-gelap, tekstur = gambar yang ditempel). Sumber S1.
4. Cara kedua: ray tracing, jalur cahaya dihitung dari kamera ke sumber cahaya, jadi pantulan dan bayangan lebih akurat. Sumber S1.
5. Harganya: ray tracing lebih berat, rasterization lebih cepat. Banyak game memadukan keduanya. Sumber S1.
6. Penutup: bayar janji (dua cara itu) + ajakan.

**Ajakan penutup:** "Di game terakhir yang kamu mainin, kamu pilih ray tracing nyala atau mati, dan kamu ngerasain bedanya?"

**Caption (3 kalimat):** Layar kamu cuma datar, tapi game 3D bisa terasa dalam. Rahasianya mulai dari segitiga. Sumber: NVIDIA Developer, dibaca 8 Nov 2026. #3D #gamedev #rendering #belajar3D

**Kenapa cocok:** gamer sering lihat opsi ray tracing tanpa tahu artinya. Pemula game dev dapat dasar yang dipakai terus. Sesuai topik "explainer 3D for dummies".

**Usaha produksi:** sedang. Perlu 2-3 ilustrasi sederhana (segitiga jadi bentuk, perbandingan bayangan). Bisa dibuat HTML/CSS tanpa render 3D asli.

**Cek anti-slop:** hook langsung ke isi, bukan "Tau gak sih". Tidak ada klaim terbaik. Tidak ada kata "game changer". Gaul maksimal satu per kalimat, mis. "FPS", "nyala". Tes baca keras: "Gambar 3D di layarmu itu sebenarnya segitiga" terdengar wajar diucapkan. Risiko: slide 3 padat istilah, jaga maksimal 25 kata.

---

## Sudut B. Tips Unreal untuk pemula

**Judul kerja:** Pintu terbuka di Unreal, pakai node

**Hook cover (7 kata):** Bikin pintu terbuka di Unreal pakai node

**Janji cover:** kamu dapat langkah bikin pintu yang kebuka lewat Blueprint, dan paham Blueprint itu apa.

**Payoff penutup (berpasangan):** pintu kamu kebuka saat karakter mendekat, dibuat dari rangkaian node yang bisa dibaca urut dari kiri ke kanan. Terhubung ke brand: Blueprint cara masuk ke gameplay tanpa harus jago C++.
Catatan: "tanpa harus jago C++" belum bersumber di S2. Pakai "pakai node-based interface" sampai ada sumber.

**Outline (7 slide):**
1. Cover: hook + wordmark.
2. Blueprint = sistem scripting gameplay berbasis node, ada di dalam Unreal Editor. Sumber S2.
3. Siapkan: Blueprint Actor berisi mesh pintu dan satu trigger box. (Langkah: butuh dicoba di editor sebelum ditulis.)
4. Node 1: saat karakter masuk trigger box, jalankan event. (butuh dicoba)
5. Node 2: putar pintu lewat Timeline. (butuh dicoba, jelaskan Timeline = animasi nilai dari waktu ke waktu)
6. Hasil: tangkapan layar pintu terbuka. Butuh rekaman asli dari editor.
7. Penutup: bayar janji + ajakan.

**Ajakan penutup:** "Pintu apa yang pertama mau kamu bikin: pintu rumah, gerbang, atau pintu rahasia? Tulis di komentar, nanti kita bikin seri Blueprint-nya."
Catatan: "tulis di komentar" mendekati ajakan template. Alternatif: tanya jenis pintu, tanpa "komentar".

**Caption:** Pintu di game itu ternyata rangkaian node, bukan sihir. Ini versi paling dasarnya. #unrealengine #blueprint #gamedev #tutorial

**Kenapa cocok:** sejalan dengan screenshot reels owner (Blueprint, AnimGraph). Hasilnya konkret, ada yang bisa dicoba pemula.

**Usaha produksi:** tinggi. Semua langkah harus dicoba dan ditangkap layar di Unreal Editor dulu. Risiko salah langkah kalau diketik dari ingatan. Tanpa tangkapan layar asli, jangan jalan.

**Cek anti-slop:** hook jelas dan spesifik. Risiko: ajakan penutup template, sudah diberi alternatif. Tes baca keras: "Bikin pintu terbuka di Unreal pakai node" cukup wajar, mungkin "pakai node" butuh dijelaskan di slide 2, dan sudah.

---

## Sudut C. Rilis tool: Unreal Engine 5.8

**Judul kerja:** MegaLights di Unreal 5.8, apa artinya buat pemula

**Hook cover (8 kata):** MegaLights di Unreal 5.8 sudah siap produksi

**Janji cover:** kamu tahu apa kabar MegaLights di UE 5.8 dan apa itu berarti buat proyek kecil.

**Payoff penutup (berpasangan):** MegaLights naik ke status Production Ready di 5.8 (S3), artinya Epic menandainya cukup stabil dipakai di proyek sungguhan. Terhubung brand: coba di proyek kecil dulu.
Catatan: arti "Production Ready" dari kata Epic belum dibaca di dokumen. Butuh sumber (halaman definisi status fitur) sebelum menulis "artinya cukup stabil". Kalau tidak ketemu, payoff dipersempit ke "statusnya naik, ini sumbernya".

**Outline (6 slide):**
1. Cover: hook + wordmark.
2. Kabar utamanya: MegaLights masuk Production Ready di UE 5.8. Sumber S3.
3. Apa itu MegaLights (butuh sumber, halaman penjelasan belum dibaca).
4. Dua fitur lain di release notes yang sama: Lumen Lite (Beta), Mesh Terrain (Experimental). Jelaskan arti Beta dan Experimental setelah ada sumber.
5. Apa yang bisa pemula coba (butuh sumber atau dicoba sendiri).
6. Penutup: bayar janji + ajakan.

**Ajakan penutup:** "Kamu pakai Unreal untuk proyek apa sekarang, dan fitur 5.8 mana yang mau kamu coba duluan?"

**Caption:** Unreal Engine 5.8 sudah ada release notes-nya. Satu kabar yang kami catat: MegaLights naik status. Sumber: Epic Games, dibaca 8 Nov 2026. #unrealengine #gamedev #megalights #UE5

**Kenapa cocok:** ikut topik "tool terbaru buat game dev" dan "tips Unreal". Waktunya relevan.

**Usaha produksi:** sedang-tinggi. Isi bersumber tapi masih banyak lubang (S3 baru terbaca sebagian, tanggal rilis tidak ada). Visual bisa tipografis, tapi tanpa gambar resmi atau tangkapan layar milik sendiri, risiko generik.

**Cek anti-slop:** risiko jatuh jadi ringkasan berita dan daftar fitur (pola 3 butir persis). Hook sudah isi. Tes baca keras: "siap produksi" butuh penjelasan di slide 2.

---

## Rekomendasi: Sudut A

Alasan:
1. Bahan bersumber sudah cukup dibaca (S1) dan tidak ada lubang besar, jadi bisa lanjut naskah langsung setelah owner pilih.
2. Evergreen dan paling dekat ke "for dummies". Akun masih kecil (93 followers, reach 6), jadi konten yang dimengerti orang asing tanpa konteks lebih masuk akal daripada berita sesama komunitas Unreal.
3. Hook-nya spesifik dan bikin penasaran tanpa klaim besar, janji dan payoff jelas.
4. Usaha produksi paling realistis tanpa tangkapan layar editor.
Cadangan: Sudut B jadi seri kedua setelah ada rekaman editor dari owner. Sudut C ditunda sampai release notes dan definisi status fitur terbaca penuh.

## Yang masih butuh sumber
- Tanggal rilis UE 5.8 (halaman tidak mencantumkan).
- Arti status Production Ready, Beta, Experimental di Epic.
- Penjelasan resmi MegaLights.
- Kutipan langsung "Lumen Lite dua kali lebih cepat" (jangan dipakai dulu).
- Klaim "tanpa kode" untuk Blueprint (S2 tidak menyatakan, jangan dipakai).
- Isi UE 5.7 (hanya cuplikan pencarian, belum dibaca).
- Langkah tutorial pintu Blueprint: butuh dicoba di editor atau sumber tutorial resmi.
- Hubungan ray tracing dan FPS turun: S1 hanya bilang komputasinya berat.
- Pilihan aja/saja dan gak/tidak, kamu/lu: pedoman suara late30_studio belum ditulis di brief. Konsep ini pakai "kamu" dan "gak" sementara, mohon konfirmasi owner.
