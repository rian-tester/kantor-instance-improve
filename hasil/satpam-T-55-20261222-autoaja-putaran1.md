# Satpam T-55-20261222 autoaja, putaran 1

Tanggal cek: 1/12/2026. Satpam diperiksa di sesi terpisah dari Penulis. Hari 21 eksperimen (Sel 22/12, jam autoaja 07.58 / 13.36 / 15.52 / 21.18).
Naskah: hasil/naskah-T-55-20261222-autoaja-final.json
SHA256: 8438249d5b05659b240bcd97b2c20a181b9fc659b9d8bde1aae28cebc9891c9c
Salinan yang diperiksa: hasil/naskah-T-55-20261222-autoaja-final-putaran1.json (SHA256 sama persis, dicek `sha256sum`).
Lembar sumber: hasil/sumber-T-55-20261222-autoaja.md
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-54-penulis.md, hasil/brief-T-55-penggantian.md (yang menang kalau bentrok), kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, anti-slop-indo, brand/brief.md, brand/selera-autoaja.md, brand/sistem-desain-autoaja.md.

## Putusan: BELUM LOLOS (perbaikannya kecil)
Gak ada klaim karangan. Sumber G3 terbaca dan cocok dengan kutipan. Ada tiga hal yang wajib dibetulkan sebelum desain.
1. Isi G3 ditulis dalam bentuk sekarang, padahal dua sumber di lembar sumber terbit tahun 2018. Penulis sendiri menulis "Tidak menjamin tampilan/aturan Desember 2026 sama." Satpam menemukan halaman resmi Instagram yang mendukung bentuk sekarang. Halaman itu harus dicatat di lembar sumber. Naskah gak perlu diubah.
2. Penutup G1 pakai kata "lagi", jadi jawaban pertanyaan pilihannya kayak udah ditentukan duluan.
3. Butir G4 "udah dicatat?" bikin pendengar nanya "dicatat buat apa?". Kalimat yang sama juga ada di caption 4.
Semua pengganti di bawah udah diuji cek-bahasa dan hasilnya `[]`. Putaran 2 cukup ngecek kalimat pengganti ini dan baris lembar sumber.

## Hasil mesin
- Satpam menjalankan `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261222-autoaja-final.json` pada 1/12/2026. Hasilnya `[]` (0 temuan) pada berkas dengan SHA256 8438249d...
- cek-naskah belum bisa dijalankan karena butuh index.html desain. Struktur dicek manual. Desainer wajib menjalankan cek-naskah dengan index.html + qc.json.
- Uji pengganti: Satpam menyalin naskah, memasang semua pengganti wajib dan saran di bawah, lalu menyimpannya di scratchpad Satpam (uji-pengganti-20261222-autoaja-p1.json). Salinan itu dicek dengan `cek-bahasa --json --naskah` dan hasilnya `[]`. Ini cuma uji Satpam, bukan berkas final.

