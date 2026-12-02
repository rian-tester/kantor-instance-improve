# Satpam T-55-20261221 autoaja, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Hari 20 eksperimen (Sen 21/12; jam autoaja 08.07 / 11.23 / 16.36 / 19.41).
Naskah: hasil/naskah-T-55-20261221-autoaja-final.json
SHA256: 4a044741b6f28805571c584711aea37d9584dafcfe8ec06f0b46ed1ca0924fd3
Lembar sumber: hasil/sumber-T-55-20261221-autoaja.md
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-54-penulis.md, hasil/brief-T-55-penggantian.md (menang kalau bentrok), brand/brief.md, brand/selera-autoaja.md, brand/sistem-desain-autoaja.md.
Pembanding sudut: hasil/eksperimen-jam-posting-tabel.md (2-16/12), naskah autoaja T-54 3/12, 4/12, 11/12, 12/12, 13/12, 14/12, 15/12, naskah T-55 autoaja 17-20/12 (final), hasil/eksperimen-jam-posting-batch3-20261201.md (22-31/12), lembar Satpam 17/12 putaran 2 dan 3.

## Putusan: BELUM LOLOS
Dua gambar kena perbaikan wajib. G4 kerangkanya masih kembar dengan G3 17/12 (udah ditandai Satpam 17/12 di putaran 2 dan 3, belum diubah). G1 klaim angka dibaca sebagai "masih berlaku sekarang", padahal sumber cuma berita April 2023. G3 perlu dirapikan (contoh kue dobel dan dekat 4/12, satu kalimat kaku). G2 lolos dengan satu perbaikan kecil di penutup. Kalimat pengganti siap pakai ada di bawah dan udah diuji cek-bahasa.

