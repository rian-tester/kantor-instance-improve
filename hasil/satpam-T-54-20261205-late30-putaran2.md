# Satpam T-54-20261205 late30, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Cek singkat bagian yang berubah sejak putaran 1.
Naskah: hasil/naskah-T-54-20261205-late30-final.json
SHA256: 15571e30f953490586568440712be2ade429a90c49f6007b5643510db156ec2b
(putaran 1: 1581e3ee758861a0f69f5fd6c4e6c0c7c5b8184f77730c4aebb3fb6b605dafa5)
Lembar sumber: hasil/sumber-T-54-20261205-late30.md (revisi putaran 2, C6 dikeluarkan)
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261205-late30-final.json` keluar `[]` (JSON valid, 0 temuan).

## Putusan: LOLOS
Tiga perbaikan wajib putaran 1 beres. Tidak ada masalah baru. Sumber tidak dibuka ulang: klaim G1 (C1, C2), G2 (C3, C4) dan G4 (C5) masih fakta yang sama dengan yang Satpam cocokkan lewat WebFetch di putaran 1. Yang berubah cuma kata-kata dan analogi, dan C6 dibuang.

## Perbaikan wajib putaran 1

| No | Wajib | Beres? | Kalimat baru / bukti |
|---|---|---|---|
| 1 | G1 butir 4 kepanjangan, butir 2 terjemahan | Ya | Butir 2 "Template (proyek siap pakai buat mulai) sesuai game kamu". Butir 4 "Mau nyimpen proyek di GitHub atau GitLab juga?" (8 kata, "provider" hilang, "nyimpen" sama dengan caption). Total isi + penutup 39 kata. Butir 4 didukung C1 "You can also store projects remotely through Unity Version Control, GitHub, or GitLab." |
| 2 | G2 analogi bentrok dengan 3/12, panjang | Ya | "Material itu catnya, isinya warna dan texture (gambar tempelan) yang kamu pilih. Shader itu resep yang ngitung gimana cat itu kelihatan pas kena cahaya." Penutup "Coba buka satu material di Unity dan cek shader-nya." Total 33 kata (dari 40). Caption 2 ikut. |
| 3 | G4 penutup pindah topik | Ya (jalan a) | Ctrl+Space keluar dari slide dan caption. Penutup baru "Objek mana di scene kamu yang paling sering ketutup objek lain?" nyambung ke janji judul "susah fokus ke satu objek?". |

## Keraguan Penulis
- G1 butir "Template (proyek siap pakai buat mulai) sesuai game kamu": lolos. Dibaca keras kedengaran wajar, dan "template ... sesuai game kamu" itu kalimat pendek utuh (subjek + keterangan), sejajar dengan butir 3 "Nama proyek jelas". "Proyek siap pakai buat mulai" cerita ulang yang pas untuk C2 "packaged version of a project that you can use as a starting point".
- G2 analogi baru: lolos. Terhadap sumber, material = cat yang isinya warna dan texture cocok dengan C4 "the material can also contain data such as colors or references to textures". Shader = resep yang ngitung tampilan saat kena cahaya cocok dengan C3 "calculate the colors in a rendered image" dan "applying a lighting value". Terhadap 3/12 G3, sekarang sejalan (dua-duanya material = cat) dan gak bertentangan lagi. Frasa "Material itu catnya" sama dengan 3/12, tapi sisanya beda ("isinya warna dan texture (gambar tempelan) yang kamu pilih" vs "yang ngatur tampilan permukaan, misalnya warna dan texture (gambar yang ditempel)"). Karena topiknya beda (shader vs mesh), pengulangan tiga kata itu kebaca sebagai sambungan seri, bukan salin. Tidak wajib diubah.
- G4 label: sama persis. Elemen terakhir "Sumber: Blender Manual, Local View" = field `sumber` "Sumber: Blender Manual, Local View". Isi "tekan / (slash) buat local view: cuma objek yang dipilih yang kelihatan. Tekan lagi buat balik." cocok dengan C5 (Slash/NumpadSlash, toggle).

## Tes baca keras (kalimat yang berubah)
- G1 butir 2 dan 4: lancar.
- G2: lancar. "cat itu kelihatan pas kena cahaya" kedengaran kayak orang ngomong.
- G4: "tekan / (slash)" dibaca "tekan slash", jelas. Penutup lancar.

## Cek ulang cepat
| Cek | Ya/Tidak | Bukti |
|---|---|---|
| Label = field `sumber` | Ya | G1 "Sumber: Unity Hub docs, Create a project", G2 "Sumber: Wikipedia Shader, Unity Manual", G4 "Sumber: Blender Manual, Local View", G3 "" tanpa label. |
| Register kamu/gak/udah | Ya | Tidak ada saja/tidak/sudah/Anda/lu. "nyimpen" konsisten di slide dan caption. |
| Saran putaran 1 (format label G2, "Gak selalu.") | Tidak diambil | Saran tidak wajib, bukan alasan menahan. |

## Perbaikan WAJIB
Tidak ada.
