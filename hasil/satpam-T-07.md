# Cek Satpam T-07 (late30_studio, sudut A)

Tanggal cek: 2026-11-08
Verdict: BELUM LOLOS. Balik ke Penulis untuk revisi tertarget (kalimat yang kena kurang dari setengah, jadi bukan tulis ulang dari awal). Jangan masuk desain.

Berkas diperiksa:
- hasil/naskah-T-07-final.json, SHA256 92ad2f02ca67836d655d1c3489d50e7537f985c3fac90284bb96c8f2181118ff
- hasil/naskah-T-07.md (draf), hasil/2026-11-08-konsep-carousel-late30.md

Batas verifikasi: S1 dibuka dengan WebFetch (2 kali, 8 Nov 2026). WebFetch memakai model ringkas, jadi kutipan Inggris di bawah adalah yang dikembalikan alat, bukan salinan mentah halaman. Halaman tanpa tanggal terbit.

## 1. Klaim vs sumber S1

| Slide | Klaim | Kutipan S1 | Status |
|---|---|---|---|
| 1 | "Gambar 3D di layarmu itu sebenarnya segitiga" | S1 hanya bilang rasterization membuat objek dari "a mesh of virtual triangles". Ray tracing (slide 4) di S1 tidak dikaitkan dengan segitiga. | Terlalu umum. Cover mengklaim semua gambar 3D, padahal sumber hanya mendukung untuk rasterization. |
| 2 | "Objek 3D di game dibentuk dari banyak segitiga kecil. Kerangka segitiga ini namanya mesh." | "objects on the screen are created from a mesh of virtual triangles, or polygons, of different shapes and sizes." | "kecil" tidak ada dan bertentangan dengan "different shapes and sizes". Kata "mesh" didukung. |
| 3 | rasterization mengubah segitiga jadi piksel | "Computers convert the triangles of the 3D models into pixels, or dots, on a 2D screen." | Didukung. |
| 3 | warna lewat shading dan tekstur | "Further pixel processing or 'shading,' including changing color based on how lights in the scene hit" dan "applying one or more textures". | Didukung. Glosa "terang-gelap" dan "gambar yang ditempel" buatan Penulis, bukan kalimat S1. Boleh sebagai penjelasan umum, tapi catat bukan kutipan. |
| 4 | ray tracing menghitung jalur cahaya | "tracing the path of light from the view camera" lalu kembali "back to the light sources". | Didukung. |
| 4 | pantulan dan bayangan "terlihat lebih realistis" | "can realistically simulate the lighting of a scene and its objects"; "physically accurate reflections, refractions, shadows, and indirect lighting". | "realistis" didukung. "lebih" (lawan rasterization) tidak ada: S1 tidak membandingkan realisme secara langsung. |
| 5 | rasterization "komputasinya lebih ringan" | "while still computationally intensive, it is less so compared to Ray Tracing." | Setengah didukung. Sumber bilang tetap berat, hanya kurang berat dari ray tracing. |
| 5 | ray tracing "lebih berat" | kalimat yang sama (tersirat dari pembandingan di atas). | Didukung secara tersirat. |
| 5 | "Banyak game memakai campuran keduanya." | S1 hanya mendefinisikan hybrid: "uses rasterization and ray tracing concurrently to render scenes in games or other applications". Tidak ada jumlah atau kata "banyak". | GAGAL, klaim tanpa sumber. Catatan konsep "sering dipadukan" juga tidak ketemu di halaman. |
| 6 | "isi opsi ray tracing di menu grafis game" | S1 tidak menyebut nama game atau menu grafis. Hanya: RTX "make real-time ray tracing possible in game engines". | GAGAL, tidak bersumber. |

Putusan empat keraguan Penulis:
1. "Komputasinya lebih ringan": jangan pakai "ringan" polos. Pakai pembanding dan pertahankan batas S1, mis. "tetap berat, tapi kurang berat dari ray tracing". Tanpa itu pembaca mengira rasterization itu ringan.
2. "lebih realistis" vs "lebih akurat": "realistis" boleh (S1: "realistically simulate"), "akurat" juga boleh (S1: "physically accurate"). Yang harus dibuang adalah "lebih". Pakai satu kata saja, jangan campur.
3. "kecil" pada segitiga: buang. Pakai "berbagai bentuk dan ukuran" atau tanpa keterangan ukuran.
4. Ajakan yang menyiratkan semua game punya opsi ray tracing: tidak boleh. Ubah jadi bersyarat ("kalau game kamu punya opsi ray tracing") atau buang rujukan menu grafis.