## Tabel cek
| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur dan label sumber | Ya (cek manual) | teks[0] "autoaja.agency" ada di 4 gambar. Elemen terakhir G3 "Sumber: Instagram, 30 Nov 2018" sama persis dengan field `sumber`. G1, G2, dan G4 punya `sumber` "" dan gak punya label. Caption ada 4 baris, urut G1-G4. Tiap baris 3 kalimat + 5 hashtag. Tipe pertanyaan/mitos/definisi/checklist cocok dengan tema batch 3 tanggal 22/12. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Urusan ribet, pembelimu pilih chat atau telepon?" 7 kata. G2 "Barang kecil katanya gak cocok buat sosmed?" 7. G3 "Bisa bikin story khusus pelanggan setia?" 6. G4 "Ganti nama akun, pelanggan lama masih bisa nemu?" 8, pas di batas. Semua judul berbentuk pertanyaan atau masalah. |
| 4 | Isi + penutup sekitar 20-30 kata | Ya, sedikit lewat | G1 7+16+8 = 31. G2 24+7 = 31. G3 24+7 = 31. G4 9+6+9+7 = 31. Semua lewat 1 kata dan masih dihitung "sekitar". Setelah pengganti: G1 30, G4 28, G2 32 (kalau saran A dipasang). Gak menahan. Desainer cek muat di 1080 px. |
| 5 | Penutup spesifik | Sebagian | G2 "Barang terkecil di tokomu beresin masalah apa?", G3 "Siapa pelanggan pertama yang mau kamu masukin?", dan G4 "Nama baru apa yang lagi kamu timbang?" nyambung ke isinya. G1 "Urusan apa lagi yang bikin pembelimu langsung nelpon?" kena perbaikan wajib 2. |
| 6 | Sumber dibuka sendiri dan mendukung | Ya untuk isi 2018, Tidak untuk bentuk sekarang (sebelum S2 dicatat) | Lihat bagian Sumber. |
| 7 | Gambar tanpa sumber bebas angka, statistik, sebab-akibat pasti, klaim algoritma, dan saran jam | Ya | G1 "chat mungkin udah cukup" dan caption "ada pembeli yang lebih milih langsung nelpon" berupa pengamatan lunak. G2 berupa saran cerita. G4 berupa pertanyaan cek. Caption 4 "Pelanggan lama bisa jadi masih nyari..." ditulis dengan syarat ("bisa jadi"). Aturan batas ganti nama Instagram gak disebut. |
| 8 | Tanpa harga, promo, klaim produk, atau "terbaik" | Ya | Gak ada. |
| 9 | Register kamu/gak/udah/aja | Ya | Yang dipakai: "kamu", "gak", "udah", "aja", "nelpon", "ngetik", "nemu", "masukin", "ceritain", "beresin". Gak ada saja/tidak/sudah/Anda/lu. "telepon" (benda di judul) dan "nelpon" (kerja di isi) gak dihitung campur. |
| 10 | Tanpa topik foto produk, tanpa gelembung chat, tanpa coretan | Ya (teks) | G2 menolak sudut visual ("gak mencolok di layar") dan pindah ke cerita masalah, jadi bukan topik foto produk. Gak ada kutipan chat atau balasan. Desainer: lihat catatan Desainer. |
| 11 | Gak mengulang sudut/kerangka hari lain | Ya, ada catatan | Lihat Kemiripan. |
| 12 | Tes baca keras | Ada 2 kalimat wajib dan 1 saran | Lihat Tes baca keras. |
| 13 | Tanpa tanda pisah panjang, kutip rapi | Ya | Gak ada "—" dan gak ada tanda kutip. |
| 14 | Istilah asing dijelaskan | Ya | "Close Friends (teman dekat)" dijelaskan di kalimat yang sama ("daftar orang pilihanmu di Instagram"). "story" dan "chat" udah umum di akun ini. |

## Sumber (dibuka ulang Satpam dengan WebFetch, 1/12/2026)
S1, https://about.instagram.com/blog/announcements/curate-instagram-stories-for-close-friends-only
- Tanggal "November 30, 2018" cocok dengan label "Instagram, 30 Nov 2018".
- "Starting today, you can make a close friends list on Stories and share with just the people you’ve added." Kalimat ini ketemu dan cocok dengan kutipan lembar sumber.
- "Only you can see your close friends list and no one can request to be added." Kalimat ini ketemu dan cocok.
- Halaman itu juga menulis "When you share to Stories, you’ll see the option to share with just the people on your close friends list."
- Halaman itu gak bilang secara langsung bahwa pengikut di luar daftar gak bisa lihat. Maksud itu cuma tersirat dari "just the people".

S1b, https://www.macrumors.com/2018/11/30/instagram-launches-close-friends-list/
- Tim Hardwick, "Friday November 30, 2018". Kalimat "allows you to share stories with a select group of people rather than all your followers" dan "Close Friends is a private list, so other users can't see it in your profile or request to be added to it" ketemu dua-duanya. Kalimat ini menguatkan "jadi pengikut lain gak ikut lihat".

S2 (ditemukan Satpam, BELUM ada di lembar sumber), https://about.instagram.com/features/stories
- Halaman fitur resmi Instagram ini gak punya tanggal, tapi isinya terbaru (ada judul artikel terkait "Complete 2026 Guide"). Kalimatnya: "You can choose to share your Stories with all your followers or your Close Friends list" (di bawah "Highlight your favorite moments on profile").
- Halaman ini mendukung bentuk sekarang di isi G3: daftar pilihan, story bisa dibagikan ke daftar itu aja, dan pengikut lain gak ikut lihat (karena pilihannya "all your followers" atau daftar itu).
- Halaman ini TIDAK menyebut bahwa daftarnya cuma bisa dilihat pemiliknya atau bahwa orang lain gak bisa minta ditambahkan. Dua aturan itu tetap harus dikunci ke 2018, dan caption 3 udah begitu.

