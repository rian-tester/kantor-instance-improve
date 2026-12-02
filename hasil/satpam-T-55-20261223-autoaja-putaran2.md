# Satpam T-55, autoaja 23/12/2026 (hari 22), putaran 2

Diperiksa 02/12/2026 oleh Satpam (sesi terpisah dari Penulis). Aturan yang dipakai: brief-T-54-satpam.md, brief-T-54-penulis.md, dan brief-T-55-penggantian.md (yang terakhir menang), plus kitab-bahasa/ATURAN.md dan pasangan.md. Catatan: `brand/pasangan-bahasa.md` yang dirujuk ATURAN.md gak ada di folder brand, jadi bank pasangan pembeli gak bisa dicek.

## Putusan: BELUM LOLOS (2 perbaikan kecil, kalimat pengganti sudah siap dan sudah diuji)

Semua perbaikan putaran 1 terpasang persis (G1 versi B, G3 W1, G2 C1). Masalah yang tersisa ada di G4 yang baru, yaitu satu kalimat caption yang janggal kalau dibaca keras dan contoh kue yang mengulang tema 6/12 dan 21/12. Ada juga satu kesalahan Satpam sendiri di putaran 1: judul versi B untuk G1 ternyata kembar kerangka dengan 11/12 G2. Kalau W1 dan W2 dipasang persis, putaran 3 cukup mencocokkan teks dan menjalankan cek-bahasa ulang.

