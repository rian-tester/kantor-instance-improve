# Satpam T-19 putaran 1: reels video-to-game (late30_studio)

Putusan: **BELUM LOLOS.** Dikembalikan ke Penulis. Satpam tidak menulis ulang.
Diperiksa: hasil/naskah-T-19-20261118.md, hasil/naskah-T-19-20261118-vo.txt, hasil/naskah-T-19-20261118.json (belum dibekukan).
SHA256 versi yang diperiksa (putaran 1, bukan versi beku):
- JSON: 946280e4bf96305988c00700ee44fbfa15243c450dc0e3f532aa2ace6b6322d9
- VO txt: c3f6e48aa895e6f244da9e3c159584df881c7915cbe3450559f298fbe9fe8ff0

## Ringkasan lembar cek (ya/tidak)
| # | Cek | Hasil |
|---|---|---|
| 1 | Fakta dan perintah sesuai sumber, tanpa gratis/paling populer | YA (dengan 2 catatan di bawah) |
| 2 | Bahasa dan tes baca keras VO | TIDAK (kalimat 2, 6; istilah; waktu ucap) |
| 3 | Tes mute | SEBAGIAN (adegan 3, 6, 7) |
| 4 | Hook kuat dan janjinya dibayar | SEBAGIAN (hook ok; payoff mengulang hook) |
| 5 | cek-bahasa.py nol temuan | TIDAK (1 temuan, exit 1) |
| 6 | Durasi 30-40 dtk | TIDAK realistis (VO ~41-43 dtk) |
| 7 | Lisensi GIF dan label sumber | YA, dengan 1 perbaikan caption |

## 1. Fakta (WebFetch ulang https://github.com/lovisdotio/video-to-game, 17/11/2026)
Cocok dengan halaman:
- `claude plugin marketplace add lovisdotio/video-to-game` dan `claude plugin install video-to-game@video-to-game` (adegan 4): persis.
- Prompt "Turn `gameplay.mp4` into a playable browser game with the video-to-game skill." (adegan 6): persis.
- 626 bintang (83 fork), lisensi MIT: cocok, tanggal baca 17/11/2026 tertulis. Tidak ada "gratis" atau "paling populer".
- FAL_KEY dari fal.ai/dashboard/keys; halaman mencatat biaya fal per game (contoh 0,79 USD sampai 15,48 USD). "Ada biayanya" sah. Halaman juga tidak menyatakan skill gratis.
- gallery/: hero.gif + 31 folder game, tiap folder poster.gif, README, game/. Cocok.
- "Skill untuk agen coding": cocok (README; deskripsi About repo memang kosong, jadi jangan ditulis seolah deskripsi repo).

Catatan fakta yang harus diperbaiki:
- F1. Adegan 4 (layar dan VO "Pasangnya lewat dua perintah"): dua perintah itu khusus Claude Code. Agen lain pakai `npx skills add lovisdotio/video-to-game`. Sekarang layar tidak bilang "untuk Claude Code", jadi penonton Cursor/Codex bisa salah paham. Usulan sub layar adegan 4: "untuk Claude Code". Boleh, sumber ada.
- F2. Prasyarat README (Python 3.9+, ffmpeg, Node 18+ dengan playwright-core, `pip install fal-client`) tidak disebut sama sekali. "Dua perintah" lalu "siap" bisa menyesatkan. Tidak harus masuk video (waktu terbatas); wajib masuk caption satu kalimat: "Butuh juga Python 3.9+, ffmpeg, dan Node 18+ (lihat README)." Sumber: README, tertulis di riset baris Prasyarat.

