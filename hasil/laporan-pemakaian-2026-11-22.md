# Laporan pemakaian 22/11/2026

Catatan: Kantor pakai jatah langganan, bukan tagihan per token. Angka di sini token & persen jatah, bukan rupiah. Persen jatah itu seluruh akun, gak bisa dipisah per manajer.

Angka disalin dari `catatan/statistik-pemakaian.jsonl` (baris 2026-11-22, diukur 23.50 WIB; stempel UTC 16.50). Banding ke 21/11 (baris statistik 21/11 yang sekarang: keluar 123.460; laporan 21/11 sebelumnya nulis 119.742 karena diukur lebih awal).

## Ringkasan
- Pemakaian turun dari 21/11: token keluar 54.412 vs 123.460 (±56% lebih rendah). Hari ringan, 20 berkas sesi.
- Paling boros: Agen (30.509 keluar, 1 panggilan penggali, riset T-33), lalu Detak (14.982) dan Obrolan (8.921).
- Saran: gak ada yang mendesak. Riset web (WebFetch 32, WebSearch 21) wajar buat T-33.

## Token (pesan AI · token keluar · cache baca)
| Jenis sesi | Pesan | Keluar | Cache baca |
|---|---|---|---|
| Obrolan | 14 | 8.921 | 1.430.726 |
| Detak | 62 | 14.982 | 1.479.326 |
| Agen | 13 | 30.509 | 574.002 |

Cache baca = konteks yang dibaca ulang tiap giliran.

## Alat
WebFetch 32, Read 31, Edit 24, WebSearch 21, Grep 10 (lainnya: Bash 9, Write 4, Glob 3, SubagentHandback 1, Agent 1, AskUserQuestion 1).

## Agen
| Agen | Dipanggil | Pesan AI | Token keluar |
|---|---|---|---|
| penggali | 1 | 13 | 30.509 |

## Detak
Statistik: 62 pesan detak. Jatah 5 jam & mingguan gak dibaca ulang putaran ini (hemat). Putaran Laras 23.55: 1.

## Biaya fal
Gak dicek putaran ini (hemat langkah). Belum ada angka resmi buat 22/11.

## Per akun
Statistik gak mencatat akun; gak dipisah. Dari catatan: riset T-33 (reels autoaja, budaya dagang & tokoh).

## Yang janggal
- Gak ada lonjakan. Turun dari 21/11.
- Statistik 18/11 & 19/11 tetap gak ada.