Gagal dibuka (dicatat Penulis): techcrunch.com/2018/11/30/instagram-close-friends/ (404). Gak dipakai.

Penilaian per kalimat:
- G3 isi "Close Friends (teman dekat) itu daftar orang pilihanmu di Instagram. Story bisa kamu bagikan ke daftar itu aja, jadi pengikut lain gak ikut lihat." Isinya didukung S1 dan S1b untuk tahun 2018. Bentuk sekarang hanya didukung S2. Karena itu S2 wajib dicatat di lembar sumber (perbaikan wajib 1). Kalimat di slide gak perlu dikunci ke 2018 kalau S2 udah dicatat.
- Caption 3 "Waktu diumumkan Instagram 30 November 2018, daftar ini cuma bisa dilihat pemiliknya dan orang lain gak bisa minta ditambahkan." Didukung S1 dan S1b, dan kalimatnya udah dikunci ke waktu pengumuman. Lolos.
- "(teman dekat)": nama menu di aplikasi Instagram berbahasa Indonesia GAK terverifikasi. Satpam mencoba about.instagram.com/id-id/... untuk blog dan halaman fitur, dua-duanya 404. help.instagram.com terbaca kosong. Di naskah, kata ini ditulis huruf kecil dalam kurung tepat setelah nama aslinya, jadi kebaca sebagai arti, bukan nama menu. Itu sesuai catatan Penulis. Gak menahan. Jangan diubah jadi "menu Teman Dekat" atau ditulis kapital seolah nama tombol.
- Judul G3 "Bisa bikin story khusus pelanggan setia?" dijawab oleh isi G3. Gak ada klaim bahwa fitur ini khusus akun bisnis atau sebaliknya. Aman.

## Kemiripan sudut dan kerangka
Pembanding: tabel judul 2-16/12 (hasil/eksperimen-jam-posting-tabel.md), naskah autoaja T-55 tanggal 17, 18, 19, 20, 21, dan 23/12, naskah T-54 tanggal 7, 9, dan 16/12, serta tema 24-31/12 di batch 3.

G1 chat atau telepon:
- 7/12 G4 "Pembeli paling sering pesan lewat mana?" punya kerangka yang sama (pertanyaan pilihan saluran), tapi sudutnya beda. 7/12 nanya saluran pesan secara umum (DM/WA/komentar). 22/12 nanya saluran menurut jenis urusan (tanya stok vs barang rusak/ukuran khusus). Gak kembar.
- 9/12 G4 "Jam berapa chat tokomu paling rame?" membahas waktu, bukan saluran. Gak kembar.
- 19/12 G4 "Aplikasi favoritmu juga yang paling banyak bawa pembeli?" membahas platform sosmed, bukan cara pembeli menghubungi. Gak kembar.
- Catatan: ini kemunculan ketiga pertanyaan soal "lewat mana" (7/12, 19/12, 22/12). Desainer wajib bikin komposisi beda dari 7/12 dan 19/12.
- 11/12 "Nomor WA di profil udah gak aktif?" dan 16/12 "Pembeli chat tengah malam" sudutnya beda. Aman.

G2 mitos barang kecil:
- Kerangkanya beda dari mitos berkutip 18/12 (“Harus posting tiap hari”), 20/12 (“Tiap ada tren, toko harus ikut”), dan 16/12 (“Akun baru gak bakal dilihat orang”). Yang ini berupa judul pertanyaan dengan "katanya", tanpa kutip. Aman.
- 14/12 MITOS “Sosmed cuma buat anak muda” bentuknya mirip ("sosmed (gak) buat X"), tapi sudutnya beda (umur penonton vs ukuran barang). Gak menahan.
- 17/12 G4 menyebut "anak sekolah" sebagai kelompok pembeli. G2 22/12 menyebut "berangkat sekolah" sebagai contoh masalah. Kata sama, fungsi beda. Gak menahan.
- Ini bukan topik foto produk, karena sudutnya cerita masalah dan bukan cara memotret.

G3 Close Friends:
- 17/12 G1 (story vs feed) dan 25/12 tema "Info libur cuma lewat story" juga menyentuh story, tapi topiknya beda (umur story dan saluran info libur). Aman.
- Tanggal 2-23/12 belum ada topik daftar pembagian story. Aman.

