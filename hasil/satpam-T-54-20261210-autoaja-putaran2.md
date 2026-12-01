# Satpam T-54-20261210 autoaja, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Cek singkat bagian yang berubah sejak putaran 1.
Naskah: hasil/naskah-T-54-20261210-autoaja-final.json
SHA256: c8dcf71eb4bfc1204f6e57c12aa67287232da2b348d53b4a6ce5e8ace17f8dfd
(putaran 1: 0eff4d23531847f117df8fb00f74b00a3089d831dbf3df42b62aa9ce6afcd150)
Lembar sumber: hasil/sumber-T-54-20261210-autoaja.md (gak dibuka ulang: kalimat G4 cuma dipersempit ke bagian yang udah kebukti di putaran 1)
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261210-autoaja-final.json` keluar `[]` (0 temuan, JSON valid).

## Putusan: LOLOS

## Perbaikan wajib putaran 1

| No | Perbaikan | Beres? | Kalimat baru |
|---|---|---|---|
| W1 | G4 "seperti suka dan komentar" gak ada di sumber | Ya | "Insight itu data performa akun dan postinganmu, misalnya jumlah interaksi yang masuk." "Interaksi" didukung kutipan Meta for Business putaran 1: "Get stats like engagement, interactions, impressions and more." "Suka dan komentar" hilang, gak diganti reach/impresi (gak ngulang 8/12). Caption 4: "Insight itu data performa akun dan postinganmu di Instagram." Juga didukung ("Track your account performance"). |

Catatan putaran 1 yang ikut diambil: C1 "Baca keras" jadi "Coba bacakan caption terakhirmu."; C2 "pengikut" jadi "orang" (G4 dan caption 4), lebih dekat ke "audience"; C3 "meja kasir" jadi "di dekat tempat kamu biasa balas chat".

## Cek bagian yang berubah

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]`. |
| 2 | Struktur | Ya | G4 label terakhir = `sumber` "Sumber: Meta for Business, Instagram". G1–G3 `sumber` kosong. Caption 4 baris urut. |
| 4 | Sumber G4 | Ya | Semua klaim G4 sekarang ada di kutipan sumber yang dibaca putaran 1. "Konten mana yang paling direspons orang" = parafrase "what's working well with your audience". |
| 6 | Register | Ya | grep saja/tidak/sudah/Anda/lu/gue: 0. |

## Tes baca keras (kalimat yang berubah)
- G1 "Coba bacakan caption terakhirmu. Udah kayak ngobrol belum?" Lancar.
- G3 "Tempel daftar ini di dekat tempat kamu biasa balas chat." Lancar dan pas buat UMKM online.
- G4 "...misalnya jumlah interaksi yang masuk. Dari situ kamu bisa lihat konten mana yang paling direspons orang." Lancar. "Interaksi" istilah agak teknis tapi udah umum di kalangan penjual online.

## Perbaikan WAJIB
Tidak ada.
