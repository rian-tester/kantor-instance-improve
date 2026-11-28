# Riset T-34: repo "tanpa banyak mikir" + mekanik GTA (late30), 27/11/2026

Dasar: insight owner 27/11. Video-to-game (T-19) = juara; repo GTA (T-29) ±100 views + 2 save dalam 3 jam. Angka akun dari
`sosmed/performa/terbaru.md` (27/11 06.06): late30 reach 1.119, saves 24, shares 7. Angka per postingan belum ada (butuh Repliz Gold),
jadi pola di bawah = dugaan owner, belum terbukti.

Pola yang dicari: repo yang **sekali perintah/prompt, agen yang kerja**, hasil berupa game yang bisa dimainkan, dan ada video demo
asli di YouTube. Sumber dibaca 27/11 lewat README (subagent web-fetch) + pencarian web. Status "terbaca" tertulis tiap baris.

## A. Kandidat repo (urut rekomendasi)

| # | Repo | Apa yang terjadi di layar | Perintah persis (README) | Biaya/syarat | Lisensi | Video asli | Skor "tanpa mikir" |
|---|---|---|---|---|---|---|---|
| 1 | **htdt/godogen** | Deskripsikan game, agen bikin proyek Godot (kode, gambar, 3D), screenshot game jalan, perbaiki bug sendiri | `npx skills add htdt/godogen` lalu jelaskan game di Claude Code | Node.js; API key berbayar opsional (OpenAI/Gemini/Tripo); 3D lokal gratis butuh GPU NVIDIA; angka biaya tidak ditulis | belum terkonfirmasi di README (sumber lain bilang MIT, belum dicek ke LICENSE) | YouTube `youtu.be/eUz19GROIpY` (demo 14 Mar 2026; penulis sebut sudah usang, isinya masih layak sebagai footage) | 5/5, paling dekat dengan video-to-game |
| 2 | **OpenGame** (leigest519/OpenGame, CUHK MMLab; paper arXiv 2604.18394) | Satu prompt, jadi game web (Phaser/three.js), debug otomatis | `npm install && npm run build && npm link`, lalu `opengame -p "Build a Snake clone with WASD controls and a dark theme." --yolo` | Node 20+, API key LLM sendiri (OpenAI-compatible), biaya ikut provider | tidak tertulis di README | Tidak ada YouTube di README; ada halaman demo + 6 game contoh (Squid Game lampu merah, tower defense kucing, dst.): https://yelonhu.github.io/OpenGame-landing-page/#demo | 4/5, install lebih panjang |
| 3 | **PlayableIntelligence/game-creator** (halaman lama OpusGameLabs 404; repo asli belum pasti) | Perintah `/game-creator:make-game` / `viral-game`, QA otomatis, deploy | `npx skills add playableintelligence/game-creator` | agen coding + Chrome; Retro Diffusion berbayar | MIT (halaman repo) | YouTube belum ketemu | 4/5, ada 8 game contoh (flappy-bird, flight-simulator 3D, dst.) |
| 4 | **SummerEngine/summer** | "Install Summer Engine and let's make a game" satu paste | belum dibaca README | belum dicek | belum dicek | belum dicek | belum dinilai |
| 5 | Donchitos/Claude-Code-Game-Studios | Template "studio" 49 agen, 72 skill; bukan sekali jadi | belum dibaca | belum dicek | MIT (listing sekunder) | belum dicek | 2/5, butuh banyak arahan, bukan sasaran |
| 6 | hi-godot/godot-ai (MCP Godot) | Agen kontrol editor Godot; ada demo Reversi 4 menit (laporan sekunder) | belum dibaca | belum dicek | belum dicek | demo di blog, bukan YouTube terverifikasi | belum dinilai |

Catatan jujur:
- Bintang GitHub tidak terbaca di README mana pun. Jangan tulis angka bintang di konten sebelum dilihat langsung.
- Lisensi godogen dan OpenGame belum pasti. Sebelum konten: cek file LICENSE. Dari yang sudah ada, kaplay/phaser/video-to-game dipakai sebelumnya, jadi ini repo baru, bukan ulang.
- Video YouTube TIDAK bisa diunduh dari server (IP diblok, dicoba `alat/media.mjs info`). Footage harus diunduh owner manual ke `masuk/media/`, dan lisensi klip tampil kredit seperti T-19 / T-29.