## 2. Bahasa dan tes baca keras VO
Alat cek-bahasa.py pada VO txt: nol temuan. Tapi tes baca keras menemukan:
- B1. Kalimat 2: "Repo GitHub-nya bernama video-to-game, berlisensi MIT, dengan 626 bintang saat dibaca 17 November 2026." Terdengar laporan ("berlisensi", "saat dibaca"), tiga fakta dalam satu napas, "repo" dan "lisensi MIT" tak dijelaskan. Usulan: "Repo-nya bernama video-to-game, lisensi terbukanya MIT, dan per 17 November 2026 bintangnya 626." Atau pecah: "Namanya video-to-game, di GitHub. Per 17 November 2026 bintangnya 626, lisensinya MIT." Istilah "repo" boleh diganti "kode di GitHub".
- B2. Kalimat 6 (19 kata, 3 daftar, "kemudian"): terlalu panjang satu napas, dan "prompt" belum dijelaskan. Usulan: "Terus kasih prompt, yaitu perintah tertulis, ke agen. Dia pelajari videonya, bikin gambar, model 3D, dan suara, lalu nulis game-nya." (dua kalimat.) Catatan: urutan "mempelajari video, bikin aset, menulis game" sesuai riset.
- B3. Campur register: "mempelajari", "kemudian", "berlisensi", "mengetik" berdampingan dengan "kasih", "bikin", "Nah". Pilih satu: gaya ngobrol (kamu, gak, bikin, kasih). Kalimat owner tetap apa adanya.
- B4. Kalimat 7: "bikin video game dari video" ambigu terdengar ("video game" vs "video, game"). Lihat bagian 4.
- Aturan 3 kitab: "tau" dipakai konsisten (kalimat owner), tidak ada "tahu"; "gak" tidak muncul di VO. OK.
- Anti-slop: tidak ada pola pembuka/penutup template selain penutup owner (diizinkan). Pola 6 ringan: dua kalimat penutup beruntun pendek; tidak dipermasalahkan.

## 3. Tes mute
- M1. Adegan 3: "BUKAN APLIKASI" dicoret terbaca sebagai "(bukan) aplikasi" karena coretan membatalkan kata "bukan". Usulan: coret kata "APLIKASI" saja; teks "Bukan aplikasi, tapi SKILL untuk agen coding".
- M2. Adegan 6: "prompt" tidak dijelaskan di layar. Usulan sub kecil: "prompt = perintah tertulis ke agen". Prompt bahasa Inggris dipertahankan karena persis README.
- M3. Adegan 4: dua perintah panjang (±52 dan ±47 karakter) di 6 detik, sulit dibaca di HP. Usulan: perintah lengkap juga ditaruh di caption (sumber: README) supaya bisa disalin.
- M4. Adegan 7: lihat bagian 4.
Adegan 1, 2, 5, 8 terbaca tanpa suara.

## 4. Hook dan payoff
- Hook adegan 1 (layar "VIDEO GAMEPLAY -> GAME YANG BISA DIMAINKAN", 5 kata): jelas dan langsung ke inti. Lolos 0-2 detik. VO hook 11 kata, "bisa" dua kali ("bisa diubah", "bisa kamu mainkan"). Usulan: "Satu video gameplay bisa diubah jadi game yang kamu mainkan." (10 kata, satu "bisa").
- P1. Adegan 7 (payoff): VO "Nah, sekarang kamu bisa bikin video game dari video." hanya mengulang hook, bukan hasil baru. Janji hook ("game yang bisa dimainkan") baru dibayar oleh tiga poster GIF yang di layar tidak dijelaskan. Usulan VO: "Contohnya ada 31 game di galeri repo, dan tiap game punya kode yang bisa dijalankan." (sumber: gallery/ 31 folder, tiap folder ada game/.) Layar: "31 GAME CONTOH DI GALERI" + tiga poster. Jangan menulis "hasil kami". Pastikan label tertulis "poster galeri", bukan rekaman main.
- Penutup owner (adegan 8) dipertahankan persis.

## 5. Alat cek-bahasa (exit 1, 1 temuan)
Temuan: aturan 1, "9 kalimat ≤3 kata". Sembilan label: VIDEO GAMEPLAY / video-to-game / Lisensi MIT / BUKAN APLIKASI / API KEY FAL / ADA BIAYANYA / GAMBAR / MODEL 3D / SUARA.

Penilaian: label pendek di layar video itu wajar secara gaya (kitab aturan 1: judul boleh pendek bila maksud jelas; video-explainer: kata kunci 1-5 kata). Tetapi alat exit 1 = gagal dan tidak boleh diloloskan dengan alasan "alat cuma bantu". Jadi perbaikan harus bikin alat nol. Ambang alat: temuan muncul bila ada ≥3 teks layar yang ≤3 kata (hitungan \w+, "video-to-game" terhitung 3). Teks brand dan teks sumber dikecualikan. Cukup turunkan jadi ≤2 teks pendek.

