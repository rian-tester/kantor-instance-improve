# Satpam T-54-20261216 autoaja, putaran 2

Tanggal cek: 1/12/2026. Ini cek singkat: yang dilihat cuma bagian yang berubah dari putaran 1. Naskah tidak diubah Satpam.
Naskah: hasil/naskah-T-54-20261216-autoaja-final.json
SHA256: 89d0eb241b60c0592c6da618b3e93064eaedd27d9a1510ae5321d1be6f6cb97f
Lembar sumber: hasil/sumber-T-54-20261216-autoaja.md
Putaran 1: hasil/satpam-T-54-20261216-autoaja-putaran1.md (SHA256 lama 6432157e…69189)

## Putusan: LOLOS

Dua perbaikan wajib sudah beres. cek-bahasa 0 temuan. Kutipan Instagram soal alt text cocok waktu dibuka ulang. Label 46 karakter diterima.

## cek-bahasa

`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261216-autoaja-final.json` → `[]`, 0 temuan, perintah selesai tanpa galat.

## Perbaikan wajib putaran 1

| No | Wajib | Beres? | Kalimat baru |
|---|---|---|---|
| 1 | G4 "coba cek empat hal ini:" | Ya | "Sebelum jepret, coba cek dulu:" |
| 2 | G1 harus bisa dimengerti sendirian, label dua sumber | Ya | Isi: "Alt text itu teks pengganti gambar yang dibacakan aplikasi pembaca layar untuk pengguna tunanetra. Instagram juga punya alt text untuk foto yang kamu unggah." Penutup: "Coba isi alt text foto berikutnya: produk apa, warnanya apa." Label dan field `sumber`: "Sumber: Wikipedia, Alt attribute dan Instagram". Sama persis. |

## Sumber G1 (dibuka ulang Satpam dengan WebFetch, 1/12/2026)

S2 https://en.wikipedia.org/wiki/Instagram, bagian Features and tools:
- "In November, Instagram began to support Alt text to add descriptions of photos for the visually impaired." Ketemu, kata per kata. Kalimat sebelumnya membahas fitur April 2018. Tahunnya gak ditulis di kalimat itu.
- Kalimat sesudahnya: deskripsi "generated automatically using object recognition" atau "manually specified by the uploader".

Penilaian:
- "Instagram juga punya alt text untuk foto yang kamu unggah." **Didukung.** Alt text di Instagram memang untuk foto, dan bisa diisi sendiri oleh pengunggah.
- "Coba isi alt text foto berikutnya" didukung "manually specified by the uploader". Letak menu dan tahun gak ditulis, jadi batas sumber tetap terjaga.
- Definisi di kalimat pertama tetap bersandar ke S1 (Alt attribute), yang sudah dicocokkan di putaran 1.

Label: "Sumber: Wikipedia, Alt attribute dan Instagram" = 46 karakter. Brief Penulis menulis "maks sekitar 45 karakter", jadi lebih satu karakter masih masuk "sekitar". Isinya sekarang jujur karena menyebut dua sumber. **Diterima.** Kalau Desainer melihatnya patah dua baris di render, boleh dipendekkan jadi "Sumber: Wikipedia (Alt attribute, Instagram)" (44), asal field `sumber` diubah persis sama dan cek-bahasa dijalankan ulang.

## Tes baca keras (kalimat yang berubah)

| Kalimat | Hasil |
|---|---|
| "Instagram juga punya alt text untuk foto yang kamu unggah." | Wajar, sekarang jelas tempatnya. |
| "Coba isi alt text foto berikutnya: produk apa, warnanya apa." | Kedengaran kayak orang ngasih tahu. Langkahnya nyata. |
| "Sebelum jepret, coba cek dulu:" | Wajar. |
| G3 "Pengikut pertama gak harus orang asing." / "Nama akunmu udah ada di nota atau kantong belanja?" | Wajar. Gak ada klaim jangkauan. "Meja kasir" yang beruntun dengan 14/12 udah hilang. |

## Cek lain

- Struktur: G1 label terakhir = field `sumber`. G2–G4 kosong. Caption 4 baris urut. Ya.
- Register: gak ada Anda/saja/tidak/sudah/lu.
- Caption 1 "Instagram juga punya alt text buat menjelaskan isi foto." masih didukung S2.

## Perbaikan WAJIB

Tidak ada.
