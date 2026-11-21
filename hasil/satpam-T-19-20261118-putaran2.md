# Satpam T-19 putaran 2: reels video-to-game (late30_studio)

Putusan: **BELUM LOLOS**, tinggal satu perbaikan kecil (kredit lisensi). Sisanya lolos. Satpam tidak menulis ulang.
Diperiksa: hasil/naskah-T-19-20261118-v2.md, -v2-vo.txt, -v2.json.
SHA256 versi yang diperiksa (BELUM dibekukan):
- JSON: 716b1bac2bf681d132cdab3a4dfb2ff426ea4626628c2ebab6aea9825f847313
- VO txt: c7a8f8dd0d906fe68285cca7a366913d66da46788acd8b42bf913ceca31bbe42

## Lembar cek (ya/tidak)
| # | Cek | Hasil |
|---|---|---|
| 1 | cek-bahasa.py --json --naskah pada JSON | YA, `[]` (nol temuan, dijalankan Satpam) |
| 2 | cek-bahasa.py --json pada VO txt | YA, `[]` |
| 3 | Fakta cocok sumber (WebFetch ulang 17/11/2026) | YA |
| 4 | Perbaikan 1-7 putaran 1 | 6 beres, 1 sebagian (nomor 5, kredit) |
| 5 | Tes baca keras VO | YA |
| 6 | Tes mute | YA |
| 7 | Durasi vs slot | YA, dengan catatan adegan 6 dan 8 |
| 8 | Payoff dan penutup owner persis | YA |
| 9 | Caption | YA, wajar |
| 10 | Kredit lisensi MIT | TIDAK (nama pemegang hak cipta belum dicantumkan) |

## 1. Perbaikan putaran 1
1. Teks layar: nol temuan alat. Beres (adegan 1, 2, 3, 5, 6 sudah jadi satu string).
2. Kalimat 2 dan 6: "Ini repo, tempat kodenya di GitHub, namanya video-to-game." dan kalimat 6 memakai kasih/bikin; "repo" dan "prompt" dijelaskan langsung. Beres. Kalimat 6 masih 19 kata (satu napas panjang), lihat bagian 4.
3. Payoff adegan 7: "Galerinya punya 31 game contoh, tiap game ada kodenya." fakta baru, bukan ulang hook. Beres.
4. Adegan 3: hanya "aplikasi" dicoret. Beres.
5. Adegan 4 sub "untuk Claude Code": beres. Caption memuat dua perintah, prasyarat, kredit GIF: beres, kecuali nama pemegang hak cipta (bagian 5).
6. VO 82 kata (hitung Satpam, "video-to-game" dihitung 1; Penulis menulis 81, selisih tidak berarti), 8 kalimat; adegan 8 sekarang 4 dtk. Beres.
7. Hook VO "Satu video gameplay bisa jadi game yang kamu mainkan." satu "bisa". Beres. Hook layar 7 kata, langsung ke inti.

## 2. Fakta (WebFetch ulang https://github.com/lovisdotio/video-to-game)
Cocok: 626 bintang, lisensi MIT, dua perintah Claude Code persis, kalimat pembuka prompt persis, prasyarat (Python 3.9+, ffmpeg, Node 18+, pip install fal-client, FAL_KEY), 31 game di gallery, biaya fal dicatat repo (tidak ada klaim gratis atau paling populer). Angka 626 bisa berubah di halaman; naskah sudah menulis tanggal baca.
Catatan: halaman memuat prompt lebih panjang dari yang di layar. Layar menampilkan kalimat pembuka saja. Saran (bukan blok): sub adegan 6 "prompt = perintah tertulis ke agen" cukup, tapi tambahkan "..." di akhir ketikan prompt atau label "contoh prompt" supaya tidak terbaca sebagai prompt utuh.

## 3. Tes baca keras VO
Dibacakan ke teman, 8 kalimat terdengar seperti orang ngobrol: "Ini repo, tempat kodenya di GitHub, namanya video-to-game." wajar; "Isinya skill, yaitu kemampuan tambahan buat agen coding." wajar; "Pasangnya cuma dua perintah di terminal, tempat ngetik perintah." wajar. Tidak ada terjemahan kaku atau istilah tanpa penjelasan (repo, skill, terminal, API key, prompt semuanya dijelaskan di kalimat yang sama). Register: kamu, ngetik, bikin, kasih konsisten. Tidak ada campuran aja/saja atau gak/tidak di VO.
Catatan kecil: layar adegan 4 "tempat mengetik perintah" (baku) vs VO "ngetik" (santai). Saran: samakan jadi "ngetik" di layar. Tidak memblokir (alat nol).

