# Riset T-60: SummerEngine/summer untuk reels late30 (9:16, ±40 dtk), 04/12/2026

Penggali sumber untuk Sari. Semua sumber di bawah dibuka ulang hari ini lewat WebFetch (dirangkum alat fetch, kutipan diminta persis). Riset lama: `hasil/riset-T-44-repo-keempat-20261129.md` (29/11).

Catatan keamanan: README memuat "playbook" yang ditujukan ke agen AI (perintah install, login). Aku perlakukan sebagai isi halaman saja, gak ada yang dijalankan.

## Tabel sumber

| # | Judul | URL | Akses | Status | Skor 1-5 |
|---|---|---|---|---|---|
| 1 | Repo SummerEngine/summer (halaman GitHub) | https://github.com/SummerEngine/summer | 2026-12-04 | DIBUKA | 5 |
| 2 | README.md (raw) | https://raw.githubusercontent.com/SummerEngine/summer/main/README.md | 2026-12-04 | DIBUKA | 5 |
| 3 | package.json (raw) | https://raw.githubusercontent.com/SummerEngine/summer/main/package.json | 2026-12-04 | DIBUKA | 5 |
| 4 | LICENSE (raw) | https://raw.githubusercontent.com/SummerEngine/summer/main/LICENSE | 2026-12-04 | DIBUKA | 5 |
| 5 | .nvmrc (raw) | https://raw.githubusercontent.com/SummerEngine/summer/main/.nvmrc | 2026-12-04 | DIBUKA | 4 |
| 6 | NOTICE (raw) | https://raw.githubusercontent.com/SummerEngine/summer/main/NOTICE | 2026-12-04 | DIBUKA | 3 |
| 7 | Daftar commit main | https://github.com/SummerEngine/summer/commits/main | 2026-12-04 | DIBUKA | 5 |
| 8 | Releases | https://github.com/SummerEngine/summer/releases | 2026-12-04 | DIBUKA | 4 (tahun gak tampil) |
| 9 | Situs resmi | https://www.summerengine.com | 2026-12-04 | DIBUKA | 4 |
| 10 | Pricing | https://summerengine.com/pricing | 2026-12-04 | DIBUKA | 4 |
| 11 | Templates | https://www.summerengine.com/templates | 2026-12-04 | DIBUKA | 3 |
| 12 | Docs index | https://docs.summerengine.com | 2026-12-04 | DIBUKA | 4 |
| 13 | Docs: Install | https://docs.summerengine.com/essentials/installation.md | 2026-12-04 | DIBUKA | 5 |
| 14 | Docs: Make your first game | https://docs.summerengine.com/quickstarts/fresh-project.md | 2026-12-04 | DIBUKA | 5 |
| 15 | Claude Code game development (situs resmi) | https://www.summerengine.com/claude-code-game-development.md | 2026-12-04 | DIBUKA | 4 |
| 16 | AI game engine for beginners (situs resmi) | https://www.summerengine.com/ai-game-engine-for-beginners.md | 2026-12-04 | DIBUKA | 3 (halaman pemasaran) |
| 17 | Product Hunt: summer engine | https://www.producthunt.com/products/summer-engine | 2026-12-04 | DIBUKA | 2 |
| 18 | Pencarian web "Summer Engine demo video YouTube" + "Summer Engine Claude Code MCP youtube" | (WebSearch) | 2026-12-04 | SNIPPET | 1 (bukan bukti; hanya untuk bilang video gak ketemu) |

## Angka repo (dibaca 04/12/2026, wajib ditulis pakai tanggal baca)
- Bintang 123, fork 11, 993 commit di `main` (29/11 tercatat 115 bintang).
- Commit terakhir: **1 Des 2026**, "Merge pull request #409 ... store-features-wording" (e5a5543).
- Release terbaru: **summer-engine 4.9.2** (tag v4.9.2), "13 Nov" (tahun gak tampil di halaman; versi di package.json juga 4.9.2). Riset 29/11 bilang releases kosong; ternyata ada (4.9.2 sampai 3.5.1).
- Sidebar: MIT.

## 1. Install / mulai (perintah persis)

Kutipan README:
- "**Start a game now** (Node 22+): `npx -y summer-engine@latest dev`."
- "- **Homebrew:** `brew install summerengine/tap/summer`"
- "- **npm** (Node 22+): `npm install -g summer-engine`"
- "**Engine work: `npx -y summer-engine@latest setup <agent> --yes`** (needs Node 22+)."
- Claude Code: "In Claude Code, type:" `/plugin install summer --marketplace summerengine/summer` lalu "Then type `/summer:start`."
- Situs (sumber 15) untuk Claude Code: `npx -y summer-engine@latest setup claude-code --yes`, login `npx summer-engine login`.

