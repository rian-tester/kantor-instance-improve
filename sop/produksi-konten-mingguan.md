# SOP: Produksi konten mingguan (autoaja & late30)

Dipindah dari aturan di `task/T-08-produksi-harian-sosmed.md` (owner 21/11: konten sekarang mingguan, bukan harian).
Dibaca Sari tiap owner minta bikin konten (mis. "bikin konten minggu ini", `lanjut T-xx` produksi). Satu konten = satu task
baru bertanggal (CLAUDE.md: kerjaan berulang = 1 task per eksekusi).

## Jadwal & format
- Jumlah konten per minggu, akun, dan hari tayang: **ikut permintaan owner** tiap minggu. Jangan mengarang jadwal sendiri.
- Skema format (owner 20/11): akun gantian, format gantian per akun (carousel / reels). Kalender terakhir:
  `hasil/rencana-konten-20261120-sampai-20261127.md`.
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

## Rencana posting & penutupan task
- Tulis rencana lewat skill posting-repliz dengan `"task": "<kode task konten itu>"`. Owner setujui di halaman Konten.
- **Setuju di Konten = beres:** task langsung `beres` begitu rencana Terjadwal/Tayang (`repliz.mjs rencana`), pertanyaan
  sampingan jadi catatan di "Berikutnya". Revisi/batal dari owner bukan beres.

## Uji jangkauan (dari T-16, berlaku sampai 29/11)
Ubah SATU hal di cover/format di SATU akun (usul: autoaja, cover pakai pertanyaan/angka besar sebagai hook), akun lain
sebagai pembanding. Catat tanggal postingan yang kena uji di task konten. 29/11 bandingkan reach/followers vs baseline ±8%
(`hasil/analisis-konten-20261115.md`).
