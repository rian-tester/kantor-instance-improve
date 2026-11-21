# Laporan pemakaian 20/11/2026

Catatan: Kantor pakai jatah langganan, bukan tagihan per token. Angka di sini token & persen jatah, bukan rupiah. Persen jatah itu seluruh akun, gak bisa dipisah per manajer.

Angka disalin dari `catatan/statistik-pemakaian.jsonl` (baris 2026-11-20, diukur 23.50). Gak ada baris 18/11 & 19/11 di statistik, jadi banding ke 17/11 (hari terakhir yang ada).

## Ringkasan
- Pemakaian naik ±20% dari 17/11: token keluar 1.141.912 vs 954.998. Hari kerja paling padat bulan ini.
- Paling boros: Obrolan (437.728 keluar) dan Agen (669.642 keluar, 54 panggilan). Agen terboros: Desainer 123.900 keluar, Pemeriksa 105.100, Penulis 110.100.
- Saran: mingguan sudah 98% (log Sari 04.40), Sari dan Laras ngalah dari cron. Kerjaan berat sebaiknya dibagi ke minggu depan setelah reset.

## Token (pesan AI · token keluar · cache baca)
| Jenis sesi | Pesan | Keluar | Cache baca |
|---|---|---|---|
| Obrolan | 631 | 437.728 | 112.103.474 |
| Detak | 80 | 34.542 | 2.580.458 |
| Agen | 356 | 669.642 | 17.181.446 |

Cache baca = konteks yang dibaca ulang tiap giliran.

## Alat (total 2.073 panggilan)
Read 730, Bash 563, Edit 315, Write 142, WebFetch 91 (lainnya: Agent 54, SubagentHandback 47, Glob 62, Grep 36, WebSearch 13, AskUserQuestion 11).

## Agen
| Agen | Dipanggil | Pesan AI | Token keluar |
|---|---|---|---|
| Desainer | 5 | 75 | 123.900 |
| Pemeriksa | 16 | 71 | 105.100 |
| Penulis | 11 | 56 | 110.100 |
| general-purpose | 1 | 39 | 73.800 |
| Pemeriksa-video | 6 | 36 | 72.200 |
| Kritikus | 5 | 32 | 64.600 |
| Penggali | 3 | 21 | 30.200 |
| Sutradara | 2 | 15 | 79.700 |
| web-fetch | 5 | 11 | 10.000 |

## Detak
Statistik: 80 pesan detak. Sari ngalah dari cron sepanjang pagi (jatah mingguan 98%, disisain buat owner sampai Jumat 06.00). Putaran Laras 23.55: 1.

## Biaya fal
Estimasi US$0,44 (dijumlah dari `fal-biaya.jsonl`, status `selesai`): suara ElevenLabs v3 6 kali US$0,39, transkrip Scribe 8 kali US$0,054. Estimasi, bukan tagihan. Dua permintaan suara Gemini TTS gagal (HTTP 410), tidak dihitung.

## Per akun
Produksi 20/11 (task T-25 s/d T-29): autoaja reels (tayang 22, 26), late30 reels (tayang 23, 27), late30 carousel (tayang 25). Statistik gak mencatat akun, jadi pembagian putaran agen per akun gak bisa dipisah.

## Yang janggal
- Naik ±20% dari 17/11, bukan lonjakan >2x.
- Mingguan 98%: sangat dekat batas.
- Dua permintaan fal gagal HTTP 410 (Gemini TTS), diganti ElevenLabs.
- Statistik 18/11 & 19/11 gak ada (hari tanpa sesi atau belum terukur).
