# Satpam T-54-20261205 autoaja, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Cek singkat bagian yang berubah sejak putaran 1.
Naskah: hasil/naskah-T-54-20261205-autoaja-final.json
SHA256: 9fb2e0a910cf5f13bd3e3321abef9463e2d34bb172b2b5f0c0a1e72bf2b6373e
Lembar sumber: hasil/sumber-T-54-20261205-autoaja.md (sudah diperbarui: kalimat Home Depot jadi pendukung utama, asal "stay familiar" dari contoh gril dicatat)
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261205-autoaja-final.json` keluar `[]` (0 temuan).

## Putusan: LOLOS

## Perbaikan wajib putaran 1

| No | Wajib | Beres? | Kalimat baru |
|---|---|---|---|
| 1 | G2 pilihan kena aturan 1 cek-bahasa | Ya (lewat ralat cek 8) | Pilihan jadi satu elemen, satu kalimat tanya utuh: "Pagi, siang, sore, malam, atau gak tentu?" Ditambah pengantar "Pilih yang paling mirip kebiasaanmu." Tidak ada saran jam di gambar maupun caption 2. |
| 2 | G3 + caption 3 "tampilan yang konsisten bikin merek terasa akrab" | Ya | G3 dan caption 3: "Dalam desain merek, warna juga bisa dipakai sebagai ciri yang konsisten, biar merek tetap akrab di mata yang lihat." Lembar sumber diperbarui. |
| 3 | G1 "Coba siapkan konten seminggu sekali duduk:" | Ya | "Coba siapkan konten buat seminggu dalam sekali duduk:"; caption 1 "Konten buat seminggu bisa disiapkan dalam sekali duduk." |
| 4 | Rumus "pilih satu X, lalu pakai terus" dobel + caption 4 mutlak | Ya | G4 "Coba tentuin satu sapaan buat pembeli, misalnya “kak”, dan pakai di semua balasan."; caption 4 "Kalau sapaan dan gaya tulisanmu ganti-ganti, akunmu bisa kedengaran kayak dikelola orang yang beda tiap minggu. Coba tentuin satu sapaan, lalu pakai di semua balasan." Rumus "pakai terus" tinggal di G3/caption 3 saja. |
| 5 | cek-bahasa `[]` + SHA256 baru | Ya | `[]`, SHA256 di atas. |

## Keraguan Penulis: G3 "biar merek tetap akrab di mata yang lihat" terhadap sumber C1
Sumber tidak dibuka ulang (URL dan kutipannya sama dengan yang Satpam cocokkan lewat WebFetch di putaran 1, dua kali). Pencocokan terhadap kutipan yang sudah terverifikasi:
- "warna juga bisa dipakai sebagai ciri yang konsisten" = "Color can be used similarly as consistent imagery, as demonstrated by The Home Depot's application". Didukung langsung.
- "biar merek tetap akrab" = "allowing it to stay familiar to its audience". Kata "similarly" di kalimat Home Depot menyamakan warna dengan pemakaian ciri konsisten seperti gril, yang efeknya ditulis "stay familiar". "tetap akrab" setia ke "stay", bukan "bikin akrab".
- "biar" menyatakan tujuan, bukan jaminan hasil; sejalan dengan "Effective visual brand language aims to create a consistent experience for consumers."
- Tidak ada klaim penjualan, jangkauan, atau angka.
Putusan: **didukung, boleh.** Batas sumber (contoh merek besar, bukan khusus feed UMKM) sudah tercatat di lembar sumber, gak perlu masuk gambar.

## Tes baca keras (kalimat yang berubah)
- G1 "Coba siapkan konten buat seminggu dalam sekali duduk:": jelas, gak ambigu lagi. Ya.
- G2 "Pilih yang paling mirip kebiasaanmu." / "Pagi, siang, sore, malam, atau gak tentu?": alami. Ya.
- G3 "...biar merek tetap akrab di mata yang lihat.": bisa dibaca, sedikit kaku di "di mata yang lihat" (lebih enak "di mata orang yang lihat"). Gak wajib.
- G4 "Coba tentuin satu sapaan buat pembeli, misalnya “kak”, dan pakai di semua balasan.": alami. Ya.

## Cek ulang singkat
| Cek | Ya/Tidak | Bukti |
|---|---|---|
| Struktur | Ya | G3 teks terakhir = `sumber` = "Sumber: Wikipedia, Visual brand language"; G1, G2, G4 `sumber` kosong tanpa label; caption 4 baris urut. |
| Cek 8 pilihan satu kalimat tanya | Ya | G2 teks[3] satu elemen "Pagi, siang, sore, malam, atau gak tentu?". |
| Register | Ya | "gak", "tentuin", "ceritain", "kamu". Tidak ada saja/tidak/sudah/Anda/lu. |
| Masalah baru | Tidak ada | |

## Saran (gak wajib, bukan alasan menahan)
- "di mata yang lihat" → "di mata orang yang lihat" (lebih lancar dibaca). Kalau diubah, jalankan cek-bahasa lagi dan catat SHA256 baru.
- Saran putaran 1 (judul G3 "Postinganmu ganti warna terus?") tidak diambil. Tidak menahan.
