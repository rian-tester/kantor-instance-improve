# Satpam naskah T-60 v2 (late30_studio, reels SummerEngine/summer, tayang Min 13/12/2026), putaran 2

Tanggal cek: 04/12/2026. Pemeriksa: Satpam (naskah saja, desain/video gak dinilai).

## Verdict: BELUM LOLOS (sisa satu perbaikan teks, gak ada perubahan VO)

Alasan: klaim layar adegan 8 dan caption "Paket berbayar mulai $20/bulan" dibantah docs pricing, yang menulis ada paket Basic $5/bulan dan menyebutnya "a live paid plan" (B4). Perbaikannya cuma ganti beberapa kata di layar dan caption, VO tetap. Selain itu semua temuan putaran 1 (B1, B2, S1-S5, R1-R5) sudah beres. B3 boleh jadi syarat sebelum render, tapi **belum tercatat di task T-60** (B3, lihat bawah).

Setelah B4 diperbaiki (layar + caption di `-v2.json`, `-v2-final.json`, `.md`), Satpam cukup cek ulang baris itu, sinkron tiga berkas, hasil alat dan SHA256 baru. Kalau cuma itu yang berubah, verdict bisa naik jadi LOLOS DENGAN CATATAN (render jalur cadangan tetap ditahan B3).

## Berkas yang dinilai (SHA256)
- hasil/naskah-T-60-20261213-v2.md: 1eed88049bf68e4e9698d601419d9ca540849458dc98b318e344a843e58af6cf
- hasil/naskah-T-60-20261213-v2.json: cb8e5b60c663fcd1b2c6cd22ac95f77e66b8cdd8ceb88f89430efb511d8f0813
- hasil/naskah-T-60-20261213-v2-final.json: fcbd2f53bf2698b43aa059c30986d354b38d3d9df88ea677f0eb169669f0883c
- hasil/naskah-T-60-20261213-v2-vo.txt: 833860acd1961bfab8751ff058dd3deec5795631b307b3edfd7fa5206c8ca35c

