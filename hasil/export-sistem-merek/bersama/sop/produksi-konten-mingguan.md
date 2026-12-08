# SOP: Produksi konten mingguan (autoaja & late30)

Dipindah dari aturan di `task/T-08-produksi-harian-sosmed.md` (owner 21/11: konten sekarang mingguan, bukan harian).
Dibaca Sari tiap owner minta bikin konten (mis. "bikin konten minggu ini", `lanjut T-xx` produksi). Satu konten = satu task
baru bertanggal (CLAUDE.md: kerjaan berulang = 1 task per eksekusi).

## Jadwal & format
- Jumlah konten per minggu, akun, dan hari tayang: **ikut permintaan owner** tiap minggu. Jangan mengarang jadwal sendiri.
- Skema format (owner 20/11): akun gantian, format gantian per akun (carousel / reels). **Berubah 28/11: konten autoaja
  SELALU reels** (eksperimen baru). **late30 juga fokus REELS ke depan (owner 28/11, carousel ditinggal dulu)**, lihat
  butir "late30 fokus REELS" di bawah. Kalender terakhir:
  `hasil/rencana-konten-20261128-sampai-20261206.md`. Jadwal diisi minimal sampai Minggu depan (owner 28/11): jangan biarkan
  slot kosong dalam 7 hari ke depan; kalau ada kosong, bikin task `antre` dan tambah baris di kalender.
- **Format standar reels autoaja (owner 28/11, benchmark T-34 CT):** tokoh/budaya dagang + payoff bergerak yang dikerjakan di
  layar (kalkulator diketik per tombol, buku catatan terisi, checklist dicentang, kartu kutipan diketik per kata) + foto tokoh
  berlisensi bebas dengan art duotone/halftone di adegan hook (satu adegan saja, kredit tampil, tanpa distorsi/dimiringkan,
  tidak sebingkai dengan wordmark). Foto lewat `node alat/ambil-gambar.mjs cari|ambil` (URL gambar asli, lisensi dicek;
  CC BY-SA berarti turunan ikut SA), disalin ke `video/public/<task>/`. Rekaman layar media pihak ketiga tidak dipakai tanpa izin
  owner (ganti kartu kutipan buatan sendiri). Label SIMULASI di semua angka rekaan.
