# Satpam T-54-20261213 late30, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Naskah tidak diubah Satpam. Putaran ini cuma ngecek bagian yang berubah.
Naskah: hasil/naskah-T-54-20261213-late30-final.json
SHA256: 7b6ea18e955bccb5764ec897446836ed37c70316bc59d09648fb43f50b174116
Lembar sumber: hasil/sumber-T-54-20261213-late30.md
Pembanding: hasil/satpam-T-54-20261213-late30-putaran1.md (SHA256 naskah putaran 1: aaf697db...8484)

## Putusan: LOLOS

## cek-bahasa
`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261213-late30-final.json` → `[]`, 0 temuan, JSON valid.

## Perbaikan wajib putaran 1

| No | Wajib putaran 1 | Beres? | Kalimat baru / bukti |
|---|---|---|---|
| 1 | Caption baris 1 kena «hal ini» | Ya | "Sebelum tutup laptop, cek empat langkah di gambar, terutama catatan buat besok." cek-bahasa 0. |
| 2 | G1 "Satukan lampu dan kamera cadangan" gak jelas | Ya | "Kumpulin semua lampu dan kamera di satu grup". Tindakannya jelas, 8 kata, kalimat utuh. |
| 3 | Lembar sumber: tambah rigidbodies-overview + batas | Ya | S3 di lembar sumber: URL rigidbodies-overview, kutipan "you need to configure items in your scene as rigid bodies", batas Is Kinematic dan Use Gravity. Label slide tetap "Sumber: Unity Manual, Rigidbody". |

## Tes baca keras (kalimat yang berubah)
- "Sebelum tutup laptop, cek empat langkah di gambar, terutama catatan buat besok." Wajar, kayak orang ngomong.
- "Kumpulin semua lampu dan kamera di satu grup" Wajar. "Grup" umum, cocok buat Blender (collection) maupun Unity (objek induk), gak nambah klaim fitur.

## Cek ulang lain
- Struktur, label sumber, register (gak/udah/kamu, gak ada saja/tidak/sudah/Anda/lu): gak berubah dari putaran 1, tetap ya.
- Gak ada klaim baru di slide.

## Catatan (opsional, gak menahan)
- Caption baris 3 masih "Kubus pertamamu tadi jatuh ke mana?" Saran putaran 1 gak diambil. Gak apa-apa, bukan wajib.
