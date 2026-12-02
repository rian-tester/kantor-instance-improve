# Satpam T-55, autoaja 23/12/2026 (hari 22), putaran 1

Diperiksa 01-02/12/2026 oleh Satpam (sesi terpisah dari Penulis). Aturan: brief-T-54-satpam.md + brief-T-55-penggantian.md (yang kedua menang).

## Putusan: BELUM LOLOS

Ada 2 perbaikan wajib (G3 dan G1) dan 1 keputusan untuk Sari (G4). Cek-bahasa bersih, struktur rapi, keempat judul lolos.

## Berkas yang diperiksa
- Naskah: `hasil/naskah-T-55-20261223-autoaja-final.json`
- SHA256: `3280fdbd3c7249085c9f67c9bcbfd068f7f3277977209d2eaa54c65c8d813178`
- Salinan beku: `hasil/naskah-T-55-20261223-autoaja-final-putaran1.json` (SHA256 sama, sudah dicek)
- Sumber: `hasil/sumber-T-55-20261223-autoaja.md`
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261223-autoaja-final.json` → `[]`, 0 temuan
- cek-naskah belum bisa jalan karena `index.html` belum ada. Struktur dicek manual (lihat tabel).

## Tabel cek

| # | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur: teks[0] wordmark, label sumber terakhir, field `sumber` sama persis, caption 4 baris urut | Ya | G1/G3 label = field sumber; G2/G4 sumber kosong tanpa label; 4 caption, masing-masing 3 kalimat + 5 hashtag |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 6 kata, G2 6, G3 5, G4 7; semuanya pertanyaan/kejadian |
| 4 | Penutup spesifik | Ya | Keempatnya pertanyaan yang nyambung ke gambarnya |
| 5 | Sumber dibuka ulang dan mendukung | **Tidak (G3, G1)** | Lihat bagian Sumber |
| 6 | Gambar tanpa sumber bebas angka/sebab-akibat/algoritma | Ya | G2, G4 isinya saran dan pengamatan lunak ("bisa dibaca") |
| 7 | Tanpa harga/promo/klaim produk, register kamu/gak/udah | Ya | Gak ada saja/tidak/sudah/Anda/lu |
| 8 | Tanpa foto produk dan gelembung chat (teks) | Ya | Dari sisi teks gak ada. Catatan visual buat Desainer ada di bawah |
| 9 | Gak mengulang sudut/kerangka hari lain | **Sebagian** | G1 dan G2 aman, G4 kembar sebagian (lihat Kemiripan) |
| 10 | Tes baca keras | **Tidak (caption 3)** | Lihat bagian Baca keras |

## Sumber (dibuka ulang dengan WebFetch)

**S1, Meta for Developers, IG User Media** (https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media)
- Terbuka. Kutipannya cocok: "Maximum 2200 characters, 30 hashtags, and 20 @ tags." Halamannya versi Graph API v27.0, untuk `POST /<IG_USER_ID>/media`, yaitu membuat container dalam proses content publishing lewat API.
- Masalahnya: halaman ini aturan buat aplikasi lain yang posting lewat API, bukan aplikasi Instagram. Judul G3 "Caption Instagram bisa sepanjang apa?" ditambah isi tanpa batasan bikin orang membacanya sebagai batas di aplikasi. Kata "developer" juga gak dijelasin buat pemilik UMKM. Penjelasan batas ini cuma ada di caption 3, sedangkan gambarnya bisa dibaca tanpa caption.
- **Angka "30 hashtag" berisiko sudah gak berlaku di aplikasi.** Google News RSS (dibuka 01/12/2026) memuat banyak berita 18-20 Des 2025, misalnya The Verge "Instagram wants to limit hashtag spam", Gadgets 360 "Instagram Announces a Five-Hashtag Limit for Reels and Posts...", dan Social Media Today "Instagram Implements New Limits on Hashtag Use". Satu artikel terbaca penuh: Génération NT, "Publié le 19 décembre 2025": "ne pourra plus comporter que cinq hashtags au maximum", "communiquée par Adam Mosseri". Jadi "30 hashtag" di gambar bisa menyesatkan. Angka itu juga bertentangan dengan 12/12 G4 (mitos "Hashtag makin banyak, makin bagus"). Kesimpulan: angka 30 hashtag dan 20 tag akun dihapus, dan isi gambar harus menyebut batasnya.

**S2, The Next Web, 7 Juli 2020, Rachel Kaser** (https://thenextweb.com/news/instagram-now-lets-you-pin-3-comments-on-your-posts-heres-how)
- Terbuka. Kutipannya cocok: "That means you can pluck up to three comments you most want to highlight out of the comments section and pin them to the top." dan "After you pin each one, it'll be at the top of the comments section." Fiturnya dari pengumuman resmi Instagram (artikel menyematkan postingan @instagram).
- **Yang gak didukung:** artikel ini gak bilang pemilik postingan bisa menyematkan komentarnya **sendiri**. Langkahnya "find the comment you like, and swipe left on it", dan ada kalimat "The person whose comment you pinned will receive a notification". Padahal inti G1 adalah "Tulis kabarnya sebagai komentar, lalu sematkan". Kenyataannya mungkin bisa, tapi belum terbukti dari sumber. Help Center Instagram yang dicoba Penulis kosong, dan pencarian Satpam juga gak nemu halaman resmi.
- Soal tanggal: label sudah dikunci ke "7 Juli 2020", tapi isi dan caption ditulis seolah pasti berlaku sekarang. Ikuti pola 21/12 ("Pas diumumkan April 2023"): sebut tahun 2020 di caption.

## Kemiripan dengan hari lain
- G1 dan 11/12 G2 (menyematkan postingan di profil): mekanismenya beda dan caption 1 sudah membedakan. Tapi isi gambar cuma bilang "nempel paling atas", jadi gak jelas paling atas di mana dan bisa dikira sama dengan 11/12. Penulis sudah menghindari 9/12 G3 (jawaban di catatan HP) dan 13/12 G1 (sorotan) dengan memilih sudut "kabar susulan". Bagus.
- G2 dan 17/12 G2 ("kenalan sama orang di balik tokomu"): caption 2 sudah mendamaikan. Ada tabrakan kecil: 12/12 G1 memakai "akun pribadi" sebagai jenis akun (lawan akun profesional), sedangkan di sini artinya akun pemilik. Masih bisa dipahami, cukup jadi catatan.
- G3 dan 20/12 G1 ("Kalimat pertama caption terakhirmu isinya apa?"): kata "caption terakhirmu" gak dipakai, aman. G3 dan 12/12 G4 (mitos hashtag): tabrakan lewat "30 hashtag", beres dengan W1.
- **G4:** sudutnya "balasan komentar dibaca orang lain, jadi jaga nada". Ini sama dengan alasan inti 12/12 G2 ("Orang lain yang baca bisa mengira tokomu menutupi sesuatu") dan dekat dengan 5/12 G4 (nada balasan). Kerangka caption 4 "Di meja kasir…, Kolom komentar juga gitu" sama pola dengan 19/12 G1 caption ("Di toko, penjaga toko…, Di Instagram, yang jelasin itu caption"). Analogi toko fisik sudah dipakai di 3/12, 8/12, 11/12, 13/12, 15/12, 19/12, dan 21/12 (icip-icip). Hari ini juga 2 dari 4 gambar soal komentar (G1, G4), padahal 21/12 G4 dan 17/12 G3 juga soal komentar. Batch3 sendiri sudah mencatat "topik komentar sudah menumpuk di 21-23/12". Masalah ini datang dari tema yang sudah ditetapkan, jadi keputusannya di Sari (K1).
- Tema 24-31/12: gak ada yang kembar dengan 23/12. 24/12 malam (mitos "Pembeli gak baca caption") dekat dengan G3 soal caption, tapi sudutnya beda.

## Baca keras
- Caption 3: "Di dokumentasi Meta untuk developer (halaman IG User Media, dibuka 1 Desember 2026), batas caption 2.200 karakter, 30 hashtag, dan 20 tag akun." Ini kedengaran seperti laporan: istilah developer gak dijelasin, dan tanggal akses lebih cocok ditaruh di lembar sumber. "Halaman itu membahas posting lewat aplikasi lain" juga kaku. Versi perbaikan ada di W1.
- G1: "supaya nempel paling atas". Kalimatnya menggantung (paling atas di mana?). Versi perbaikan ada di W2.
- G2: "lebih cocok pindah ke akun pribadi". Postingan gak bisa dipindah antar-akun. Lebih tepat "ditaruh di" (catatan C1).
- G4, G2 isi: enak dibaca keras.

## Perbaikan WAJIB

**W1 (G3 + caption 3). Hapus 30 hashtag dan 20 tag akun, lalu sebut di gambar bahwa batas ini berlaku untuk aplikasi lain.**
Kalimat yang kena:
- Slide 3: "Menurut dokumentasi Meta untuk developer, satu caption maksimal 2.200 karakter, 30 hashtag, dan 20 tag akun."
- Caption 3: "Di dokumentasi Meta untuk developer (halaman IG User Media, dibuka 1 Desember 2026), batas caption 2.200 karakter, 30 hashtag, dan 20 tag akun. Halaman itu membahas posting lewat aplikasi lain, misalnya alat penjadwal, jadi batas di aplikasi Instagram bisa beda."

Pengganti siap pakai:
- Slide 3 isi: "Menurut dokumentasi Meta buat aplikasi lain, misalnya alat penjadwal, satu caption maksimal 2.200 karakter. Kalau posting langsung dari aplikasi Instagram, batasnya bisa beda."
- Caption 3: "Menurut dokumentasi Meta buat aplikasi lain, misalnya alat penjadwal, satu caption maksimal 2.200 karakter. Kalau posting langsung dari aplikasi Instagram, batasnya bisa beda, jadi cek lagi waktu ngetik. Cerita apa di tokomu yang butuh caption sepanjang itu? #UMKM #CaptionInstagram #TipsSosmed #UMKMIndonesia #autoaja"
- Judul, penutup, dan label tetap. Lembar sumber S1: tambahkan alasan angka hashtag dihapus (Génération NT 19/12/2025, batas lima hashtag).

**W2 (G1 + caption 1). Klaim "komentar sendiri bisa disematkan" harus bersumber, dan "paling atas" harus jelas.**
Kalimat yang kena: Slide 1 "Tulis kabarnya sebagai komentar, lalu sematkan (pin) supaya nempel paling atas."
- **Versi A** (kalau Penulis bisa menemukan sumber terbaca yang menyebut pemilik postingan bisa menyematkan komentarnya sendiri, dicatat di lembar sumber):
  - Slide 1 isi: "Tulis kabarnya sebagai komentar, lalu sematkan (pin) supaya nempel paling atas di kolom komentar. Misalnya warna baru udah datang atau jadwal kirim mundur."
  - Caption 1: "Kabar susulan, misalnya warna baru udah datang, bisa kamu tulis sebagai komentar lalu disematkan (pin) supaya muncul paling atas di kolom komentar, beda dengan menyematkan postingan di profil. Fitur sematkan komentar diumumkan Instagram Juli 2020, jadi letak tombolnya bisa beda di aplikasimu sekarang. Postingan mana yang lagi butuh kabar susulan? #UMKM #TipsSosmed #InstagramUMKM #UMKMIndonesia #autoaja"
- **Versi B** (kalau sumber gak ketemu; isinya cuma memakai yang didukung TNW):
  - Judul: "Komentar paling berguna malah tenggelam di bawah?"
  - Isi: "Sematkan (pin) komentar itu supaya nempel paling atas di kolom komentar. Misalnya komentar pembeli yang ngasih tips pakai barangmu, biar yang mampir belakangan langsung lihat."
  - Penutup: "Komentar mana di postinganmu yang pantas nempel paling atas?"
  - Caption 1: "Komentar yang disematkan (pin) nempel paling atas di kolom komentar, beda dengan menyematkan postingan di profil. Fitur ini diumumkan Instagram Juli 2020, jadi letak tombolnya bisa beda di aplikasimu sekarang. Komentar mana di postinganmu yang pantas nempel paling atas? #UMKM #TipsSosmed #InstagramUMKM #UMKMIndonesia #autoaja"
  - Label tetap "Sumber: The Next Web, 7 Juli 2020".

Semua kalimat pengganti W1, W2 versi A, dan W2 versi B sudah diuji di berkas uji scratchpad dengan `python3 alat/cek-bahasa.py --json --naskah`, hasilnya `[]`. Naskah final hasil revisi tetap wajib dicek ulang di putaran 2.

## Keputusan Sari
**K1 (G4).** Sudutnya kembar sebagian dengan 12/12 G2 dan 5/12 G4, kerangkanya sama dengan 19/12 G1, dan topik komentar menumpuk. Saran Satpam: ganti tema G4 (ANALOGI) ke topik yang bukan komentar dan bukan toko fisik, dengan logika yang sama seperti waktu 24/12 sore digeser. Kalau tema tetap dipertahankan, Satpam meloloskan G4 dengan catatan ini ditulis jujur di tabel. Isinya sendiri bersih dan gak ada klaim tanpa sumber.

## Catatan (tidak wajib)
- C1 G2 penutup dan caption 2: "lebih cocok pindah ke akun pribadi" diganti "lebih cocok ditaruh di akun pribadi" (sudah termasuk di uji A, lolos cek-bahasa).
- C2 Desainer: G1 dan G4 jangan menggambar komentar atau obrolan sebagai gelembung chat. Pakai ikon pin, daftar komentar datar, atau ilustrasi meja kasir dengan antrean. G4 jangan pakai etalase atau rak lagi, karena sudah dipakai 3/12 dan 15/12.
