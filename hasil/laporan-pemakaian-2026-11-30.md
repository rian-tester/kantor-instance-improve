# Laporan pemakaian 30/11/2026

Catatan: Kantor pakai jatah langganan, bukan tagihan per token. Angka di sini token & persen jatah, bukan rupiah. Persen jatah itu seluruh akun, gak bisa dipisah per manajer.

Angka disalin dari `catatan/statistik-pemakaian.jsonl` (baris 2026-11-30, diukur sebelum 23.55 jadi bisa sedikit kurang). Banding ke 29/11 (keluar 572.914).

## Ringkasan
- Naik ±2,6x dari 29/11: token keluar total 1.504.919.
- Paling boros: Agen 826.219 token keluar, hampir semuanya Pemeriksa (603.290 dari 5 panggilan, 47 pesan), lalu Obrolan 662.004.
- Saran: Pemeriksa 5 panggilan makan 603 ribu token; kalau naskah sering diperiksa ulang, cek apakah bisa dipangkas.

## Token (pesan AI · token keluar · cache baca)
| Jenis sesi | Pesan | Keluar | Cache baca |
|---|---|---|---|
| Obrolan | 333 | 662.004 | 130.422.200 |
| Detak | 64 | 16.696 | 1.718.425 |
| Agen | 109 | 826.219 | 5.737.547 |

## Alat
Bash 296, Read 293, Edit 102, Write 59, WebFetch 33.

## Agen
- web-fetch 10 panggilan (26 pesan, 187.346 keluar), pemeriksa 5 (47 pesan, 603.290), pemeriksa-video 2 (36 pesan, 35.583)

## Detak
Statistik: 64 pesan detak. Jatah & mingguan gak dibaca (hemat). Putaran Laras 23.55: 1.

## Biaya fal
Gak dicek putaran ini. Belum ada angka resmi.

## Per akun
Statistik gak mencatat akun; gak dipisah. Dari berkas hasil: kerjaan T-44 dan T-49 (late30).

## Yang janggal
- Lonjakan >2x dari 29/11.
- Pemeriksa 603.290 token keluar dari 5 panggilan: terbesar hari ini.
