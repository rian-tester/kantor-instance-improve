# Satpam T-54-20261213 autoaja, putaran 2

Tanggal cek: 1/12/2026. Ini cek singkat: yang dilihat cuma bagian yang berubah dari putaran 1. Naskah tidak diubah Satpam.
Naskah: hasil/naskah-T-54-20261213-autoaja-final.json
SHA256: ec2f8c83d3072bc60b49aa3e5dc2c77d5d86004face3be5db0611683ed0e7f9c
Lembar sumber: hasil/sumber-T-54-20261213-autoaja.md
Putaran 1: hasil/satpam-T-54-20261213-autoaja-putaran1.md (SHA256 lama e6a8fc4d…11cc4)
Aturan pilihan: ralat Sari 01/12 (brief Satpam no. 8): pilihan ditulis sebagai satu kalimat tanya utuh. Sari memilih jalan (a), alatnya tidak diubah.

## Putusan: LOLOS DENGAN CATATAN

Empat perbaikan wajib dari putaran 1 sudah beres, cek-bahasa 0 temuan, dan gak ada masalah baru yang nyata. Catatannya cuma opsional.

## cek-bahasa

`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261213-autoaja-final.json` → `[]`, 0 temuan, perintah selesai tanpa galat.

## Perbaikan wajib putaran 1

| No | Wajib | Beres? | Kalimat baru |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | Judul G1: "Ditanya itu-itu terus? Simpan jawabannya di sorotan" (7 kata). Butir G1: "Cara pesan lewat chat" / "Daftar produk yang ada" / "Info ongkir dan pengiriman" / "Pertanyaan yang sering muncul" (masing-masing 4 kata). Pilihan G2 jadi satu kalimat tanya: "Aku sendiri, anak atau saudara, karyawan, atau belum ada?" |
| 2 | "Coba isi dengan empat ini:" kepotong | Ya | "Coba isi dengan empat sorotan ini:" |
| 3 | G3 penutup mengulang 7/12 (izin screenshot) | Ya | "Cerita pembeli mana yang paling meyakinkan di tokomu?" Penutupnya nyambung ke analogi tetangga. Pengingat izin tetap ada di caption 3: "Kamu biasanya minta izin pembeli dulu sebelum unggah chatnya?" |
| 4 | Lembar sumber S1 pakai kutipan utuh | Ya | Kutipan di lembar: "...which are similar to Instagram Stories, but don't expire."; "They appear as circles below the profile picture and biography..."; tanggal 5/12/2017. |

## Sumber (dibuka ulang Satpam dengan WebFetch, 1/12/2026)

https://en.wikipedia.org/wiki/Instagram, subbagian Instagram Stories: Story Highlights "similar to Instagram Stories, but don't expire" dan "appear as circles below the profile picture and biography", dikenalkan 5/12/2017. Masih cocok dengan G1 "story yang gak hilang dan tampil sebagai lingkaran di bawah bio". Label "Sumber: Wikipedia, Instagram (Stories)" sama persis dengan field `sumber`.

## Tes baca keras (kalimat yang berubah)

| Kalimat | Hasil |
|---|---|
| "Ditanya itu-itu terus? Simpan jawabannya di sorotan" | Kedengaran kayak ngomong. Dibuka masalah, jadi bukan instruksi polos. |
| "Coba isi dengan empat sorotan ini:" | Wajar, gak kepotong lagi. |
| "Aku sendiri, anak atau saudara, karyawan, atau belum ada?" | Masih wajar sebagai jawaban dari "siapa orangnya?". "Aku" di sini suara pembaca yang jawab, jadi gak bentrok sama "kamu". |
| "Cerita pembeli mana yang paling meyakinkan di tokomu?" | Wajar. |
| "Daftar produk yang ada" | Agak diganjal biar panjangnya cukup, tapi masih kebaca wajar. Opsional: "Daftar produk yang dijual". |

## Cek 6: G1 sekitar 43 kata, wajib dipangkas atau gak?

Hitungan: judul 7, isi 20 ("Sorotan (highlight) itu story ... di bawah bio." 14 + "Coba isi dengan empat sorotan ini:" 6), butir 16 (4 × 4), penutup 6. Isi + penutup = 26 kata, masih dalam patokan brief Penulis (20–30). Butir checklist 4 kata per baris, gampang dibaca sekilas. Totalnya mirip checklist lain yang udah lolos (14/12 G4, 16/12 G4).
Putusan: masih terbaca, **tidak wajib dipangkas**. Kalau nanti di render Kritikus menilai sesak, buang "(highlight)" dulu. Kalimat "sebagai lingkaran" bersumber, jadi jangan dipotong duluan. Membuang kata gak menambah fakta.

## Cek lain yang ikut berubah

- Struktur: G1 label terakhir = field `sumber`. G2–G4 `sumber` kosong. Caption 4 baris sesuai urutan gambar. Ya.
- Register: gak ketemu Anda/saja/tidak/sudah/lu di slide.
- Pengulangan: G3 baru gak mengulang 7/12 lagi.

## Perbaikan WAJIB

Tidak ada.

## Opsional (bukan alasan menahan)

- Caption 3 "kita ikut penasaran" → "kamu" biar seragam dengan slide (dari putaran 1, belum diambil).
- G2 penutup "Kalau dipegang berdua, ceritain cara bagi tugasnya." masih cuma ngajak yang pegang berdua (dari putaran 1).
- Lembar sumber, kolom batas, masih menulis "info pengiriman, tanya jawab", padahal butir sekarang "Info ongkir dan pengiriman", "Pertanyaan yang sering muncul". Samakan aja biar rapi.
