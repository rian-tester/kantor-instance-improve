# Laporan pemakaian 01/12/2026

Catatan: Kantor pakai jatah langganan, bukan tagihan per token. Angka di sini token & persen jatah, bukan rupiah. Persen jatah itu seluruh akun, gak bisa dipisah per manajer.

Angka disalin dari `catatan/statistik-pemakaian.jsonl` (baris 2026-12-01, 295 berkas sesi). Banding ke 30/11 (keluar 1.504.919).

## Ringkasan
- Naik ±3,8x dari 30/11: token keluar total 5.767.353 (hari tersibuk di laporan ini).
- Paling boros: Agen 5.215.905 token keluar (3.448 pesan). Terbesar Desainer 1.997.871 (63 panggilan), Kritikus 1.296.592 (61), Pemeriksa 910.318 (51), Penulis 666.124 (46).
- Saran: Desainer + Kritikus ±3,3 juta token keluar dari ±124 panggilan (kemungkinan putaran revisi carousel T-55). Batasi putaran revisi per carousel biar jatah mingguan gak jebol.

## Token (pesan AI · token keluar · cache baca)
| Jenis sesi | Pesan | Keluar | Cache baca |
|---|---|---|---|
| Obrolan | 580 | 497.096 | 202.127.211 |
| Detak | 127 | 54.352 | 4.693.409 |
| Agen | 3.448 | 5.215.905 | 199.591.146 |

## Alat
Read 4.691, Bash 1.193, Edit 915, Write 622, WebFetch 433. Total semua alat 8.807.

## Agen
- desainer 63 panggilan (1.404 pesan, 1.997.871 keluar)
- kritikus 61 (763 pesan, 1.296.592)
- pemeriksa 51 (563 pesan, 910.318)
- penulis 46 (500 pesan, 666.124)
- general-purpose 37 (158 pesan, 167.854)
- pemeriksa-video 3 (27 pesan, 42.544)
- web-fetch 2 (7 pesan, 24.122)
- sutradara 1 (17 pesan, 103.276)
- penggali 1 (9 pesan, 7.204)

## Detak
Statistik: 127 pesan detak. Jatah & mingguan gak dibaca (hemat). Putaran Laras 23.55: 1.

## Biaya fal
Gak dicek putaran ini. Belum ada angka resmi.

## Per akun
Statistik gak mencatat akun; gak dipisah. Dari berkas hasil: kerjaan T-55 (carousel late30 dan autoaja, tanggal 17–21/12) dan T-54.

## Yang janggal
- Lonjakan >2x dari 30/11 (±3,8x).
- Agen 5,2 juta token keluar: Desainer 63 + Kritikus 61 panggilan, terbesar hari ini.
- Statistik 24–26/11 tetap gak ada.
