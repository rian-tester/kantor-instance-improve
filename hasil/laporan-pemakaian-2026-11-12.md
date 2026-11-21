# Laporan pemakaian 12/11/2026

Catatan: Kantor pakai jatah langganan, bukan tagihan per token. Angka di sini token & persen jatah, bukan rupiah. Persen jatah itu seluruh akun, gak bisa dipisah per manajer.

Angka disalin dari `catatan/statistik-pemakaian.jsonl` (baris 2026-11-12, diukur sebelum 23.55 jadi bisa kurang sedikit).

## Ringkasan
- Pemakaian naik ±2,1x dari kemarin: token keluar 268.621 vs 127.180 (11/11). Detak sudah jalan lagi (jatah mingguan reset).
- Paling boros: Agen (190.035 token keluar), terutama Desainer 98.028.
- Saran: gak ada. Kenaikan wajar karena kemarin jatah habis dan hari ini produksi jalan lagi.

## Token (pesan AI · token keluar · cache baca)
| Jenis sesi | Pesan | Keluar | Cache baca |
|---|---|---|---|
| Obrolan | 111 | 76.368 | 13.177.268 |
| Detak | 4 | 2.218 | 113.371 |
| Agen | 95 | 190.035 | 4.014.971 |

## Alat (total 466 panggilan)
Read 226, Bash 104, Edit 37, Write 34, Agent 13 (SubagentHandback 13, WebFetch 11, Glob 11).

## Agen
| Agen | Dipanggil | Pesan AI | Token keluar |
|---|---|---|---|
| Desainer | 3 | 51 | 98.028 |
| Kritikus | 3 | 21 | 53.115 |
| Pemeriksa | 4 | 13 | 21.025 |
| Penulis | 3 | 10 | 17.867 |

## Detak
Statistik mencatat 4 pesan detak hari ini (ini termasuk putaran Laras). Persen jatah 5 jam/mingguan belum terbaca di log putaran ini; reset mingguan sebelumnya 13/11 06.00 WIB.

## Biaya fal
Belum ada panggilan fal baru yang kulihat di catatan hari ini (estimasi). `fal-biaya.jsonl` tidak dibuka putaran ini, total bulan ini terakhir dicek: est. $0,156.

## Per akun
- autoaja: postingan "satu pertanyaan, tiga postingan" (status terbit 12/11 ikut berubah hari ini). Agen: Penulis 3, Pemeriksa 4, Desainer 3, Kritikus 3 panggilan (belum dipisah per akun, statistik gak mencatat akun).
- late30: gak ada produksi baru yang kulihat.

## Yang janggal
- Lonjakan >2x dari kemarin (268.621 vs 127.180), tapi kemarin memang tertahan jatah habis. Banding ke 10/11 (249.824): naik ±8%.
- Pemeriksa 4 panggilan, paling banyak di antara agen lain: cek apakah ada naskah yang ditolak berulang.
