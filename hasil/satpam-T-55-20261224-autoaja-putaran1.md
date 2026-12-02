# Satpam T-55-20261224 autoaja, putaran 1

Tanggal cek: 1-2/12/2026. Satpam diperiksa di sesi terpisah dari Penulis. Hari 23 eksperimen (Kam 24/12, jam autoaja 08.12 / 13.49 / 15.38 / 21.44).
Naskah: hasil/naskah-T-55-20261224-autoaja-final.json
SHA256: 4b19f9614bde70d8d06996acc0e5ef2e110d8d6ab1494fb85066311db62b4db4
Salinan yang diperiksa: hasil/naskah-T-55-20261224-autoaja-final-putaran1.json (SHA256 sama persis, dicek `sha256sum`).
Lembar sumber: hasil/sumber-T-55-20261224-autoaja.md
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-54-penulis.md, hasil/brief-T-55-penggantian.md (menang kalau bentrok), tema hasil/eksperimen-jam-posting-batch3-20261201.md.

## Putusan: BELUM LOLOS (perbaikannya kecil, 2 wajib)
Kutipan sumber G1 cocok dan terbaca langsung. Gak ada angka atau klaim karangan di G2-G4. Ada dua hal yang wajib dibetulkan sebelum desain:
1. Penutup G1 dan caption 1 "Pesan pertama dari tokomu bakal apa?" menganggap toko pasti bisa bikin saluran. Sumber cuma menyebut kreator (dicek ulang Satpam, gak ada kata bisnis/brand/toko). Ini klaim tersirat tanpa sumber.
2. Caption 1 menempelkan catatan Penulis "dan tampilannya di aplikasimu sekarang bisa beda" ke kalimat "Menurut Meta Newsroom", jadi kebaca seolah Meta yang bilang.
Kalimat yang kena di bawah setengah, jadi cukup ditambal, gak perlu ditulis ulang. Semua pengganti udah diuji cek-bahasa dan hasilnya `[]`.

