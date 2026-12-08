# Riset T-64: repo baru untuk reels late30 (tayang Kam 17/12/2026)

Dibaca 08/12/2026 lewat WebSearch + WebFetch (halaman GitHub, README mentah, LICENSE, halaman commits). Angka bintang/fork = yang tampil di halaman saat dibaca 08/12, bukan angka tetap.
Tidak dipilih karena sudah tayang/diproduksi: video-to-game, KAPLAY, blender-mcp, Phaser, godogen, OpenGame, godot-ai, game-creator, SummerEngine/summer.

## Tabel kandidat

| # | Repo | Bintang / fork (08/12) | Commit terakhir terbaca | LICENSE (berkas) | Demo bergerak di README | Biaya/syarat | Putusan |
|---|---|---|---|---|---|---|---|
| 1 | **HKUDS/Game-Anything** https://github.com/HKUDS/Game-Anything | 3.2k / 342 | 7 Des 2026 ("README: News moves above How It Works..."); commit pertama 6 Des 2026 | MIT, "Copyright (c) 2026 Game-Anything contributors" (dibaca dari berkas LICENSE) | 3 GIF gameplay: `games/sorter/store/play.gif`, `games/harmony/store/play.gif`, `games/objection/store/play.gif` | Node.js 20.10+, agen coding (Claude Code, Codex, Gemini CLI, Cursor, dll.); Windows perlu Git Bash/WSL; README tidak menyebut API key atau harga | **PILIH** |
| 2 | CoplayDev/unity-mcp https://github.com/CoplayDev/unity-mcp | 16.5k / 1.7k | 19 Okt 2026 (branch main; branch beta tidak dicek) | MIT, "Copyright (c) 2025 CoplayDev" (berkas LICENSE) | 1 GIF: `docs/images/building_scene.gif` (branch beta) | Unity 2021.3 LTS s.d. 6.x (unduhan besar + akun Unity), Python 3.10+ lewat `uv`; API key tidak disebut | Cadangan 1 |
| 3 | IvanMurzak/Unity-MCP https://github.com/IvanMurzak/Unity-MCP | 4.8k / 428 | tidak terbaca (3.660 commit) | Apache-2.0 (sidebar; berkas LICENSE belum dibuka) | Video `ai-game-dropship-flying.mp4` (URL lengkap tidak terbaca), sisanya gambar SVG/PNG | Unity 2022.3+, Node 22.14+; README: Local & Cloud "Free" | Cadangan 2 (LICENSE dan commit harus dicek dulu) |
| 4 | Roblox/studio-rust-mcp-server | 509 / 100 | diarsipkan pemilik 3 Apr 2026 | MIT (sidebar) | tidak ada, cuma diagram PNG | Roblox Studio + unduh server | Tolak: diarsipkan, README sendiri bilang "no longer being actively developed" |
| 5 | mshumer/Claude-of-Duty | 3.5k / 548 | cuma 2 commit, tanggal tidak terbaca | MIT (sidebar) | tidak ada GIF/video di README | `npm install`, `npm run dev` | Tolak: ini contoh game hasil agen, bukan alat untuk bikin game; tidak aktif; tidak ada demo |
| 6 | genex-games/genex-desktop | 932 / 119 | tidak terbaca (2.692 commit di dev) | MIT (sidebar) | tidak ada, cuma banner | aplikasi desktop; Genex Tools pakai kredit akun, harga tidak tertulis | Tolak: tidak ada demo bergerak, biaya kredit tidak jelas |

Tidak ditinjau ulang: Coding-Solo/godot-mcp (6.9k bintang, Godot lagi, terlalu mirip godot-ai yang tayang 3/12).

## Pilihan: HKUDS/Game-Anything

Alasan:
1. **Paling segar dan aktif**: rilis 6/12/2026, commit terakhir terbaca 7/12/2026, README punya bagian News 12-06 sampai 12-08. Belum pernah dibahas di akun mana pun milik kantor (cek duplikat di bawah).
2. **Demo bergerak asli ada di README**: 3 GIF gameplay di dalam repo MIT, dan ada 16 game contoh siap jadi payoff (Big-O Warehouse, Street Band, Objection!, Space Courier, dll.). Ini syarat "payoff bergerak nyata" di brand/standar-reels.md.
3. **Paling dekat ke "tanpa banyak mikir"**: pengguna cukup bilang satu kalimat ke agen coding ("Use `ga-start` to make a game about …"), agen tanya sekali, lalu membangun game browser. Ringan (Node + browser), tanpa engine berat seperti Unity.

Sudut berbeda dari repo lama: Game-Anything mengubah **materi yang mau dipelajari** jadi game ("Turn anything you want to learn into an interactive game—with AI."). Jadi hook-nya bukan "satu prompt jadi game" (sudah dipakai OpenGame/godogen), tapi misalnya "materi pelajaran jadi game". Pilihan sudut diserahkan ke owner/Sari.

## Bukti lisensi
- Berkas LICENSE (dibaca 08/12): "MIT License", "Copyright (c) 2026 Game-Anything contributors". https://github.com/HKUDS/Game-Anything/blob/main/LICENSE
- README: "The project uses the MIT License. Bundled components carry their own terms in the third-party notices."
- THIRD_PARTY_NOTICES.md (baru terbaca sekitar 2/3 halaman): pustaka kode (three.js, Phaser 4.2.1, Tone.js, dll.) MIT/ISC/BSD; font SIL OFL 1.1; art KayKit + Kenney CC0-1.0; audio Kenney CC0-1.0. Tidak ada keterangan khusus untuk `store/play.gif`.

