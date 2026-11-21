# Laporan pemakaian Claude 17/11/2026: T-18 dan T-19 dipisah

Catatan: Kantor biasanya pakai jatah langganan. Per 17/11 owner mengizinkan lanjut pakai Claude credit kalau jatah habis. Statistik cuma ngitung token, dan transkrip gak nandain mana yang kena jatah atau credit. Nominal credit cuma ada di halaman billing akun Claude owner; aku gak ngarang rupiah/dolar.

Sumber: `node statistik/ukur.mjs --hari 2026-11-17 --lihat`. Statistik dihitung per hari, bukan per task, jadi pemisahan di bawah pakai cara ini: foto angka agen sore 17/11 waktu cuma T-18 yang jalan (sebelum T-19 dimulai), dicocokkan sama catatan task T-18.

## T-18 (autoaja, pembiayaan UMi): SELESAI, angka final
Task beres 17/11 09.29, jadi angka ini gak bakal bertambah.

| Agen | Dipanggil | Pesan AI | Token keluar |
|---|---|---|---|
| Desainer | 3 | 38 | ±47.400 |
| Kritikus | 3 | 21 | ±41.800 |
| Pemeriksa (Satpam) | 2 | 9 | ±18.600 |
| Penulis | 2 | 7 | ±14.600 |
| **Total agen T-18** | **10** | **75** | **±122.400** |

Cocok sama catatan task: Penulis v1+v2, Satpam 2 putaran, Desainer v1–v3, Kritikus 3 putaran. Cache baca agen ±2,49 jt (konteks yang dibaca ulang tiap giliran).
- Pembanding: agen T-17 (16/11) 137.801 token keluar, jadi T-18 sekitar 11% lebih hemat.
- Paling boros: Desainer dan Kritikus (±73% dari total). Kritikus tetap BELUM LOLOS di 3 putaran.
- fal: T-18 gak pakai fal.

## T-19 (late30, video tips repo): PENDING
T-19 masih jalan, jadi hitungannya ditunda sampai selesai. Sementara yang kelihatan di statistik hari ini di luar T-18: Penulis 2, Satpam 3 panggilan, dan fal suara ≈US$0,07 (estimasi, dari catatan Sari). Ini belum final dan belum dijumlah.

## Yang belum bisa dipisah
Obrolan (sesi sama owner, 17/11 sore ±124 pesan, ±79.900 token keluar) dan detak (±4.300) gak bisa diatribusi ke T-18 atau T-19. Jadi angka T-18 di atas = agen saja, bukan seluruh biaya ngerjain T-18 (obrolan nambah di atasnya).

## Total hari ini sementara (belum penuh)
Token keluar ±252.300 (naik ±43% dari 16/11). Jatah mingguan 98%, reset Jum 06.00.
