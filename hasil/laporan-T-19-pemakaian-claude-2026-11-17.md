# Laporan pemakaian Claude T-19 (late30, video tips repo) 17/11/2026

Status T-19 saat dihitung: `nunggu-kamu` (belum beres). Jadi angka ini SEMENTARA, bisa nambah kalau ada revisi/produksi lanjutan.

Catatan: Kantor biasanya pakai jatah langganan; owner mengizinkan lanjut pakai Claude credit kalau jatah habis. Statistik cuma ngitung token, gak nandain mana yang kena jatah atau credit. Nominal credit cuma ada di billing akun Claude owner; aku gak ngarang rupiah/dolar.

## Cara hitung
Statistik dihitung per hari. T-19 = total agen hari ini (statistik sekarang) dikurangi angka T-18 yang sudah final (`hasil/laporan-T-18-pemakaian-claude-2026-11-17.md`). Sumber: `node statistik/ukur.mjs --hari 2026-11-17 --lihat`.

| | Pesan AI | Token keluar |
|---|---|---|
| Agen total hari ini | 167 | ±267.400 |
| dikurangi T-18 | 75 | ±122.400 |
| **Agen T-19** | **92** | **±145.000** |

## Per agen T-19
| Agen | Dipanggil | Pesan AI | Token keluar |
|---|---|---|---|
| general-purpose | 1 | 61 | ±83.100 |
| Pemeriksa (Satpam) | 3 | 17 | ±28.300 |
| Penulis | 2 | 8 | ±17.400 |
| Pemeriksa video | 1 | 6 | ±16.200 |
| **Total** | **7** | **92** | **±145.000** |

Cocok sama catatan Sari: Penulis v1+v2, Satpam putaran 1–3. Satu panggilan general-purpose (61 pesan) paling boros, ±57% dari agen T-19, kemungkinan Remotion/video; aku gak bisa mastiin isinya dari statistik.

Perbandingan: agen T-19 ±145.000 vs T-18 ±122.400, jadi ±18% lebih gede. Satpam T-19 3 putaran, naskah baru lolos setelah koreksi kredit lisensi.

## Biaya fal (ESTIMASI, bukan tagihan)
Dari `catatan/fal-biaya.jsonl` 17/11, 6 pemanggilan unik: suara 3× (3 × US$0,03 = US$0,09) + transkrip 3× (US$0,0056 + US$0,006 + US$0,0056 = US$0,0172). Total ≈ **US$0,107**. (Catatan Sari menulis ≈US$0,07 untuk dua suara; ternyata ada suara ke-3.) Angka dijumlah di kepala dari 6 baris itu, bukan lewat alat; minta cek ulang kalau mau.

## Yang belum bisa dipisah
Obrolan (sesi sama owner) dan detak gak bisa diatribusi ke T-18/T-19. Hari ini sementara: obrolan 162 pesan (±102.300 token keluar), detak 9 pesan (±4.300). Jadi T-19 di atas = agen saja.

## Yang janggal
- Satu agen general-purpose makan ±83.100 token keluar dalam 1 panggilan, perlu dicek pekerjaannya.
- Task belum beres: angka bisa naik.
- Jatah mingguan 98%, reset Jum 06.00.
