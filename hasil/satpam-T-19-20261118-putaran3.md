# Satpam T-19 putaran 3 (cek singkat, pembekuan): reels video-to-game (late30_studio)

Putusan: **LOLOS** (naskah beku: JSON dan VO txt). Catatan non-blok: naskah .md belum diperbarui (lihat bagian 4).

## SHA256 naskah beku
- JSON hasil/naskah-T-19-20261118-v2.json: 216e45e2728965ab69eb1cbbb6dfcc37d2b5a17b86c930ecae111af70c974bcf
- VO txt hasil/naskah-T-19-20261118-v2-vo.txt: ee175a7de64412da19e6431d32c3032308f5ca77a19773d0389ffbebd8c15300
- Audio fal (info): konten/fal/2026-11-17/suara-1794884718723-5235ae86ffd7.mp3 89976ec668f88493575c8ec6bdbbad2208eaf195e468049456d00cb7c34ae176

## Lembar cek (ya/tidak)
| # | Cek | Hasil |
|---|---|---|
| 1 | cek-bahasa.py --json --naskah pada JSON | YA, `[]` (dijalankan Satpam) |
| 2 | cek-bahasa.py --json pada VO txt | YA, `[]` |
| 3 | Kredit lisensi: caption dan slide 7 memuat "(c) 2026 Lovis Odin" | YA. Cocok dengan LICENSE yang dibaca putaran 2 ("Copyright (c) 2026 Lovis Odin", MIT). Caption: "GIF: github.com/lovisdotio/video-to-game (MIT, (c) 2026 Lovis Odin)."; slide 7 teks dan sumber sama |
| 4 | Adegan 4 "terminal = tempat ngetik perintah" (selaras VO) | YA |
| 5 | Adegan 6 diawali "contoh prompt:", tidak terbaca sebagai prompt utuh | YA |
| 6 | VO baca keras (kalimat 5 baru) | YA |
| 7 | Kata "fal" di VO membingungkan? | TIDAK. VO tidak lagi menyebut fal; layar adegan 5 "API KEY FAL: ADA BIAYANYA" + sub "kunci akses layanan pembuat aset" menjelaskan, dan VO "API key layanan pembuat aset. Ada biayanya." sejalan |
| 8 | Fakta baru/harga/klaim gratis tertambah | TIDAK ada. Perubahan hanya kredit, kata, label |
| 9 | Penutup owner persis | YA, "Follow atau repost postingan ini biar yang lain tau juga!" tidak berubah (VO, layar, caption) |

## Catatan
1. Tes baca keras kalimat 5: "Siapkan API key layanan pembuat aset. Ada biayanya." terdengar seperti orang bicara, 8 kata, dua kalimat pendek. Wajar. Register kamu/ngetik/kasih/bikin konsisten; tidak ada campuran aja/saja atau gak/tidak di VO.
2. Fakta lain tidak berubah sejak putaran 2 (WebFetch GitHub 17/11/2026 cocok), tidak dibuka ulang.
3. Durasi: VO sekarang 80 kata (hitung Satpam, "video-to-game" = 1). Audio fal 41,7 dtk (jeda sudah ikut), jadi video ~44 dtk. Untuk reels tidak bermasalah (di bawah 60 dtk, wajar untuk 8 adegan), dan lebih longgar dari rencana 38 dtk. Syarat produksi: slot adegan harus mengikuti audio nyata, bukan tabel 38 dtk lama. Adegan 6 (19 kata) ambil ~9-10 dtk, adegan 8 ~5 dtk; ajakan penutup jangan dipotong. Jangan percepat audio sampai terburu-buru.
4. Naskah .md (hasil/naskah-T-19-20261118-v2.md) masih basi, benar seperti dugaan Sari: (a) Batas bukti masih "Nama pemegang hak cipta di LICENSE belum diverifikasi", padahal sudah (Lovis Odin, LICENSE dibaca 17/11/2026); (b) caption di .md tanpa "(c) 2026 Lovis Odin"; (c) tabel adegan 4 masih "mengetik", adegan 5 VO masih "Siapkan API key fal, kunci akses pembuat aset", adegan 6 tanpa "contoh prompt:", adegan 7 kredit tanpa (c); (d) header total 81 kata dan "Belum beku". Tidak memblokir (sumber teks final adalah JSON dan VO txt), tapi sebaiknya Sari samakan supaya dokumen tidak menyesatkan: ganti Batas bukti jadi "Pemegang hak cipta: Lovis Odin (LICENSE, dibaca 17/11/2026)", sinkronkan caption/adegan 4-7, VO 80 kata, status beku. Satpam tidak mengedit sendiri.
5. Bila Desainer atau siapa pun mengubah kalimat JSON/VO setelah ini, hash berubah dan Satpam harus cek ulang sebelum render.