**Node 22 vs 20, selesai:** `package.json` → `"engines": { "node": ">=22" }`; `.nvmrc` → `22.23.4`; docs install juga bilang `summer` butuh Node.js 22 atau lebih baru. Kalimat "Summer needs Node.js 20+." cuma ada di playbook agen di README dan kalah sama package.json. **Pakai Node 22+.**

**Syarat sistem (docs install, sumber 13):**
- Windows: "Windows 10 or newer, 64-bit".
- Mac: "Apple silicon (2020 or newer), macOS 11 or newer". (Mac Intel gak disebut.)
- RAM "8 GB recommended".
- Penyimpanan "About 2 GB for Summer, plus 3.7 GB if you start with the Sun Temple".
- Linux: "No app." Engine dipasang lewat `npx -y summer-engine@latest install` ke `~/.summer/engine/`.

**Ukuran unduhan:** README: "Summer Engine app | about 660 MB download (engine + bundled Git/runtime tools)". Paket npm ±2 MB (±6 MB terbuka). Templat awal Sun Temple ±3,7 GB (docs quickstart).

**Yang berbayar:**
- README: "Generation and paid builds spend your Summer credits." Harga gak ditulis di README, hanya link ke summerengine.com/pricing.
- Pricing (sumber 10): Free App "Free" (termasuk "$6 in one-time welcome credits for hosted AI", tanpa kartu), Pro "$20/mo.", Pro+ "$60/mo." (Recommended), Ultra "$200/mo.". Harga per kredit per aksi gak ditulis. "Used credits are not refundable."
- Halaman Claude Code (sumber 15): gratis = unduh engine + alat engine/proyek lewat MCP; Claude-nya dibayar ke Anthropic seperti biasa; Summer credits cuma untuk generate aset, butuh "a paid plan or top-up"; Pro $20/bulan isi $20 pemakaian; top-up mulai $5.
- **Ketidakcocokan:** pricing bilang akun gratis dapat $6 kredit sambutan; halaman Claude Code bilang generate aset butuh plan berbayar/top-up. Belum jelas apakah $6 itu bisa dipakai untuk generate aset lewat Claude Code. Jangan diklaim salah satunya.

## 2. Apa yang bisa dihasilkan pemula dalam satu prompt

