# Satpam T-55, autoaja, 18/12/2026 (hari 17), putaran 2

Diperiksa 01/12/2026 oleh Satpam (sesi terpisah dari Penulis). Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-54-penulis.md, ditimpa hasil/brief-T-55-penggantian.md. Putaran 1: hasil/satpam-T-55-20261218-autoaja-putaran1.md (BELUM LOLOS, 3 perbaikan wajib).

## Putusan: LOLOS DENGAN CATATAN

Tiga perbaikan wajib putaran 1 udah dikerjain semua. G1 gak berubah dan tetap lolos. Ada satu catatan sumber di caption 3: kalimatnya nyebut dokumen Meta seolah dokumen itu juga bilang postingan tampil di dua profil, padahal gak. Saran perbaikannya kecil dan gak wajib buat lanjut ke desain. Catatan lain buat Desainer.

## Berkas
- Naskah: hasil/naskah-T-55-20261218-autoaja-final.json
- SHA256 baru: `6dba6a768cb58e2602e4a477c6d3b47cdbc29deb08fdfcdd0c65dcba3743ea39` (putaran 1: `2c8c35f3…d854`)
- Sumber: hasil/sumber-T-55-20261218-autoaja.md (gak ada URL baru, bagian "Revisi setelah Satpam putaran 1" ditambah)

