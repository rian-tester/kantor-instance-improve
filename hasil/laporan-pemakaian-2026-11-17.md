# Laporan pemakaian 17/11/2026 (susulan)

Catatan: Kantor pakai jatah langganan, bukan tagihan per token. Angka di sini token & persen jatah, bukan rupiah. Persen jatah itu seluruh akun, gak bisa dipisah per manajer.

Dibuat susulan 21/11. Angka dari `catatan/statistik-pemakaian.jsonl` (baris 2026-11-17). Laporan khusus T-18 dan T-19 sudah ada terpisah (lihat T-09).

## Ringkasan
- Lonjakan: token keluar 954.998 vs 176.573 (16/11), ±5,4x. Penyebab: owner minta produksi T-18 dan T-19 plus obrolan panjang.
- Paling boros: Agen (751.907 keluar), terutama Desainer 263.100 dan Kritikus 213.900.
- Saran: mingguan 98% sejak pagi, Sari ngalah dari cron seharian. Kerjaan besar baiknya dijadwal setelah reset.

## Token (pesan AI · token keluar · cache baca)
| Jenis sesi | Pesan | Keluar | Cache baca |
|---|---|---|---|
| Obrolan | 306 | 198.823 | 52.438.715 |
| Detak | 9 | 4.268 | 264.947 |
| Agen | 451 | 751.907 | 24.274.004 |

## Alat (total 1.685 panggilan)
Read 807, Bash 339, Edit 144, Write 133, SubagentHandback 54 (lainnya: Agent 53, WebFetch 48, Glob 46, Grep 22, WebSearch 13).

## Agen
| Agen | Dipanggil | Pesan AI | Token keluar |
|---|---|---|---|
| Desainer | 16 | 177 | 263.100 |
| Kritikus | 13 | 88 | 213.900 |
| Pemeriksa | 14 | 61 | 96.700 |
| general-purpose | 1 | 61 | 83.100 |
| Penulis | 8 | 58 | 78.900 |
| Pemeriksa-video | 1 | 6 | 16.200 |

## Detak
Statistik: 9 pesan detak. Sari ngalah dari cron 03.40 sampai 17.06 (mingguan 98%). Putaran Laras 23.55 ditahan: mingguan 98%.

## Biaya fal
Estimasi US$0,107 (suara Gemini TTS 3 kali US$0,09 + transkrip Scribe 3 kali US$0,0172). Estimasi, bukan tagihan.

## Per akun
Produksi T-18 (late30/autoaja) dan T-19 (late30 tips repo). Rinciannya di laporan T-18 dan T-19 terpisah.

## Yang janggal
- Lonjakan >2x dari 16/11 (±5,4x), sebab jelas: dua task produksi besar.
- Putaran Laras 23.55 ngalah, laporan harian resmi baru dibuat susulan.
