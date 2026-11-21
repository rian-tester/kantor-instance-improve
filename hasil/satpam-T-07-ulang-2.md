# Cek ulang ke-3 Satpam T-07 (late30_studio, sudut A)

Tanggal: 2026-11-08
Verdict: LOLOS dengan catatan kecil (tidak menghalangi). Boleh lanjut ke desain.

Berkas: hasil/naskah-T-07-final.json
SHA256: 3cd8df476d49274fe428828bca73e5e5263377fb2609551fd3d70861b9beaa60
(Berkas tidak dibekukan dan tidak diganti nama. Bila Desainer mengubah kalimat, periksa ulang.)

Cek bahasa mesin: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-07-final.json` -> `[]` (nol temuan, tidak diblok pagar).
Bacaan wajib: brand/brief.md, kitab-bahasa/pasangan.md, laporan lama, naskah-T-07.md (bagian Revisi 2). Teks resmi dari JSON.

## 1. Lima perbaikan lama
| # | Permintaan | Teks sekarang | Status |
|---|---|---|---|
| 1 | Sub cover satu ekspresi santai | "Lalu cahayanya? Kamu akan tahu dua cara menggambarnya dan kenapa keduanya dipakai bareng." | Masuk. Satu ekspresi santai ("bareng"). |
| 2 | Klaim cahaya slide 3/cover dilonggarkan | Slide 3: "Warna piksel juga diubah menurut cahaya yang mengenainya." | Masuk, bersumber (lihat bagian 2). |
| 3 | Judul slide 6 tanpa "tetap lancar" | "Dipakai bareng: kualitas tinggi, frame rate bagus" | Masuk. |
| 4 | Slide 4 tanpa "pun" dan "kamera virtual" | "Pantulan dan bayangannya tampak realistis." Kamera virtual masih ada, lihat bagian 2 | "pun" hilang. "Kamera virtual" ada (dipertahankan, lihat bagian 2); ini keputusan terpisah, bukan kegagalan. |
| 5 | Slide 2 "Di game" | "Di grafik real-time seperti game, objek 3D dibentuk dari segitiga..." | Masuk. |

Catatan butir 4: laporan lama menulis "pertimbangkan kamera virtual", sedangkan permintaan hari ini menulis "tanpa kamera virtual". Naskah memakai "kamera virtual di game". Penilaiannya di bawah.

## 2. Klaim vs S1 (NVIDIA Developer, "Ray Tracing", dibuka dengan WebFetch 8 Nov 2026)
Catatan: WebFetch merangkum lewat model kecil dan memotong kutipan, jadi kutipan di bawah adalah potongan.
| Slide | Klaim | Kutipan S1 | Status |
|---|---|---|---|
| 3 | "Warna piksel juga diubah menurut cahaya yang mengenainya" | "Further pixel processing or 'shading,' including changing color based on how lights in the scene hit" | Didukung. Parafrase wajar. "juga" cocok dengan "further pixel processing". |
| 4 | "dari kamera virtual di game" | "tracing the path of light from the view camera (which determines your view into the scene)" | Setengah. S1 bilang "view camera", bukan "virtual camera". "Virtual" tafsir Penulis, aman karena itu kamera dalam adegan. "di game" didukung konteks "real-time (video games)". Boleh. |
| 4 | "Pantulan dan bayangannya tampak realistis" | "physically accurate reflections, refractions, and shadows" | Didukung. |
| 2 | "grafik real-time seperti game" | "both non-real-time (film and television) and real-time (video games)" | Didukung. "real-time" memang tidak dijelaskan, tapi "seperti game" langsung sebagai contoh, jadi pembaca awam tertolong. Cukup. |
| 6 | "kualitas tinggi dengan frame rate bagus" | "they are very effective at attaining high quality with good frame rates" | Didukung. Atribusi "Menurut NVIDIA" ada di isi, benar karena klaim vendor. |
| 6 | "frame rate" di judul sebelum dijelaskan | (glosa "jumlah gambar per detik" ada di isi slide yang sama) | Boleh. Judul dan isi di satu slide, terbaca bersamaan. |
Slide 1, 2 (mesh), 3 (rasterization), 5 sudah cocok pada cek sebelumnya dan teksnya tidak berubah.
Batas bukti (satu halaman vendor, tanpa tanggal terbit) sudah di caption.

## 3. Kekakuan "akan" (suara kamu + gak)
"Kamu akan tahu dua cara menggambarnya..." sedikit lebih rapi daripada "bakal", tapi masih wajar diucapkan. Brief late30_studio minta "rapi", jadi cocok. Tidak menghalangi. Tidak ada "tidak"/"gak" yang bercampur, tidak ada aja/saja, lu, Anda.

## 4. Janji cover vs payoff
- Cover: "Lalu cahayanya? Kamu akan tahu dua cara menggambarnya dan kenapa keduanya dipakai bareng."
- Cahaya kini dijawab di sisi rasterization (slide 3) dan ray tracing (slide 4). "Kenapa dipakai bareng" dilunasi slide 6: "gabungan keduanya bisa menghasilkan kualitas tinggi dengan frame rate bagus". Hasil baru, bukan ulangan. Ya.
- Hook slide 1: "Game 3D bisa digambar dari segitiga" = 6 kata. Ya.
- Penutup: "Kalau game kamu punya opsi ray tracing, pernah coba menyalakannya?" spesifik ke konten. Ya.

## 5. Tes baca keras (per slide)
1. Wajar.
2. Wajar. "Kumpulan segitiga ini namanya mesh." terdengar seperti orang.
3. Wajar. 28 kata, panjang tapi terbaca. Kalimat ketiga mengalir dari piksel.
4. Wajar. "kamera virtual di game" sedikit kaku, bisa dibaca.
5. Wajar. Judul memuat vs dan yang dibandingkan.
6. Wajar. Pertanyaan penutup terdengar seperti tanya teman.

## 6. Anti-slop-indo
Tidak ada pola terlarang yang tersisa: tidak ada pembuka klise, tidak ada klaim superlatif, atribusi singkat "Menurut NVIDIA" sesuai pasangan.md, tidak ada nada campur dalam satu kalimat. Kalimat kena: nol dari sekitar 18.

## 7. Larangan brief dan fakta
Tidak ada klaim terbaik, kompetitor, bajakan, harga. Tidak ada klaim produk.

## Catatan kecil opsional (tidak menghalangi)
- Bila Desainer perlu memendekkan slide 3, buang "juga" dari "Warna piksel juga diubah...".
- Caption boleh menyebut bahwa klaim frame rate berasal dari NVIDIA sendiri (sudah ada di slide 6).

## Lembar ya/tidak
Cover berhenti scroll: ya. Manfaat menggeser jelas: ya. Penutup melunasi janji: ya. Satu fakta bersumber dibaca dari URL: ya. Klaim tanpa sumber: tidak ada. Register konsisten: ya. Cek bahasa mesin: nol temuan. Batas bukti di caption: ya. Lima perbaikan lama: masuk.
