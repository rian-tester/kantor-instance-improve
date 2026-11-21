---
kode: T-19
judul: Produksi late30 reels tips repo video-to-game (arah baru)
divisi: sosmed
pegang: sari
status: beres
update: 2026-11-20
---

## Tujuan
Produksi 1 REELS 9:16 late30_studio format baru "tips repo": bahas repo video-to-game (github.com/lovisdotio/video-to-game) untuk orang umum, bukan mekanik game. Dirender Remotion, visual dari GIF gallery/ repo (MIT), suara VO lewat fal (cuma suara, video tanpa fal). Selesai = rencana posting masuk Konten. Arah baru owner 17/11 (view late30 minus).

## Udah
- 17/11: task dibuat. Owner: reels, bukan carousel; video jangan pernah pakai fal, suara fal boleh.
- 17/11 riset repo (hasil/2026-11-17-riset-repo-video-to-game-T19.md): repo ini skill untuk agen coding, BUKAN `cd` + `npm install`. Langkah asli: `claude plugin marketplace add ...`, `claude plugin install ...`, lalu prompt ke agen. Butuh API key fal (berbiaya). 626 bintang saat dibaca, MIT, (c) 2026 Lovis Odin.
- 17/11 GIF diunduh (curl diizinkan owner) ke masuk/video-to-game/ lalu dikonversi ke MP4 tanpa audio di video/public/t19/.
- 17/11 naskah: Penulis v1, Satpam putaran 1 dan 2 BELUM LOLOS (bahasa VO, durasi, payoff, kredit lisensi), Penulis v2, Satpam putaran 3 LOLOS (naskah beku: hasil/naskah-T-19-20261118-v2.json SHA256 216e45e2..., VO txt ee175a7d...). Kalimat nama "fal" dibuang dari VO karena TTS salah lafal (pilihan owner).
- 17/11 suara fal Gemini TTS (konten/fal/2026-11-17/suara-1794884718723-5235ae86ffd7.mp3, 41,7 dtk, cek-suara lolos rasio 0,988). Biaya fal total ±US$0,10 (3x suara, 3x transkrip), batas harian US$2.
- 17/11 video Remotion (video/src/T19.tsx, id ReelsT19): 44,07 dtk, 1080x1920, 30 fps, -14,28 LUFS, peak -2,16 dBTP, loudness wajar. 3 revisi. Pemeriksa video putaran 1 LOLOS DENGAN CATATAN (catatan sudah dikerjakan: prompt adegan 6 diperbesar, koin adegan 5, isi bawah adegan 2, penutup); putaran 2 BELUM.
- 17/11 rencana posting ditulis: sosmed/terbit/20261119-late30-video-to-game-reels.json (usulan Kam 19/11 19.00, @late30_studio, labelAI true karena suara AI), cek repliz.mjs rencana: "Nunggu kamu setujuin", tanpa ✗.
- 20/11 owner jawab (dashboard 17/11 15:51): reels disetujui & terjadwal Kam 19/11 19.00 WIB. Soal font belum dijawab.
- Belum terbukti: audio (pelafalan, sinkron) belum didengar siapa pun; gerak hanya dinilai dari frame still. Rangkaian transisi hanya sebagian dibuka.

## Hasil
- hasil/video-T-19-20261118.mp4
- hasil/video-T-19-20261118-catatan.md
- hasil/naskah-T-19-20261118-v2.json
- konten/fal/2026-11-17/suara-1794884718723-5235ae86ffd7.mp3

- 20/11 reels sudah **tayang** (Repliz: Kam 19/11 19.00, @late30_studio). Owner minta task ditutup: beres. Soal font (Plus Jakarta Sans + JetBrains Mono) tidak dijawab, jadi font video tetap seperti yang tayang, putuskan font final nanti kalau perlu.
- 20/11 owner jadikan reels ini benchmark semua reels: lihat brand/standar-reels.md.

## Keputusan kamu

## Berikutnya
- Task beres. Angka performa asli (reach, views, save) belum ada per postingan di Repliz; kalau owner kirim Insights, catat di brand/standar-reels.md.
- File sementara PNG di hasil/ (video-T-19-20261118-*.png) boleh dibersihkan owner; aku tidak menghapus.