## Hasil mesin
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261221-autoaja-final.json` keluar `[]` (0 temuan).
- cek-naskah belum bisa jalan (butuh index.html desain). Struktur dicek manual. Desainer wajib menjalankan cek-naskah dengan index.html + qc.json.
- Uji pengganti: salinan naskah dengan semua pengganti di bawah terpasang (scratchpad Satpam, uji-pengganti-20261221-autoaja.json) dijalankan `cek-bahasa --json --naskah`, keluar `[]`. Itu uji Satpam, bukan berkas final. Setelah dipasang, jalankan cek-bahasa lagi di berkas final dan catat SHA256 baru.

## Tabel cek
| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur dan label sumber | Ya (manual) | teks[0] "autoaja.agency" di 4 gambar. G1 elemen terakhir "Sumber: TechCrunch, 18 Apr 2023" = field `sumber` (32 karakter, muat satu baris). G2-G4 `sumber` "" tanpa label. Caption 4 baris urut G1-G4, tiap baris 3 kalimat + 5 hashtag. Tipe definisi/kesalahan/analogi/tips cocok dengan tema 21/12 batch 3. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "“Cek link di bio” itu maksudnya apa?" 6 kata. G2 "Logo tokomu masih kebaca di foto profil?" 7. G3 "Pedagang kue kasih icip, kamu kasih apa?" 7. G4 "Komentar “bagus kak” cuma kamu balas “makasih”?" 7. Semua bentuk pertanyaan/masalah. |
| 4 | Isi + penutup sekitar 20-30 kata | Ya | G1 26+5, G2 26+6, G3 23+9, G4 23+9. |
| 5 | Penutup spesifik | Ya, G2 catatan | G1 "Link di biomu ngarah ke mana?", G3 "Ilmu kecil apa dari usahamu yang bisa kamu bagi?", G4 "Komentar terbaru di postinganmu mau kamu tanya balik apa?" spesifik. G2 "Udah lihat fotomu dari kolom komentar?": "fotomu" bisa dibaca foto diri, bukan foto profil toko (wajib 4). |
| 6 | Sumber dibuka sendiri dan mendukung | Sebagian (G1) | Kutipan ketemu, tapi "boleh sampai lima link" ditulis seperti masih berlaku 2026. Lihat bagian Sumber dan wajib 1. |
| 7 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti/algoritma/jam | Ya | G2 "Foto profil tampil kecil di samping komentar dan story" pengamatan tampilan aplikasi, tanpa angka piksel; "nama toko jadi susah dibaca" bersyarat ("Kalau logonya penuh tulisan"). G3 analogi, contoh ilustrasi. G4 saran; caption 4 "sering berhenti di situ" lunak. Gak ada klaim jangkauan/algoritma. |
| 8 | Tanpa harga/promo/klaim produk/"terbaik" | Ya | Gak ada. WhatsApp/Instagram disebut sebagai platform, bukan klaim merek. |
| 9 | Register kamu/gak/udah | Ya | "kamu", "gak", "udah", "biomu", "tokomu", "ngarah", "nyimpen". Gak ada saja/tidak/sudah/Anda/lu. Campuran kecil: G4 "tanya balik" vs tema "nanya balik"; di pengganti diseragamkan "nanya balik". |
| 10 | Tanpa foto produk, tanpa gelembung chat, tanpa coretan | Ya (teks) | Gak ada topik foto produk. G4 contoh balasan ditulis sebagai kutipan; pengganti wajib 5 malah membuang kutipannya. Desainer: G2 jangan pakai mockup kolom komentar berbentuk gelembung chat; G4 jangan gelembung chat atau mockup DM. |
| 11 | Gak mengulang sudut/kerangka hari lain | Tidak (G4), catatan (G1, G2, G3) | Lihat Kemiripan. |
| 12 | Tes baca keras | G3 tidak; lainnya ya | Lihat Tes baca keras. |
| 13 | Tanpa tanda pisah panjang, kutip melengkung | Ya | Gak ada "—". Kutip “ ” dipakai di G1, G4, caption 4. |

## Sumber S1 (dibuka ulang dengan WebFetch 1/12/2026)
URL: https://techcrunch.com/2023/04/18/instagram-takes-on-linktree-and-others-with-support-for-up-to-5-links-in-bio/
- Penulis Sarah Perez, tanggal April 18, 2023. Ketemu, cocok dengan label "TechCrunch, 18 Apr 2023".
- "it will now allow users to add up to five links to their Instagram profile bios". Ketemu, cocok dengan kutipan lembar sumber.
- Langkah "Edit profile" lalu "Links" lalu "Add external link". Ketemu.
- WhatsApp gak disebut di artikel. Benar, lembar sumber udah menulis contoh WhatsApp itu dari Penulis.
- Coba cek batas terkini di https://help.instagram.com/1092571251498540: halaman cuma kebaca "Help Center", isi kosong. Jadi batas lima link per Desember 2026 belum terverifikasi.

Penilaian:
- Definisi "tautan di profil Instagram yang bisa diketuk pembeli": penjelasan umum, sejalan dengan "links to their Instagram profile bios". Diterima.
- G1 "Sejak April 2023, isinya boleh sampai lima link." dan caption 1 "sejak saat itu Instagram membolehkan sampai lima link di bio": kata "sejak" dan "boleh" (masa kini) bikin kalimat bilang batasnya masih lima sekarang. Sumber cuma mendukung pengumuman April 2023. Lembar sumber sendiri mencatat ada paket berbayar Meta dengan lebih dari lima link dan batas 2026 belum dicek. Belum kebukti untuk masa kini = wajib dilemahkan ke waktu sumber (wajib 1-2).

## Kemiripan sudut dan kerangka
G1 (DEFINISI link di bio):
- 11/12 G4 "Nomor WA di profil udah gak aktif?" (link bio rusak, "coba ketuk sendiri link dan nomor di profilmu"), 7/12 G2 (contoh "Pesan lewat WA, link di bio", link wa.me), 3/12 G2 checklist bio, 11/12 G1 bio papan nama. Sudut G1 beda: definisi + jumlah link, bukan cek link rusak atau isi bio. Aman. Contoh "ke WhatsApp toko" nyerempet 7/12, masih wajar.
- Kerangka judul "“Cek link di bio” itu maksudnya apa?" kembar dengan 14/12 DEFINISI "Pembeli nanya “bisa QRIS?” Maksudnya apa?" (frasa berkutip + "maksudnya apa?", jenis sama, selisih 7 hari). Catatan, pengganti di saran 7.

G2 (KESALAHAN foto profil):
- 15/12 G3 KESALAHAN "Tulisan di gambar harus di-zoom dulu?" intinya juga tulisan kekecilan susah dibaca, penutupnya juga cek dari tampilan kecil ("lihat gambarnya dari HP yang dipegang sejauh satu lengan"). Jenis sama, selisih 6 hari. Objeknya beda (foto profil vs gambar postingan) dan temanya ditetapkan Sari, jadi gak menahan. Desainer jangan pakai ilustrasi kaca pembesar/zoom seperti 15/12; tampilkan lingkaran foto profil kecil di samping baris komentar (bukan gelembung chat).
- Kata "story" di G2 cuma tempat foto profil muncul, gak nyentuh topik story 24 jam 17/12 G1. Aman.

G3 (ANALOGI postingan edukasi):
- 17/12 G2 final udah gak pakai "cara merawat" (diganti "produk baru" dan "kenalan sama orang di balik tokomu"), jadi bentrok 17/12 yang dicatat Satpam 17/12 putaran 3 sudah hilang.
- Masih dekat 4/12 G3 DEFINISI evergreen: contoh "cara merawat produk atau cara pesan" dan penutup "Konten apa di tokomu yang masih berguna sampai tahun depan?". Caption 3 21/12 "toko kue bisa berbagi cara nyimpen kue biar gak cepat keras" itu contoh "cara merawat/nyimpen" yang sama. Di slide cuma "cara milih cat tembok", jadi slide aman; caption yang perlu dibersihkan (wajib 3).
- 13/12 G3 ANALOGI "Tetangga bilang enak, kamu ikut beli?" juga analogi makanan, tapi soal testimoni. Beda sudut. Desainer jangan pakai komposisi/ilustrasi 13/12.
- 20/12 G1 contoh "Sambal cumi" dan G3 contoh "toko bangunan" (tren joget) vs G3 21/12 "cat tembok": toko bangunan muncul lagi sehari kemudian sebagai contoh. Kecil, gak menahan.

G4 (TIPS balas komentar sambil nanya balik):
- KEMBAR dengan 17/12 G3 KESALAHAN "Ditanya “harga?”, kamu cuma balas “DM aja”?". Kerangkanya sama persis: kutipan komentar pembeli + "cuma (kamu) balas" + kutipan balasan, ditutup tanda tanya. Penutup juga sejajar: 17/12 "Komentar “harga?” terakhir di akunmu dijawab gimana?" vs 21/12 "Komentar terbaru di postinganmu mau kamu tanya balik apa?". Caption 4 "Balasan “makasih” itu sopan, tapi obrolannya sering berhenti di situ" sejajar dengan caption 3 17/12 "Pembeli nanya “harga?” di komentar, lalu dijawab “DM aja”". Selisih 4 hari, jam malam/sore. Udah dicatat Satpam 17/12 putaran 2 (baris 60 dan 79) dan putaran 3 (baris 117), belum berubah. Wajib 5.
- 3/12 G4 "Komentar pembeli kemarin udah kamu balas?" dan 14/12 G2 "Balasan DM terasa kaku? Coba sebut nama pembelinya" (contoh balasan berkutip "Halo Kak Rina, stoknya ada"): pola "contoh balasan dalam kutip" udah dua kali. Pengganti wajib 5 menulis contoh tanpa kutip.
- Batch 3 tetangga: 23/12 TIPS "Pakai komentar sematan buat jawaban umum", 23/12 ANALOGI "Kolom komentar itu obrolan di meja kasir", 24/12 TIPS "Ucapkan terima kasih ke pembeli di komentar". G4 asli menyiratkan "makasih" aja kurang, sedangkan 24/12 menyuruh ngucapin terima kasih. Pengganti wajib 5 menyebut makasih "udah bagus" supaya gak bertentangan. Lihat Catatan ke Sari.

Pola "caption terakhirmu": gak ada di naskah 21/12. Aman (catatan 20/12 putaran 2 dipatuhi).

## Tes baca keras
1. G3 isi "Postingan edukasi, yang ngajarin sesuatu, mirip kue icip itu." Dibacakan ke teman kedengaran kayak terjemahan: sisipan di antara dua koma ("Postingan edukasi, yang ngajarin sesuatu, ...") itu pola tulisan, bukan omongan. "kue icip" juga gak lazim; orang bilang "icip-icip" atau "cicipan". Kalimat berikutnya loncat dari kue ke "cara milih cat tembok" tanpa penanda siapa yang ngajarin, jadi pembaca bisa bingung toko kue ngajarin cat tembok. Pengganti di wajib 3.
2. Caption 3 "mirip kue icip di pasar. Toko bangunan bisa berbagi cara milih cat tembok, toko kue bisa berbagi cara nyimpen kue": "kue" muncul tiga kali di dua kalimat (analogi + contoh), jadi analogi dan contohnya campur.
3. G1 "Sejak April 2023, isinya boleh sampai lima link." "isinya" menunjuk "link di bio" (yang isinya link), jadi kebaca "link di bio isinya link". Pengganti wajib 1 menyebut "satu bio".
4. G2 "Udah lihat fotomu dari kolom komentar?" lihat cek 5.
5. G4 judul dan isi enak dibacakan, masalahnya kerangka, bukan bahasa. "kamu jadi tahu kebutuhan pembeli" wajar.
6. G2 isi lolos: "Foto profil tampil kecil di samping komentar dan story. Kalau logonya penuh tulisan, nama toko jadi susah dibaca." kedengaran kayak orang ngomong.

## Perbaikan WAJIB, dengan kalimat pengganti siap pakai
Semua pengganti udah diuji cek-bahasa (`[]`). Gak ada fakta baru; angka dan tanggal tetap dari S1.

1. G1 isi, ganti
   "Link di bio itu tautan di profil Instagram yang bisa diketuk pembeli, misalnya ke WhatsApp toko. Sejak April 2023, isinya boleh sampai lima link."
   jadi
   "Link di bio itu tautan di profil Instagram yang bisa diketuk pembeli, misalnya ke WhatsApp toko. Pas diumumkan April 2023, satu bio bisa diisi sampai lima link."
   Alasan: angka dikunci ke waktu sumber, gak mengklaim batas 2026. Isi + penutup 27 + 5 = 32 kata, masih sekitar batas.
2. Caption baris 1, kalimat kedua, ganti
   "Menurut TechCrunch (18 April 2023), sejak saat itu Instagram membolehkan sampai lima link di bio."
   jadi
   "Menurut TechCrunch (18 April 2023), waktu itu Instagram mulai membolehkan sampai lima link di bio."
3. G3 isi, ganti
   "Postingan edukasi, yang ngajarin sesuatu, mirip kue icip itu. Orang dapat manfaatnya dulu, misalnya cara milih cat tembok, sekalian kenal tokomu."
   jadi
   "Postingan edukasi mirip icip-icip itu. Orang dapat ilmu kecil dulu, misalnya toko bangunan ngajarin cara milih cat tembok, sekalian kenal tokonya."
   Caption baris 3 jadi:
   "Postingan edukasi itu postingan yang ngajarin sesuatu, mirip icip-icip yang dikasih pedagang kue. Misalnya toko bangunan ngajarin cara milih cat tembok, orang dapat ilmunya sekalian kenal tokonya. Ilmu kecil apa dari usahamu yang bisa kamu bagi minggu ini? #UMKM #KontenUMKM #TipsSosmed #UMKMIndonesia #autoaja"
   Alasan: buang sisipan dua koma, buang contoh "cara nyimpen kue" (dekat 4/12 "cara merawat produk" dan bikin kue dobel), jelasin siapa yang ngajarin cat tembok. Judul dan penutup G3 tetap. Isi + penutup 21 + 9 = 30.
4. G2 penutup, ganti
   "Udah lihat fotomu dari kolom komentar?"
   jadi
   "Udah lihat foto profil tokomu dari kolom komentar?"
5. G4 judul, isi, penutup, caption 4 (bongkar kerangka kembar 17/12), ganti jadi
   - Judul: "Pembeli muji produkmu, terus obrolannya berhenti?" (6 kata, tanpa kutipan, tanpa "cuma balas")
   - Isi: "Habis balas makasih di komentar, coba nanya balik satu hal ringan, misalnya buat dipakai sendiri atau kado. Dari jawabannya, kamu tahu kebutuhan pembeli."
   - Penutup: "Pujian berikutnya mau kamu balas pakai pertanyaan apa?"
   - Caption 4: "Bilang makasih ke pembeli yang muji itu udah bagus. Coba tambah satu pertanyaan ringan, misalnya buat dipakai sendiri atau kado, biar obrolannya lanjut. Pujian berikutnya mau kamu balas pakai pertanyaan apa? #UMKM #TipsSosmed #InstagramUMKM #UMKMIndonesia #autoaja"
   Alasan: gak ada lagi pasangan kutipan komentar + kutipan balasan (kerangka 17/12 dan pola contoh berkutip 14/12), penutup gak lagi "Komentar ... terakhir/terbaru di akunmu", "makasih" tetap dibilang baik supaya gak bertentangan dengan 24/12, register "nanya balik" sesuai tema. Isi + penutup 23 + 8 = 31.
6. Lembar sumber: catatan S1 ditambah "Kalimat slide dan caption dikunci ke April 2023 (pengganti Satpam putaran 1); batas Desember 2026 belum terverifikasi, help.instagram.com/1092571251498540 terbaca kosong 1/12/2026." Catatan gambar 3 dan 4 diperbarui sesuai contoh baru. Tanpa fakta baru.

## Saran (bukan syarat lolos)
7. G1 judul "“Cek link di bio” itu maksudnya apa?" kerangkanya kembar dengan 14/12 "Pembeli nanya “bisa QRIS?” Maksudnya apa?". Pengganti yang udah diuji: "Link di bio itu buat apa?" (5 kata, sesuai tema, isi udah menjawab "buat apa"). Kalau Sari pilih pertahankan judul lama, catat di serahan.
8. Desainer G2: lingkaran foto profil kecil di samping baris komentar polos, bukan gelembung chat dan bukan kaca pembesar (15/12). G4: ilustrasi bukan gelembung chat/mockup DM; misalnya ikon hati/pujian + tanda tanya, komposisi beda dari 17/12 G3.

## Catatan ke Sari (di luar 21/12)
- Topik komentar menumpuk 21-24/12: 21/12 G4 (nanya balik), 23/12 TIPS komentar sematan, 23/12 ANALOGI "Kolom komentar itu obrolan di meja kasir", 24/12 TIPS "Ucapkan terima kasih ke pembeli di komentar". Ditambah 17/12 G3 (harga/DM) dan 3/12, 12/12, 14/12. Saran: 24/12 sore ganti sudut ke terima kasih di luar komentar (mis. di caption postingan pesanan yang udah sampai) atau ganti tema; 23/12 ANALOGI jangan pakai kata "obrolan berhenti/lanjut" yang sekarang dipakai G4 21/12.
- Kalau Penulis atau Desainer mengubah kalimat lain di luar pengganti ini, Satpam cek ulang di putaran 2 sebelum render.

## Langkah setelah pasang pengganti
1. Pasang wajib 1-6 (dan saran 7 kalau setuju) di hasil/naskah-T-55-20261221-autoaja-final.json; simpan versi ini sebagai -final-putaran1.json kalau mau dibandingkan.
2. Jalankan `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261221-autoaja-final.json` dan `sha256sum` berkas itu.
3. Kirim ke Satpam putaran 2 (masih dalam batas 3 putaran).
