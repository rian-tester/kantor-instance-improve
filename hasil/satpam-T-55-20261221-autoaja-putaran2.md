# Satpam T-55-20261221 autoaja, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Hari 20 eksperimen (Sen 21/12; jam autoaja 08.07 / 11.23 / 16.36 / 19.41).
Naskah: hasil/naskah-T-55-20261221-autoaja-final.json
SHA256 baru: 1dcc25db156792a9074c5ce96c4800e1f20dda262a40ce04cc3786b818793251
Pembanding putaran 1: hasil/naskah-T-55-20261221-autoaja-final-putaran1.json, SHA256 4a044741b6f28805571c584711aea37d9584dafcfe8ec06f0b46ed1ca0924fd3 (cocok dengan lembar putaran 1).
Lembar sumber: hasil/sumber-T-55-20261221-autoaja.md
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-55-penggantian.md (menang kalau bentrok), lembar putaran 1.

## Putusan: LOLOS DENGAN CATATAN
Enam perbaikan wajib putaran 1 terpasang persis, ditambah saran 7 (judul G1). Gak ada kalimat lain yang berubah di luar pengganti. Klaim bersumber G1 sekarang dikunci ke April 2023 dan cocok dengan artikel yang dibuka ulang. Ada dua catatan kecil soal bunyi (judul G3 dan kalimat pertama caption 4). Dua-duanya bukan soal klaim, dan kalimat penggantinya udah diuji cek-bahasa. Saranku dipasang sebelum desain. Kalau dipasang, jalankan cek-bahasa lagi dan catat SHA256 baru. Satpam cukup cek dua kalimat itu, gak perlu putaran 3 penuh.