## B. Kandidat mekanik game → ide yang bisa ditawarkan ke user

Koreksi owner 27/11: mekanik **tidak harus dari GTA**, game apa pun boleh. Bagian ini baru berisi GTA VI (karena GTA yang
terbukti lumayan). Kandidat dari game lain yang sudah punya sumber ada di `hasil/ide-late30-game-menarik.md` (K1 angin Tsushima,
K2 Journey, K5 Thief light gem, K6 007 First Light, dst.; Alien: Isolation, Mark of the Ninja, 007 sudah tayang). Putaran riset
mekanik game lain (dengan footage YouTube asli) belum dikerjakan.

Sumber: Red Bull "GTA 6 gameplay: Key details that you might have missed", Phil Briel, 09/09/2026
(https://www.redbull.com/in-en/gta-6-gameplay-details). Sumber sekunder, belum dicek ke Rockstar Newswire. PC Gamer tidak terbaca.
Yang sudah dipakai T-29 (perbaiki rumah) tidak diulang.

| # | Mekanik | Status sumber | Yang kelihatan di footage | Diubah jadi ide yang bisa dibuat user | Kemungkinan footage |
|---|---|---|---|---|---|
| M1 | **Wanted berbasis saksi**: polisi cuma tahu kalau ada yang lihat, alarm bunyi, atau pelacak mobil curian aktif | artikel menyebut tanpa hedging; detail "6 bintang" ditandai belum resmi | mata NPC lihat, alarm, bintang naik | "Sistem curiga": musuh/penjaga tahu cuma dari saksi, bisa dibungkam atau kabur; cocok stealth, kafe, game kasir | trailer + gameplay Extended Look |
| M2 | **Perampokan toko, uang dikemas satu per satu**, pelaku bisa melawan | klaim artikel, confidence sedang | kasir, animasi tumpuk uang, risiko | Mini-game "risiko per detik": makin lama makin banyak untung tapi alarm naik; dibuat sendiri sebagai loop 3 mekanik | cuplikan robbery |
| M3 | **Bagasi mobil jadi tempat sembunyi/angkut** | klaim artikel | pemain masuk bagasi | Mekanik ruang tersembunyi + risiko ketahuan saat dibuka | cuplikan bagasi |
| M4 | **Fisika mengemudi dibangun ulang, tiap kendaraan beda** (drivetrain, ban, suspensi, kemudi) | pernyataan Rockstar menurut artikel | ban mengangkat debu, bodi miring | "Karakter dari parameter": satu mobil = 4 angka; ide untuk game balap sederhana | cuplikan menyetir di jalan tanah |
| M5 | **Pay 'n' Spray hapus wanted** | klaim artikel | cat ulang mobil | Mekanik "reset": ganti penampilan untuk lepas dari kejaran | cuplikan bengkel |
| M6 | Jason & Lucia, hubungan dan ganti karakter bebas | pernyataan Rockstar: tanpa bonus langsung | UI hati | Sudah kena di T-29 sebagian, jangan ulang | , |

Tidak dipakai (spekulasi di artikel sendiri): aplikasi Waink, tier Criminal Profile di atas "Psycho", ukuran peta, balap arcade.

Rekomendasi: **M1 (wanted berbasis saksi)** lebih dulu: paling mudah dijelaskan dalam satu kalimat, bisa ditiru user di game apa pun, dan
beda dari "perbaiki rumah". Cadangan: M2 (perampokan).

## C. Usulan konten (belum dikerjakan)

1. Reels "tips repo" godogen: hook "Ketik 1 kalimat, jadi game 3D yang bisa dimainkan" + footage YouTube (owner unduh) + ketikan `npx skills add htdt/godogen` di layar + hasil game. Standar `brand/standar-reels.md`.
2. Reels OpenGame: hook "1 perintah, game Snake jadi sendiri" + rekaman perintah dan hasil di halaman demo (6 game contoh, bisa dipakai lisensi cek dulu).
3. Reels mekanik GTA M1: hook "GTA 6 ternyata cuma ngejar kamu kalau ada yang lihat" + footage + versi ide yang bisa dibuat.
4. Rasio owner 1:4 (mekanik : repo): dari 3 konten di atas, repo = 2, mekanik = 1. Perlu 2 repo tambahan lagi supaya pas.

## D. Yang belum bisa dilakukan / butuh owner
- Unduh footage YouTube (godogen demo `eUz19GROIpY`, cuplikan GTA VI M1) manual. Server diblok YouTube.
- Cek LICENSE godogen, OpenGame, game-creator (Sari bisa baca halaman GitHub).
- Cari repo ke-4..6 lagi (SummerEngine, godot-ai belum dibaca README-nya).

## E. Putaran 2 (27/11, koreksi owner): mekanik game APA PUN, format = footage asli + ide untuk user

Prioritas owner: (1) format konten, (2) mekanik menarik dan unik, (3) tampilan footage asli, (4) ide yang bisa disarankan ke user.
Sumber putaran ini = hasil pencarian web (judul/ringkasan), BELUM dibuka satu per satu. Klaim di kolom "apa itu" wajib dicek ke sumber
asli sebelum naskah. Video YouTube tidak bisa diunduh server, owner yang unduh.

### Format konten yang diusulkan (satu reels ±40 dtk, ikut brand/standar-reels.md)
1. Hook (≤1 dtk): kalimat kejutan, mis. "Game ini diam-diam bantu kamu menang, dan kamu gak sadar."
2. Footage asli 5-8 dtk (cuplikan game, kredit sumber tampil): momen mekanik itu terjadi.
3. "Kenapa begitu": 1 kalimat + diagram bergerak sederhana (Remotion) dari aturan mekanik.
4. "Versi kamu": ide yang bisa dipakai user di game buatannya (1-2 baris + contoh angka/prompt ke agen AI).
5. Penutup follow/repost.
Ini juga menyambung ke seri repo: "ini mekaniknya, ini repo yang bisa langsung bikinin."

### Kandidat (belum dicek ke sumber asli)
| # | Mekanik | Game | Apa itu (menurut hasil pencarian) | Ide untuk user | Footage/video | Catatan |
|---|---|---|---|---|---|---|
| N1 | **Coyote time** | Celeste dan banyak platformer | Pemain masih bisa loncat sebentar setelah lewat tepi; Celeste ±5 frame (Gamerant, Blizzard Watch) | Tambah 5 frame toleransi di script lompat; "game terasa adil tanpa pemain sadar" | rekaman Celeste/video GMTK | paling gampang ditiru, aman pakai agen AI |
| N2 | **Kesulitan tersembunyi** | Resident Evil 4 | Game menyesuaikan kesulitan tanpa memberi tahu pemain (episode GMTK "What Capcom Didn't Tell You About RE4") | Hitung skor performa, ubah jumlah/dmg musuh otomatis | episode GMTK / cuplikan RE4 | cek detail angka di sumber asli |
| N3 | **Nemesis system** | Shadow of Mordor/War | Musuh bernama yang ingat pertemuan dengan pemain dan bisa balas dendam (GDC 2018 Chris Hoge, "Helping Players Hate (or Love) Their Nemesis") | Daftar musuh dengan 3 sifat + memori pertemuan terakhir | GDC YouTube/cuplikan gameplay | unik dan jarang ditiru (PC Gamer); mekaniknya agak besar, tampilkan versi mini |
| N4 | **Rubber-banding** | Mario Kart | Item dan peluang membantu pemain yang tertinggal | Skala item berdasarkan jarak ke posisi 1 | cuplikan balapan | cek sumber resmi |
| N5 | **Dual purpose design** | Downwell | Satu mekanik (tembak ke bawah) sekaligus gerak dan senjata (GMTK) | Satu tombol dua fungsi | episode GMTK | cek isi episode |

Rekomendasi urutan: N1 (paling jelas dilihat dan ditiru), lalu N2 (rasa "rahasia"), lalu N3 (paling unik).
Sudah punya sumber kuat dari riset lama (hasil/ide-late30-game-menarik.md): angin Tsushima, light gem Thief, 007 ketahuan bukan akhir.
