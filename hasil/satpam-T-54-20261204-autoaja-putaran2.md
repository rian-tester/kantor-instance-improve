# Satpam T-54-20261204 autoaja, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Cek singkat bagian yang berubah sejak putaran 1.
Naskah: hasil/naskah-T-54-20261204-autoaja-final.json
SHA256: cf868abca148503fc3aebe5fdabcccb3da346a9739b94f565e031fbc35e7cd56
Lembar sumber: hasil/sumber-T-54-20261204-autoaja.md (klaim G3 tidak berubah, B1 tidak dibuka ulang; kutipan sudah dicocokkan WebFetch di putaran 1)
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261204-autoaja-final.json` keluar `[]` (0 temuan).

## Putusan: LOLOS

## Perbaikan wajib putaran 1

| No | Wajib | Beres? | Kalimat baru |
|---|---|---|---|
| 1 | G1 isi mutlak tanpa sumber ("Caption panjang gak masalah. Yang bikin berat dibaca itu...") | Ya | "Caption panjang masih enak dibaca kalau ada jeda baris. Satu blok rapat tanpa enter biasanya bikin orang males baca. Coba pisah tiap ide: produk, stok, lalu cara pesan." |
| 2 | Caption baris 1 disamakan | Ya | "Caption panjang masih enak dibaca, asal ada jeda baris." |
| 3 | cek-bahasa `[]` + SHA256 baru | Ya | `[]`, SHA256 di atas. |

## Keraguan Penulis: G1 "Satu blok rapat tanpa enter biasanya bikin orang males baca" (tanpa sumber)
Putusan: **boleh, tanpa sumber.** Cek 5 melarang klaim sebab-akibat *pasti*, angka, statistik, dan klaim algoritma/jangkauan di gambar tanpa sumber. Kalimat ini:
- tidak memuat angka, persen, data riset, atau algoritma;
- memakai "biasanya", jadi kedengaran sebagai pengamatan/pendapat, bukan hukum;
- tidak mengaku hasil riset ("menurut penelitian", "terbukti") dan tidak menjanjikan hasil jualan/jangkauan.
Ini sama dengan arah yang Satpam kasih di putaran 1. Kalimat sebelumnya "masih enak dibaca kalau ada jeda baris" juga bentuk pendapat bersyarat, bukan klaim pasti. Lolos.

## Tes baca keras (kalimat yang berubah)
- "Caption panjang masih enak dibaca kalau ada jeda baris.": alami. Ya.
- "Satu blok rapat tanpa enter biasanya bikin orang males baca.": kedengaran orang ngomong ke teman. Ya.
- Caption 1 "Caption panjang masih enak dibaca, asal ada jeda baris.": alami. Ya.

## Cek ulang singkat
| Cek | Ya/Tidak | Bukti |
|---|---|---|
| Struktur | Ya | G3 teks terakhir = `sumber` = "Sumber: Wikipedia, Evergreen (media)"; G1, G2, G4 `sumber` kosong tanpa label; caption 4 baris urut. |
| Register | Ya | "gak", "udah", "males", "kamu". Tidak ada saja/tidak/sudah/Anda/lu. |
| Masalah baru | Tidak ada | Caption 2 kini "Pertanyaan apa yang paling sering masuk ke tokomu?" sementara gambar 2 masih "Hari ini, pertanyaan apa yang paling sering masuk ke chat tokomu?". Beda kecil, gak menyesatkan, bukan masalah wajib. |

## Saran (gak wajib, bukan alasan menahan)
- Saran putaran 1 (buang "Hari ini," di penutup G2, variasi "cara pesan", pola judul "...apa, sih?") tidak diambil. Tidak menahan.
