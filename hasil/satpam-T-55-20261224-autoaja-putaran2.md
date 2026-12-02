# Satpam T-55-20261224 autoaja, putaran 2 (ringan)

Tanggal cek: 2/12/2026. Hari 23 eksperimen (Kam 24/12).
Naskah: hasil/naskah-T-55-20261224-autoaja-final.json
SHA256: 5143f6fbb7f05fad6877339615e6259390ddef28492354a2068a75cc7ed6fa3e (dicek `sha256sum`)
Pembanding putaran 1: hasil/naskah-T-55-20261224-autoaja-final-putaran1.json, SHA256 4b19f9614bde70d8d06996acc0e5ef2e110d8d6ab1494fb85066311db62b4db4
Lembar sumber: hasil/sumber-T-55-20261224-autoaja.md
Aturan: hasil/satpam-T-55-20261224-autoaja-putaran1.md, hasil/brief-T-54-satpam.md, hasil/brief-T-55-penggantian.md.

## Putusan: LOLOS
Dua perbaikan wajib dan saran A dari putaran 1 terpasang persis. G2 dan G4 gak berubah. cek-bahasa `[]`. Sumber gak dibuka lagi, karena kalimat yang menyebut fakta S1 (isi G1, kutipan Meta di caption 1) gak berubah. Kalimat yang diganti cuma pertanyaan penutup dan catatan Penulis, gak ada fakta baru.

## Hasil mesin
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261224-autoaja-final.json` (Satpam, 2/12/2026): `[]`, 0 temuan, pada SHA256 5143f6fb...
- cek-naskah masih menunggu carousel/karya/T-55-20261224-autoaja/index.html. Desainer wajib jalankan dengan index.html + qc.json.

## Cocokkan pengganti satu per satu (final vs putaran 1)
| No | Bagian | Putaran 1 | Final | Sama persis dengan pengganti Satpam? |
|---|---|---|---|---|
| 1 | G1 penutup (teks[3]) | "Pesan pertama dari tokomu bakal apa?" | "Kamu pernah gabung saluran kayak gini?" | Ya (wajib 1) |
| 2 | Caption 1 kalimat 2-3 | "... tapi gak bisa kirim pesan, dan tampilannya di aplikasimu sekarang bisa beda." | "... tapi gak bisa kirim pesan. Tampilannya di aplikasimu sekarang bisa aja beda." | Ya (wajib 2) |
| 3 | Caption 1 penutup | "Pesan pertama dari tokomu bakal apa?" | "Kamu pernah gabung saluran kayak gini? Isinya apa?" | Ya (wajib 1). Caption 1 lengkap sama huruf per huruf dengan versi lengkap di lembar putaran 1. |
| 4 | G3 penutup (teks[2]) | "Pesanan berikutnya mau kamu kasih tulisan apa?" | "Pembeli mana yang paling pengin kamu tulisin duluan?" | Ya (saran A) |
| 5 | Caption 3 penutup | "Pesanan berikutnya mau kamu kasih tulisan apa?" | "Pembeli mana yang paling pengin kamu tulisin duluan?" | Ya (saran A) |
| 6 | G4 slide dan caption 4 | "misalnya sandal ukuran 42 udah ada lagi" | sama | Ya, gak berubah dari putaran 1. Gak ada "bisa dikirim hari Minggu" di berkas mana pun. |
| 7 | G2, label sumber G1, judul semua gambar, tagar | - | sama | Ya, gak berubah |

## Cek tambahan
| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| A | G4 caption dan slide konsisten | Ya | Slide: "Coba tulis satu info yang cuma ada di caption, misalnya sandal ukuran 42 udah ada lagi. Lalu catat berapa pembeli yang nyebut info itu waktu chat." / "Kira-kira, berapa yang bakal nyebut?". Caption 4: "Tulis satu info yang cuma ada di caption, misalnya sandal ukuran 42 udah ada lagi, lalu catat berapa pembeli yang nyebut info itu waktu chat. Kira-kira, berapa yang bakal nyebut?" Contoh, langkah uji, dan penutup sama. |
| B | Jumlah kata isi + penutup | G1 34, G2 24, G3 34, G4 31 | G1 28+6, G3 26+8. Lewat sedikit dari 30, gak menahan. Membuang "yang gabung" di isi G1 tetap opsional (jadi 32). Satpam menyarankan TETAP dipakai: "pengikut yang gabung" sesuai sumber ("After joining the channel, followers...") dan nyambung ke penutup "gabung saluran". Buang cuma kalau Desainer kehabisan ruang di 1080 px; kalimat jadi "Pas diumumkan Februari 2023, pengikut bisa kasih reaksi, tapi gak bisa kirim pesan." |
| C | Penutup G1 gak lagi menganggap toko bisa bikin saluran | Ya | "Kamu pernah gabung saluran kayak gini?" menanyakan pengalaman sebagai pengikut, sesuai yang didukung S1. |
| D | Catatan Penulis terpisah dari kutipan Meta | Ya | "Tampilannya di aplikasimu sekarang bisa aja beda." kalimat sendiri setelah kutipan "Menurut Meta Newsroom ...". |
| E | Register | Ya | Kata baru: kamu, kayak, gini, aja, pengin, tulisin. Gak ada saja/tidak/sudah/Anda/lu. |
| F | Penutup G3 gak kembar bentuk dengan 18/12 | Ya | 18/12 "Kalimat ajakan tag versi tokomu bakal kayak gimana?" vs 24/12 "Pembeli mana yang paling pengin kamu tulisin duluan?" (milih orang, bukan nyusun kalimat). |
| G | Lembar sumber sesuai naskah final | Ya | S1 kolom batas: "tidak menyebut siapa yang boleh bikin saluran; caption 1 menyebut tampilan di aplikasi sekarang bisa beda" tetap benar untuk naskah final (penutup baru gak menyebut toko bikin saluran; caption tetap menyebut tampilan bisa beda). Label "Sumber: Meta Newsroom, 16 Feb 2023" sama. Catatan G2-G4 tetap cocok. Gak perlu teks pengganti. |

## Tes baca keras (kalimat baru saja)
1. "Kamu pernah gabung saluran kayak gini?" Wajar, kayak nanya ke teman. Lolos.
2. Caption 1 "Tampilannya di aplikasimu sekarang bisa aja beda. Kamu pernah gabung saluran kayak gini? Isinya apa?" Wajar, napas pendek. Lolos.
3. "Pembeli mana yang paling pengin kamu tulisin duluan?" Wajar. Lolos.
4. Caption 3 "... cukup satu kalimat yang nyebut barang pesanan pembeli. Pembeli mana yang paling pengin kamu tulisin duluan?" Kata "pembeli" nempel dua kali di sambungan kalimat. Masih wajar diucapkan, gak menahan, gak perlu diubah.

## Catatan ke Desainer (tetap dari putaran 1)
- Tanpa gelembung chat, mockup DM, foto produk, coretan. G1 jangan gambar tampilan aplikasi atau tulis "khusus akun bisnis". G3 jangan kartu kecil seperti 18/12. G4 jangan kutipan mitos atau kaca pembesar.
- Kalau Desainer mengubah kalimat apa pun (termasuk buang "yang gabung"), catat SHA256 baru dan jalankan cek-bahasa lagi; Satpam cek sebelum render.

## Catatan ke Sari (tetap dari putaran 1)
- 31/12 TIPS terima kasih: jangan paket, nota, kartu, atau komentar. 28/12 MITOS: jangan kerangka "Yakin ...?" + uji kecil. Topik caption istirahat minimal seminggu.
