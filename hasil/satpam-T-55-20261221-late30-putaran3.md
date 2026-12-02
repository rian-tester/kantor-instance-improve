# Satpam T-55-20261221 late30, putaran 3 (terakhir)

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Putaran ini cuma cek yang berubah plus caption yang ditanya Sari.
Naskah: hasil/naskah-T-55-20261221-late30-final.json
SHA256: e05f6e0565a64e99e3c2721c98ad82790c3a8edb74ed0caa0d482bfcfbc765a3
Pembanding putaran 2: SHA256 27a1d0e467799b27fb0d0551d834a57b23b54a4d2bfae900d4d7ae92f31b7e2b (berkasnya gak disimpan terpisah; dibandingkan dengan kutipan di hasil/satpam-T-55-20261221-late30-putaran2.md, G3 dibandingkan langsung dengan hasil/naskah-T-55-20261221-late30-final-putaran1.json).
Lembar sumber: hasil/sumber-T-55-20261221-late30.md
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-55-penggantian.md (yang terakhir menang).

## Putusan: LOLOS DENGAN CATATAN
Teks SLIDE lolos: dua perbaikan wajib terpasang persis, jujur ke sumber, enak dibaca keras, cek-bahasa 0 temuan. Gak ada perubahan slide lain di luar dua kalimat itu.
Catatan yang harus dibereskan sebelum dijadwalkan (semuanya CAPTION/lembar sumber, gak perlu render ulang):
1. Caption 2 kalimat 3 diganti (mengulang penutup G2).
2. Caption 4 kalimat 2 dan 3 diganti ("jadi" ganda, "duluan"/"paling dulu", gaung 11/12).
3. Lembar sumber diperbarui (masih "puluhan" dan penutup G1 lama).
4. Caption 1 kalimat 3 sebaiknya diganti (gak menahan).
Batas 3 putaran sudah habis, jadi gak ada putaran 4: Sari cukup tempel kalimat di bawah persis, jalankan cek-bahasa di berkas final, catat SHA256 baru. Kalau ada kata yang diubah di luar kalimat ini, itu di luar yang sudah aku periksa.