- **late30 fokus REELS (owner 28/11):** semua slot late30 = reels, dua jenis saja: (1) **repo** (skill/agen yang "kerjain game
  tanpa banyak mikir", footage demo asli) dan (2) **mekanik** game apa pun (bukan cuma GTA): footage asli + "kenapa begitu" +
  ide yang bisa ditiru user. Kerangka: hook konkret → footage asli → hal yang dikerjakan di layar → "versi kamu" → syarat jujur
  → ajakan follow/repost (benchmark T-19, T-29, T-36). Sari menyebut video apa yang dibutuhkan; owner mencari/mengunduh
  (YouTube diblok di server, unduh lewat vidssave, kirim dengan nama kanal untuk kredit) atau Sari unduh sendiri dari sumber
  non-YouTube. Slot late30 digarap sesi `jadi sari` late30; sesi autoaja tidak menyentuhnya.
- **Voice over native Indonesia (owner 28/11, berlaku untuk produksi BERIKUTNYA, bukan mengulang T-36/T-37):** usahakan
  pembicara yang terdengar native Indonesia. Jangan lagi ElevenLabs v3 "Rachel" (suara bawaan berbahasa Inggris, aksen
  asing). Pilihan di fal: `fal-ai/gemini-3.1-flash-tts` (language_code Indonesian (Indonesia), suara multibahasa, wajib
  `--gaya "Ucapkan dengan gaya …"`) atau `fal-ai/minimax/speech-2.8-hd` (language_boost Indonesian; cek voice_id yang
  mendukung Indonesia lewat `node alat/fal.mjs model`). Bandingkan sampel pendek dengan teks naskah yang sama, cek lewat
  transkrip dan `cek-suara`; aksen tidak bisa kudengar sendiri, jadi owner yang menilai dan pilihan suaranya dicatat di task.
  **Keputusan owner 28/11: Gemini 3.1 Flash TTS dipilih ("looking good")** sebagai suara VO standar berikutnya
  (`node alat/fal.mjs suara --model fal-ai/gemini-3.1-flash-tts --berkas <ucap.txt> --suara Kore --gaya "Ucapkan dengan gaya …"`,
  harga US$0,05 per 1.000 karakter, cek harga dan batas harian dulu). Suara bawaan Kore; suara lain di `alat/fal-model.json`.
  Alur olah tetap: transkrip → `suara-olah.mjs` → transkrip ulang → `cek-suara`.
- **Tag akun resmi tokoh (owner 28/11):** tiap konten autoaja yang membahas orang terkenal (mis. Chairul Tanjung, Martha Tilaar)
  men-tag akun resminya. Riset dulu apakah akun itu ada dan resmi (handle persis, bukti, aktif, bukan akun fans/parodi), simpan
  di `hasil/riset-akun-resmi-<tokoh>-*.md`. Tulis `@handle` di caption rencana posting. Tidak ketemu atau ragu = jangan tag, tulis
  catatan di rencana dan tanyakan owner. Tokoh yang sudah wafat: pertimbangkan akun yayasan/perusahaan, dan konfirmasi ke owner.
  Jangan ngarang handle.
- **Alur teknis reels (terbukti T-34):** Penulis (naskah + tabel aset) → cek-bahasa → Satpam (loop maks 3) → VO fal (cek harga dan
  batas, transkrip) → Sutradara tulis komposisi (tanpa Bash) → Sari daftarkan di `video/src/index.tsx`, render `--latar`, buka
  frame hero → `cek-hasil.mjs` → Pemeriksa video → rencana posting ke Konten. VO dulu ukur durasi (target ≤45 dtk; 110 kata ≈ 47-49 dtk).
- Usulan jam tayang 19.00–21.45 WIB. Tanpa data performa per jam, jangan mengarang alasan dari angka.
- Cadangan yang sudah jadi: T-23 (carousel cuci helm, autoaja) dipakai untuk slot carousel autoaja berikutnya.

## Topik (Sari pilih sendiri, owner menilai hasil akhirnya di Konten)
- **autoaja:** engagement, bukan jualan (tanpa harga/produk). Tips UMKM unik (sumber pembiayaan, ide usaha), program
  pemerintah (wajib bersumber), tips social media management, tips prompt. Jangan ulang topik 5 postingan terakhir.
  Ide usaha/niche ikut `brand/standar-ide-usaha.md`.
- **Arah reels autoaja (owner 22/11):** reels kalkulator KUR (T-25) hari pertama: 83 view, 0 like, 0 komen, +1 follow. Tips
  yang terbukti berguna tetap menghasilkan follower walau tanpa reaksi, jadi bikin lebih banyak yang sejenis. Dua jalur:
  (1) kebiasaan, budaya, dan tips dagang dari budaya yang termasyhur sebagai pedagang, bukan cuma Tionghoa (owner 22/11: Tionghoa/Hokkien, Gujarati/Marwari India, Arab/Hadrami, Yahudi, Fenisia, Venesia/Genoa, Minang/Bugis/Jawa pesisir, Jepang Ōmi/Osaka, Armenia, Sogdia/jalur sutra, dst.; riset besar dulu, pilih yang paling kuat sumbernya); (2) tips populer tokoh bisnis
  besar (mis. Warren Buffett, Jack Ma) yang dijahit khusus untuk UMKM Indonesia. Tetap bukan jualan, ada payoff yang bisa
  dipakai hari itu. Wajib bersumber (kutipan tokoh dicek ke sumber asli; budaya dagang jangan generalisasi ke satu etnis,
  tulis sebagai kebiasaan/pepatah yang tercatat). Jangan ngarang kutipan.
- **late30:** rasio 1 konten mekanik game : 4+ konten "tips repo" (owner 17/11). Hook gaya kejutan, bukan proses teknis
  kering. Cadangan ide: `BANK-IDE.md`.
- **Tips repo:** bahas repo GitHub populer untuk orang umum (baca README, buka terminal, `cd` + `npm install` sesuai README,
  ringkasan "sekarang kamu bisa ..."). Isi dari README asli, jangan mengarang langkah. Penutup = ajakan follow/repost
  ("Follow atau repost postingan ini biar yang lain tau juga!"), bukan prompt pesan.

## Aturan produksi
- **JANGAN PERNAH pakai fal untuk bikin video (gambar bergerak)** (owner 17/11). Video pakai Remotion: aset sendiri, GIF dari
  repo/owner, atau video yang di-download dengan lisensi/atribusi jelas. Suara (VO) lewat fal boleh, cek harga dan batas
  belanja dulu.
- **Reels** (late30 & autoaja) ikut `brand/standar-reels.md`. Naskah wajib melampirkan tabel "Kebutuhan aset" (video/GIF/
  rekaman, sumber, lisensi, siapa yang nyediain, cadangan) sebelum Satpam.
- Alur tiap konten: skill carousel (Penulis → cek bahasa → Satpam → Desainer → Kritikus). Pakai sistem desain yang sudah
  disetujui tiap akun. Aset autoaja di `masuk/autoaja-aset/`; late30 di `brand/late30-logo.md`,
  `brand/sistem-desain-late30.md`, `brand/selera-late30.md`. Jangan campur aset dua akun.
- Kritikus maks 3 putaran. Belum lolos setelah itu: serahkan versi terbaik + catatan Kritikus, jangan berputar terus.
- Fakta wajib bersumber (kecuali saran praktis tanpa klaim data, sudah disetujui owner). Tanpa harga/promo di luar
  `brand/fakta.md`.
- **Jangan berhenti nunggu owner di tengah produksi.** Ketemu pilihan atau keraguan: pilih rekomendasimu, lanjut, catat
  pilihannya di "Udah", tanyakan di akhir lewat Konten.

## Formula konten (owner 29/11, dari T-46)
Dasar: angka Repliz per postingan, `hasil/analisis-formula-konten-20261129.md`. Sampel kecil, jadi ini usulan yang diuji
terus, bukan kepastian.
- **Reels, bukan carousel.** Reels 108–1.131 views, carousel 1–21 (tayang 8–28/11, dua akun).
- **Hook 3 detik = hasil konkret + alatnya** ("satu video jadi game browser"), bukan nama topik.
- **Isi: ada yang dikerjakan atau dihitung di layar**, bisa ditiru penonton hari itu juga. Aturan/regulasi cuma kalau ada
  hitungan sederhananya.
- **Penutup: tambah ajakan simpan** ("simpan buat nanti") di samping follow/repost. Ini dugaan, bandingkan angka simpan.
- **Evaluasi:** 2–3 hari setelah tiap reels tayang, jalankan `node alat/repliz.mjs performa`, catat views/simpan/share di
  tabel `hasil/analisis-formula-konten-20261129.md`. Benchmark: late30 1.131 views (video-to-game), autoaja 275 (markup vs
  margin).

## Rencana posting & penutupan task
- Tulis rencana lewat skill posting-repliz dengan `"task": "<kode task konten itu>"`. Owner setujui di halaman Konten.
- **Setuju di Konten = beres:** task langsung `beres` begitu rencana Terjadwal/Tayang (`repliz.mjs rencana`), pertanyaan
  sampingan jadi catatan di "Berikutnya". Revisi/batal dari owner bukan beres.

## Uji jangkauan (dari T-16, berlaku sampai 29/11)
Ubah SATU hal di cover/format di SATU akun (usul: autoaja, cover pakai pertanyaan/angka besar sebagai hook), akun lain
sebagai pembanding. Catat tanggal postingan yang kena uji di task konten. 29/11 bandingkan reach/followers vs baseline ±8%
(`hasil/analisis-konten-20261115.md`).
