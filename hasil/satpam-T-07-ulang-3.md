# Cek ulang ke-4 Satpam T-07 (revisi 3, slide 3 dan 5)

Tanggal: 2026-11-08
Verdict: LOLOS dengan catatan kecil (tidak menghalangi). Boleh lanjut ke desain.

Berkas: hasil/naskah-T-07-final.json
SHA256: 9de68af85a5ef136767b0f81a2d6bc94d2b4719e56beba50df61146e5faa61a1
(Tidak dibekukan, tidak diganti nama. Bila Desainer mengubah kalimat, periksa ulang.)

Cek bahasa mesin: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-07-final.json` -> `[]` (nol temuan).

## 1. Klaim vs S1 (WebFetch 8 Nov 2026, NVIDIA Developer "Ray Tracing")
Kutipan hasil WebFetch (potongan, karena dirangkum model kecil):
- "while still computationally intensive, it is less so compared to Ray Tracing"
- "Ray Tracing is a very computationally intensive technique."
- "uses rasterization and ray tracing concurrently to render scenes in games or other applications"
- "including changing color based on how lights in the scene hit"

| Slide | Kalimat | Status |
|---|---|---|
| 5 | "Hitungannya tetap berat, tapi gak seberat ray tracing." | Didukung. "tetap berat" = still computationally intensive, "gak seberat" = less so. Tidak dibilang ringan. |
| 5 | "Hitungannya lebih berat dari rasterization." | Didukung (very computationally intensive, plus perbandingan "less so" di atas). |
| 5 | "Ada juga cara hybrid yang memakai keduanya sekaligus." | Didukung (concurrently). |
| 3 | "Warnanya ikut menyesuaikan cahaya yang mengenainya." | Didukung, parafrase wajar dari changing color based on how lights hit. Konteks S1 itu langkah lanjutan pada piksel, dan kalimat ini ada tepat sesudah kalimat piksel, jadi "Warnanya" merujuk ke piksel. |
| 3 | "rasterization, mengubah objek 3D jadi gambar di layar 2D"; "segitiganya jadi piksel" | Didukung (convert triangles into pixels on a 2D screen, pemeriksaan sebelumnya). |

Sumber terbaca, tidak ada klaim tanpa sumber, tidak ada klaim produk.

## 2. Tes baca keras
Slide 3: "Cara pertama, rasterization, mengubah objek 3D jadi gambar di layar 2D. Komputer mengubah segitiganya jadi piksel, yaitu titik-titik gambar di layar. Warnanya ikut menyesuaikan cahaya yang mengenainya."
- Terdengar seperti orang bicara; "menampilkan" dan "diubah menurut" yang kaku sudah hilang. Terjemahan: tidak terasa.
- "mengubah" dua kali (objek jadi gambar; segitiga jadi piksel): terdengar sedikit berulang tapi menjelaskan dua tingkat yang berbeda. Tidak gagal. Usul opsional: kalimat kedua "Segitiganya diubah jadi piksel, yaitu ..." atau "Komputer memecah segitiganya jadi piksel, ..." (hati-hati "memecah" = tafsir; pilih bentuk pasif kalau mau aman).
- "Warnanya" tanpa antecedent eksplisit: terbaca wajar karena kalimat sebelumnya berakhir di piksel/layar.

Slide 5: "Segitiga diubah jadi piksel. Hitungannya tetap berat, tapi gak seberat ray tracing." / "Komputer menghitung jalur cahaya. Hitungannya lebih berat dari rasterization."
- Natural. "Hitungannya" punya objek dari kalimat sebelumnya di kolom yang sama ("menghitung"/ "diubah jadi piksel" + label kolom), jadi tidak menggantung. Pengulangan "hitungannya" adalah paralel kolom, terbaca disengaja dalam slide banding, bukan slop.
- "gak seberat ray tracing" terdengar seperti orang. Bagus.

## 3. Konsistensi suara ("gak" sekali)
Tidak mengganggu. Suara yang dikonfirmasi owner "kamu" + "gak"; "gak" di slide 5 itu sesuai pilihan. Tidak ada "tidak", aja/saja, lu, Anda di slide mana pun, jadi tidak ada campuran pasangan. Slide lain memang tidak punya kalimat yang butuh negasi. Satu ekspresi gaul per kalimat dipatuhi. Usul: tidak perlu disamakan; jangan menyisipkan "gak" ke slide lain hanya demi sebaran. Catatan kecil: "akan" di cover masih sedikit lebih rapi daripada "gak" di slide 5, tapi sesuai brief late30_studio (rapi) dan sudah dinilai wajar di cek lalu.

## 4. Panjang
- Slide 3 isi: 27 kata (11 + 10 + 6). Di bawah batas. Ya.
- Slide 5 isi: 29 kata (4 + 8 + 4 + 5 + 8). Ya.

## 5. Slide lain tidak berubah
Dibandingkan dengan teks yang dikutip di satpam-T-07-ulang-2.md dan Revisi 2 di naskah-T-07.md: slide 1 (judul, sub "Kamu akan tahu ..."), 2 ("Di grafik real-time seperti game ..."), 4 ("kamera virtual", "Pantulan dan bayangannya tampak realistis."), 6 (judul "Dipakai bareng: kualitas tinggi, frame rate bagus", isi, pertanyaan penutup) dan caption (batas bukti + hashtag) sama. Label sumber satu baris tetap. Catatan: SHA lama tidak dipakai, perbandingan lewat kutipan.

## 6. Anti-slop dan brief
Tidak ada pola anti-slop-indo yang kena, tidak ada klaim terbaik, kompetitor, bajakan, harga. Janji cover dilunasi slide 6 (hybrid: kualitas tinggi + frame rate bagus), hook slide 1 enam kata, penutup spesifik.

## Catatan kecil (tidak menghalangi)
- Slide 3: "mengubah" dua kali, opsional ganti kalimat kedua ke bentuk pasif seperti di atas. Tidak wajib.
- Batas WebFetch: kutipan potongan dari ringkasan model kecil; kutipan lengkap kalimat tidak terlihat utuh.

## Lembar ya/tidak
Klaim slide 3 dan 5 bersumber S1: ya. Terdengar natural: ya. Suara konsisten: ya. Panjang sesuai: ya. Slide lain tak berubah: ya. Cek bahasa mesin: nol temuan. Klaim tanpa sumber: tidak ada.
