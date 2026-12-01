# Desain T-54 16/12/2026 autoaja (4 gambar mandiri)

Desainer, 01/12/2026. Cakupan: DIAM (tanpa gerak, tidak mengaku lolos aspek gerak). Tanpa skor sendiri, tidak posting.

- Naskah beku: hasil/naskah-T-54-20261216-autoaja-final.json, SHA256 89d0eb241b60c0592c6da618b3e93064eaedd27d9a1510ae5321d1be6f6cb97f (dicek `sha256sum`, cocok)
- HTML: carousel/karya/T-54-20261216-autoaja/index.html, SHA256 566284e72697e783459809d3ce9d369daad8c9fbcb7c9f6a118359e12eb99a93
- Render final: hasil/carousel-T-54-20261216-autoaja/ (qc.json SHA256 60e55ae3b053967e5224251d324d49ba6df8feae7b457ae6acc88789acc3be49)
- Render putaran: hasil/carousel-T-54-20261216-autoaja-putaran2/, hasil/carousel-T-54-20261216-autoaja-putaran3/ (putaran 3 = HTML final yang sama). Render putaran 1 sempat ada di folder final lalu tertimpa render final; temuannya dicatat di bawah.

## Konsep
"Yang dilihat dan didengar pembeli". Tiap gambar menggambar satu benda yang dipakai pembeli untuk "melihat" toko: foto yang dibacakan, HP di tengah malam, nota dan kantong belanja, piring di depan kamera. Seri sama dengan T-52 (navy, judul putih tebal 96, garis emas 140x8 di x72, ikon garis putih, pelat logo asli 320x96 + wordmark teks[0] span transparan). Emas cuma di inti/solusi. Ilustrasi tanpa teks, tanpa logo pihak lain, tanpa maskot, tanpa jaringan.

Skala: 96 judul / 48 isi, penutup, pengantar / 36 butir cek (dan wordmark transparan) / 28 label sumber gambar 1. Satu keluarga font (Liberation Sans lokal).

| # | Tipe | Jangkar | Motif/ilustrasi | Susunan |
|---|---|---|---|---|
| 1 | definisi | "Ada pembeli / yang gak bisa / lihat fotomu?" 96, emas "gak bisa lihat" | foto produk (botol) -> tiga baris teks pengganti emas -> pengeras suara | ilustrasi kanan atas sejajar pelat, judul, isi lebar, kotak navy2, sumber di kaki |
| 2 | tips | "Pembeli chat / tengah malam, / nunggu balasan?" 96, emas "tengah malam" (koma putih) | bidang malam navy2: bulan sabit, bintang, gelembung chat tiga titik, HP tegak dengan baris bio berjam emas | panel ilustrasi dulu, judul di bawahnya, isi (kutipan contoh putih tebal, titik di luar), penutup berbilah |
| 3 | mitos | "“Akun baru / gak bakal / dilihat orang”" 96, kutip emas gantung | nota (struk) dengan nama akun emas + kantong belanja berstiker toko emas | judul atas, dua kolom: isi kiri (bantahan "Pengikut pertama gak harus orang asing." putih tebal) / nota+kantong kanan; kotak navy2 |
| 4 | checklist | "Foto makanan / kelihatan kurang / menggugah selera?" 96, emas "kurang menggugah selera" (tanda tanya putih) | piring tampak atas di alas polos (nasi, paha ayam, timun), uap, sendok; garis penunjuk dengan titik emas ke empat butir | judul atas, pengantar, diagram penunjuk (piring kiri / butir 36 kanan), panel emas |

Kerangka "judul di bawah pelat + ilustrasi": gambar 3 dan 4 (maks dua). Gambar 1 ilustrasi sejajar pelat, gambar 2 panel dulu.
Motif (maks 2): kotak navy2 = 1, 3; bilah = 2; panel emas = 4; bidang navy2 ilustrasi = 2, 4. Benda tidak berulang antargambar. Semua tepi kiri teks dan garis emas di x72.
Lintas hari (dicek dari kontak 3/12 s.d. 12/12): bulan muncul di 3/12 G4 dan 5/12 G2 sebagai ikon kecil; di sini bagian adegan malam, bukan set ikon waktu. Diagram penunjuk, nota+kantong, foto->suara belum pernah dipakai.

## Putaran kritik diri
1. (render awal) Penutup berbilah di tiga gambar (melanggar maks 2) -> gambar 1 kotak navy2, gambar 4 panel emas; ruang kosong ~140 px di gambar 1 tertutup kotak. Gelembung chat gambar 2 pojok kiri atas patah -> path baru; layar profil terbaca kartu -> HP tegak 176x272 dengan takik dan bilah bawah. Lauk gambar 4 terbaca kaca pembesar -> nasi bergumpal + paha ayam isi putih + timun. Bidik kamera dibuang (ditabrak garis penunjuk). Butir "Latar polos tanpa barang / lain" -> balance. Gambar 3 "orang / asing" terpisah.
2. (putaran2) Gambar 3 isi patah rapuh ("gak harus" sendirian) -> kolom isi 536 px, "gak harus orang asing." satu unit nowrap, ilustrasi 90%, judul turun 32 px, garis 44 px. Gambar 1, 2, 4 dicek di slide dan hp: oke.
3. (putaran3 = final) Dibuka slide-01..04, hp-01..04, kontak, grid, strip-01: semua terbaca di HP, judul terbaca di kontak, tanpa teks kepotong/numpuk.

## Hasil mesin
- Render: 4 slide, 0 temuan, gerak 0/4 (diam). Kata per gambar: 48 / 33 / 34 / 39.
- cek-naskah: lolos (naskah 89d0eb24…, html 566284e7…, qc 60e55ae3…).
- Label sumber gambar 1 "Sumber: Wikipedia, Alt attribute dan Instagram" 28 px, satu baris (lebar ~585 px), data-sumber data-kecil, elemen terakhir.

## Catatan jujur
- Gambar 1: 48 kata (di atas patokan ~30); judul 3 baris memisah "gak bisa / lihat" (emas menyambung keduanya). Patahan lain di 96 px memaksa satu kata di baris terakhir ("fotomu?") atau baris kepanjangan. Kalau Kritikus menolak, opsinya ubah naskah judul (ke Penulis/Satpam), bukan desain.
- Gambar 4: butir cek 36 px (bukan 48) supaya diagram penunjuk + panel muat; terbaca di hp-04.
- Gambar 3: kolom kiri bawah isi menyisakan ~160 px di samping kantong (ilustrasi mengisi kolom kanan sampai ~85 px dari kotak).
- Gambar 2: kutipan contoh patah sesudah "17.00," (patah di koma, dua bagian nowrap).
- Diam saja; strip enam bingkai identik. Tidak setara Ale penuh.
