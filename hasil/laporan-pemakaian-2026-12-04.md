# Laporan pemakaian 04/12/2026

Catatan: Kantor pakai jatah langganan, bukan tagihan per token. Angka di sini token & persen jatah, bukan rupiah. Persen jatah itu seluruh akun, gak bisa dipisah per manajer.

Angka disalin dari `catatan/statistik-pemakaian.jsonl` (baris 2026-12-04, 49 berkas sesi). Banding ke 03/12 (keluar 23.042).

## Ringkasan
- Naik tajam dari 03/12 (hari sepi): token keluar total 962.511 (±42x dari 23.042).
- Paling boros: agen 766.541 token keluar (362 pesan), terbesar Sutradara 266.256 dan Penulis 214.237. Obrolan 174.435 (235 pesan, cache baca 79 jt).
- Saran: obrolan panjang bikin cache baca besar; kalau mau hemat, bagi kerjaan ke sesi baru.

## Token (pesan AI · token keluar · cache baca)
| Jenis sesi | Pesan | Keluar | Cache baca |
|---|---|---|---|
| Obrolan | 235 | 174.435 | 79.077.815 |
| Detak | 73 | 21.535 | 2.632.088 |
| Agen | 362 | 766.541 | 24.177.854 |

## Alat
Read 456, Bash 255, WebFetch 128, Edit 82, Write 75. Total semua alat 1.198 (termasuk Grep 62, Glob 57, WebSearch 26, Agent 27, AskUserQuestion 2).

## Agen
| Agen | Dipanggil | Pesan | Keluar |
|---|---|---|---|
| Penggali | 5 | 77 | 59.652 |
| Penulis | 7 | 68 | 214.237 |
| Pemeriksa | 8 | 80 | 142.341 |
| Sutradara | 3 | 64 | 266.256 |
| Pemeriksa video | 4 | 73 | 84.055 |

## Detak
Statistik: 73 pesan detak. Jatah & mingguan gak dibaca (hemat). Putaran Laras 23.55: 1.

## Biaya fal
Gak dicek putaran ini. Belum ada angka resmi.

## Per akun
Statistik gak mencatat akun; gak dipisah. Dari status terbit 04/12: ada jadwal late30 (img1–4) dan autoaja (ct-bagi-hasil reels, img1–4). Ada produksi video (Sutradara, Pemeriksa video).

## Yang janggal
- Lonjakan >2x dari kemarin (±42x), tapi kemarin memang sangat sepi; setara 02/12 (1,25 jt) sedikit di bawahnya.
- Pemeriksa dipanggil 8x dan Penulis 7x, cek kalau ada revisi berulang.
- Statistik 24–26/11 tetap gak ada.
