# Riset T-19: repo lovisdotio/video-to-game

Dibaca 17/11 lewat WebFetch https://github.com/lovisdotio/video-to-game (README + folder gallery/). Semua di bawah dari halaman itu.

## Apa ini
- Sebuah **skill untuk agen coding** (Claude Code, Codex, Cursor, Gemini CLI, dll), bukan aplikasi yang di-`npm install`.
- Fungsi: mengubah video gameplay jadi game browser yang bisa dimainkan. Agen mempelajari frame video, bikin aset (gambar, model 3D, suara) lewat fal, menulis game dengan Three.js, lalu memainkannya sendiri.
- Lisensi: MIT (GIF dan isi repo boleh dipakai, sebut sumbernya).
- Popularitas saat dibaca: 626 bintang, 83 fork. Jangan ditulis "paling populer", tulis angkanya + tanggal baca.

## Prasyarat (README)
Python 3.9+, ffmpeg, Node 18+ dengan playwright-core, `fal-client` + API key fal (FAL_KEY, dari fal.ai/dashboard/keys). Perintah: `pip install fal-client`.

## Langkah pakai (README, persis)
Claude Code:
1. `claude plugin marketplace add lovisdotio/video-to-game`
2. `claude plugin install video-to-game@video-to-game`
Agen lain: `npx skills add lovisdotio/video-to-game`
3. Kasih prompt ke agen: "Turn gameplay.mp4 into a playable browser game with the video-to-game skill." Belum punya video? README menunjuk prompts/gameplay-video-prompts.md.

## Beda dari format yang owner bayangkan
Template "baca README → buka terminal → cd xxx && npm install" TIDAK cocok di sini: gak ada `cd` dan `npm install`. Langkah nyata: pasang plugin dengan 2 perintah, siapkan API key fal, lalu minta agen bikin game dari video. Naskah harus pakai langkah asli ini.

## Peringatan jujur untuk konten
- Butuh API key fal dan bikin aset lewat fal itu berbiaya (README per game mencatat biaya). Jangan klaim "gratis".
- Butuh agen coding (mis. Claude Code), bukan cuma terminal biasa.

## GIF di gallery/
- `gallery/hero.gif` dan 31 folder game, tiap folder punya `poster.gif`, README (prompt, kontrol, biaya), dan `game/`.
- Nama folder: skyfarer, tidebound, storm-surfer, skyhook-rescue, paper-dragon, bubble-balloon, kite-rider, aurora-skiff, glass-greenhouse, bell-tower, fog-shepherd, paper-moon-stairs, whale-song, sky-library, kintsugi-mountain, space-mower, ember-path, clockwork-heist, starlight-train, dune-surfer, autumn-wind, stained-glass, deep-lights, snow-globe, sunflower-silhouette, rust-bloom, ink-fox, mirror-sea, cloud-shepherd, train-painter, hourglass.
- Untuk dipakai di Remotion, file GIF harus diunduh ke kantor (belum, lihat T-19).