## Alat
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261221-late30-final.json` hasilnya `[]` (0 temuan, exit 0).
- Versi uji berisi semua caption pengganti di bawah: /tmp/claude-1001/-home-kantor-kantor/240637ea-4a17-58ac-9ce2-5c4bc2e51267/scratchpad/uji-T-55-20261221-late30-p3.json. cek-bahasa: `[]` (0 temuan). Teks slide di versi uji sama persis dengan berkas final.
- cek-naskah: belum bisa (index.html belum ada). Wajib dijalankan setelah desain jadi.

## Apa yang berubah vs putaran 2
| Bagian | Putaran 2 | Putaran 3 | Sesuai saran wajib? |
|---|---|---|---|
| G1 penutup (slide) | "Nanti pas main, coba jalan ke gunung paling jauh. Makin dekat, gak?" | "Pas main nanti, coba lihat langitnya. Kebayang kamu lagi di dalam kubus?" | Ya, persis |
| G2 isi kedua (slide) | "Konsol NES dulu cuma bisa nampilin 25 warna sekaligus di satu layar, padahal pilihan warnanya puluhan." | "Konsol NES dulu cuma bisa nampilin 25 warna di satu layar, padahal pilihannya lebih dari 50." | Ya, persis |
| Lainnya | | sama (judul, isi lain, label, G3, G4, keempat caption) | Saran gak wajib (pangkas G2, judul G4) gak dipasang, boleh |

## Cek
| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur | Ya | Gak berubah dari putaran 2. `teks[0]` "late30_studio"; label = `sumber` di G1 sampai G3; G4 `sumber` "". |
| 3 | G1 penutup jujur ke sumber | Ya | Ajakan membayangkan, bukan klaim. Nyambung ke S1 "Unity essentially places your Scene inside the skybox cube." Gak bentrok dengan "Biasanya iya" (S2 "Traditionally, these are simple cubes ..."): penutup gak bilang semua game pakai kubus. |
| 4 | G1 penutup gak kembar 10/12 | Ya | Gak ada lagi gerak "dekati benda jauh" ala 10/12 G1 "Pernah lihat pohon jauh berubah bentuk pas kamu mendekat?". Sekarang pengalaman "lihat langit, bayangin kubus". |
| 5 | G1 penutup melunasi judul | Ya | Judul "Langit di game itu ternyata kubus?" dijawab isi ("Biasanya iya, namanya skybox"), penutup ngajak ngecek sendiri di game. 12 kata, total G1 17+12 = 29. |
| 6 | G2 kalimat NES jujur ke sumber | Ya | S3 "or a total of 25 on-screen colors" = "25 warna di satu layar". S3 "The 54-colors ..." dan "reported to have 52 to 55 colors" = "lebih dari 50" (semua angka 52 sampai 55 lewat 50). "sekaligus" yang dibuang gak mengubah arti, "di satu layar" sudah cukup. |
| 7 | Tes baca keras G1 penutup | Ya | Dibacain ke teman: "Pas main nanti, coba lihat langitnya. Kebayang kamu lagi di dalam kubus?" kedengaran kayak ngobrol. Gak janggal. |
| 8 | Tes baca keras G2 kalimat NES | Ya | "Konsol NES dulu cuma bisa nampilin 25 warna di satu layar, padahal pilihannya lebih dari 50." Kontras 25 vs lebih dari 50 sekarang nyambung, gak ada lagi "25 kan juga puluhan?". "pilihannya" jelas merujuk warna karena kata "warna" ada di kalimat yang sama. |
| 9 | Register | Ya | kamu/gak/aja/udah konsisten di bagian yang berubah. Gak ada saja/tidak/sudah/Anda/lu. |
| 10 | Caption 1 | Ya, ada catatan | Lihat Catatan caption 1. Gak menahan. |
| 11 | Caption 2 gak mengulang slide | **Tidak** | Caption 2 "Kalau cuma boleh pakai delapan warna, warna mana yang kamu kasih ke karakter utama?" vs penutup G2 "Kalau cuma boleh delapan warna, mana yang kamu kasih ke karakter utama?". Hampir sama kata per kata, caption gak nambah apa-apa. |
| 12 | Caption 4 tes baca keras | **Tidak** | "Jadi aksi yang paling sering dilakuin pemain enaknya bisa dimainin duluan. Kalau fitur game kamu diurutin, mana yang harus jadi paling dulu?" "jadi" dua kali berturut (plus "Toko udah jadi" di judul), "duluan" lalu "paling dulu" nempel, dan "aksi yang paling sering dilakuin pemain ... dimainin duluan" gaung pesan 11/12. |
| 13 | Caption 4 pengganti putaran 2 dicek ulang | Diganti lagi | Saran putaran 2 ("... mana yang kamu kerjain pertama?") ternyata hampir sama dengan penutup G4 "Coba urutin fitur game kamu. Mana yang harus bisa dimainin paling dulu?", jadi mengulang masalah caption 2. Pertanyaannya aku ganti, lihat Wajib 2. |
| 14 | Lembar sumber cocok dengan naskah | **Tidak** | Lihat Wajib 3. |

## Sumber (dibuka ulang dengan WebFetch, 1/12/2026)
- **S1** https://docs.unity.com/en-us/engine/6000.6/manual/creating-environments/sky/sky: terbuka. "A skybox is a cube with a different texture on each face." / "When you use a skybox to render a sky, Unity essentially places your Scene inside the skybox cube." / "Unity renders the skybox first, so the sky always renders at the back."
- **S2** https://en.wikipedia.org/wiki/Skybox_(video_games): terbuka. "Traditionally, these are simple cubes with up to six different textures placed on the faces." / "A skybox is a method of creating backgrounds to make a video game level appear larger than it really is." / "The sky, distant mountains, distant buildings, and other unreachable objects are projected onto the cube's faces" / "some game designers built small amounts of 3D geometry to appear in the skybox".
- **S3** https://en.wikipedia.org/wiki/List_of_video_game_console_palettes (NES): terbuka. "or a total of 25 on-screen colors." / "The 54-colors can be created based on four luma values, twelve combinations of I and Q chroma signals" / "so sometimes the palette has been reported to have 52 to 55 colors." / "one common backdrop color and four subpalettes of three colors".
- S4 sampai S6 gak dibuka ulang: G3 dan caption 3 gak berubah sejak putaran 2 (dibuka dan cocok di putaran 2).

## Perbaikan WAJIB (kalimat siap pakai, 0 temuan di versi uji)
Semua di bawah ini **CAPTION atau lembar sumber saja, TIDAK menyentuh teks slide, TIDAK perlu render ulang.**

1. **Caption 2, kalimat 3 (cek 11). Hanya caption.** Ganti
   "Kalau cuma boleh pakai delapan warna, warna mana yang kamu kasih ke karakter utama?"
   jadi
   "Kalau palet kamu cuma delapan warna, berapa yang kamu sisain buat latar?"
   (Pertanyaan baru, bukan ulangan slide. "Delapan warna" tetap ditandai sebagai contoh kita, bukan dari S3.)

2. **Caption 4, kalimat 2 dan 3 (cek 12, 13). Hanya caption.** Ganti
   "Jadi aksi yang paling sering dilakuin pemain enaknya bisa dimainin duluan. Kalau fitur game kamu diurutin, mana yang harus jadi paling dulu?"
   jadi
   "Makanya, musuh atau rintangannya enaknya disiapin lebih awal. Di game kamu sekarang, ada fitur yang udah dibikin tapi belum kepakai?"
   (Buang "jadi" ganda dan "duluan/paling dulu", lepas dari gaung 11/12, dan pertanyaannya beda dari penutup G4. Ini pendapat desain, sama seperti slide G4, tanpa angka.)

3. **Lembar sumber hasil/sumber-T-55-20261221-late30.md (cek 14). Hanya dokumen, bukan slide.** Minta Sari/Penulis perbarui:
   - Baris S2 kolom Batas: "Penutup "coba jalan ke gunung paling jauh" ajakan mengamati, bukan klaim." ganti jadi "Putaran 3: penutup jadi "Pas main nanti, coba lihat langitnya. Kebayang kamu lagi di dalam kubus?", ajakan membayangkan, bukan klaim (dasar S1 "places your Scene inside the skybox cube")."
   - Baris S3 kolom Kutipan: "(dasar "pilihan warnanya puluhan", revisi putaran 1)" ganti jadi "(dasar "pilihannya lebih dari 50", revisi putaran 2) / "so sometimes the palette has been reported to have 52 to 55 colors.""
   - Paragraf bawah: "Karena angkanya beda-beda (52 sampai 55), slide sengaja bilang "puluhan", bukan angka pasti." ganti jadi "Karena angkanya beda-beda (52 sampai 55), slide bilang "lebih dari 50", bukan angka pasti; semua angka yang dilaporkan memenuhi."
   - Kalau caption 1 diganti (saran di bawah), baris S2 juga catat bahwa pertanyaan gunung di caption sudah dihapus.

## Saran (gak menahan)
1. **Caption 1, kalimat 3. Hanya caption.** "Kamu pernah jalan ke gunung paling jauh di game, terus gak nyampe-nyampe?" sebenarnya jujur (S2: gunung jauh di skybox itu "unreachable objects"), dan bentuknya pertanyaan, bukan klaim. Tapi ada dua alasan buat ganti: (a) ini kerangka "dekati benda jauh" yang justru dibuang dari penutup G1 karena kembar 10/12, sekarang cuma pindah ke caption; (b) pertanyaannya menggiring jawaban "gak nyampe", padahal banyak game gunung jauhnya bisa didatangi (S2 juga mencatat ada skybox dengan geometri 3D). Pengganti:
   "Kalau kamu bikin skybox sendiri, gambar apa yang kamu tempel di tiap sisinya?"
   (Nyambung ke S1 "a cube with a different texture on each face", gak sama dengan penutup G1, ngajak penonton yang bikin game.)
2. G2 masih 13+16+11 = 40 kata dan "delapan warna" muncul di isi 1 dan penutup. Saran pangkas putaran 2 tetap berlaku, tapi itu menyentuh SLIDE (perlu render ulang). Karena putaran sudah habis dan isinya benar, boleh dibiarkan.
3. Judul G4 "Bikin toko dulu, musuhnya nyusul?" tetap pilihan, menyentuh SLIDE. Gak wajib.

## Catatan buat Desainer
- G2: angka 25 menempel di layar/bilah warna yang tampil sekaligus, angka "lebih dari 50" menempel di bilah palet penuh. Jangan tulis "54" atau "52-55" di gambar, cukup "50+" kalau perlu angka visual.
- G1: penutup sekarang soal "di dalam kubus", jadi visual kubus/jaring kubus yang membungkus level makin pas. Jangan lanskap bukit (18/12) dan jangan objek jauh/dekat (10/12).
- Kalau Desainer mengubah satu kata pun di slide, Satpam wajib cek ulang sebelum render.
