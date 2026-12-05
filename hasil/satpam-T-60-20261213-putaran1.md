# Satpam naskah T-60 (late30_studio, reels SummerEngine/summer, tayang Min 13/12/2026), putaran 1

Tanggal cek: 04/12/2026. Pemeriksa: Satpam (naskah saja, desain/video tidak dinilai).

## Verdict: BELUM LOLOS

Alasan singkat: (1) alat cek bahasa belum lulus: input JSON ditolak, dan setelah teksnya dibungkus ke skema yang diminta alat, hasilnya exit 1 (1 temuan); (2) bagian biaya tidak mencakup jalur yang dipakai hook dan payoff (aplikasi Summer + Summer Agent); (3) tanpa rekaman owner, payoff hanya ilustrasi, jadi syarat 2 standar reels belum terpenuhi.

## Berkas yang dicek (SHA256)
- hasil/naskah-T-60-20261213.json: 2cd69285c211386e8edee15f3aa7ac63bb1d49e6a40f213d1e69ad9cfb29f5e9
- hasil/naskah-T-60-20261213.md: cd58a441f1db03ec368ddee4b9732d1f77aa2e50813cd778c84fb4c2b56340a8
- hasil/naskah-T-60-20261213-vo.txt: 13426c4abc58eb562f0ca115c6bbe0bb84c158d0f0c76c0c7f8cdd8803e42ec5