## Berkas yang diperiksa
- Naskah: `hasil/naskah-T-55-20261223-autoaja-final.json`
- SHA256: `b00897d52076eef1578d244c62ee0aaa8ddab068d5ce300e20cbf179a4bf3355`
- Pembanding putaran 1: `hasil/naskah-T-55-20261223-autoaja-final-putaran1.json`, SHA256 `3280fdbd3c7249085c9f67c9bcbfd068f7f3277977209d2eaa54c65c8d813178` (sama dengan yang dicatat di putaran 1)
- Sumber: `hasil/sumber-T-55-20261223-autoaja.md` (sudah direvisi 2/12, alasan penghapusan angka hashtag sudah dicatat)
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261223-autoaja-final.json` menghasilkan `[]`, 0 temuan
- cek-naskah belum bisa jalan karena `carousel/karya/T-55-20261223-autoaja/index.html` belum ada. Strukturnya aku cek manual.
- Kalimat pengganti W1 dan W2 sudah dipasang di berkas uji `/tmp/claude-1001/-home-kantor-kantor/240637ea-4a17-58ac-9ce2-5c4bc2e51267/scratchpad/uji-T-55-20261223-autoaja-p2.json`. Hasil `python3 alat/cek-bahasa.py --json --naskah <berkas uji>` adalah `[]`.

## Cocokkan perbaikan putaran 1 (teks naskah dibandingkan kata per kata dengan lembar putaran 1)

| Perbaikan | Elemen | Cocok persis? |
|---|---|---|
| W2 versi B | G1 judul "Komentar paling berguna malah tenggelam di bawah?" | Ya |
| W2 versi B | G1 isi "Sematkan (pin) komentar itu supaya nempel paling atas di kolom komentar. Misalnya komentar pembeli yang ngasih tips pakai barangmu, biar yang mampir belakangan langsung lihat." | Ya |
| W2 versi B | G1 penutup "Komentar mana di postinganmu yang pantas nempel paling atas?" | Ya |
| W2 versi B | Caption 1 (dari "Komentar yang disematkan" sampai "#autoaja") | Ya |
| W2 versi B | Label "Sumber: The Next Web, 7 Juli 2020" = field `sumber` | Ya |
| W1 | G3 isi "Menurut dokumentasi Meta buat aplikasi lain, misalnya alat penjadwal, satu caption maksimal 2.200 karakter. Kalau posting langsung dari aplikasi Instagram, batasnya bisa beda." | Ya |
| W1 | Caption 3 (dari "Menurut dokumentasi Meta" sampai "#autoaja") | Ya |
| W1 | Judul, penutup, dan label G3 tetap | Ya |
| C1 | G2 penutup dan caption 2 "lebih cocok ditaruh di akun pribadi" | Ya (dua-duanya) |
| K1 | G4 diganti total ke topik bukan komentar dan bukan toko fisik | Ya (sekarang soal pembuka video) |

## Tabel cek

| # | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur: teks[0] wordmark, label sumber terakhir, `sumber` sama persis, caption 4 baris urut | Ya | G1 dan G3 label = field `sumber`. G2 dan G4 sumbernya kosong, tanpa label. Ada 4 baris caption, masing-masing 3 kalimat + 5 hashtag |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 7 kata, G2 6, G3 5, G4 8 (pas di batas). Semuanya pertanyaan |
| 4 | Penutup spesifik, satu kalimat tanya utuh | Ya | Keempatnya satu kalimat tanya dan nyambung ke gambarnya. Penutup G4 "Momen apa dari usahamu yang pantas jadi adegan pembuka?" melunasi janji judul ("awal videomu gimana?") |
| 5 | Sumber dibuka ulang dan mendukung | Ya | S1 dan S2 dibuka ulang 02/12 (lihat bagian Sumber) |
| 6 | Gambar tanpa sumber bebas angka/sebab-akibat pasti/algoritma | Ya, ada catatan | G2 bersih. G4 gak memuat angka atau klaim algoritma, tapi ada generalisasi soal trailer di caption 4 (lihat W1) |
| 7 | Tanpa harga/promo/klaim produk, register kamu/gak/udah | Ya | Gak ada saja/tidak/sudah/Anda/lu. Kata baku di caption 4 ("memamerkan", "menyusul") masih bisa diterima, tapi ikut dirapikan di W1 |
| 8 | Tanpa topik foto produk dan gelembung chat | **Sebagian** | G4 bukan topik foto produk, tapi "kue yang udah dipotong" mengundang Desainer menggambar kue sebagai produk (W1) |
| 9 | Gak mengulang sudut/kerangka hari lain | **Tidak (G1, G4 sebagian)** | Lihat bagian Kemiripan |
| 10 | Tes baca keras | **Tidak (caption 4)** | Lihat bagian Baca keras |
| 11 | Panjang isi + penutup sekitar 20-30 kata | Sebagian | G1 34 kata (dari versi B Satpam, jadi 28 kata di W2), G2 26, G3 32, G4 28 |

## Sumber (dibuka ulang dengan WebFetch 02/12/2026)

**S1, Meta for Developers, IG User Media** (https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media)
- Terbuka. Isinya "Maximum 2200 characters, 30 hashtags, and 20 @ tags.", Graph API v27.0, untuk `POST /<IG_USER_ID>/media` (membuat container dalam proses content publishing).
- Naskah sekarang cuma memakai "2.200 karakter" dan sudah menyebut bahwa batas ini dari dokumentasi buat aplikasi lain. Jadi didukung dan batasnya jujur. Angka hashtag sudah hilang dari gambar dan caption.

**S2, The Next Web, 7 Juli 2020, Rachel Kaser** (https://thenextweb.com/news/instagram-now-lets-you-pin-3-comments-on-your-posts-heres-how)
- Terbuka. Ada kalimat "pluck up to three comments you most want to highlight out of the comments section" dan "After you pin each one, it'll be at the top of the comments section." Langkahnya berlaku "when you're on one of your IG posts", dan orang yang komentarnya disematkan dapat notifikasi.
- Isi G1 yang sekarang (menyematkan komentar pembeli supaya tampil paling atas di kolom komentar) didukung. Klaim "komentar sendiri bisa disematkan" sudah gak ada. Caption 1 menyebut Juli 2020 dan letak tombol yang bisa beda.

**G4 tanpa sumber:** gak ada klaim fakta soal Instagram atau penjualan. "Trailer biasanya memamerkan adegan paling seru duluan" adalah generalisasi soal film. Bagian "duluan"/urutan gak bisa dipegang, karena banyak trailer dibuka pelan lalu memuncak. Yang aman dari pengetahuan umum cuma "trailer berisi potongan adegan seru". Diperbaiki di W1. Kata "sering" gak ada di naskah.

## Kemiripan dengan hari lain

**G4 (trailer film) dan 6/12 G2 siang "Cuma posting barang jadi? Coba tunjukin proses bikinnya"**
- Sudutnya beda: 6/12 menyuruh menambah konten proses, sedangkan 23/12 mengatur urutan pembuka video. Jenisnya juga beda (TIPS lawan ANALOGI).
- Tapi porosnya sama, yaitu "hasil jadi lawan proses", dan contohnya sama-sama makanan (6/12 "adonan yang lagi kamu uleni", 23/12 "kue yang udah dipotong"). Pembaca 6/12 bisa merasa topiknya diulang atau malah dibalik. Kata "kue" juga baru dipakai 21/12 G3 ("Pedagang kue kasih icip-icip"), dua hari sebelumnya.
- Arah perbaikan (W1): ganti kata "hasil jadi" dengan "momen paling seru" supaya nyambung ke trailer, lalu pakai contoh usaha jasa yang bukan makanan (cuci sepatu). Ini menjauhkan G4 dari 6/12 dan dari risiko foto produk.

**G4 dan late30 23/12 G4 ("Level dua masih satu scene sama level satu?", analogi babak teater)**
- Akunnya beda, penontonnya beda, konsepnya juga beda (pembuka video lawan pembagian scene). Jadi gak kembar. Catatan buat Desainer: dua gambar malam hari yang sama ini sama-sama berbau panggung atau film, jadi jangan pakai ilustrasi tirai atau panggung di autoaja. Pakai ikon pita film atau tombol play.

**Bentuk analogi**
- Judul G4 "[analogi melakukan X], [kamu] gimana?" punya pola yang sama dengan 21/12 G3 "Pedagang kue kasih icip-icip, kamu kasih apa?" dan 13/12 G3 "Tetangga bilang enak, kamu ikut beli?". Isinya "bisa kayak trailer itu" juga sama pola dengan 21/12 "mirip icip-icip itu".
- Ini belum pelanggaran, karena judul analogi lain juga bervariasi (6/12 "Anggap papan petunjuk jalan", 11/12 "itu papan nama tokomu", 15/12 kejadian rak bawah). W1 sekaligus mengganti kalimat isi menjadi "Detik pertama video tokomu bisa jadi trailer" supaya gak mengulang rumus "X mirip/kayak Y itu".

**G1 dan 11/12 G2 "Postingan pentingmu udah tenggelam di profil?" (kesalahan Satpam putaran 1)**
- Judul versi B yang aku tulis "Komentar paling berguna malah tenggelam di bawah?" ternyata memakai kata kunci yang sama ("tenggelam") dan solusi yang sama ("sematkan (pin) ... paling atas"). Ini kerangka kembar dengan 11/12 G2, walaupun fiturnya beda dan caption 1 sudah membedakan. Kata "tenggelam" gak dipakai di tanggal autoaja lain.
- Arah perbaikan (W2): ganti judul dengan kejadian ("Ada pembeli yang ngasih tips bagus di komentar?"), lalu pendekkan isi. Penutup, caption, dan label tetap.

**G1 dan topik komentar lain (21/12 G4 balas pujian sambil nanya balik, 12/12 G2 jangan hapus kritik, 3/12 G4 balas komentar kemarin)**
- Gak kembar. Yang dibahas di sini fitur sematkan, bukan cara membalas. Hari ini cuma G1 yang soal komentar (setelah G4 diganti), jadi tumpukan topik komentar di 21-23/12 sudah turun.

**G2 dan G3:** gak ada perubahan dari putaran 1. Aman.

## Baca keras
- Caption 4 "Trailer film biasanya memamerkan adegan paling seru duluan, bukan adegan pemerannya bangun tidur." Kalau dibacakan, orang akan bertanya "maksudnya?". "Pemeran" artinya aktor, jadi kedengarannya seperti aktornya bangun tidur sungguhan. Kata "biasanya ... duluan" juga generalisasi tanpa sumber. Usulan: "Trailer film pamer potongan adegan seru supaya orang penasaran sama filmnya." (W1)
- Caption 4 "Video tokomu bisa pakai urutan yang sama, hasil jadinya duluan, proses bikinnya menyusul." Ini rangkaian koma yang terdengar seperti catatan dan "menyusul" agak kaku. Usulan ada di W1.
- G4 isi "Awal video tokomu bisa kayak trailer itu." Kalimat ini enak dibaca. Logikanya agak janggal karena trailer gak menunjukkan akhir film, sedangkan "hasil jadi" adalah akhir proses. Dengan "momen paling seru" analoginya lebih pas (W1).
- G4 judul "Trailer film buka pakai adegan seru, videomu gimana?" Bisa diucapkan, tapi "buka pakai" mengulang klaim urutan. Usulan ada di W1.
- G1 dari versi B enak dibaca, tapi isinya 34 kata (lebih dari 20-30). W2 memendekkannya.
- G2 dan G3 enak dibaca.

## Perbaikan WAJIB

**W1 (G4 + caption 4). Rapikan kalimat caption yang janggal, lepas generalisasi urutan trailer, dan ganti contoh kue.**
Kalimat yang kena:
- Slide 4 judul: "Trailer film buka pakai adegan seru, videomu gimana?"
- Slide 4 isi: "Awal video tokomu bisa kayak trailer itu. Tunjukin hasil jadinya dulu, misalnya kue yang udah dipotong, baru prosesnya."
- Caption 4: "Trailer film biasanya memamerkan adegan paling seru duluan, bukan adegan pemerannya bangun tidur. Video tokomu bisa pakai urutan yang sama, hasil jadinya duluan, proses bikinnya menyusul."

Pengganti siap pakai:
- Slide 4 judul: "Trailer film pamer adegan seru, awal videomu gimana?"
- Slide 4 isi: "Detik pertama video tokomu bisa jadi trailer. Tunjukin momen paling seru dulu, misalnya sepatu pelanggan yang udah bersih, baru cara nyucinya."
- Slide 4 penutup tetap: "Momen apa dari usahamu yang pantas jadi adegan pembuka?"
- Caption 4: "Trailer film pamer potongan adegan seru supaya orang penasaran sama filmnya. Di detik pertama video tokomu, coba tunjukin momen paling seru dulu, misalnya sepatu pelanggan yang udah bersih, baru cara nyucinya. Momen apa dari usahamu yang pantas jadi adegan pembuka? #UMKM #TipsSosmed #VideoJualan #UMKMIndonesia #autoaja"
- `sumber` tetap kosong. Lembar sumber gambar 4: ganti "kue yang udah dipotong" dengan "sepatu pelanggan yang udah bersih (usaha jasa cuci sepatu, contoh dari Penulis)" dan hapus kalimat "Trailer biasanya memamerkan adegan paling seru duluan".
- Judul 8 kata, isi + penutup 29 kata.

**W2 (G1, judul dan isi). Lepas kerangka "tenggelam, lalu sematkan ke atas" yang kembar dengan 11/12 G2.**
Kalimat yang kena:
- Slide 1 judul: "Komentar paling berguna malah tenggelam di bawah?"
- Slide 1 isi: "Sematkan (pin) komentar itu supaya nempel paling atas di kolom komentar. Misalnya komentar pembeli yang ngasih tips pakai barangmu, biar yang mampir belakangan langsung lihat."

Pengganti siap pakai:
- Slide 1 judul: "Ada pembeli yang ngasih tips bagus di komentar?"
- Slide 1 isi: "Sematkan (pin) komentar itu supaya nempel paling atas di kolom komentar, biar pembeli yang mampir belakangan langsung lihat tipsnya."
- Penutup, caption 1, label, dan `sumber` tetap persis.
- Judul 8 kata, isi + penutup 28 kata. Klaimnya tetap cuma "komentar yang disematkan tampil paling atas" (S2).

Kedua pengganti sudah diuji bersama di satu berkas uji (lihat bagian Berkas). Hasil cek-bahasa `[]`.

## Catatan (tidak wajib)
- C1 G3: isi + penutup 32 kata, sedikit lewat dari 30. Masih bisa dibaca karena batasan "aplikasi lain" wajib ada. Biarkan saja.
- C2 Desainer G4: jangan foto atau ilustrasi produk makanan. Pakai ikon pita film atau tombol play plus sepatu bergaris sederhana, tanpa tirai atau panggung (late30 hari yang sama memakai teater). G1: ikon pin + daftar komentar datar, jangan gelembung chat.
- C3 Kantor: `brand/pasangan-bahasa.md` dirujuk ATURAN.md tapi berkasnya gak ada. Ini buat Builder.

## Putaran 3
Kalau Penulis/Sari memasang W1 dan W2 persis, Satpam putaran 3 cuma perlu mencocokkan teks, menghitung SHA256 baru, dan menjalankan cek-bahasa. Gak ada sumber baru yang perlu dibuka.
