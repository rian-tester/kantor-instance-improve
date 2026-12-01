# Satpam T-54-20261214 autoaja, putaran 2

Tanggal cek: 1/12/2026. Ini cek singkat: yang dilihat cuma bagian yang berubah dari putaran 1. Naskah tidak diubah Satpam.
Naskah: hasil/naskah-T-54-20261214-autoaja-final.json
SHA256: 7a9275706ebc90fd4e5139be23bb64487e533aaf73d6bb402329ade4c8882ffb
Lembar sumber: hasil/sumber-T-54-20261214-autoaja.md (tidak berubah, sumber BI sudah dicocokkan di putaran 1)
Putaran 1: hasil/satpam-T-54-20261214-autoaja-putaran1.md (SHA256 lama 0f074933…3fff0)

## Putusan: LOLOS

Perbaikan wajib dari putaran 1 sudah beres, cek-bahasa 0 temuan, dan gak ada masalah baru.

## cek-bahasa

`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261214-autoaja-final.json` → `[]`, 0 temuan, perintah selesai tanpa galat.

## Perbaikan wajib putaran 1

| No | Wajib | Beres? | Kalimat baru |
|---|---|---|---|
| 1a | G1 "Belum tentu." | Ya | "Belum tentu, coba lihat siapa aja yang chat tokomu minggu ini." |
| 1b | G2 judul "...? Sebut namanya" | Ya | "Balasan DM terasa kaku? Coba sebut nama pembelinya" (8 kata, pas batas). |
| 1c | G4 judul "...? Cek sosmed dulu" | Ya | "Mau tutup toko, sosmed udah dicek belum?" (7 kata). Isi G4: "Sebelum lampu toko dimatikan, coba cek ini:" |

## Tes baca keras (kalimat yang berubah)

| Kalimat | Hasil |
|---|---|
| "Belum tentu, coba lihat siapa aja yang chat tokomu minggu ini." | Kedengaran kayak ngobrol. |
| "Balasan DM terasa kaku? Coba sebut nama pembelinya" | Wajar. Catatan kecil: isi langsung dibuka "Coba buka balasan DM...", jadi ada "Coba" dua kali beruntun. Gak janggal, cuma agak ngulang (opsional). |
| "Mau tutup toko, sosmed udah dicek belum?" | Kedengaran kayak orang nanya. Bukan instruksi polos. |
| "Sebelum lampu toko dimatikan, coba cek ini:" | Wajar, gak ada pola "hal ini". |

## Cek lain

- Struktur: G3 label "Sumber: Bank Indonesia, QRIS" = field `sumber`. Yang lain kosong. Caption 4 baris urut. Ya.
- Register: "aja", "udah", "gak", "-mu" konsisten. Gak ada Anda/saja/tidak/sudah.
- Opsional "meja kasir" beruntun: sekarang beres dari sisi 16/12 (G3 di sana diganti "nota atau kantong belanja"). G3 di sini tetap "di meja kasir".

## Perbaikan WAJIB

Tidak ada.

## Opsional

- Isi G2 bisa dibuka tanpa "Coba" (mis. "Buka balasan DM (pesan langsung) pakai nama pembeli, ...") biar gak ngulang judul.
