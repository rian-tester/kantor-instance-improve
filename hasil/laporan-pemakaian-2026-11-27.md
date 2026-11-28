# Laporan pemakaian 27/11/2026

Catatan: Kantor pakai jatah langganan, bukan tagihan per token. Angka di sini token & persen jatah, bukan rupiah. Persen jatah itu seluruh akun, gak bisa dipisah per manajer.

Angka disalin dari `catatan/statistik-pemakaian.jsonl` (baris 2026-11-27). Banding ke 23/11 (keluar 18.514 per laporan 23/11), hari terakhir yang punya laporan. Statistik 24–26/11 gak ada.

## Ringkasan
- Pemakaian naik jauh dari 23/11: token keluar 120.765 vs 18.514 (±6,5x), tapi 23/11 itu hari sangat ringan (detak doang).
- Paling boros: Agen 76.911 token keluar (Penulis 31.564, Web-fetch 25.152, Pemeriksa 20.195), lalu Obrolan 32.008.
- Saran: gak ada yang mendesak.

## Token (pesan AI · token keluar · cache baca)
| Jenis sesi | Pesan | Keluar | Cache baca |
|---|---|---|---|
| Obrolan | 38 | 32.008 | 5.126.941 |
| Detak | 44 | 11.846 | 1.199.291 |
| Agen | 40 | 76.911 | 893.853 |

Cache baca = konteks yang dibaca ulang tiap giliran.

## Alat
Read 37, Bash 31, Edit 27, WebFetch 23, Grep 12 (Write 12, WebSearch 9, Agent 9, Glob 6, lainnya kecil). Total 181 panggilan (termasuk SubagentHandback 10).

## Agen
- web-fetch: 6 panggilan, 16 pesan
- pemeriksa: 2 panggilan, 11 pesan
- penulis: 1 panggilan, 13 pesan

## Detak
Statistik: 44 pesan detak. Jatah 5 jam & mingguan gak dibaca ulang putaran ini (hemat). Putaran Laras 23.55: 1.

## Biaya fal
Gak dicek putaran ini (hemat langkah). Belum ada angka resmi buat 27/11.

## Per akun
Statistik gak mencatat akun; gak dipisah. Dari berkas hasil hari ini: kerjaan T-34 (naskah & riset repo/mekanik GTA, late30_studio).

## Yang janggal
- Lonjakan >2x dari 23/11, tapi pembandingnya hari sepi. Wajar buat hari produksi.
- Statistik 24/11, 25/11, 26/11 gak ada (juga 18/11 & 19/11), jadi laporan harinya gak dibikin.
