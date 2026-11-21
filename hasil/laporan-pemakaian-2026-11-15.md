# Laporan pemakaian 15/11/2026

Catatan: Kantor pakai jatah langganan, bukan tagihan per token. Angka di sini token & persen jatah, bukan rupiah. Persen jatah itu seluruh akun, gak bisa dipisah per manajer.

Angka disalin dari `catatan/statistik-pemakaian.jsonl` (baris 2026-11-15, diukur 23.55 jadi bisa kurang sedikit). Total keluar dijumlah dari tiga jenis sesi di bawah.

## Ringkasan
- Pemakaian turun ±10% dari kemarin: token keluar 213.370 vs 236.002 (14/11).
- Paling boros: Agen (157.489 token keluar), terutama Desainer 63.443.
- Saran: gak ada. Pola stabil tiga hari terakhir (13/11: 153.786, 14/11: 236.002, 15/11: 213.370).

## Token (pesan AI · token keluar · cache baca)
| Jenis sesi | Pesan | Keluar | Cache baca |
|---|---|---|---|
| Obrolan | 13 | 16.313 | 1.425.250 |
| Detak | 65 | 39.568 | 2.990.366 |
| Agen | 99 | 157.489 | 3.704.495 |

## Alat (total 395 panggilan)
Read 194, Edit 64, Bash 48, Write 27, Glob 27 (lainnya: Grep 18, Agent 14, Artifact 2, AskUserQuestion 1).

## Agen
| Agen | Dipanggil | Pesan AI | Token keluar |
|---|---|---|---|
| Desainer | 3 | 44 | 63.443 |
| Kritikus | 3 | 21 | 47.991 |
| Pemeriksa | 4 | 20 | 27.470 |
| Penulis | 4 | 14 | 18.585 |

## Detak
Statistik mencatat 65 pesan detak hari ini. Persen jatah 5 jam/mingguan belum dibaca dari log putaran ini.

## Biaya fal
Gak ada panggilan fal baru yang kulihat hari ini (estimasi). `fal-biaya.jsonl` gak dibuka putaran ini; total bulan ini terakhir dicek: est. $0,156.

## Per akun
Statistik gak mencatat akun. Produksi carousel T-15 (20261116) ada di `carousel/karya/`; pembagian per akun belum dicek putaran ini.

## Yang janggal
- Gak ada lonjakan >2x.
- Pemeriksa dan Penulis masing-masing 4 panggilan, lebih banyak dari agen lain (3): bisa jadi ada naskah yang diulang.
- Laporan 13/11 dan 14/11 belum dibikin (terakhir 12/11). Angka tiap hari ada di statistik.