G4 ganti nama akun:
- 19/12 G2 "Nama akunmu beda di Instagram dan TikTok?" membahas samain nama antar platform. 22/12 membahas peralihan dari nama lama ke nama baru di satu akun, tanpa "samakan di semua platform". Gak kembar.
- 16/12 G3 penutup "Nama akunmu udah ada di nota atau kantong belanja?" dekat dengan butir "stiker paket" (nama toko di kemasan). Sudutnya beda (ngenalin akun baru vs ganti stiker lama). Gak menahan. Jangan nambah butir nota/kantong belanja.
- Slide 22/12 gak punya pengantar "Sebelum ..., coba cek dulu:", jadi beda dari 18/12 dan 20/12. Tapi caption 4 masih dibuka "Sebelum ganti nama akun toko, coba cek dulu:", sama dengan pembuka caption 4 tanggal 20/12 ("Sebelum tag akun orang, cek...") dan 16/12 ("Sebelum foto makanan, cek dulu:"). Penggantinya ikut perbaikan wajib 3.
- 23/12 G2 (akun toko dicampur urusan pribadi) dan 31/12 tema "akun dan kontak penting dicadangkan" topiknya beda. Aman.

Tema 24-31/12: gak ada yang bentrok dengan empat gambar ini. Yang paling dekat 28/12 (DM bukan soal beli, permintaan pesan). Itu soal DM, bukan telepon. Penulis 28/12 jangan pakai lagi sudut "urusan mana lewat saluran mana".

## Tes baca keras
1. G1 penutup "Urusan apa lagi yang bikin pembelimu langsung nelpon?" Sebelumnya pembaca baru ditanya "lebih sering ngetik panjang atau langsung nelpon?". Kata "lagi" bikin barang rusak dan ukuran khusus seolah udah pasti dijawab "nelpon". Pembeli yang jawab "ngetik panjang" jadi gak nyambung sama penutupnya. Wajib 2.
2. G4 butir "Stiker paket yang masih pakai nama lama udah dicatat?" Kalau dibacakan ke teman, dia bakal nanya "dicatat buat apa?". Maksudnya (siapin stiker pengganti) gak disebut, jadi melanggar ATURAN 2. Caption 4 "stiker paket bernama lama udah dicatat" juga kena. Wajib 3.
3. G2 isi "tapi kamu bisa ceritain masalah yang dia beresin." "dia" muncul tepat setelah "kamu", jadi sekilas kebaca orang (pembeli?), bukan peniti atau kancing. Penutupnya ("Barang terkecil di tokomu beresin masalah apa?") menjernihkan, jadi gak wajib. Saran A.
4. G2 "Misalnya kancing seragam copot pas mau berangkat sekolah." Kalimatnya gak punya kata kerja untuk penyelesaian masalahnya, tapi tetap wajar diucapkan karena pendengar paham peniti atau kancing yang nolong. Lolos.
5. G1 "Buat tanya stok, chat mungkin udah cukup." Wajar. Lolos.
6. G3 "Story bisa kamu bagikan ke daftar itu aja, jadi pengikut lain gak ikut lihat." Kedengaran kayak orang ngomong. Lolos.
7. Caption 3 "Waktu diumumkan Instagram 30 November 2018, ..." sedikit kaku, tapi itu memang harga dari mengunci klaim ke tanggal. Gak menahan.
8. G4 "Nama barunya gampang diketik orang yang cuma dengar sekali?" Jelas. Lolos.

Anti-slop: gak ada pembuka pasaran, ajakan template, "hal ini", "tidak hanya ... tetapi juga", atau kiasan bikinan. Kalimat yang kena di bawah setengah, jadi naskah cukup ditambal dan gak perlu ditulis ulang.

## Perbaikan WAJIB
1. Lembar sumber hasil/sumber-T-55-20261222-autoaja.md: tambah baris S2. Naskah gak berubah.
   Baris siap pakai:
   | S2 (pendamping, tidak jadi label) | Gambar 3 | https://about.instagram.com/features/stories (Instagram, halaman fitur Stories, tanpa tanggal) | 1/12/2026 | "You can choose to share your Stories with all your followers or your Close Friends list" | Halaman fitur resmi yang masih aktif. Mendukung bentuk sekarang di isi slide 3: Close Friends = daftar pilihan, story bisa dibagikan ke daftar itu aja, pengikut lain gak ikut lihat. TIDAK menyebut daftar cuma dilihat pemiliknya atau gak bisa minta ditambahkan, jadi dua aturan itu tetap dikunci ke 2018 di caption 3. |
   Di kolom batas S1, ganti "Tidak menjamin tampilan/aturan Desember 2026 sama." jadi "Bentuk sekarang di slide 3 didukung S2; aturan privasi daftar hanya dikunci ke 2018."
   Kalau Penulis gak bisa membuka S2 sendiri, kunci isi G3 ke 2018. Penggantinya: "Close Friends (teman dekat) itu daftar orang pilihanmu di Instagram. Waktu diumumkan tahun 2018, story bisa dibagikan ke daftar itu aja, jadi pengikut lain gak ikut lihat." Pengganti ini kurang enak dibaca, jadi Satpam lebih menyarankan cara S2.