## Hasil mesin
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261224-autoaja-final.json` (Satpam, 1/12/2026): `[]`, 0 temuan, pada berkas SHA256 4b19f961...
- cek-naskah belum bisa dijalankan karena belum ada carousel/karya/T-55-20261224-autoaja/index.html. Struktur dicek manual. Desainer wajib jalankan cek-naskah dengan index.html + qc.json.
- Uji pengganti: salinan naskah dengan semua pengganti wajib + saran A dipasang, disimpan di scratchpad Satpam (uji-pengganti-20261224-autoaja-p1.json), dicek `cek-bahasa --json --naskah`: `[]`. Ini uji Satpam, bukan berkas final.

## Tabel cek
| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur dan label sumber | Ya (manual) | teks[0] "autoaja.agency" di 4 gambar. G1 elemen terakhir "Sumber: Meta Newsroom, 16 Feb 2023" (35 karakter) sama persis dengan field `sumber`. G2-G4 `sumber` "" tanpa label. Caption 4 baris urut G1-G4. Tipe definisi/pertanyaan/tips/mitos cocok dengan tema batch 3 tanggal 24/12. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Ada fitur pesan satu arah di Instagram?" 7. G2 "Apa yang bikin kamu mau beli lewat sosmed?" 8 (pas batas). G3 "Pembeli buka paket, yang ketemu cuma nota?" 7. G4 "Yakin pembelimu gak ada yang baca caption?" 7. Semua pertanyaan/kejadian. |
| 4 | Isi + penutup sekitar 20-30 kata | Sebagian | G1 28+6 = 34 (lewat). G2 15+9 = 24. G3 26+7 = 33 (lewat). G4 26+5 = 31. Setelah pengganti wajib G1 tetap 34 (penutup baru 6 kata). Gak menahan; Desainer cek muat di 1080 px. Kalau sempit, saran: buang "yang gabung" di isi G1 (artinya tetap). |
| 5 | Penutup spesifik | Sebagian | G2 "Atau ada alasan lain yang bikin kamu yakin transfer?", G3 "Pesanan berikutnya mau kamu kasih tulisan apa?", G4 "Kira-kira, berapa yang bakal nyebut?" nyambung. G1 "Pesan pertama dari tokomu bakal apa?" kena wajib 1. |
| 6 | Sumber dibuka sendiri dan mendukung | Ya untuk isi slide, Tidak untuk penutup G1 | Lihat bagian Sumber. |
| 7 | Gambar tanpa sumber bebas angka, statistik, sebab-akibat pasti, algoritma, saran jam | Ya | G2 alasan beli ditulis sebagai pilihan pertanyaan; caption 2 pakai "Mungkin". G3 "biar kelihatan ditulis buat dia" saran, bukan klaim efek. G4 gak mengklaim pembeli baca atau gak baca caption; "42" ukuran contoh barang, bukan statistik. "Ada yang bilang" di caption 4 cuma pembuka mitos yang dibantah lewat uji, bukan klaim. |
| 8 | Tanpa harga, promo, klaim produk, "terbaik" | Ya | "sandal ukuran 42 udah ada lagi" info stok contoh, tanpa harga/diskon. |
| 9 | Register kamu/gak/udah/aja | Ya | Dipakai: kamu, gak, udah, kasih, nyebut, ngecek, mikirin. Gak ada saja/tidak/sudah/Anda/lu. |
| 10 | Tanpa topik foto produk, gelembung chat, coretan | Ya (teks) | Gak ada kutipan chat, mockup DM, atau topik memotret. Kata "chat" di G4 cuma kegiatan, bukan visual. Lihat Catatan Desainer. |
| 11 | Gak mengulang sudut/kerangka | Ya, ada catatan | Lihat Kemiripan. |
| 12 | Tes baca keras | 1 kalimat wajib, 1 saran | Lihat Tes baca keras. |
| 13 | Tanpa tanda pisah panjang, kutip rapi | Ya | Gak ada "—" atau tanda kutip. |
| 14 | Istilah asing dijelaskan | Ya | "broadcast channel (saluran siaran)" dijelaskan di kalimat yang sama; "polling (pilih jawaban)" di caption 1. "caption" dan "chat" udah umum di akun ini. |

## Sumber (dibuka ulang Satpam dengan WebFetch, 1/12/2026)
S1, https://about.fb.com/news/2023/02/instagram-broadcast-channels-creators-deepen-connections-with-followers/
- Baris tanggal di halaman "February 16, 2023" (plus "September 30, 2024"); ada "Originally published on February 16, 2023 at 10:15AM PT" dan "Update on June 15, 2023" ("Today we're expanding Instagram broadcast channels globally."). Label "Meta Newsroom, 16 Feb 2023" cocok.
- "Broadcast channels are a public one-to-many messaging tool that creators can invite all of their followers into" ketemu. Cocok dengan kutipan Penulis "a public one-to-many messaging tool".
- "After joining the channel, followers can react to content and vote in polls, but cannot send messages." ketemu persis.
- "Only creators can send messages in broadcast channels, while followers can react to content and vote in polls." ketemu persis.
- Siapa yang boleh bikin saluran: halaman cuma menyebut kreator (termasuk "Creators with Subscriptions", waitlist kreator). Gak ada kata business/brand/shop/professional account. Jadi "akun bisnis/toko bisa bikin saluran per Desember 2026" BELUM terbukti.

S2 (pembanding), https://techcrunch.com/2023/02/16/instagram-broadcast-chat-feature-channels/
- Aisha Malik, February 16, 2023. "The feature lets creators share public, one-to-many messages to directly engage with their followers." dan "followers only have the ability to react to content and participate in polls" ketemu. Sejalan dengan S1.

Dicoba Satpam, gak terbaca: help.instagram.com/1028322881451734, cuma judul "Help Center". Gak dipakai.

Penilaian per kalimat:
- Isi G1 "Ada, namanya broadcast channel (saluran siaran), buat kirim pesan ke banyak pengikut sekaligus." didukung "one-to-many messaging tool". "Ada" bentuk sekarang: S1 menunjukkan fitur diluaskan global Juni 2023 dan halamannya masih bertanggal 2024; gak ada bukti fitur dihapus, tapi status Desember 2026 gak dicek langsung. Gak menahan, karena caption 1 menyebut tampilan bisa beda. Catatan C1.
- Isi G1 "Pas diumumkan Februari 2023, pengikut yang gabung bisa kasih reaksi, tapi gak bisa kirim pesan." Cocok dengan "After joining the channel, followers can react to content ... but cannot send messages." dan dikunci ke 2023. Lolos.
- Judul G1 "pesan satu arah": ringkasan Penulis. Pengikut masih bisa reaksi dan polling, tapi pesannya memang cuma dari pembuat ("Only creators can send messages"). Isi langsung menyebut "bisa kasih reaksi", jadi gak menyesatkan. Lolos dengan catatan C2.
- Penutup G1 dan caption 1 "Pesan pertama dari tokomu bakal apa?" menganggap toko bisa bikin saluran. S1 dan S2 cuma menyebut kreator. Klaim tersirat tanpa sumber. WAJIB 1.
- Caption 1 "Menurut Meta Newsroom (16 Februari 2023), pengikut ... tapi gak bisa kirim pesan, dan tampilannya di aplikasimu sekarang bisa beda." Bagian terakhir bukan dari Meta tapi ikut kalimat "Menurut Meta". WAJIB 2.

## Kemiripan sudut dan kerangka
Pembanding: tabel judul 2-16/12 (hasil/eksperimen-jam-posting-tabel.md), semua naskah autoaja T-55 17-23/12 di hasil/, tema 25-31/12 batch 3.

G1 broadcast channel:
- Belum ada topik saluran siaran di 2-23/12. Paling dekat 22/12 G3 Close Friends (berbagi story ke daftar pilihan), sudut beda (daftar pilihan vs siaran ke semua pengikut). Aman.
- Pola kalimat "Pas diumumkan <bulan tahun>, ..." udah dipakai 21/12 G1 ("Pas diumumkan April 2023") dan mirip 22/12 caption 3 ("Waktu diumumkan Instagram 30 November 2018"). Kemunculan ketiga dalam 4 hari. Gak menahan (itu harga mengunci klaim ke tanggal), tapi catatan C3 buat Penulis tanggal berikutnya.

G2 alasan beli lewat sosmed:
- Sudutnya alasan/motivasi beli, bukan saluran. Beda dari 7/12 G2 "Pembeli tertarik, tapi gak tau cara pesan" (cara pesan), 7/12 G4 "Pembeli paling sering pesan lewat mana?", 19/12 G4 (platform), 22/12 G1 (chat vs telepon). Gak nyerempet "cara pesan".
- 13/12 G3 analogi "Tetangga bilang enak, kamu ikut beli?" juga soal alasan orang beli (rekomendasi). Alasan di 24/12 (penjual ramah, barang gak ada di dekat rumah) beda. Gak menahan.
- Kerangka "pertanyaan ke diri pembaca sebagai pembeli" juga dipakai 19/12 G4 (aplikasi favoritmu). Desainer: komposisi beda (lihat catatan).
- Pilihan berupa satu kalimat tanya utuh dalam satu elemen: "Karena penjualnya ramah waktu ditanya, atau karena barangnya gak ada di toko dekat rumah?" Sesuai ralat 01/12.

G3 terima kasih tulis tangan:
- 18/12 G4: kartu kecil di paket buat ajakan tag (“Kalau sempat foto, tandai @tokomu ya.”). 24/12: tulisan tangan di balik nota/bungkusan, isinya terima kasih yang nyebut barang. Tujuan beda (tag vs terima kasih), tempat beda (kartu vs nota/bungkusan). Cukup beda di teks.
- Tapi tempatnya sama-sama "di dalam paket" dan penutupnya sama-sama minta pembaca nyusun kalimat: 18/12 "Kalimat ajakan tag versi tokomu bakal kayak gimana?" vs 24/12 "Pesanan berikutnya mau kamu kasih tulisan apa?". Gak menahan; saran A mengganti penutup biar gak kembar bentuk.
- 21/12 G4: makasih di komentar + nanya balik. 24/12 di paket, gak di komentar. Aman.
- Caption 3 "Ucapan terima kasih gak harus pakai kartu cetak." Menyebut kartu sebagai pembanding, bukan sudut 18/12. Aman.
- 31/12 TIPS "Tulis ucapan terima kasih buat pembeli": sudut "tulisan tangan per pesanan di nota/bungkusan" udah dipakai 24/12. Penulis 31/12 wajib ambil sudut lain (mis. ucapan terbuka akhir tahun ke semua pembeli di postingan/story), jangan paket, nota, kartu, atau komentar.

G4 mitos caption:
- Kerangka: judul pertanyaan "Yakin ...?" tanpa kutip dan tanpa "katanya", isi berupa uji kecil. Beda dari mitos berkutip 18/12 G1, 20/12 G3, 16/12, 14/12, dan dari "katanya" 22/12 G2. Aman.
- Uji "catat berapa pembeli yang nyebut info itu waktu chat" cuma ngitung yang nyebut, jadi hasilnya batas bawah (yang baca tapi gak nyebut gak kehitung). Naskah gak mengklaim kesimpulan, penutupnya cuma "Kira-kira, berapa yang bakal nyebut?". Logika aman.
- Contoh "sandal ukuran 42 udah ada lagi": boleh. Bukan promo, bukan topik foto produk. Mirip jenis info dengan 23/12 G1 "warna baru udah datang" dan 20/12 "Sambal cumi ready hari ini" (kabar stok), tapi fungsinya beda (bahan uji, bukan cara nulis kabar). Gak menahan.
- Topik caption menumpuk: 19/12 G1 (analogi caption), 20/12 G1 (info di kalimat pertama caption), 23/12 G3 (batas panjang caption), 24/12 G4, plus 4/12, 8/12, 10/12 di batch sebelumnya. Sudut 24/12 (uji apakah dibaca) belum pernah dipakai, dan tema ini memang dijadwalkan Sari. Gak menahan; catatan ke Sari.

Tema 25-31/12: gak ada yang bentrok kecuali 31/12 TIPS terima kasih (lihat atas). 28/12 MITOS "Konten lama gak boleh diposting ulang" kerangkanya jangan "Yakin ...?" + uji lagi.

## Tes baca keras
1. Caption 1 "Menurut Meta Newsroom (16 Februari 2023), pengikut yang gabung bisa kasih reaksi dan ikut polling (pilih jawaban), tapi gak bisa kirim pesan, dan tampilannya di aplikasimu sekarang bisa beda." Satu tarikan napas kepanjangan, dan "dan tampilannya" kebaca masih kutipan Meta. WAJIB 2.
2. G1 "Pesan pertama dari tokomu bakal apa?" Wajar dibaca, tapi isinya menganggap toko bisa bikin saluran. WAJIB 1.
3. Caption 2 "Coba ingat waktu kamu sendiri belanja lewat sosmed, sebelum mikirin pembeli tokomu." Agak muter, tapi masih kedengaran orang ngomong. Lolos.
4. G3 "Cukup satu kalimat yang nyebut barang pesanannya, biar kelihatan ditulis buat dia." Wajar. Lolos.
5. G4 "Coba tulis satu info yang cuma ada di caption, misalnya sandal ukuran 42 udah ada lagi." "ada" dua kali berdekatan ("cuma ada", "udah ada lagi"), masih wajar diucapkan. Lolos.
6. G2 "Atau ada alasan lain yang bikin kamu yakin transfer?" Wajar. Lolos.

Anti-slop: gak ada pembuka pasaran, ajakan template, "hal ini", "tidak hanya ... tetapi juga", atau kiasan bikinan.

## Perbaikan WAJIB
1. G1 penutup dan caption 1, kalimat tanya terakhir.
   Slide, ganti
   "Pesan pertama dari tokomu bakal apa?"
   jadi
   "Kamu pernah gabung saluran kayak gini?"
   Caption 1, ganti "Pesan pertama dari tokomu bakal apa?" jadi "Kamu pernah gabung saluran kayak gini? Isinya apa?"
   Alasan: sumber cuma menyebut kreator yang bikin saluran; pengikut gabung itu yang didukung sumber ("After joining the channel, followers..."). Gak nambah fakta. Total kata G1 tetap 34.
2. Caption 1, pecah kalimat kedua. Ganti
   "Menurut Meta Newsroom (16 Februari 2023), pengikut yang gabung bisa kasih reaksi dan ikut polling (pilih jawaban), tapi gak bisa kirim pesan, dan tampilannya di aplikasimu sekarang bisa beda."
   jadi
   "Menurut Meta Newsroom (16 Februari 2023), pengikut yang gabung bisa kasih reaksi dan ikut polling (pilih jawaban), tapi gak bisa kirim pesan. Tampilannya di aplikasimu sekarang bisa aja beda."
   Alasan: catatan Penulis dipisah dari kutipan Meta.

Caption 1 lengkap setelah wajib 1+2 (diuji `[]`):
"Broadcast channel (saluran siaran) itu fitur Instagram buat kirim pesan ke banyak pengikut sekaligus. Menurut Meta Newsroom (16 Februari 2023), pengikut yang gabung bisa kasih reaksi dan ikut polling (pilih jawaban), tapi gak bisa kirim pesan. Tampilannya di aplikasimu sekarang bisa aja beda. Kamu pernah gabung saluran kayak gini? Isinya apa? #UMKM #TipsSosmed #InstagramUMKM #UMKMIndonesia #autoaja"

## Saran (gak wajib, udah diuji cek-bahasa `[]`)
A. G3 penutup biar gak kembar bentuk dengan 18/12 ("Kalimat ... versi tokomu bakal kayak gimana?"). Ganti "Pesanan berikutnya mau kamu kasih tulisan apa?" jadi "Pembeli mana yang paling pengin kamu tulisin duluan?" Caption 3 ikut diganti di kalimat tanya terakhir. G3 jadi 26+8 = 34 kata; kalau kepanjangan di desain, abaikan saran ini.

## Catatan (gak menahan)
- C1: "Ada" di isi G1 bentuk sekarang; status fitur Desember 2026 gak dicek langsung (help.instagram.com kosong). Kalau Penulis nemu halaman resmi Instagram yang masih aktif soal broadcast channel, catat di lembar sumber sebagai pendamping.
- C2: "satu arah" di judul ringkasan Penulis dari "Only creators can send messages". Isi udah menyebut reaksi, jadi aman. Jangan ditambah kata "cuma bisa lihat" di desain.
- C3: pola "Pas/Waktu diumumkan <tanggal>" udah 3 kali (21, 22, 24/12). Penulis tanggal berikutnya cari cara lain mengunci tanggal, mis. "Di pengumuman Meta tahun 2023, ...".

## Catatan ke Desainer
- Jangan pakai gelembung chat, mockup DM, foto produk, atau coretan di semua gambar.
- G1: jangan gambar tampilan aplikasi/ikon saluran yang gak dicek dari sumber, jangan tulis "khusus akun bisnis". Ilustrasi garis satu pengirim ke banyak penerima (panah satu arah) cukup. Label sumber 28 px satu baris.
- G2: komposisi harus beda dari 19/12 G4 dan 22/12 G1 (pertanyaan pilihan sebelumnya). Kalimat pilihan tampil sebagai satu baris kalimat, bukan tombol.
- G3: jangan pakai kartu kecil seperti 18/12. Ilustrasi garis nota/kertas bungkus dengan coretan tulisan tangan (garis, bukan teks terbaca). Jangan gambar foto barang.
- G4: jangan kutipan mitos atau kaca pembesar (15/12). Mis. ikon garis catatan centang/hitungan. Jangan mockup caption atau chat.
- Kalau Desainer mengubah kalimat apa pun, Satpam cek versi barunya sebelum render.

## Catatan ke Sari (di luar 24/12)
- 31/12 TIPS "Tulis ucapan terima kasih buat pembeli": sudut tulisan tangan di nota/bungkusan, kartu di paket (18/12), dan makasih di komentar (21/12) udah kepakai. Arahkan ke ucapan terbuka akhir tahun (postingan/story ke semua pembeli), tanpa paket/nota/kartu/komentar.
- Topik caption udah 4 kali dalam 6 hari (19, 20, 23, 24/12). Batch berikutnya istirahatin topik caption minimal seminggu.
- 28/12 MITOS: jangan pakai kerangka "Yakin ...?" + uji kecil lagi.

## Langkah berikutnya
1. Penulis memasang wajib 1-2 (dan saran A kalau mau) di hasil/naskah-T-55-20261224-autoaja-final.json.
2. Jalankan `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261224-autoaja-final.json` dan `sha256sum` berkas itu.
3. Satpam putaran 2 cukup cek kalimat pengganti. Kalau terpasang persis, putusan bisa LOLOS.