## Langkah README persis (untuk adegan ketik)
Install dari source:
```sh
git clone https://github.com/HKUDS/Game-Anything.git game-anything
cd game-anything
npm install
node harness/cli/ga.mjs --help
```
Pasang ke folder kerja agen:
```sh
workspace=$(mktemp -d)
bash scripts/install.sh "$workspace"
cd "$workspace"
```
Kalimat ke agen (README): "Use `ga-start` to make a game about …"
Main build pertama (README):
```sh
npx --no-install ga init first-game \
  --id first-game --title "First Game" \
  --template room-management
npx --no-install ga serve first-game
```
Jalankan game contoh langsung dari root repo: `node harness/cli/ga.mjs serve games/sorter`
Alur menurut README: jelaskan yang mau dipelajari dalam satu kalimat, agen tanya satu putaran (aksi inti, latar, tampilan, perangkat, bahasa), main 2 menit pertama, revisi 2–3 putaran, lalu `ga verify`, `ga pack`, `ga publish`.
Saran adegan ketik: baris `git clone` + `npm install` + kalimat `ga-start`. Baris `workspace=$(mktemp -d)` agak teknis; kalau dipotong, tulis "(langkah lengkap di README)", jangan diubah isinya.

## Aset demo & lisensi

| Aset | Sumber | Lisensi | Status |
|---|---|---|---|
| GIF Big-O Warehouse | https://github.com/HKUDS/Game-Anything/blob/main/games/sorter/store/play.gif | Bagian repo MIT (tidak ada lisensi terpisah di folder `store/`) | Ada di repo, isi GIF belum dilihat langsung |
| GIF Street Band | https://github.com/HKUDS/Game-Anything/blob/main/games/harmony/store/play.gif | sama | sama |
| GIF Objection! | https://github.com/HKUDS/Game-Anything/blob/main/games/objection/store/play.gif | sama | sama |
| Sampul 16 game | `assets/readme/cover-wall.webp`, `assets/readme/covers/*.en.webp` | repo MIT; keyart punya `keyart-provenance.json` (isi belum dibaca, mungkin gambar AI) | cek provenance sebelum dipakai |
| Rekaman layar game jalan | owner menjalankan `ga serve` lokal | buatan sendiri | opsional |

Kredit yang disarankan tampil: "Game-Anything oleh HKUDS, lisensi MIT, github.com/HKUDS/Game-Anything".

## Biaya jujur
- Repo gratis (MIT). Butuh Node.js 20.10+ dan browser.
- Butuh agen coding (Claude Code, Codex, Gemini CLI, Cursor, dll.). Biaya ikut langganan/API agen yang dipakai; README tidak menulis angka.
- README menyebut layanan seperti OpenAI, GPT Image, ElevenLabs, Cloudflare, Tencent, tapi TIDAK menjelaskan kapan wajib dan berapa biayanya. Jangan klaim "gratis total".
- Windows: installer butuh Git Bash atau WSL.

## Yang TIDAK terverifikasi (jangan ditulis di konten sebagai fakta)
- Isi visual GIF (belum dilihat frame-nya; WebFetch hanya membaca daftar berkas).
- Apakah ada API key wajib untuk gambar/suara di game baru.
- Lama waktu membuat satu game (README tidak menulis).
- Sisa THIRD_PARTY_NOTICES.md (sekitar 1/3 halaman belum terbaca) dan isi `keyart-provenance.json`.
- Klaim "16 game dibuat oleh AI": README menyebut 16 launch games, cara pembuatannya tidak dicek.
- Bintang 3.2k dalam 2 hari sejak rilis: angka sesuai halaman 08/12, tidak dicek tren atau sumbernya. Kalau ditulis, sertakan tanggal baca.
- Cadangan 1 (unity-mcp): tanggal commit branch beta, isi GIF. Cadangan 2 (IvanMurzak): berkas LICENSE, tanggal commit, URL video.

## Cek duplikat (08/12)
- Grep `game-anything|HKUDS|unity-mcp|coplay|genex|claude-of-duty` di `hasil/` dan `sosmed/terbit/`: **0 hasil** untuk Game-Anything/HKUDS. Unity muncul hanya di posting gambar tips Unity (late30-img, T-54), tidak ada reels repo Unity MCP.
- Judul reels repo late30 yang sudah ada (sosmed/terbit): video-to-game, blender-mcp, godogen, OpenGame, godot-ai, game-creator, SummerEngine. Tidak ada yang tentang Game-Anything.
- Repo GitHub yang pernah disebut di `hasil/`: phaser, OpenGame, SummerEngine, video-to-game, kaplay, game-creator, godogen, blender-mcp, three.js, dsarno/save-system-godot-claude. Game-Anything tidak ada.

## Sumber (diakses 08/12/2026)
- https://github.com/HKUDS/Game-Anything , README mentah https://raw.githubusercontent.com/HKUDS/Game-Anything/main/README.md , LICENSE, /commits/main, THIRD_PARTY_NOTICES.md, /tree/main/games/sorter/store
- https://github.com/CoplayDev/unity-mcp , /blob/main/LICENSE , /commits/main
- https://github.com/IvanMurzak/Unity-MCP
- https://github.com/Roblox/studio-rust-mcp-server
- https://github.com/mshumer/Claude-of-Duty
- https://github.com/genex-games/genex-desktop
- Daftar kandidat: https://github.com/SubmitGame/awesome-ai-game-dev-tools