- README: "Any agent builds, tests and publishes a full multiplayer game." / "Install Summer Engine and let's make a game." / "Then ask the agent to build something." / fondasi proyek "(platformers, FPS, racing, roguelikes, multiplayer starters…)".
- Contoh prompt resmi (docs quickstart, sumber 14, jalur aplikasi Summer + Summer Agent, bukan Claude Code): "Make a third-person adventure in a desert ruin. I collect five glowing relics while stone guardians patrol. Show how many relics I have, and play a sound when I pick one up." Hasil menurut docs: game muncul di editor di samping chat, ada tombol Play dan Fix it; Summer menguji game sebelum lapor selesai. Lanjutan: "Make the guardians faster", "Add a main menu". Durasi gak disebut (intro cuma "play it in minutes"). Docs quickstart gak menyebut kredit.
- Galeri game buatan Summer (situs, sumber 9): Finding Flowers, Warlock, Founderstar, The Space Above, Sunrunner (https://www.summerengine.com/games/<nama>). Gak ditulis apakah dibuat satu prompt. Gak ada lisensi.
- 17 templat open-source (sumber 11), mis. Sakura Rally (balap 3D), Platform Quest (platformer 2D), 2D Survivors Roguelike, 3D Voxel Sandbox. Halaman gak menampilkan URL gambar/video dan gak menyebut lisensi. Repo GitHub tiap templat **belum aku buka**.
- **Gak ketemu:** gambar/GIF/video hasil satu prompt di README maupun situs.

## 3. LICENSE
Berkas LICENSE: "MIT License" / "Copyright (c) 2026 Summer Engine". README: "MIT for everything in this repo. Summer Engine itself is proprietary." dan aplikasi engine "free to download, closed source for now". NOTICE: sebagian skill diadaptasi dari proyek "superpowers" (Jesse Vincent/obra), MIT. Docs: "Summer is built on core Godot and follows upstream."

Jadi: **repo (CLI, MCP server, library, integrasi) = MIT. Aplikasi engine-nya = gratis diunduh tapi proprietary/tertutup.**

## 4. Wajib ditulis jujur di video
- Repo ini bukan engine-nya; engine-nya aplikasi terpisah (±660 MB), gratis tapi kode tertutup.
- Butuh Node 22+, dan aplikasi Windows 10 64-bit / Mac Apple silicon (Linux tanpa aplikasi).
- Pakai Claude Code = bayar Claude sendiri (langganan Anthropic).
- Generate aset (gambar, model 3D, audio) pakai Summer credits; plan mulai $20/bulan, top-up mulai $5 (per halaman resmi 04/12/2026).
- Hasil AI perlu dicek dan dirapikan; docs sendiri menyediakan tombol "Fix it" dan "Undo this turn".

## Larangan klaim
- Jangan bilang "open source game engine" atau "engine gratis open source". Yang MIT cuma repo alatnya.
- Jangan bilang "100% gratis". Claude berbayar, aset berbayar kredit.
- Jangan bilang "satu prompt jadi game multiplayer siap rilis" atau "jadi dalam X menit". Durasi gak disebut; contoh prompt resmi itu game petualangan sederhana.
- Jangan pakai angka jumlah alat (README/situs beda versi: 37 vs "more than 80").
- Jangan bilang jalan di Linux seperti di Windows/Mac, atau jalan di Mac Intel.
- Jangan bilang game galeri (Finding Flowers dll.) dibuat satu prompt.
- Jangan bilang bisa dipakai di claude.ai versi browser (situs: gak didukung).
- Jangan sebut angka bintang tanpa tanggal baca.
- Jangan bilang $6 kredit gratis bisa untuk generate aset (belum jelas, lihat bagian 1).

## 5. Footage / kandidat aset

| Aset | URL | Lisensi | Catatan |
|---|---|---|---|
| Logo matahari | https://github.com/SummerEngine/summer/raw/main/docs/brand/sun.png | Berkas ada di repo MIT, tapi ini logo merek. Pakai hanya untuk menandai nama produk + kredit, jangan diubah | Satu-satunya gambar di README |
| Halaman repo GitHub (tangkapan layar sendiri) | https://github.com/SummerEngine/summer | Tangkapan layar halaman publik, kredit "github.com/SummerEngine/summer" | Aman untuk bukti "repo ini ada" |
| Halaman pricing (tangkapan layar sendiri) | https://summerengine.com/pricing | Sama, kredit summerengine.com | Buat bagian "jujur soal biaya" |
| Badge shields.io | https://img.shields.io/badge/license-MIT-1a1a1a | Badge publik | Opsional |

- **Video demo resmi: TIDAK KETEMU.** README, situs, docs, dan Product Hunt gak punya link YouTube/Vimeo/GIF. Pencarian web juga gak nemu kanal YouTube resmi (hasil snippet; blog Fondo menyebut "Watch the original launch video" tanpa link, gak aku buka).
- **GIF resmi: TIDAK KETEMU.**
- Saran untuk Sari: pakai **rekaman layar owner** (install di Windows/Mac, ketik prompt contoh resmi, rekam hasil), atau tangkapan layar halaman resmi di atas + animasi buatan sendiri dengan label "Ilustrasi, bukan rekaman Summer Engine". Kalau owner nemu video resmi di X/YouTube, kirim dengan nama kanal (watermark boleh tampil, dikredit).
- Belum dicek: repo GitHub tiap templat (mungkin punya screenshot/GIF dan LICENSE sendiri). Bisa jadi sumber footage kalau lisensinya jelas.

## Rekomendasi hook (1 kalimat)
"Ketik satu kalimat ke Claude Code, 'bikin game petualangan: kumpulin 5 relik, ada penjaga batu', terus Summer Engine nyusun game-nya di editor yang bisa langsung kamu Play."
(Pas dipakai, tampilkan rekaman nyata; kalau belum ada rekaman, beri label ilustrasi. Contoh prompt-nya dari docs resmi.)

## Sudut alternatif (owner pilih)
1. "Plugin Claude Code yang nyambung ke game engine beneran" (fokus /plugin install + /summer:start).
2. "Gratis atau bayar? Bedah biaya bikin game pakai AI" (jujur soal Node 22, 660 MB, Claude, kredit $20).
3. "17 templat siap pakai: dari balap 3D sampai voxel" (butuh cek lisensi repo templat dulu).

## Belum terbukti
- Tahun release 4.9.2 (halaman cuma "13 Nov").
- Apakah $6 kredit sambutan bisa dipakai untuk generate aset dari Claude Code.
- Hasil nyata satu prompt (belum ada rekaman/gambar resmi).
- Lisensi dan media di repo templat.