## 2. Cover lawan payoff

- Janji cover (slide 1): "Gambar 3D di layarmu itu sebenarnya segitiga" + "Geser buat lihat dua cara game menggambarnya".
- Payoff (slide 6): "Itu dua cara tadi. Sekarang kamu tahu isi opsi ray tracing di menu grafis game."
- Berhenti scroll: cukup (7 kata, mengejutkan karena benda 3D tampak halus). Tapi klaimnya terlalu umum (lihat slide 1 di atas).
- Manfaat menggeser: lemah. "Geser buat lihat dua cara game menggambarnya" masih instruksi, belum bilang apa yang didapat pembaca. Usul: sebut hasilnya, mis. apa bedanya dua cara itu.
- Payoff: GAGAL. "Itu dua cara tadi" mengulang isi, bukan hasil baru. "Sekarang kamu tahu isi opsi ray tracing di menu grafis" menjanjikan sesuatu yang tidak pernah diajarkan (slide 2–5 tidak membahas opsi di game) dan tidak bersumber.
- Usul: pakai fakta bersumber yang sudah ada sebagai hasil baru, yaitu hybrid (S1 mendefinisikannya). Janjikan di cover ("dan kenapa dua cara itu sering dipakai bareng"), lunasi di penutup. Aturan ATURAN.md no. 5 dan 8: fakta terkuat penutup harus dijanjikan cover, jangan menambah fakta baru yang tidak dijanjikan.

## 3. Suara brand dan larangan brief

- Brief late30_studio hanya bilang "rapi, sedikit campuran English ala Jaksel. Jangan berlebihan." Pilihan kamu/gak dan aja/saja belum ditulis owner (konsep mencatat "mohon konfirmasi owner"). Belum ada konfirmasi di bahan yang aku baca. Minta manajer konfirmasi ke owner.
- Campuran register, kutipan:
  - Slide 2–5 formal: "mengubah segitiga tadi jadi piksel", "menghitung jalur cahaya", "Komputasinya lebih berat".
  - Slide 1 dan 6 santai: "Geser buat lihat", "kamu nyalain atau matiin?", "Terasa bedanya gak?".
  - Slide 6 kalimat "Di game terakhir yang kamu mainin, kamu nyalain atau matiin?" memuat tiga bentuk santai (mainin, nyalain, matiin) dalam satu kalimat. Aturan: maksimal satu ekspresi gaul per kalimat.
- Larangan brief: tidak ada klaim terbaik, tidak ada harga/promo, tidak ada kompetitor, tidak ada bajakan. Aman. Tapi judul slide 5 memakai kata "harga" padahal akun tidak jual produk, membingungkan.

## 4. Anti-slop-indo

- Pola 1 (pembuka pasaran): tidak ada.
- Pola 2 (ajakan template): tidak ada. Pertanyaan spesifik ke konten, tapi lihat catatan presuposisi di atas.
- Pola 3 (terjemahan): slide 4 "di dalam adegan" (scene diterjemahkan harfiah); slide 5 "Komputasinya" (computationally).
- Pola 5 (nada campur): lihat bagian 3.
- Pola 6 (ritme): slide 5 rentetan kalimat pendek ("Segitiga jadi piksel. Komputasinya lebih ringan."); slide 2–4 berpola sama (dua kalimat, 16/21/19 kata).
- Pola 8 (kiasan): slide 5 "Dua cara, dua harga".
- Pola 9 (klaim tanpa sumber): "Banyak game memakai campuran keduanya", "lebih realistis", "segitiga kecil", "isi opsi ray tracing di menu grafis".
- Kalimat yang kena sekitar 8–9 dari sekitar 24 baris teks publik: di bawah setengah, jadi ditambal oleh Penulis, tidak ditulis ulang total.

## 5. Tes baca keras per slide