## Hasil alat
- `python3 alat/cek-bahasa.py hasil/naskah-T-60-20261213-vo.txt`: 0 temuan (cuma VO, belum termasuk teks layar dan caption).
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-60-20261213.json`: exit 2, "brand, caption dan slide final wajib valid". Penyebab: alat butuh `brand` (string), `caption` (string) dan `slide` (list objek `{teks: [..], sumber: ".."}`). JSON T-60 adalah JSON render (`naskah`, `caption` berupa list waktu, `layar`). T-44 v5 punya skema sama dan juga ditolak alat (exit 2), jadi ini bukan kesalahan khusus T-60.
- Pembanding: `--naskah hasil/naskah-T-61-20261214.json` diterima alat (skema benar) tapi hasilnya exit 1 (4 kalimat ≤3 kata).
- Uji Satpam: teks VO + layar + caption T-60 dibungkus persis (tanpa diubah) ke skema alat di `/tmp/claude-1001/-home-kantor-kantor/dcf5c7c4-fb02-50d5-9bdb-ad857ae22774/scratchpad/cek-T-60.json`. Hasil: **exit 1, 1 temuan**: aturan 1, "14 kalimat ≤3 kata": SUMMER ENGINE / TERMINAL / Perlu Node 22+ / MUNCUL DI EDITOR / CLAUDE CODE (juga VERSI KAMU, SYARATNYA, BIAYANYA, SIMPAN BUAT NANTI, Hasilmu bisa beda, Linux: tanpa aplikasi, Repo: MIT., /summer:start, Simpan buat nanti.).

## Verifikasi sumber (dibuka ulang Satpam lewat WebFetch, 04/12/2026)
| Klaim | Sumber dibuka | Cocok? | Kutipan |
|---|---|---|---|
| `npx -y summer-engine@latest dev`, Node 22+ | README raw | ya | "Start a game now (Node 22+): `npx -y summer-engine@latest dev`." (README juga masih memuat "Summer needs Node.js 20+" di playbook agen; package.json dan docs install menang, sesuai riset) |
| `/plugin install summer --marketplace summerengine/summer`, lalu `/summer:start`, di Claude Code | README raw | ya, persis | "In Claude Code, type:" ... "Then type `/summer:start`." |
| ±660 MB | README raw | ya, tapi itu ukuran **unduhan** | "about 660 MB download (engine + bundled Git/runtime tools)" |
| Windows 10+ 64-bit, Mac Apple silicon macOS 11+, Linux tanpa aplikasi | docs installation.md | ya | "Windows 10 or newer, 64-bit" / "Apple silicon (2020 or newer), macOS 11 or newer" / "No app." Ruang simpan: "About 2 GB for Summer, plus 3.7 GB if you start with the Sun Temple" |
| Repo MIT, engine tertutup | README raw | ya | "MIT for everything in this repo" / "Summer Engine itself is proprietary." / "free to download, closed source for now" |
| Repo berisi CLI, MCP server | halaman Claude Code situs | ya | "The Summer CLI, MCP server, skills and plugin manifests are MIT open source." |
| Dibangun di atas Godot | docs index | ya | "Summer is built on core Godot and follows upstream" |
| Claude dibayar sendiri; aset butuh plan berbayar/top-up; Pro $20; top-up mulai $5 | halaman Claude Code situs | ya | "You pay Anthropic for Claude as usual." / "Generating assets needs a paid plan or a top-up" / "Pro is $20 a month and includes $20 of usage" / "top-ups start at $5" |
| Pro $20/bulan | pricing | ya | Pro "$20/mo." (pricing tidak menampilkan top-up; $5 hanya dari halaman Claude Code) |
| Prompt desert ruin | docs quickstart | ya, persis | "Make a third-person adventure in a desert ruin. I collect five glowing relics while stone guardians patrol. Show how many relics I have, and play a sound when I pick one up." |
| Game muncul di editor, Play, Fix it | docs quickstart | ya, **bersyarat** | "If everything worked, you see: the game in the editor next to the chat, and a result with **Play** and **Fix it**." |
| Summer ngetes sebelum lapor selesai | docs quickstart | ya | "Summer plays the game and looks at it before it says it is done." |
| Undo this turn | docs quickstart | ya | "open the **Changes** tab and click **Undo this turn**" |
| Jalur contoh = aplikasi Summer + agen Summer, bukan Claude Code | docs quickstart | ya | Claude Code hanya disebut sebagai alternatif: "Prefer Claude Code, Codex or Cursor? Follow [Quickstart: your coding agent]" |

Larangan yang dicek dan TIDAK ditemukan di VO, layar, caption: "open source" untuk engine, kredit $6, rilis 4.9.2, jumlah bintang/fork, durasi bikin game, game galeri, jumlah alat (37/80+), Linux/Mac Intel, claude.ai browser. Semua hasil game diatribusi "di docs"/"menurut docs": ya (VO 1, VO 4, layar 4 dan 6).

Hook (cek 2): koreksi Penulis benar. Prompt docs = 3 kalimat, jadi "satu permintaan" lebih jujur dari "satu kalimat", dan jalurnya aplikasi Summer, bukan Claude Code. Sisa masalah ada di temuan S1.

Perintah di layar (cek 3): `npx -y summer-engine@latest dev`, `/plugin install summer --marketplace summerengine/summer`, `/summer:start` persis sama dengan README. Lolos.

Durasi (cek 5): VO 110 kata (Satpam hitung ulang: 12+16+10+13+13+5+20+8+13 = 110). Belum bisa diukur dari audio. Semua perbaikan di bawah wajib tetap ≤110 kata; usulan potongan ada di tiap temuan.

Tabel Kebutuhan aset (cek 6): lengkap, 7 kolom sesuai standar, tiap adegan 1-9 tercakup, siapa/status/cadangan terisi, permintaan ke owner jelas (MP4 10-15 dtk, batas Kam 10/12). Lolos, dengan catatan S4 dan S5.

## Temuan

### Berat
**B1. Cek bahasa belum lulus (exit 2 lalu exit 1).** Lokasi: hasil/naskah-T-60-20261213.json (skema) dan teks layar adegan 2-9.
Perbaikan persis:
1. Jangan ubah JSON render. Tambah berkas cek terpisah `hasil/naskah-T-60-20261213-final.json` dengan skema alat: `{"brand": "late30_studio", "caption": "<caption posting utuh, satu string>", "slide": [{"teks": ["<kalimat VO adegan n>", "<baris layar ...>"], "sumber": "<baris label sumber adegan n>"}, ... 9 objek]}`. Contoh yang sudah jalan di alat: `/tmp/claude-1001/-home-kantor-kantor/dcf5c7c4-fb02-50d5-9bdb-ad857ae22774/scratchpad/cek-T-60.json` (isi teks persis naskah sekarang). Teks di berkas cek harus sama persis dengan JSON render, dan di-SHA256 bersama.
2. Kurangi baris layar ≤3 kata sampai di bawah 3. Usulan (judul digabung ke baris berikutnya, gak nambah fakta):
   - "SUMMER ENGINE" + baris 2 → "SUMMER ENGINE: aplikasi bikin game, dibangun di atas Godot (menurut docs)"
   - "TERMINAL" + baris 2 → "TERMINAL: kolom tempat mengetik perintah ke komputer"
   - "Perlu Node 22+" → "Perintah ini butuh Node 22 ke atas"
   - "MUNCUL DI EDITOR" → "GAME-NYA MUNCUL DI EDITOR"
   - "CLAUDE CODE" + baris 2 → "CLAUDE CODE: plugin = tambahan kemampuan untuk Claude Code"
   - "/summer:start" → "Lalu ketik /summer:start" (perintahnya tetap persis)
   - "VERSI KAMU" + "Hasilmu bisa beda" → "VERSI KAMU: hasilmu bisa beda dari contoh docs"
   - "SYARATNYA" → "SYARAT SEBELUM MULAI"; "Linux: tanpa aplikasi" → "Linux belum punya aplikasinya"
   - "BIAYANYA" → "YANG PERLU DIBAYAR"; "Repo: MIT. Engine: gratis diunduh, kode tertutup" → "Repo-nya MIT, engine-nya gratis diunduh tapi kode tertutup"
   - "SIMPAN BUAT NANTI" (layar) dan "Simpan buat nanti." (VO) dikunci formula; setelah perubahan di atas tinggal ≤2 kalimat pendek, di bawah ambang alat.
   Jalankan ulang `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-60-20261213-final.json` sampai 0 temuan.

**B2. Biaya gak mencakup jalur yang dipamerkan hook dan payoff.** Lokasi: VO dan layar adegan 8, caption baris 3.
Hook dan adegan 4 memakai aplikasi Summer + agen Summer (jalur docs quickstart). Adegan 8 cuma menjelaskan biaya jalur Claude Code ("Claude-nya bayar sendiri, bikin aset pakai kredit berbayar"). Halaman Claude Code situs menulis "Hosted AI, asset generation and cloud features are paid Summer services.", dan docs quickstart minta login akun ("Sign in or create a free account") tanpa menyebut kredit. Apakah agen Summer di aplikasi memakai kredit **belum terverifikasi** (riset gak menjawab). Penonton yang ikut jalur hook bisa mengira biayanya cuma Claude.
Perbaikan: Penggali cek dulu di docs/pricing apakah agen bawaan aplikasi (Summer Agent) memakai kredit/hosted AI. Kalau terbukti: tambah satu baris layar adegan 8 "Agen bawaan aplikasi (contoh docs) juga layanan berbayar Summer" + sumbernya. Kalau belum terbukti: baris layar "Agen bawaan aplikasi: biayanya cek di summerengine.com/pricing". Jangan menyebut $6. Kata VO tetap ≤110.

**B3. Tanpa rekaman owner, payoff cuma ilustrasi (standar reels syarat 2).** Lokasi: adegan 1 dan 4, jalur cadangan.
Naskah sudah jujur mencatat ini. Status Satpam: jalur cadangan BELUM LOLOS sampai owner menyetujui secara tertulis di task (bukan disimpulkan Sari). Label "Ilustrasi, bukan rekaman Summer Engine" sendiri sudah cukup jujur kalau terbaca di HP di tiap frame game ilustrasi, tapi label gak bisa menggantikan bukti gerak nyata yang diminta standar. Perbaikan: minta rekaman ke owner (sudah tertulis), atau catat persetujuan owner atas cadangan di task sebelum render.

### Sedang
**S1. Hook lebih pasti daripada docs.** Lokasi: VO dan layar adegan 1 ("satu permintaan ini jadi game yang bisa di-Play").
Docs: hasil muncul "If everything worked", dan halaman itu punya dua titik mulai: "Start with the Sun Temple (recommended)", yaitu "a finished 3D world" yang di-remix, atau "Start empty" ("describe your game and Summer builds it from nothing"). Docs gak menyebut contoh desert ruin dipakai di titik mulai yang mana. Kalau dari Sun Temple, game-nya bukan dari satu permintaan saja.
Perbaikan: (a) rekaman owner wajib pakai "Start empty", dan dicatat di task; (b) baris kecil layar adegan 4 ditambah "Docs: bisa mulai dari proyek kosong atau templat Sun Temple" atau ganti baris "Contoh docs memakai aplikasi Summer dan Summer Agent" jadi "Contoh docs di aplikasi Summer, mulai dari proyek kosong atau templat". VO hook boleh tetap karena sudah "Di docs".

**S2. "Aplikasinya sekitar enam ratus enam puluh mega" (VO 7, layar "Aplikasi sekitar 660 MB", caption baris 3).** README bilang 660 MB itu ukuran **unduhan**. Docs install: "About 2 GB for Summer". Penonton bisa mengira cukup ruang 660 MB.
Perbaikan VO: "Unduhan aplikasinya sekitar enam ratus enam puluh mega, cuma Windows dan Mac Apple silicon." (+1 kata, imbangi dengan potongan adegan 3 yang sudah disiapkan di Catatan Sutradara). Layar: "Unduhan aplikasi sekitar 660 MB, butuh ruang sekitar 2 GB" (label sumber docs install sudah ada). Caption: "unduhan aplikasinya sekitar 660 MB".

**S3. Subjek kalimat biaya salah/kabur.** Lokasi: VO 8 "Claude-nya bayar sendiri, bikin aset pakai kredit berbayar." dan caption baris 3 "Claude bayar sendiri, bikin aset pakai kredit berbayar".
Tes baca keras: "Claude bayar sendiri" terdengar seperti Claude yang membayar (aturan 1, siapa melakukan apa). Perbaikan VO: "Langganan Claude kamu bayar sendiri, dan bikin aset butuh kredit Summer berbayar." (11 kata, +3, ambil dari potongan adegan 3). Caption: "Langganan Claude kamu bayar sendiri ke Anthropic, dan bikin aset butuh kredit Summer berbayar".

**S4. Rekaman owner yang dipadatkan bisa menyiratkan "jadi seketika".** Lokasi: adegan 1 (3,5 dtk) dan 4 versi rekaman. Docs: "The first build can take a few minutes". Naskah melarang klaim durasi, tapi rekaman 10-15 dtk dari proses beberapa menit memberi kesan cepat.
Perbaikan: label versi rekaman jadi "Rekaman: tim late30, dipercepat. Prompt dari docs Summer Engine". Tambah di tabel aset baris 1: "rekam utuh, potong/percepat di edit, tandai 'dipercepat'". Kalau hasil rekaman beda dari contoh docs (gagal, minta kredit, Sun Temple), naskah dan caption balik ke Satpam sebelum render.

**S5. Cadangan meniru UI Summer, bertentangan dengan Catatan Sutradara.** Lokasi: adegan 4 cadangan ("centang 'tes' berjalan lalu 'selesai'; tombol Play ditekan") dan adegan 6 ("dua tombol Fix it dan Undo this turn"). Catatan Sutradara melarang "UI tiruan Summer".
Perbaikan: di adegan 6, Fix it dan Undo this turn tampil sebagai chip teks berlabel "(menurut docs)", bukan tombol editor. Di adegan 4 cadangan, buang "centang tes lalu selesai" bergaya UI, atau tampilkan sebagai kutipan teks docs.

### Ringan
**R1.** Layar adegan 8 "Paket mulai $20/bulan, top-up mulai $5": pricing juga punya paket Free. Ganti "Paket berbayar mulai $20/bulan, top-up mulai $5". Lembar sumber: $5 dari halaman Claude Code situs, bukan pricing (pricing gak menampilkan top-up).
**R2.** Register campur VO vs layar: VO "ngetik", "ngetes"; layar "mengetik", "mengetesnya". Pilih satu per kata. Usulan: layar ikut VO ("ngetik", "ngetes") atau VO ikut layar. Gak ada campuran gak/tidak atau kamu/lu.
**R3.** VO 7 "Butuh Node dua puluh dua ke atas." berlaku untuk perintah npx/CLI, bukan aplikasi. Usulan: "Perintah tadi butuh Node dua puluh dua ke atas." (+2 kata, cuma kalau anggaran kata cukup; kalau gak, cukup layar "Perintah ini butuh Node 22 ke atas" dari B1).
**R4.** Docs quickstart minta login akun ("Sign in or create a free account"). Opsional: baris layar adegan 7 "Perlu akun Summer (gratis)".
**R5.** VO 2 "Repo-nya berisi MCP" lebih tepat "berisi MCP server" (README/situs menyebut "MCP server"). Opsional, +1 kata.
**R6.** Penutup "Simpan buat nanti. Follow atau repost..." dikunci standar reels, jadi diterima. Catatan saja: penutup gak membayar janji hook, janji hook dibayar adegan 4. Ini sesuai pola T-19.

## Cek per nomor (ya/tidak + bukti)
1. Pola anti-slop: tidak ada klise pembuka/terjemahan di VO. Ya ada masalah kalimat: S3 (subjek), B1 (kalimat telegram di layar).
2. Klaim ada sumbernya: ya untuk semua klaim (lihat tabel verifikasi). Kurang: biaya jalur hook (B2), ukuran 660 MB disalahartikan (S2). brand/fakta.md gak relevan (gak ada harga/promo fitra-social).
3. Gaya bahasa brief late30 ("rapi, sedikit English"; "kamu"/"gak"): ya, campur ringan di R2.
4. Hook: 12 kata (reels, bukan carousel 8 kata), judul di frame pertama, langsung ke hasil. Jujur dengan catatan S1.
5. Penutup: formula wajib standar reels, ya (R6).
6. Tabel Kebutuhan aset: lengkap, ya.
7. Caption dan kredit: kredit repo, docs, logo, tangkapan halaman ada. Caption perlu S2, S3, R1. Label ilustrasi di caption jujur. Versi rekaman caption perlu "dipercepat" (S4).

## Tes baca keras (kalimat yang bikin "maksudnya?")
- "Claude-nya bayar sendiri, bikin aset pakai kredit berbayar." → "Langganan Claude kamu bayar sendiri, dan bikin aset butuh kredit Summer berbayar."
- "Aplikasinya sekitar enam ratus enam puluh mega" → "Unduhan aplikasinya sekitar enam ratus enam puluh mega"
- "Mulainya di terminal, tempat ngetik perintah, pakai baris README ini." → terbaca wajar, tapi "README" baru dijelaskan di layar. Boleh, atau pakai potongan cadangan "Di terminal, pakai baris README ini." untuk hemat kata.
- Kalimat lain terdengar seperti orang ngomong.

## Langkah berikut
Balik ke Penulis: B1, B2 (setelah Penggali cek biaya Summer Agent), S1-S5, R1-R3. Putaran 2: Satpam cek ulang VO, layar, caption, berkas cek `-final.json` + SHA256 baru, dan hasil alat 0 temuan. Kalau rekaman owner masuk, label dan caption versi rekaman ikut dicek ulang.