## Hasil mesin
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261221-autoaja-final.json` keluar `[]` (0 temuan), dijalankan Satpam 1/12/2026 di berkas dengan SHA256 1dcc25db...
- cek-naskah belum bisa jalan (butuh index.html desain). Struktur dicek manual. Desainer wajib menjalankan cek-naskah dengan index.html + qc.json.
- Uji pengganti catatan: salinan naskah dengan dua pengganti di bawah terpasang (scratchpad Satpam, uji-pengganti-20261221-autoaja-p2.json) dijalankan `cek-bahasa --json --naskah`, keluar `[]`. Ini uji Satpam, bukan berkas final.

## Perbaikan wajib putaran 1: terpasang?
Dibandingkan langsung dengan berkas putaran 1 dan kalimat pengganti di lembar putaran 1.

| No | Perbaikan | Terpasang persis? | Bukti di berkas final |
|---|---|---|---|
| 1 | G1 isi dikunci ke April 2023 | Ya | "Link di bio itu tautan di profil Instagram yang bisa diketuk pembeli, misalnya ke WhatsApp toko. Pas diumumkan April 2023, satu bio bisa diisi sampai lima link." Kata "Sejak ... boleh" udah hilang. |
| 2 | Caption 1 kalimat kedua | Ya | "Menurut TechCrunch (18 April 2023), waktu itu Instagram mulai membolehkan sampai lima link di bio." |
| 3 | G3 isi + caption 3 | Ya | Isi "Postingan edukasi mirip icip-icip itu. Orang dapat ilmu kecil dulu, misalnya toko bangunan ngajarin cara milih cat tembok, sekalian kenal tokonya." Caption 3 sama persis dengan pengganti; "cara nyimpen kue" udah dibuang. |
| 4 | G2 penutup | Ya | "Udah lihat foto profil tokomu dari kolom komentar?" |
| 5 | G4 judul, isi, penutup, caption 4 | Ya | Judul "Pembeli muji produkmu, terus obrolannya berhenti?", isi "Habis balas makasih di komentar, coba nanya balik satu hal ringan, misalnya buat dipakai sendiri atau kado. Dari jawabannya, kamu tahu kebutuhan pembeli.", penutup "Pujian berikutnya mau kamu balas pakai pertanyaan apa?", caption 4 sama persis dengan pengganti. |
| 6 | Lembar sumber | Ya | Catatan S1 menulis kalimat slide dan caption yang dikunci ke April 2023, batas Desember 2026 belum terverifikasi, help.instagram.com terbaca kosong. Catatan gambar 3 dan 4 diperbarui. Ada tambahan "hasil pencarian ... ringkasan mesin pencari ... tidak dipakai sebagai bukti": jujur, gak nambah fakta ke naskah. |
| Saran 7 | G1 judul | Ya (dipakai) | "Link di bio itu buat apa?" |

Kalimat di luar pengganti: G2 judul/isi, G3 judul/penutup, G1 penutup, caption 2 sama persis dengan putaran 1. Gak ada perubahan liar.

## Tabel cek
| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur dan label sumber | Ya (manual) | teks[0] "autoaja.agency" di 4 gambar. G1 elemen terakhir "Sumber: TechCrunch, 18 Apr 2023" = field `sumber` persis. G2-G4 `sumber` "" tanpa label. Caption 4 baris urut G1-G4, tiap baris 3 kalimat + 5 hashtag. Tipe definisi/kesalahan/analogi/tips cocok dengan tema 21/12 batch 3. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Link di bio itu buat apa?" 6 kata (lembar putaran 1 salah hitung 5). G2 7. G3 "Pedagang kue kasih icip, kamu kasih apa?" 7. G4 "Pembeli muji produkmu, terus obrolannya berhenti?" 6. Semua pertanyaan/masalah. |
| 4 | Isi + penutup sekitar 20-30 kata | Ya | G1 27+5 = 32, G2 26+8 = 34, G3 21+9 = 30, G4 23+8 = 31. G1 dan G4 sedikit lewat 30, masih "sekitar"; G2 34 karena penutup wajib 4 nambah dua kata, isinya sendiri gak berubah. Gak menahan, Desainer cek muat di 1080 px. |
| 5 | Penutup spesifik | Ya | G1 "Link di biomu ngarah ke mana?", G2 "Udah lihat foto profil tokomu dari kolom komentar?", G3 "Ilmu kecil apa dari usahamu yang bisa kamu bagi?", G4 "Pujian berikutnya mau kamu balas pakai pertanyaan apa?". Semua nyambung ke isi gambarnya. |
| 6 | Sumber dibuka sendiri dan mendukung | Ya | Lihat bagian Sumber. |
| 7 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti/algoritma/jam | Ya | G2 pengamatan tampilan, bersyarat "Kalau logonya penuh tulisan". G3 analogi, contoh ilustrasi. G4 "Dari jawabannya, kamu tahu kebutuhan pembeli" saran ringan, bukan klaim data. Caption 4 "biar obrolannya lanjut" harapan, bukan janji angka. |
| 8 | Tanpa harga/promo/klaim produk/"terbaik" | Ya | Gak ada. |
| 9 | Register kamu/gak/udah | Ya | "kamu", "gak", "udah", "nanya balik" (udah seragam dengan tema), "ngajarin", "ngarah". Gak ada saja/tidak/sudah/Anda/lu. "tahu" (G4) vs "tau": brand gak mengatur, gak menahan. |
| 10 | Tanpa foto produk, tanpa gelembung chat, tanpa coretan | Ya (teks) | G4 sekarang tanpa kutipan komentar/balasan. Desainer: G4 jangan gelembung chat/mockup DM (lihat catatan Desainer). |
| 11 | Gak mengulang sudut/kerangka hari lain | Ya, catatan | Lihat Kemiripan. |
| 12 | Tes baca keras | Ya, dua catatan kecil | Lihat Tes baca keras. |
| 13 | Tanpa tanda pisah panjang, kutip rapi | Ya | Gak ada "—". Naskah 21/12 sekarang tanpa tanda kutip sama sekali (0 kutip melengkung). |

## Sumber S1 (dibuka ulang dengan WebFetch 1/12/2026)
URL: https://techcrunch.com/2023/04/18/instagram-takes-on-linktree-and-others-with-support-for-up-to-5-links-in-bio/
- Penulis "Sarah Perez", tanggal "April 18, 2023". Cocok dengan label "TechCrunch, 18 Apr 2023" dan caption "(18 April 2023)".
- "it will now allow users to add up to five links to their Instagram profile bios". Ketemu, cocok dengan kutipan lembar sumber.
- "users will tap “Edit profile,” then “Links,” then “Add external link.”" Ketemu.
- WhatsApp gak disebut di artikel. Lembar sumber udah mencatat contoh WhatsApp dari Penulis.

Penilaian:
- G1 "Pas diumumkan April 2023, satu bio bisa diisi sampai lima link." Didukung: kalimat terkunci ke waktu pengumuman, sesuai "announced on Tuesday it will now allow ... up to five links". Gak mengklaim batas Desember 2026.
- Caption 1 "waktu itu Instagram mulai membolehkan sampai lima link di bio." Didukung, sama alasannya.
- Definisi "tautan di profil Instagram yang bisa diketuk pembeli" penjelasan umum, sejalan dengan "links to their Instagram profile bios". Diterima.
- Batas lima link per 2026 tetap belum terverifikasi; naskah gak mengklaimnya. Aman.

## Kemiripan sudut dan kerangka
G1: judul baru "Link di bio itu buat apa?" gak lagi kembar dengan 14/12 "Pembeli nanya “bisa QRIS?” Maksudnya apa?" (gak ada frasa berkutip + "maksudnya apa"). Sama persis dengan tema batch 3 21/12 "DEFINISI: Link di bio itu buat apa?". Aman.

G3: kerangka tetap; bentrok 4/12 (cara merawat/nyimpen) udah hilang dari caption. 13/12 G3 "Tetangga bilang enak, kamu ikut beli?" analogi makanan juga, sudutnya testimoni. Aman.

G4 (yang ditanya Sari):
- vs 17/12 G3 "Ditanya “harga?”, kamu cuma balas “DM aja”?": kerangka kutipan komentar + "cuma balas" + kutipan balasan udah hilang. Judul baru tanpa kutipan, tipenya tips (17/12 kesalahan), penutup "Pujian berikutnya ..." beda dari "Komentar “harga?” terakhir di akunmu dijawab gimana?". Caption 4 gak lagi sejajar caption 3 17/12. Gak kembar.
- vs 14/12 G2 "Balasan DM terasa kaku? Coba sebut nama pembelinya" (contoh balasan berkutip): contoh di G4 sekarang tanpa kutip, sudut beda (nanya balik setelah pujian vs sebut nama di DM). Gak kembar.
- vs 7/12 G3 "Mau pajang chat pujian pembeli? Udah minta izin?" dan 13/12 G3 "bukan kamu yang muji produk sendiri": kata "pujian/muji" muncul lagi, tapi sudutnya testimoni dan izin, bukan balas komentar. Gak menahan.
- vs 24/12 (sudah digeser Sari): tema sekarang "TIPS: Ucapkan terima kasih ke pembeli lewat kartu atau bungkusan". G4 21/12 cuma nyebut "Habis balas makasih di komentar" sebagai langkah yang udah dilakuin, dan caption 4 bilang makasih "udah bagus". Gak bertentangan, salurannya beda (komentar vs kartu/bungkusan). Aman.
- vs 23/12 ANALOGI "Kolom komentar itu obrolan di meja kasir": G4 judul pakai "obrolannya berhenti", caption 4 "biar obrolannya lanjut". Ini urusan Penulis 23/12, bukan 21/12: jangan pakai "obrolan berhenti/lanjut" lagi di 23/12 (catatan putaran 1 masih berlaku).

## Tes baca keras
1. G3 judul "Pedagang kue kasih icip, kamu kasih apa?" lalu isi "Postingan edukasi mirip icip-icip itu." Dibacakan berurutan, kata "itu" menunjuk balik ke judul, tapi bendanya ganti nama dari "icip" ke "icip-icip". Pendengar sempat mikir dua hal beda. Orang ngomong juga lebih biasa "dikasih icip-icip" daripada "kasih icip" sebagai benda. Catatan A, pengganti di bawah.
2. Caption 4 "Bilang makasih ke pembeli yang muji itu udah bagus." Dibacakan, "pembeli yang muji itu" kebaca "pembeli yang tadi muji" lalu "udah bagus" jadi kayak nilai pembelinya. Kalimat ini pengganti dari Satpam putaran 1, jadi kesalahan ada di Satpam, bukan Penulis. Catatan B, pengganti di bawah.
3. G1 "Pas diumumkan April 2023, satu bio bisa diisi sampai lima link." Wajar diucapkan. Subjek "diumumkan" tersirat (fiturnya), masih jelas dari konteks. Lolos.
4. G1 menyebut "link di bio" tiga kali (judul, isi, penutup "biomu"). Untuk gambar definisi masih wajar, gak menahan.
5. G4 isi "coba nanya balik satu hal ringan, misalnya buat dipakai sendiri atau kado." Kedengaran kayak orang ngasih saran, lolos. "Dari jawabannya, kamu tahu kebutuhan pembeli." wajar.
6. G2 penutup baru "Udah lihat foto profil tokomu dari kolom komentar?" jelas, gak ambigu lagi.

## Catatan (disarankan dipasang sebelum desain; udah diuji cek-bahasa `[]`)
A. G3 judul, ganti
   "Pedagang kue kasih icip, kamu kasih apa?"
   jadi
   "Pedagang kue kasih icip-icip, kamu kasih apa?"
   Alasan: nama benda sama dengan isi ("icip-icip itu"), bunyinya lebih lazim. Tetap 7 kata. Isi, penutup, caption 3 gak berubah.
B. Caption baris 4, kalimat pertama, ganti
   "Bilang makasih ke pembeli yang muji itu udah bagus."
   jadi
   "Kalau pembeli muji produkmu, bilang makasih itu udah bagus."
   Alasan: buang salah baca "pembeli yang muji itu". Gak ada fakta baru; kalimat kedua dan ketiga caption 4 tetap.

Kalau Sari memilih gak memasang A/B, naskah tetap boleh lanjut ke desain dengan catatan ini ditulis di serahan.

## Catatan ke Desainer
- G1: label "Sumber: TechCrunch, 18 Apr 2023" 28 px satu baris. Angka "lima" dan "April 2023" jangan dipisah dari kalimatnya (angka nempel ke tanggal).
- G2: lingkaran foto profil kecil di samping baris komentar polos, bukan gelembung chat dan bukan kaca pembesar (15/12).
- G3: jangan pakai komposisi/ilustrasi 13/12 (tetangga/makanan).
- G4: bukan gelembung chat/mockup DM; misalnya ikon hati/pujian + tanda tanya, komposisi beda dari 17/12 G3 dan 7/12 G3.
- Kalau Desainer mengubah kalimat apa pun, Satpam cek versi baru sebelum render.

## Catatan ke Sari (di luar 21/12)
- 31/12 TIPS "Tulis ucapan terima kasih buat pembeli" dekat dengan 24/12 TIPS "Ucapkan terima kasih ke pembeli lewat kartu atau bungkusan" (jenis sama, topik sama, selisih 7 hari). Perlu dibedakan sudutnya saat nulis 31/12 (mis. ucapan tutup tahun di story/postingan, bukan kartu di paket), atau ganti tema.
- 23/12 ANALOGI komentar: hindari "obrolan berhenti/lanjut" (sekarang dipakai G4 21/12).

## Langkah berikutnya
1. (Disarankan) pasang catatan A dan B di hasil/naskah-T-55-20261221-autoaja-final.json.
2. Jalankan `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261221-autoaja-final.json` dan `sha256sum` berkas itu, catat di serahan.
3. Lanjut ke Desainer. Desainer jalankan cek-naskah dengan index.html + qc.json.
