# Brief penulis rencana posting T-54 (kerjaan salin, bukan menulis konten)

Dari Sari, 01/12/2026. Tugasmu menulis 4 berkas rencana posting untuk SATU set (satu tanggal, satu akun). Jangan mengarang atau
memperbaiki kata; caption disalin persis dari naskah beku. Jangan menjalankan perintah apa pun, cukup Read dan Write.

## Bahan
- Naskah beku: `hasil/naskah-T-54-<YYYYMMDD>-<akun>-final.json`. Field `caption` berisi 4 caption dipisah `\n` (urut gambar 1–4).
  `slide[n].teks[1]` = judul gambar ke-n. `slide[n].sumber` = label sumber (boleh kosong).
- Folder render: disebut Sari di prompt (isi: slide-01.png … slide-04.png).
- Contoh bentuk: `sosmed/terbit/20261202-late30-img1.json`.

## Berkas yang ditulis
`sosmed/terbit/<YYYYMMDD>-<akun>-img<n>.json` untuk n = 1..4 (akun = `late30` atau `autoaja`). Jangan menimpa berkas yang sudah ada;
kalau sudah ada, berhenti dan lapor. Isi (JSON valid, kutip lurus `"` di dalam caption di-escape, kutip melengkung dibiarkan):
```json
{
  "judul": "<judul gambar n> (gambar <n>, <akun> <slot>)",
  "caption": "<caption ke-n, persis>",
  "media": ["<folder render>/slide-0<n>.png"],
  "akun": ["instagram:@late30_studio"],
  "waktu": "<YYYY-MM-DD HH:MM>",
  "task": "T-54",
  "labelAI": false,
  "catatan": "Eksperimen jam posting T-52, hari <H>, slot <SLOT>. Jam diacak dari jendela <rentang> (jadwal di <berkas jadwal>). Jangan ubah jamnya, itu variabel eksperimen. Gambar desain HTML brand (bukan fal). Naskah lolos Satpam (<lembar satpam dari prompt>). <putusan Kritikus dari prompt>. <Sumber: … kalau slide punya label sumber>"
}
```
- akun: late30 → `"instagram:@late30_studio"`, autoaja → `"instagram:@autoaja.agency"`.
- slot n: 1 = pagi (jendela 06.00-08.59), 2 = siang (11.00-13.59), 3 = sore (15.30-17.59), 4 = malam (19.30-21.59).
- hari H: 3/12 = hari 2, 4/12 = 3, 5/12 = 4, 6/12 = 5, 7/12 = 6, 8/12 = 7, 9/12 = 8, 10/12 = 9, 11/12 = 10, 12/12 = 11, 13/12 = 12, 14/12 = 13, 15/12 = 14, 16/12 = 15.
- berkas jadwal: 3–8/12 → hasil/eksperimen-jam-posting-protokol-20261201.md; 9–16/12 → hasil/eksperimen-jam-posting-batch2-20261201.md.
- waktu: dari tabel di bawah, format `2026-12-DD HH:MM` (titik jadi titik dua).

## Jadwal jam (pagi / siang / sore / malam)
| Tgl | late30 | autoaja |
|---|---|---|
| 3/12 | 06.37 / 11.19 / 17.26 / 21.04 | 07.31 / 13.22 / 15.56 / 19.38 |
| 4/12 | 08.21 / 13.07 / 15.47 / 19.52 | 06.18 / 12.09 / 16.42 / 20.57 |
| 5/12 | 07.48 / 12.16 / 17.03 / 21.37 | 08.36 / 11.48 / 15.33 / 20.11 |
| 6/12 | 06.09 / 13.34 / 16.29 / 20.46 | 07.54 / 12.47 / 17.39 / 19.34 |
| 7/12 | 08.44 / 11.52 / 15.38 / 19.41 | 06.51 / 13.15 / 16.17 / 21.46 |
| 8/12 | 07.26 / 12.58 / 16.51 / 21.18 | 07.07 / 11.03 / 17.22 / 20.35 |
| 9/12 | 06.44 / 13.11 / 16.33 / 21.12 | 07.23 / 12.32 / 17.08 / 19.44 |
| 10/12 | 08.17 / 11.27 / 15.52 / 20.08 | 06.47 / 13.19 / 16.24 / 21.26 |
| 11/12 | 07.39 / 12.23 / 17.46 / 19.47 | 08.09 / 11.14 / 15.37 / 20.53 |
| 12/12 | 06.13 / 12.54 / 15.41 / 20.31 | 07.56 / 13.42 / 16.48 / 21.07 |
| 13/12 | 08.52 / 11.08 / 17.17 / 21.43 | 06.32 / 12.06 / 15.44 / 20.16 |
| 14/12 | 07.04 / 13.38 / 16.19 / 19.33 | 08.27 / 11.51 / 17.33 / 20.38 |
| 15/12 | 06.28 / 11.43 / 16.56 / 20.49 | 07.11 / 12.49 / 16.02 / 19.58 |
| 16/12 | 07.33 / 12.14 / 17.21 / 20.02 | 08.41 / 11.29 / 15.48 / 21.34 |

## Serah terima
Balas ke Sari dengan tabel: id rencana, waktu, jendela, tipe (`slide[n].tipe`), judul gambar. Itu dipakai Sari untuk tabel induk.
