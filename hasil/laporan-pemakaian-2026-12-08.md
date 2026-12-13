# Laporan pemakaian 08/12/2026

Catatan: Kantor pakai jatah langganan, bukan tagihan per token. Angka di sini token & persen jatah, bukan rupiah. Persen jatah itu seluruh akun, gak bisa dipisah per manajer.

Angka disalin dari `catatan/statistik-pemakaian.jsonl` (baris 2026-12-08, 36 berkas sesi). Banding ke 07/12 (keluar 10.081 setelah diukur ulang; di laporan 07/12 tertulis 6.405 sementara). Putaran detak 23.55 malam ini belum kehitung.

## Ringkasan
- Naik jauh dari 07/12: token keluar total 502.404 (±50x dari 10.081; ±8x dari 06/12 yang 59.944).
- Paling boros: agen 401.798 keluar (±80% dari total), terbesar Sutradara 188.172. Obrolan 75.368, detak 25.238.
- Saran: Sutradara 3 panggilan dengan 188 rb token keluar, cek apakah naskah bisa dipangkas sebelum disutradarai ulang.

## Token (pesan AI · token keluar · cache baca)
| Jenis sesi | Pesan | Keluar | Cache baca |
|---|---|---|---|
| Obrolan | 145 | 75.368 | 30.713.869 |
| Detak | 82 | 25.238 | 3.051.946 |
| Agen | 165 | 401.798 | 8.724.645 |
| Total | 392 | 502.404 | 42.490.460 |

"Cache baca" = konteks yang dibaca ulang tiap giliran.

## Alat
5 teratas: Read 201, Bash 130, Edit 60, WebFetch 50, Grep 45. Total semua alat 583.

## Agen
| Agen | Dipanggil | Pesan AI | Keluar |
|---|---|---|---|
| Sutradara | 3 | 32 | 188.172 |
| Penulis | 3 | 22 | 65.712 |
| Pemeriksa | 3 | 45 | 59.297 |
| Pemeriksa video | 3 | 30 | 58.678 |
| Penggali | 2 | 36 | 29.939 |

Total 14 panggilan agen.

## Detak
82 pesan detak hari ini. Jumlah putaran per manajer, jatah 5 jam & mingguan gak dibaca (hemat).

## Biaya fal
Gak dicek putaran ini. Belum ada angka resmi.

## Per akun
Statistik gak mencatat akun; gak dipisah.

## Yang janggal
- Lonjakan >2x dari kemarin (±50x), tapi 07/12 memang sangat sepi.
- Tiap agen (Penulis, Pemeriksa, Sutradara, Pemeriksa video) dipanggil 3x: kemungkinan ada putaran revisi.
- Obrolan cache baca 30,7 jt, sesi panjang; sesi baru bisa menghemat.
