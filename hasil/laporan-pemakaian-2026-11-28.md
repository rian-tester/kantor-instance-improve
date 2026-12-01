# Laporan pemakaian 28/11/2026 (susulan)

Catatan: Kantor pakai jatah langganan, bukan tagihan per token. Angka di sini token & persen jatah, bukan rupiah. Persen jatah itu seluruh akun, gak bisa dipisah per manajer.

Angka disalin dari `catatan/statistik-pemakaian.jsonl` (baris 2026-11-28). Banding ke 27/11 (keluar 120.765).

## Ringkasan
- Naik jauh dari 27/11: token keluar total 1.297.874 vs 120.765 (±10,7x). Hari produksi berat.
- Paling boros: Agen 981.954 token keluar (Sutradara 274.365, Penulis 195.816, General-purpose 194.152, Pemeriksa-video 141.566, Pemeriksa 110.227), lalu Obrolan 284.353.
- Saran: general-purpose 4 panggilan dengan 161 pesan, cek apakah bisa dipakai agen yang lebih spesifik.

## Token (pesan AI · token keluar · cache baca)
| Jenis sesi | Pesan | Keluar | Cache baca |
|---|---|---|---|
| Obrolan | 445 | 284.353 | 145.853.597 |
| Detak | 96 | 31.567 | 2.885.219 |
| Agen | 409 | 981.954 | 32.480.774 |

## Alat
Bash 504, Read 493, Edit 172, Write 129, WebFetch 93.

## Agen
- penulis 12 panggilan (67 pesan), pemeriksa 12 (71), pemeriksa-video 7 (37), web-fetch 5 (13), sutradara 4 (29), penggali 4 (31), general-purpose 4 (161)

## Detak
Statistik: 96 pesan detak. Jatah & mingguan gak dibaca (hemat).

## Biaya fal
Gak dicek putaran ini. Belum ada angka resmi.

## Per akun
Statistik gak mencatat akun; gak dipisah.

## Yang janggal
- Lonjakan >2x dari 27/11 (pembanding hari ringan).
- General-purpose 161 pesan dari 4 panggilan: lumayan boros.
