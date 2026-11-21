# Cek Satpam T-22 putaran 1 (late30_studio, tayang 21/11/2026)

Verdict: BELUM LOLOS (2 masalah wajib, 2 catatan kecil). Satu putaran revisi cukup kalau pakai kalimat pengganti di bawah.

Naskah: hasil/naskah-T-22-20261121.json
SHA256 (versi yang diperiksa, bukan versi lolos): 66caa155ec7cb9d9cc2c26423e28621d4b7bcb5d744ddd31dc32b1f9eb817622
Diperiksa: 2026-11-17

## Alat
- python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-22-20261121.json: [] (0 temuan). Nol temuan bukan tanda lolos, hasil baca manual di bawah.

## Verifikasi sumber (WebFetch https://github.com/kaplayjs/kaplay, 2026-11-17)
- "npx create-kaplay my-game": ada, di bagian "Using create-kaplay". Cocok.
- "Then open http://localhost:5173 and edit src/game.js.": ada (URL ditaut, path pakai backtick). Cocok.
- "The fastest way to get started:": ada. Caption "cara tercepat" cocok.
- Lisensi: "MIT license" di Resources. Cocok. Bintang: 1.8k di sidebar. Cocok.
- KAPLAYGROUND: "so you can try code instantly" dan "more than 90 examples". Cocok.
- README tidak menyebut Node.js sebagai syarat. Lihat P2.
- Tidak ada langkah/perintah di luar README (tanpa cd, npm run dev). Bagus. Tidak ada harga/promo.

## Wajib diperbaiki

### P1. Hook cover (cek 4) dan janji (pagar cover): instruksi polos
- Slide 1: "Satu perintah buat mulai bikin game 2D" / "Tips repo KAPLAY: cukup terminal, lalu browser."
- Hook 7 kata, langsung ke inti, tapi bunyinya manual teknis, belum ada alasan berhenti scroll. Pembaca awam tidak tahu "perintah" apa dan hasilnya apa.
- "cukup terminal" melebih-lebihkan: README tidak menyebut Node.js, padahal npx butuh itu. Jangan menjanjikan "cukup".
- Pengganti siap pakai (slide 1):
  - Judul: "Game 2D-mu mulai dari satu baris ketikan" (7 kata)
  - Sub: "Tips repo KAPLAY: ketik di terminal, lalu buka browser."
  - Janji yang dibayar: slide 3 (satu baris), slide 4 (browser), slide 5 (file game yang bisa kamu edit). Tidak menjanjikan "game jalan" karena README tidak mengatakannya dan belum dicoba.

### P2. Penutup (cek 5 dan pagar): tidak melunasi janji, ajakan template
- Slide 6: "Follow atau repost postingan ini biar yang lain tau juga!" Ini pola anti-slop 2 (ajakan template, bisa ditempel ke konten apa pun), tidak memberi hasil baru, tidak nyambung ke brand. Kutipan sama di caption.
- Pengganti slide 6 (hasil baru bersumber: KAPLAYGROUND, sudah ada di caption, jadi bukan fakta baru):
  - Judul: "Belum mau pasang apa-apa? Coba kodenya langsung di KAPLAYGROUND."
  - Isi: "README menyebut ada lebih dari 90 contoh. Follow late30_studio buat tips repo game dev berikutnya, dan repost kalau ada temanmu yang mau bikin game 2D."
  - Sumber (satu label): "README KAPLAY, 17 Nov 2026"
  - Isi "sumber" JSON slide 6 ikut diisi sama. Nomor "6/6" tetap.
- Pengganti kalimat ajakan di caption: "Follow late30_studio buat tips repo game dev berikutnya, dan repost kalau ada temanmu yang mau bikin game 2D."

## Catatan kecil (ikut diperbaiki di putaran yang sama)
- N1. Slide 4: "Buka di Chrome atau Firefox." Itu bukan dari README (langkah tambahan tanpa sumber). Hapus kalimatnya; sisakan "localhost itu alamat komputer kamu sendiri."
- N2. Slide 5: "File itu yang diedit untuk mulai bikin game kamu sendiri." Tes baca keras: "File itu yang diedit" kaku dan rujukan "itu" kosong. Pengganti: "Di file inilah kamu mulai menulis game-mu." Judul slide 5 tetap "Sekarang kamu bisa edit src/game.js".

## Lembar cek
| Cek | Ya/Tidak | Bukti |
|---|---|---|
| Pola anti-slop / cek-bahasa alat | Ya | [] ; manual: pola 2 di slide 6 dan caption (P2) |
| Klaim bersumber, URL dibaca | Ya | semua klaim slide 2-5 cocok README (WebFetch 17/11) |
| Langkah di luar README | Tidak ada | hanya N1 (Chrome/Firefox) |
| Register kamu + gak | Ya | tidak ada campuran lu/Anda; "gak" tidak muncul, tidak melanggar |
| Hook maks 8 kata | Ya (7) | tapi gagal berhenti scroll, P1 |
| Berhenti scroll / manfaat geser | Tidak | slide 1, P1 |
| Penutup melunasi janji, hasil baru, nyambung brand | Tidak | slide 6, P2 |
| Kalimat telegram | Tidak ada | slide 2 judul "KAPLAY: pustaka game 2D untuk JavaScript" boleh, judul pendek jelas |
| Klise AI | Ada 1 | slide 6 / caption, P2 |
| Tes baca keras | Sebagian | slide 5 (N2) |
| Satu ajakan follow/repost | Ya | tetap ada di pengganti |

Berikutnya: Penulis revisi memakai pengganti di atas, simpan sebagai versi baru, kirim ke Satpam lagi. Jalankan ulang cek-bahasa dan hitung SHA256 versi lolos. Tidak ada klaim yang diubah Satpam.