2. G1 penutup, ganti
   "Urusan apa lagi yang bikin pembelimu langsung nelpon?"
   jadi
   "Urusan apa yang bikin pembelimu langsung nelpon?"
   Alasan: kata "lagi" bikin jawabannya kayak udah ditentukan. Bunyinya sekarang sejalan dengan caption 1. Total kata G1 jadi 30.
3. G4 butir ketiga dan caption 4.
   Slide, ganti "Stiker paket yang masih pakai nama lama udah dicatat?" jadi "Stiker paket bernama lama udah disiapin gantinya?"
   Caption baris 4, ganti kalimat pertama
   "Sebelum ganti nama akun toko, coba cek dulu: nama barunya gampang diketik orang yang cuma dengar sekali, pengikut udah dikabari, dan stiker paket bernama lama udah dicatat."
   jadi
   "Kalau mau ganti nama akun toko, coba pastikan nama barunya gampang diketik orang yang cuma dengar sekali, pengikut udah dikabari, dan stiker paket bernama lama udah disiapin gantinya."
   Alasan: maksudnya jadi jelas, dan caption gak lagi dibuka dengan "Sebelum ..., coba cek dulu:" seperti 16/12 dan 20/12. Caption tetap 3 kalimat. Total kata G4 jadi 28. Gak ada fakta baru.

## Saran (gak wajib, udah diuji cek-bahasa `[]`)
A. G2 isi, ganti "tapi kamu bisa ceritain masalah yang dia beresin." jadi "tapi kamu bisa ceritain masalah yang diberesin barang itu." Caption 2 ikut diganti: "Yang bisa diceritain itu masalah yang dia beresin," jadi "Yang bisa diceritain itu masalah yang diberesin barang itu,". Total kata G2 jadi 32.

## Catatan ke Desainer
- Jangan pakai gelembung chat, mockup DM, foto produk, atau coretan di semua gambar.
- G1: komposisinya harus beda dari 7/12 G4 dan 19/12 G4. Saran Penulis, ikon garis gagang telepon dan papan ketik berdampingan, udah oke. Kalimat pilihan ditampilkan sebagai satu baris kalimat, bukan tombol.
- G2: pakai ikon garis kancing atau peniti, bukan foto barang. Jangan pakai kaca pembesar (pernah dipakai 15/12).
- G3: label "Sumber: Instagram, 30 Nov 2018" ukuran 28 px, satu baris. Jangan gambar lencana atau lingkaran hijau, karena tampilannya gak dicek dari sumber. Jangan tulis "Teman Dekat" sebagai nama tombol.
- G4: pakai label nama lama dengan panah ke label nama baru, sesuai saran Penulis. Komposisinya harus beda dari checklist 18/12 dan 20/12.
- Kalau Desainer mengubah kalimat apa pun, Satpam cek versi barunya sebelum render.

## Catatan ke Sari (di luar 22/12)
- Pertanyaan pilihan soal saluran udah muncul 3 kali (7/12, 19/12, 22/12). Tema 24/12 PERTANYAAN "Apa yang bikin kamu mau beli lewat sosmed?" harus ditulis dari sudut alasan beli, bukan saluran.
- 28/12 (DM, permintaan pesan): hindari sudut "urusan mana lewat saluran mana" yang dipakai di G1 22/12.

## Langkah berikutnya
1. Penulis memasang perbaikan wajib 1-3 (dan saran A kalau mau) di hasil/naskah-T-55-20261222-autoaja-final.json dan lembar sumber.
2. Jalankan `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261222-autoaja-final.json` dan `sha256sum` untuk berkas itu.
3. Satpam putaran 2 cukup ngecek kalimat pengganti dan baris S2. Kalau semuanya terpasang persis, putusannya bisa LOLOS.