- Slide 1: terdengar wajar. Satu catatan: klaim terlalu umum.
- Slide 2: wajar setelah "kecil" dibuang.
- Slide 3: "Cara pertama, rasterization, mengubah segitiga tadi jadi piksel." Pembaca pemula bisa bertanya "piksel itu apa?" dan "rasterization itu apa?". Istilah dijelaskan hanya lewat kalimat itu sendiri. Usul: jelaskan piksel dengan kata sehari-hari (titik warna di layar).
- Slide 4: "menghitung jalur cahaya di dalam adegan" bikin bertanya "maksudnya?" (adegan apa, jalur ke mana). Juga "Hasilnya pantulan dan bayangan terlihat lebih realistis" terbaca janggal: "Hasilnya pantulan" seperti hasilnya = pantulan. Usul: ganti "adegan" dengan "ruang 3D di game" dan pecah kalimatnya.
- Slide 5: "Dua cara, dua harga" bikin bertanya "harga apa?". "Komputasinya lebih ringan" bernuansa laporan. Usul: pakai judul yang menyebut yang dibandingkan, dan "kerja hitungnya".
- Slide 6: "Itu dua cara tadi." terasa pengulang. "Sekarang kamu tahu isi opsi ray tracing di menu grafis game" bikin bertanya "isi opsinya apa?". "Terasa bedanya gak?" dan dua pertanyaan beruntun lebih baik jadi satu pertanyaan lengkap.

## 6. Cek bahasa mesin

Perintah: python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-07-final.json (persis, tanpa flag tambahan; tidak diblok pagar).
Hasil: exit 1, 1 temuan, GAGAL.
- Aturan 1, "8 kalimat ≤3 kata". Kalimat kena: "Layar cuma 2D / Cahaya dihitung jalurnya / Rasterization / Segitiga jadi piksel. / Komputasinya lebih ringan."
- Saran alat: lengkapi kalimat (siapa ngapain). Catatan: judul slide 2–4 boleh pendek bila jelas (ATURAN no. 1), tapi kolom banding slide 5 terlalu telegram. Alat belum dijalankan ulang karena belum ada revisi. Wajib nol sebelum lolos.

## 7. Pagar carousel (ya/tidak)

- Cover menghentikan scroll: ya (dengan catatan klaim umum).
- Cover memberi tahu apa yang didapat dengan menggeser: sebagian (hanya "dua cara", tanpa hasil).
- Penutup melunasi janji dengan hasil baru dan nyambung ke brand: tidak (mengulang, plus menu grafis tanpa sumber).
- Minimal satu fakta bersumber dan terbaca: ya (slide 2, 3, 4 sebagian; tanggal akses dicatat; URL berhasil dibuka).
- Klaim produk tanpa fakta: tidak ada produk. Klaim "banyak game" gagal.
- Tipe dan jangkar tiap slide: ada. Slide 4 bertipe "angka/fakta" tapi tidak ada angka; ganti label tipe jadi "poin/fakta" atau tambah elemen yang sesuai.
- Slide banding: judul tidak menjelaskan yang dibandingkan ("Dua cara, dua harga"), belum ada penanda vs/panah di teks. Wajib diperbaiki.
- Label sumber satu baris per slide fakta: ya. Batas bukti di caption: kurang. Caption hanya menulis "dibaca 8 Nov 2026"; belum menyebut halaman tak bertanggal dan hanya satu halaman yang dibaca.

## Daftar perbaikan ringkas untuk Penulis (Penulis yang menulis, bukan Satpam)

1. Slide 1: lemahkan klaim agar sesuai S1 (hanya rasterization yang pakai segitiga) atau tambahkan batas. Perjelas manfaat menggeser.
2. Slide 2: buang "kecil".
3. Slide 3: jelaskan piksel dengan kata sehari-hari; catat glosa shading/tekstur bukan kutipan S1.
4. Slide 4: buang "lebih" pada "lebih realistis"; ganti "adegan"; pecah kalimat.
5. Slide 5: judul sebut yang dibandingkan plus penanda sisi; "tetap berat, tapi kurang berat dari ray tracing"; ganti "Banyak game memakai campuran keduanya" dengan hybrid yang bersumber ("ada cara hybrid yang memakai keduanya sekaligus"); lengkapi kalimat kolom.
6. Slide 6: penutup melunasi janji dengan hasil baru yang sudah dijanjikan cover (mis. hybrid); buang "isi opsi ray tracing di menu grafis" atau jadikan bersyarat; satu pertanyaan lengkap; satu ekspresi gaul per kalimat.
7. Seragamkan register slide 1–6 sesuai keputusan owner soal kamu/gak.
8. Caption: tambah batas bukti (halaman S1 tak bertanggal, satu halaman).
9. Jalankan cek-bahasa lagi sampai nol, lalu kirim ulang untuk dicek (versi baru akan dicek ulang termasuk SHA256 dan baca keras).