Usulan konkret (sudah diuji alat di berkas uji, hasil `[]`, exit 0, berkas: /tmp/claude-1001/-home-kantor-kantor/a8a93274-d192-54ee-8160-ea2fe0a8698a/scratchpad/uji.json):
| Adegan | Teks sekarang | Usulan |
|---|---|---|
| 1 | "VIDEO GAMEPLAY", "GAME YANG BISA DIMAINKAN" | satu string "VIDEO GAMEPLAY JADI GAME YANG BISA DIMAINKAN" (panah/kuning "DIMAINKAN" tetap lewat animasi desain) |
| 2 | "video-to-game", "Lisensi MIT" | "video-to-game: repo GitHub berlisensi MIT" (626 bintang dan label sumber tetap) |
| 3 | "BUKAN APLIKASI", "SKILL untuk agen coding" | "Bukan aplikasi, tapi SKILL untuk agen coding" (coret hanya "aplikasi") |
| 5 | "API KEY FAL", "ADA BIAYANYA" | "API KEY FAL: ADA BIAYANYA" (sub tetap) |
| 6 | "GAMBAR", "MODEL 3D", "SUARA" | satu string "Agen membuat GAMBAR, MODEL 3D, dan SUARA" (chip tetap berurutan lewat animasi per kata) |
Setelah revisi, alat harus dijalankan ulang oleh Satpam (putaran 2). Jangan hapus teks layar yang sudah benar; adegan 4 dan 7 sudah ≥4 kata.

## 6. Durasi
Total kata VO ~97 (diverifikasi hitung sendiri), 150 kata/menit = ~39 dtk murni, belum jeda dan angka yang diucapkan panjang ("enam ratus dua puluh enam", "dua ribu dua puluh enam"). Realistis ~41-43 dtk, melebihi patokan 30-40 dan melebihi slot adegan:
- Adegan 8: 10 kata di 3 dtk (~200 kpm), tidak muat.
- Adegan 6: 19 kata di 7 dtk (~163 kpm) belum hitung "model tiga D".
- Adegan 2: 14 kata + angka panjang di 5 dtk (~170+ kpm).
- Adegan 3: 11 kata di 4 dtk (~165 kpm).
Usulan: potong VO ke ≤85 kata dan beri adegan 8 minimal 4 dtk (kalimat owner tidak boleh dipotong). Pemangkasan paling aman: kalimat 2 (ringkas), kalimat 6 (pecah dan pangkas), kalimat 3 (pendekkan). Catatan produksi: video-explainer menyarankan ≤30 dtk di VPS kecil dan wajib render latar >20 dtk; itu urusan Sutradara/manajer, bukan alasan gagal naskah.

## 7. Lisensi GIF dan label sumber
- Repo berlisensi MIT, gallery/ bagian repo; adegan 7 dan 1/2/6/8 memakai hero.gif dan poster.gif; berkas ada di masuk/video-to-game/ (hero, skyfarer, storm-surfer, paper-dragon).
- MIT mengharuskan pemberitahuan hak cipta; label "github.com/lovisdotio/video-to-game, MIT" di adegan 7 cukup sebagai kredit. Namun hero.gif muncul juga di adegan 1, 2, 6, 8 tanpa kredit. Tambah kredit di caption: "GIF: github.com/lovisdotio/video-to-game (MIT)". Satpam belum membuka berkas LICENSE untuk nama pemegang hak cipta; Penulis/Sutradara cantumkan nama sesuai LICENSE bila ada (belum terverifikasi).
- Sumber tampil dua kali (adegan 2 "GitHub, dibaca 17/11/2026" dan adegan 7). Boleh karena fungsinya beda (tanggal baca vs kredit GIF), tapi pastikan hanya satu baris kecil per adegan.
- Batas bukti: game contoh adalah milik repo, bukan hasil kantor. Sudah tertulis di naskah, benar.

## Daftar perbaikan untuk Penulis (urut prioritas)
1. Teks layar JSON: ubah 5 adegan di tabel bagian 5 sampai alat exit 0.
2. VO kalimat 2, 6: bahasa ngobrol, jelaskan "prompt" dan "repo", pecah kalimat 6.
3. Adegan 7: payoff baru (31 game, kode bisa dijalankan) dan ganti kalimat ambigu "video game dari video".
4. Adegan 3: coret kata "aplikasi" saja.
5. Adegan 4: sub "untuk Claude Code"; caption berisi dua perintah dan satu kalimat prasyarat (F2), plus kredit GIF.
6. VO ≤85 kata dan adegan 8 ≥4 dtk; sesuaikan tabel waktu.
7. Hook VO: kurangi dobel "bisa".
Setelah revisi: kirim ulang, Satpam jalankan ulang alat, baca keras lagi, lalu catat SHA256 versi beku.
