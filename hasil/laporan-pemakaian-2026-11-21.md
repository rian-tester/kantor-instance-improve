# Laporan pemakaian 21/11/2026

Catatan: Kantor pakai jatah langganan, bukan tagihan per token. Angka di sini token & persen jatah, bukan rupiah. Persen jatah itu seluruh akun, gak bisa dipisah per manajer.

Angka disalin dari `catatan/statistik-pemakaian.jsonl` (baris 2026-11-21, diukur 23.50 WIB; stempel UTC 16.50). Banding ke 20/11.

## Ringkasan
- Pemakaian turun jauh dari 20/11: token keluar 119.742 vs 1.141.912 (±90% lebih rendah). Hari ringan, sesi 29 berkas.
- Paling boros: Obrolan (64.821 keluar), lalu Agen (32.415, cuma 1 panggilan agen resmi: pemeriksa-video).
- Saran: gak ada yang mendesak. Detak 88 pesan (22.506 keluar) jalan terus, gak ada lonjakan.

## Token (pesan AI · token keluar · cache baca)
| Jenis sesi | Pesan | Keluar | Cache baca |
|---|---|---|---|
| Obrolan | 102 | 64.821 | 14.695.633 |
| Detak | 88 | 22.506 | 2.669.459 |
| Agen | 27 | 32.415 | 5.741.492 |

Cache baca = konteks yang dibaca ulang tiap giliran.

## Alat
Edit 85, Bash 74, Read 73, Grep 19, Write 15 (lainnya: Glob 7, ToolSearch 2, SubagentHandback 2, Skill 1, Agent 1, SendMessage 1, AskUserQuestion 1, Drive create_file 1).

## Agen
| Agen | Dipanggil | Pesan AI | Token keluar |
|---|---|---|---|
| general-purpose | (tercatat lewat pemakaian) | 22 | 21.208 |
| Pemeriksa-video | 1 | 5 | 11.207 |

## Detak
Statistik: 88 pesan detak. Jatah 5 jam & mingguan gak dibaca ulang putaran ini (hemat). Putaran Laras 23.55: 1.

## Biaya fal
Gak dicek putaran ini (hemat langkah). Belum ada angka resmi buat 21/11.

## Per akun
Statistik gak mencatat akun; gak dipisah.

## Yang janggal
- Gak ada lonjakan. Turun tajam dari 20/11.
- Statistik 18/11 & 19/11 tetap gak ada.