## 4. Durasi vs slot (150 kata/menit = 2,5 kata/dtk)
| Adegan | Kata | Slot | Perlu | Hasil |
|---|---|---|---|---|
| 1 | 9 | 4 dtk | 3,6 | muat |
| 2 | 8 | 4 | 3,2 | muat |
| 3 | 8 | 4 | 3,2 | muat |
| 4 | 9 | 5 | 3,6 | muat |
| 5 | 10 | 5 | 4,0 | muat |
| 6 | 19 | 8 | 7,6 | sangat ketat, jeda antar-kalimat tidak muat |
| 7 | 9 | 4 | 3,6 | muat |
| 8 | 10 | 4 | 4,0 | ketat, nol jeda |
Total murni ~33 dtk di video 38 dtk, aman. Syarat produksi (bukan blok naskah): jangan kunci waktu adegan 6 dan 8 sebelum VO fal jadi. Ukur durasi audio, lalu perpanjang adegan 6 jadi ~9 dtk dan adegan 8 jadi ~5 dtk (ambil dari jeda/adegan 1-3 yang longgar), total tetap <=40 dtk. Kalimat owner tidak boleh dipotong atau dipercepat sampai terdengar terburu-buru.

## 5. Kredit lisensi (satu-satunya perbaikan)
LICENSE repo dibaca Satpam (WebFetch .../blob/main/LICENSE): "Copyright (c) 2026 Lovis Odin", MIT License. MIT meminta pemberitahuan hak cipta ikut dicantumkan. Naskah baru menulis "github.com/lovisdotio/video-to-game, MIT" tanpa nama, dan batas bukti masih menulis "belum diverifikasi" padahal sekarang terverifikasi.
Perbaikan untuk Penulis:
- JSON caption: "GIF: github.com/lovisdotio/video-to-game (MIT, (c) 2026 Lovis Odin)."
- JSON slide 7 teks/sumber: "github.com/lovisdotio/video-to-game, MIT, (c) 2026 Lovis Odin".
- Naskah .md: ganti Batas bukti "belum diverifikasi" jadi "Pemegang hak cipta: Lovis Odin (LICENSE, dibaca 17/11/2026)"; samakan caption di .md.
- VO txt tidak berubah. Setelah edit, jalankan ulang cek-bahasa --naskah (harus `[]`); Satpam cek ulang singkat dan bekukan.

## 6. Hook, payoff, penutup, caption
- Hook (adegan 1): layar 7 kata, VO 9 kata, jelas: video gameplay jadi game yang bisa dimainkan. Janji dibayar adegan 7 (31 game contoh dengan kode) dan adegan 6 (cara kerjanya). Penutup owner persis: "Follow atau repost postingan ini biar yang lain tau juga!" (VO dan layar, huruf besar di layar tidak mengubah kata).
- Payoff baru, tidak mengulang isi; nyambung lembut ke brand lewat wordmark late30_studio.
- Tes mute: adegan 1-8 terbaca tanpa suara; coretan hanya "aplikasi"; prompt dan terminal dijelaskan di layar.
- Caption: 5 kalimat plus hashtag. Lebih dari 3 kalimat wajar karena memuat dua perintah, prasyarat, kredit GIF, ajakan; tiap kalimat punya fungsi dan sumber (README), tanpa klaim gratis. Kalimat prasyarat memuat daftar panjang dengan "pip install fal-client" di tengah; boleh, tetap terbaca.
- Batas bukti: poster/GIF milik repo, tidak ditulis sebagai hasil kantor. Benar.

## Langkah berikut
Penulis kerjakan bagian 5 (dan saran 2/3 kalau sempat), kirim ulang. Jika hanya itu yang berubah dan alat nol, Satpam lolos dengan SHA256 baru dan VO txt (c7a8f8dd...) boleh digenerate dari sekarang karena VO tidak terdampak.
