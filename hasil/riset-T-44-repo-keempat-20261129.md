# Riset T-44: repo ke-4 untuk late30 (tayang Sen 7/12), 29/11/2026

Dibaca lewat subagent web-fetch 29/11. Bukan repo yang sudah tayang (godogen T-36, OpenGame T-37, godot-ai T-39).

## Kandidat

| # | Repo | Terbaca | Belum terbaca / catatan |
|---|---|---|---|
| 1 | **PlayableIntelligence/game-creator** (https://github.com/PlayableIntelligence/game-creator) | Plugin Claude untuk game 2D (Phaser 3) atau 3D (Three.js). Install: `npx skills add playableintelligence/game-creator -a claude-code`. Pakai: `/game-creator:make-game`, `/game-creator:viral-game 2d my-game`, plus add-assets, add-audio, add-feature, qa-game, dst. 8 game contoh di folder examples/ (flappy-bird, barn-defense, vampire-survivors, flight-simulator, labyrinth, dst.). 380 bintang, 48 fork, 190 commit. Syarat: Chrome sistem untuk QA otomatis; README tidak menyebut API key untuk fitur inti. Berbayar hanya `/retrodiffusion` (opsional). README: "MIT" (game yang memakai @strudel/web harus lisensi kompatibel AGPL-3.0). | **Berkas LICENSE tidak terbaca** (tidak tampak di root). Tidak ada video demo/GIF/YouTube di README. Tanggal commit terakhir tidak terbaca. Biaya deploy (here.now) dan Play.fun tidak disebut. |
| 2 | **SummerEngine/summer** (https://github.com/SummerEngine/summer) | "The game engine built for AI": MCP server + CLI + skills. Kalimat "Install Summer Engine and let's make a game" ada di README. Mulai: `npx -y summer-engine@latest dev` (Node 22+) atau plugin Claude Code `/plugin install summer --marketplace summerengine/summer` lalu `/summer:start`. LICENSE: MIT (terbaca penuh). 115 bintang, commit terakhir 28/11/2026. | Repo bukan engine-nya; CLI mengunduh aplikasi engine ±660 MB. Aset dan build berbayar pakai "Summer credits" (harga tidak terbaca). Tidak ada video/GIF/demo di README. README tidak konsisten (Node 22+ vs 20+). |

## Rekomendasi
**game-creator.** Install satu baris, perintah `/game-creator:make-game` jelas, 8 contoh game siap jadi "hasil", gratis untuk fitur inti. Summer kalah di berat unduhan (660 MB) dan biaya kredit.

## Footage (masalah utama)
Dua repo tidak punya video demo resmi yang kebaca. Pilihan:
1. Owner cari/unduh video demo `game-creator` di YouTube/X (cari "game-creator PlayableIntelligence" atau "Claude plugin make game"), kirim dengan nama kanal.
2. Rekaman layar contoh game dari repo (examples/, jalankan lokal), buatan sendiri. Aku tidak bisa menjalankannya dari server ini tanpa izin install (`npm install` selalu nanya owner).
3. Cadangan: animasi Remotion sendiri (perintah diketik per karakter + kartu daftar 8 contoh game), label "Ilustrasi, bukan rekaman demo".

## Belum diverifikasi, jangan ditulis di konten
- Jenis lisensi final (LICENSE belum terbaca), "40+ AI coding agents", angka bintang (boleh ditulis hanya dengan tanggal baca).
- Biaya deploy/monetisasi.