## Hasil alat (dijalankan ulang Satpam)
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-60-20261213-v2-final.json`: `[]`, nol temuan.
- `python3 alat/cek-bahasa.py hasil/naskah-T-60-20261213-v2-vo.txt`: "0 temuan".
- `wc -w hasil/naskah-T-60-20261213-v2-vo.txt`: 105 kata. Cocok dengan klaim Penulis (12+15+6+16+10+5+12+16+13). Perkiraan ±42-44 dtk, di bawah batas 46. Wajib diukur ulang dari audio jadi.
- `python3 alat/cek-naskah.py` butuh `<index.html>` hasil render, jadi baru bisa dijalankan setelah render.

## Sinkron tiga berkas: ya
- VO (`-v2-vo.txt`) = `naskah` di `-v2.json` = gabungan `caption[].kalimat` di `-v2.json`. Sama persis.
- `slide[n].teks[0]` di `-v2-final.json` = kalimat VO adegan n. `slide[n].teks[1..]` = `layar[n]` di `-v2.json`, sama persis, urutan sama (dicek 9 adegan).
- Caption `-v2-final.json` = caption versi cadangan di `.md`.
- Catatan kecil: di `-v2-final.json` baris label sumber ikut masuk `teks` sekaligus jadi `sumber`. Ini gak masalah buat alat (hasil 0 temuan), cuma dicatat.

## Verifikasi sumber (dibuka ulang Satpam lewat WebFetch, 04/12/2026)
| Klaim (adegan) | Sumber dibuka | Cocok? | Kutipan |
|---|---|---|---|
| Prompt contoh ada di langkah Sun Temple (1, 4) | docs.summerengine.com/quickstarts/fresh-project.md | ya | Langkah 4 "Describe your game": "In the Sun Temple, type the next change into the chat." lalu "For example:" lalu prompt desert ruin. Start empty: "describe your game and Summer builds it from nothing." |
| Game muncul di editor, Play/Fix it, bersyarat (1, 4, 6) | fresh-project.md | ya | Langkah 4 punya baris "If everything worked" dengan game di editor dan hasil Play / Fix it |
| Summer ngetes sebelum lapor selesai (4) | fresh-project.md | ya | "Summer plays the game and looks at it before it says it is done." |
| Undo this turn (6) | fresh-project.md | ya | "open the Changes tab and click Undo this turn, or choose Rewind to here on any message." |
| "beberapa giga" (VO 7) | fresh-project.md | ya | "a few GB of free space" |
| ±2 GB, +3,7 GB Sun Temple (7, caption) | docs essentials/installation.md | ya | "About 2 GB for Summer, plus 3.7 GB if you start with the Sun Temple". fresh-project: Sun Temple "downloads in the background, about 3.7 GB" |
| Windows 10+ 64-bit, Mac Apple silicon macOS 11+, Linux tanpa aplikasi (7) | installation.md | ya | "Windows 10 or newer, 64-bit" / "Apple silicon (2020 or newer), macOS 11 or newer" / "No app." |
| Node 22+ = syarat perintah npx (3, 7, caption) | installation.md + README | ya | "The `summer` command needs Node.js 22 or newer when you run it with `npx` or npm." / README "Start a game now (Node 22+): `npx -y summer-engine@latest dev`." |
| Unduhan ±660 MB (7, caption) | README raw | ya | "It asks before it installs the Summer Engine app (about 660 MB, free) when it is missing" |
| Perintah plugin + /summer:start (5) | README raw | ya, persis | "/plugin install summer --marketplace summerengine/summer" / "Then type `/summer:start`." |
| Isi repo CLI, MCP server, integrasi (2) | README raw | ya | "Summer (this repo: CLI, MCP server, library, integrations)" |
| Repo MIT, engine tertutup (8, 9, caption) | README raw | ya | "MIT for everything in this repo. Summer Engine itself is proprietary." / "closed source for now" |
| Summer Agent pakai kuota AI (VO + layar 8, caption) | docs essentials/pricing.md | ya | "AI usage is consumed when you use Summer Agent (chat, code generation, asset generation)" |
| Paket gratis jatahnya terbatas (VO + layar 8) | pricing.md | ya | Free: "A few hosted AI messages each day + limited AI asset creations". Gak ada angka di naskah, gak ada $6: benar |
| Bikin aset makan kuota (8) | pricing.md + halaman Claude Code situs | ya | "... asset generation" / "Generating assets needs a paid plan or a top-up" |
| Claude dibayar terpisah ke Anthropic (8, caption) | www.summerengine.com/claude-code-game-development.md | ya | "You pay Anthropic for Claude as usual." |
| Top-up mulai $5 (8) | halaman Claude Code situs | ya | "top-ups start at $5." (pricing docs gak menyebut minimum top-up) |
| Yang gratis: aplikasi dan MCP lokal (8) | docs essentials/faq.md | ya | "Yes. The app and local MCP are free. Paid plans from $20/mo raise hosted AI limits." |
| **"Paket berbayar mulai $20/bulan" (layar 8, caption)** | pricing.md | **TIDAK** | Tabel: "Basic \| $5/mo \| $5 of hosted AI usage each renewal" / "Basic is a live paid plan, but it is not shown on the public pricing page." / "It counts as a paid plan". FAQ docs bilang "from $20/mo", jadi dua halaman docs bertentangan. Yang disepakati semua sumber cuma Pro $20: pricing.md "Pro ($20/mo)", halaman Claude Code "Pro is $20 a month and includes $20 of usage". Lihat B4 |

Larangan dicek dan TIDAK ditemukan di VO, layar, caption: $6, Basic $5, "open source" untuk engine, versi/tahun rilis, bintang/fork, jumlah alat, durasi build, game galeri, Linux/Mac Intel, claude.ai browser, "dari proyek kosong satu permintaan jadi game".

## Temuan

### Berat
**B4. "Paket berbayar mulai $20/bulan" dibantah docs pricing.** Lokasi: layar adegan 8 baris 5 "Paket berbayar mulai $20/bulan, top-up mulai $5", dan caption baris 3 "paket berbayar Summer mulai $20/bulan (dicek 04/12/2026)". Ini dari usulan R1 Satpam putaran 1, dan usulan itu salah karena waktu itu docs pricing belum dibaca lengkap. Docs pricing menulis paket Basic $5/bulan "a live paid plan", jadi "mulai $20" gak didukung semua sumber. Menyebut Basic juga jangan, karena bertentangan dengan FAQ dan gak tampil di pricing situs.
Perbaikan persis (VO gak berubah, hitungan kata tetap 105):
- Layar adegan 8: "Paket berbayar mulai $20/bulan, top-up mulai $5" diganti **"Paket Pro $20/bulan, top-up mulai $5"**.
- Caption baris 3: "paket berbayar Summer mulai $20/bulan (dicek 04/12/2026)" diganti **"paket Pro Summer $20/bulan (dicek 04/12/2026)"**.
- Ubah sama persis di `-v2.json` (`layar[7]`), `-v2-final.json` (`slide[7].teks` dan `caption`), dan `.md` (tabel adegan 8, Caption, Catatan Sutradara baris "Paket berbayar...", tabel R1, daftar klaim baris "$20/bulan": sumbernya jadi pricing.md "Pro ($20/mo)" + halaman Claude Code "Pro is $20 a month"). Jalankan ulang cek-bahasa dan hitung SHA256 baru.

**B3. Syarat render jalur cadangan belum tercatat di task.** Di naskah `.md` sudah jelas: tabel aset baris 1 ("Render cadangan baru boleh setelah owner setuju tertulis di task") dan bagian "Yang diminta ke owner". Tapi `task/T-60-produksi-sosmed-20261204-late30-reels-tayang-13-desember-summerengine.md` belum menyebutnya: "Udah" berhenti di riset 04/12, "Hasil" cuma riset, "Berikutnya" masih menulis "cadangan = rekaman owner atau animasi berlabel ilustrasi" tanpa syarat persetujuan. Standar reels "Cara Sari menerapkan" no. 3 minta aset yang diminta ke owner dan cadangannya ditulis di task.
Perbaikan (tugas Sari, bukan Penulis):
- Tambah di "Udah": naskah v2 + lembar Satpam putaran 1 dan 2 (jalur berkas).
- Ganti baris "Berikutnya" jadi: "Rekaman owner (Sun Temple, MP4 10-15 dtk) diminta di chat, batas Kam 10/12. **Render jalur cadangan (ilustrasi) DITAHAN sampai owner menyetujui tertulis; persetujuan dicatat di 'Udah' dengan tanggal.** Tanpa itu, standar reels butir 2 gak terpenuhi."
- Kalau rekaman masuk: bikin `-v3-final.json` versi rekaman, balik ke Satpam sebelum render (sudah tertulis di `.md`).

### Sedang
Gak ada.

### Ringan (tes baca keras, gak menahan verdict)
**R7.** VO adegan 3 "Di terminal, pakai baris README ini." Pendengar awam nanya "buat apa?". VO dan layar gak bilang gunanya perintah itu. README menulis "Start a game now". Usulan layar (gak ubah VO): baris "Perintah ini butuh Node 22 ke atas" diganti "Kata README, perintah ini buat mulai bikin game. Butuh Node 22 ke atas". Kalau mau ubah VO: "Mau mulai dari terminal? Pakai baris README ini." (+3 kata, jadi 108, masih aman).
**R8.** Layar adegan 4 "Sun Temple = dunia 3D jadi dari Summer, kamu ubah jadi game-mu (menurut docs)". Ada dua "jadi" dengan arti beda, bikin pembaca mikir dua kali. Usulan: "Sun Temple = dunia 3D siap pakai dari Summer, yang kamu ubah jadi game-mu (menurut docs)".
**R9.** VO dan layar adegan 8 "Langganan Claude-mu dibayar terpisah ke Anthropic." Penonton yang cuma pakai aplikasi bisa kira semua orang wajib langganan Claude. Usulan layar: "Kalau lewat Claude Code, langganan Claude-mu dibayar terpisah ke Anthropic". VO boleh tetap, karena adegan 5 sudah membuka jalur Claude Code.
**R10.** Caption "aplikasinya cuma untuk Windows 10 64-bit": docs bilang "Windows 10 or newer". Usulan: "Windows 10 ke atas (64-bit)". Satu lagi: VO "cuma buat", caption "cuma untuk". Gak salah, tapi lebih rapi kalau caption ikut VO ("cuma buat").
**R11.** Catatan Sutradara melarang "panel chat/editor tiruan", tapi adegan 1 cadangan dan tabel aset memakai "kolom chat generik". Biar Sutradara gak bingung, tulis jelas: "tanpa panel chat/editor yang meniru Summer. Kolom chat generik gaya Graph late30 di adegan 1 boleh, tanpa logo/warna/tata letak Summer".

## Cek khusus dari Sari (ya/tidak + bukti)
1. Hook jujur terhadap docs: **ya.** VO "Menurut docs Summer Engine, ketik permintaan ini ke chat, game-nya bisa di-Play." diatribusi ke docs, "bisa" itu kemungkinan, bukan janji. Layar hook menambah "Di docs, contoh ini ada di langkah templat Sun Temple". Judul adegan 4 bersyarat "KALAU LANCAR" sesuai "If everything worked". Gak ada klaim proyek kosong.
2. Biaya adegan 8: **sebagian.** Kuota Summer Agent, paket gratis terbatas, Claude ke Anthropic, top-up $5, tanpa $6, tanpa Basic: ya. "$20/bulan" sebagai harga awal paket berbayar: tidak (B4).
3. Ruang disk: **ya.** Layar "Unduhan aplikasi sekitar 660 MB, ruang kosong sekitar 2 GB" + "Kalau mulai dari templat Sun Temple, perlu tambahan sekitar 3,7 GB". VO "beberapa giga". Caption sama.
4. Node 22+ syarat npx: **ya.** Adegan 3 "Perintah ini butuh Node 22 ke atas" (tepat di bawah perintah npx), adegan 7 "Perintah npx tadi butuh Node 22 ke atas...". Didukung installation.md.
5. Label "dipercepat": **ya.** `.md` "Versi pengganti": "Rekaman tim late30, dipercepat. Prompt dari docs Summer Engine". Caption versi rekaman: "direkam tim late30 di templat Sun Temple lalu dipercepat". Tabel aset: "Rekam utuh, percepat di edit, tandai 'dipercepat'".
6. UI tiruan dibuang: **ya.** Adegan 4 cadangan "**Tanpa** centang 'tes/selesai' dan tanpa tombol Play bergaya UI Summer". Adegan 6 "kartu teks (bukan tombol)". Catatan kecil R11.
7. VO 105 kata, ±43-44 dtk, batas 46: **ya** (wc -w = 105). Tetap ukur dari audio.
8. Payoff tanpa rekaman = ilustrasi, syarat render tercatat: **di naskah ya, di task tidak** (B3).

## Daftar cek umum
1. Pola anti-slop: alat 0 temuan. Gak ada "hal ini", "menariknya", titik koma, "X menyebut bahwa". Kalimat yang bikin "maksudnya?" ada di R7-R9.
2. Klaim bersumber: semua ya, kecuali "mulai $20/bulan" (B4). brand/fakta.md gak relevan (bukan produk fitra-social).
3. Register: "kamu"/"-mu", "gak", "tau", "ngetik"/"ngetes" konsisten di VO dan layar. Gak ada "tidak", "saja/aja", "lu", "nggak", "tahu". Campuran yang ada cuma buat/untuk (R10). Bentuk me- di layar ("mengerjakan", "membatalkan") wajar untuk brief late30 yang rapi.
4. Hook: 12 kata, satu kalimat, judul di frame pertama, langsung ke hasil.
5. Penutup: formula wajib standar reels butir 7, persis. Janji hook dibayar adegan 4 (pola T-19, sama dengan catatan R6 putaran 1).
6. Tabel kebutuhan aset: 7 kolom, adegan 1-9 tercakup, cadangan dan syarat persetujuan owner tertulis.

## Tes baca keras
- "Menurut docs Summer Engine, ketik permintaan ini ke chat, game-nya bisa di-Play." Wajar diucapkan.
- "Summer Engine itu aplikasi bikin game. Repo-nya berisi MCP server, jalur AI ke alat engine." Wajar, dan istilahnya dijelaskan di layar.
- "Di terminal, pakai baris README ini." Kurang jelas gunanya (R7).
- "Di docs, contoh ini diketik di templat Sun Temple, lalu Summer ngetes game-nya sebelum lapor selesai." Wajar.
- "Pakai Claude Code? Pasang plugin-nya, lalu ketik slash summer start." Wajar.
- "Hasilnya tetap perlu kamu cek." Wajar.
- "Aplikasinya cuma buat Windows dan Mac Apple silicon, butuh ruang beberapa giga." Wajar.
- "Agen di aplikasi Summer pakai kuota AI, jatah gratisnya terbatas. Langganan Claude-mu dibayar terpisah ke Anthropic." Wajar, catatan R9.
- Penutup: formula, wajar.

## Langkah berikut
1. Penulis: B4 (layar 8 + caption, tiga berkas), R7-R11 opsional. Jangan ubah VO kecuali mau ambil R7 versi VO.
2. Sari: catat B3 di task T-60, minta rekaman ke owner di chat.
3. Satpam putaran 3: cek baris yang berubah, sinkron, cek-bahasa ulang, SHA256 baru.