## Hasil alat
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261218-autoaja-final.json` → `[]`, 0 temuan.
- `cek-naskah.py` belum bisa jalan karena carousel/karya/T-55-20261218-autoaja/index.html belum ada. Struktur aku cek manual (lihat cek 6). Setelah Desainer selesai, jalankan: `python3 alat/cek-naskah.py hasil/naskah-T-55-20261218-autoaja-final.json carousel/karya/T-55-20261218-autoaja/index.html`.

## Cek 3 perbaikan wajib

### Perbaikan 1, G2 checklist: beres
| Yang dicek | Ya/Tidak | Bukti |
|---|---|---|
| Jangkar "sebelum buka toko" dilepas | Ya | Sekarang "Sambil ngopi, coba urutan ini:". Beda dari 14/12 G4 "Sebelum lampu toko dimatikan, coba cek ini:". |
| Butir story/jam buka diganti | Ya | Butir: "Setel alarm 10 menit dulu", "Lihat siapa aja pengikut barumu", "Catat satu ide buat posting", "Tutup aplikasi begitu alarm bunyi". Gak ada story (17/12 G1, 14/12 "Story buat besok pagi") dan gak ada jam buka (16/12 G2). |
| Penutup nyambung ke "urutan", bukan pola "Mana yang …" | Ya | "Langkah apa yang mau kamu tambah ke urutan ini?" Nyambung dan beda dari penutup 14/12 "Mana yang paling sering kelewat di tokomu?". |
| Kembar 5/12 "Tulis satu ide buat tiap hari" | Gak kembar | 5/12 G1 itu nyiapin konten seminggu sekali duduk (judul "Tiap hari bingung mau posting apa?"). 18/12 cuma satu butir "Catat satu ide buat posting" di dalam rutinitas pagi yang dibatasi alarm. Kata-katanya mirip, tapi sudut dan kerangkanya beda. Catatan Desainer: jangan pakai ilustrasi buku catatan/daftar ide yang sama dengan 5/12. |
| "Lihat siapa aja pengikut barumu" tujuannya jelas? | Cukup | Kalau dibaca keras, kedengarannya wajar, tapi gak ada "buat apa"-nya. Di daftar 10 menit pagi, artinya masih bisa ditangkap (kenal siapa yang baru ngikutin toko), dan butir ini gak bikin klaim apa pun. Gak wajib diubah. Kalau Penulis mau mempertajam tanpa nambah panjang, contohnya "Sapa satu pengikut barumu" (tetap 4–5 kata, gak menjanjikan hasil). |
| Panjang | Ya | Pengantar 5 + butir 5+5+5+5 + penutup 9 = 34 kata (putaran 1: 42). Masuk toleransi 31–35. |
| Caption 2 disesuaikan | Ya | "Sambil ngopi, setel alarm, lihat pengikut baru, catat satu ide posting, lalu tutup aplikasinya begitu alarm bunyi. Langkah apa yang mau kamu tambah ke urutan ini?" 3 kalimat + 5 hashtag, cocok dengan gambar. |
| "10 menit" tanpa sumber | Boleh | Ini batas waktu yang disarankan, bukan statistik. Gak ada klaim hasil. |

### Perbaikan 2, G4 ajakan tag: beres
| Yang dicek | Ya/Tidak | Bukti |
|---|---|---|
| Ajakan dijangkar ke benda fisik, bukan chat | Ya | "Coba selipkan kartu kecil di paket, isinya “Kalau sempat foto, tandai @tokomu ya.”" Sekarang bisa digambar sebagai kartu di dalam kardus kiriman, jadi gak perlu gelembung chat. |
| Nyerempet 16/12 G3 ("Nama akunmu udah ada di nota atau kantong belanja?") | Dekat, tapi masih beda | 16/12: pembeli yang datang langsung ke toko diajak follow lewat nama akun di nota/kantong. 18/12: pembeli paket online diajak menandai toko waktu posting barangnya. Teksnya beda (paket vs nota/kantong, tag vs follow). Risikonya ada di gambar: jangan sampai jadi kantong belanja atau nota bertulisan nama akun. Lihat catatan Desainer. |
| Panjang | Ya | Isi 25 + penutup 8 = 33 kata. |
| Caption 4 disesuaikan | Ya | "Coba selipkan kartu kecil di paket, isinya “Kalau sempat foto, tandai @tokomu ya.” Kalimat di kartu versi tokomu bakal kayak gimana?" 3 kalimat + 5 hashtag. Penutup caption ("Kalimat di kartu …") dan gambar ("Kalimat ajakan tag …") beda tipis, tapi maksudnya sama. Gak masalah. |
| Klaim tanpa sumber | Aman | "orang yang lihat jadi tahu barangnya dari mana" itu fungsi tag, bukan klaim jangkauan. Gak berubah dari putaran 1. |

### Perbaikan 3, G3 fakta collab: beres, ada satu catatan di caption
| Yang dicek | Ya/Tidak | Bukti |
|---|---|---|
| Panjang isi + penutup | Ya | "Bisa, namanya postingan kolaborasi (collab). Caranya, undang akun lain waktu menandai orang. Kalau diterima, postingan tampil di profil kalian berdua, like dan komentarnya juga digabung." = 25 kata, plus penutup "Usaha mana di dekatmu yang cocok diajak posting bareng?" = 9 kata. Total 34 (putaran 1: 37). |
| Tiga syarat bersumber masih ada | Ya | (a) undang waktu menandai, (b) harus diterima, (c) tampil di dua profil, like dan komentar gabung. Semua ada. |
| Klaim gak diperkuat | Ya | Tetap "bisa". Gak ada jumlah kolaborator, collab di story, atau janji jangkauan. Kalimat "content will be shared to both sets of followers" di TechCrunch juga gak dipakai buat bikin klaim jangkauan. Bagus. |
| Label = field `sumber` | Ya | "Sumber: TechCrunch 2021, Meta Developers" (40 karakter), elemen terakhir, sama persis. |
| Caption 3 | Ya, dengan catatan | 3 kalimat + 5 hashtag. Kalimat pertama 28 kata (jadi bukan ~25 seperti di brief), dua kalimat berikutnya 7 dan 9 kata. Kata "jadi" yang bikin sebab-akibatnya kebalik udah dibuang: batasnya sekarang jadi kalimat sendiri, "Tampilan di aplikasimu sekarang bisa sedikit beda." **Catatan atribusi:** "Menurut berita TechCrunch 2021 dan dokumen Meta untuk developer, postingan kolaborasi (collab) bisa tampil di profil dua akun sekaligus …, dengan like dan komentar yang digabung." Kalimat ini bikin dua sumber kedengaran sama-sama bilang soal dua profil dan like/komentar gabung. Padahal dokumen Meta gak bilang itu (lihat Sumber). Ini gak bikin klaimnya salah, karena TechCrunch mendukung penuh dan label gambar jujur. Tapi atribusinya lebih kuat dari sumber aslinya. Lihat catatan 1. |

## Tabel cek lengkap

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | Pola anti-slop | Ya, bersih | Gak ada pembuka pasaran, "Namun", "Anda", tanda pisah panjang, atau daftar tiga yang dipaksain. |
| 2 | Harga/promo/klaim produk/"terbaik" | Ya, gak ada | |
| 3 | Register kamu/gak/aja | Ya, konsisten | "Gak harus kok" (G1), "siapa aja" (G2), "tokomu gak ditandai" (G4). Gak ada saja/tidak/sudah/Anda/lu di gambar maupun caption. |
| 4 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "“Harus posting tiap hari”" (4), G2 "Pagi cuma punya 10 menit buat sosmed toko?" (8), G3 "Satu postingan bisa tampil di dua akun?" (7), G4 "Pembeli posting barangmu, tapi tokomu gak ditandai?" (7). Judul gak berubah dari putaran 1. |
| 5 | Penutup spesifik | Ya, semua | G2 udah nyambung ke kata "urutan". |
| 6 | Struktur teks[0] wordmark, judul, isi, penutup, label | Ya | Semua diawali "autoaja.agency". Cuma G3 yang pakai label, dan labelnya elemen terakhir. Field `sumber` G1, G2, G4 kosong. G2 checklist: pengantar, 4 butir yang semuanya kalimat pendek utuh, lalu penutup. |
| 7 | Caption 4 baris urut, maks 3 kalimat + 3–5 hashtag | Ya | Masing-masing 3 kalimat + 5 hashtag, urutannya G1 sampai G4. |
| 8 | Minimal 1 gambar bersumber, URL dibuka ulang | Ya (G3) | Lihat Sumber. |
| 9 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat/algoritma | Ya | "10 menit" di G2 itu saran. G1 gak nyentuh algoritma. Fungsi tag di G4 bukan klaim jangkauan. |
| 10 | Panjang isi+penutup (patokan 20–30, toleransi 31–35) | Ya | G1 34, G2 34, G3 34, G4 33. |
| 11 | Gak ngulang sudut/kerangka hari lain | Ya | Kerangka G2 udah beda dari 14/12. G4 dekat 16/12 G3, tapi sudutnya beda (lihat atas). G1 dan G3 sama kayak putaran 1. |
| 12 | Tes baca keras | Ya | Lihat bawah. |
| 13 | Tanpa foto produk / gelembung chat | Ya | G4 sekarang pakai kartu di paket. |

## Sumber (dibuka ulang dengan WebFetch, 01/12/2026)

S1 https://techcrunch.com/2021/10/19/instagram-is-adding-collabs-new-music-features-for-reels-desktop-posting-and-more/ bisa dibuka. Penulis Sarah Perez, 19 Okt 2021. Kutipan yang ketemu:
- "users can invite another account to be a collaborator from the tagging screen on Instagram" → "undang akun lain waktu menandai orang"
- "If the other person accepts, both accounts will appear in the post or the Reels header" → "Kalau diterima"
- "the post or Reel will appear on both their Profile Grids" → "tampil di profil kalian berdua"
- "it will have a shared view count, like count and comment thread" → "like dan komentarnya juga digabung"
- "Instagram describes this feature as a "test"" → batasnya: berita 2021 dan statusnya masih uji coba. Batas ini udah ditulis lewat "2021" di label dan "Tampilan di aplikasimu sekarang bisa sedikit beda." di caption.

S2 https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-facebook-login/collaboration bisa dibuka. Kutipan yang ketemu:
- "You are able to accept or decline a collaboration invite."
- "only media created by other users where the user has been added and accepted as a collaborator"
- "Collaborative media supports Feed Image, Reels and Carousel objects." / "Stories is not supported."
- Dokumen ini GAK bilang postingan tampil di dua profil, dan GAK bilang like/komentar digabung. Yang ada malah "The media owner can disable showing likes, comments, views, reposts, and shares." Ini gak bertentangan dengan "digabung", tapi juga gak mendukungnya.

Penilaian: S1 mendukung semua klaim di G3. S2 cuma mendukung soal undangan bisa diterima atau ditolak, plus bukti fitur ini masih ada sekarang. G3 lolos.

## Tes baca keras
- G2 "Sambil ngopi, coba urutan ini:" lalu "Langkah apa yang mau kamu tambah ke urutan ini?". Kedengaran kayak orang ngomong, dan sekarang nyambung.
- G2 "Lihat siapa aja pengikut barumu". Wajar, cuma tujuannya gak disebut (lihat atas, gak wajib).
- G3 "Caranya, undang akun lain waktu menandai orang." Wajar.
- G4 "Dengan tag (menandai akun), orang yang lihat jadi tahu barangnya dari mana." Agak kayak kalimat penjelasan, tapi masih kedengaran wajar dan gak kaku. Aman.
- Caption 3 kalimat pertama 28 kata, panjang kalau dibaca sekali napas. Ikut diberesin kalau Penulis ngerjain catatan 1.

## Catatan (gak wajib, gak nahan lanjut ke desain)
1. **Caption 3, atribusi.** Kalimat yang kena: "Menurut berita TechCrunch 2021 dan dokumen Meta untuk developer, postingan kolaborasi (collab) bisa tampil di profil dua akun sekaligus kalau undangannya diterima, dengan like dan komentar yang digabung." Arah: sebut TechCrunch aja sebagai sumber soal dua profil dan like/komentar, Meta cukup buat "undangan bisa diterima". Contoh bentuknya (Penulis yang nulis kalimatnya): "Menurut berita TechCrunch 2021, postingan collab bisa tampil di profil dua akun, dengan like dan komentar digabung. Undangannya bisa diterima atau ditolak (dokumen Meta untuk developer), dan tampilan di aplikasimu sekarang bisa sedikit beda. Usaha mana …". Tetap 3 kalimat, kalimat pertamanya juga jadi lebih pendek. Kalau diubah, jalankan ulang cek-bahasa dan catat SHA256-nya. Cukup Satpam cek kalimat caption 3 itu aja, gak perlu putaran penuh.
2. **G2 butir pengikut baru:** kalau mau dipertajam, lihat saran di tabel perbaikan 1. Ini pilihan.
3. **Desainer:**
   - G4: gambar kartu kecil di dalam kardus/paket kiriman. JANGAN pakai kantong belanja, nota, atau struk, karena itu ilustrasi 16/12 G3. Tanpa gelembung chat, tanpa foto produk.
   - G3/G4: jangan pakai ikon "@" atau layar tag yang kembar satu sama lain, juga dengan 19/12 G3 dan 20/12 G4.
   - G1: komposisinya harus beda dari mitos berkutip di 14/12 G1, 16/12 G3, dan 20/12 G3.
   - G2: jangan pakai ilustrasi buku catatan atau daftar ide yang sama dengan 5/12 G1, dan bedain juga dari checklist 14/12 G4. Jam alarm dan cangkir kopi bisa jadi jangkar visual.
   - Kalau Desainer ngubah kalimat apa pun, Satpam cek versi barunya sebelum render dan penilaian.
4. Setelah desain: jalankan cek-naskah dengan index.html (perintahnya ada di bagian Hasil alat).
