# Satpam T-55-20261217 autoaja, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Hari 16 eksperimen (Kam 17/12; jam autoaja 08.34 / 11.52 / 16.13 / 19.37).
Naskah: hasil/naskah-T-55-20261217-autoaja-final.json
SHA256: e27d25ae3878c8c33cd98495cf5203230fad78b18995be4c5b97d7373374350f
Lembar sumber: hasil/sumber-T-55-20261217-autoaja.md
Aturan: hasil/brief-T-54-penulis.md, hasil/brief-T-54-satpam.md, hasil/brief-T-55-penggantian.md (menang kalau bentrok), kitab-bahasa/ATURAN.md, .claude/skills/anti-slop-indo/SKILL.md, brand/sistem-desain-autoaja.md.

## Hasil mesin
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261217-autoaja-final.json` keluar `[]` (0 temuan).
- `python3 alat/cek-naskah.py hasil/naskah-T-55-20261217-autoaja-final.json` keluar exit 2: "Pakai: python3 alat/cek-naskah.py <final.json> <index.html> [qc.json]". Alat butuh index.html desain, jadi belum bisa dijalankan di tahap naskah. Struktur dicek manual (cek 2). Desainer wajib menjalankan cek-naskah dengan index.html + qc.json sebelum serah terima.

## Putusan: BELUM LOLOS
Gambar 3 lolos. Gambar 1, 2, 4 kena perbaikan wajib (panjang isi, klaim yang perlu dilunakkan, sudut yang mengulang hari lain).

## Tabel cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur: teks[0] wordmark, judul, isi, penutup, label sumber terakhir; `sumber` sama persis; caption 4 baris urut | Ya | Semua teks[0] "autoaja.agency". Gambar 1: teks[4] "Sumber: Wikipedia, Instagram" = field `sumber`. Gambar 2-4 `sumber` "" dan tanpa label. Caption 4 baris, urut gambar 1-4, masing-masing maks 3 kalimat + 4-5 hashtag. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Story kemarin udah hilang, kok feed masih ada?" 8 kata. G2 "Ide posting baru dicari pas mau posting?" 7. G3 "Ditanya “harga?”, kamu cuma balas “DM aja”?" 7. G4 "Hari apa tokomu paling ramai?" 5. Semua bentuk pertanyaan/kejadian. |
| 4 | Isi + penutup sekitar 20-30 kata | Tidak (G1, G2) | Hitungan Satpam: G1 = 13 + 16 + 10 = 39 kata (Sari menulis 34; dua-duanya di atas 30). G2 = 20 + 8 + 7 = 35. G3 = 10 + 15 + 7 = 32 (sedikit lewat, masih bisa diterima). G4 = 17 (gambar pertanyaan, wajar). |
| 5 | Penutup spesifik | Ya | G1 "Coba taruh info yang cuma berlaku hari ini di story." langkah nyata. G2 "Hari Senin tokomu mau diisi tema apa?" G3 "Komentar “harga?” terakhir di akunmu dijawab gimana?" G4 "Sebut harinya di komentar..." Bukan "follow ya". |
| 6 | Minimal satu gambar bersumber, URL dibuka ulang | Ya, dengan catatan | S1 dibuka ulang dengan WebFetch 1/12/2026, tiga kutipan cocok (lihat bagian Sumber). Kalimat simpulan feed perlu dilunakkan (wajib no. 1). |
| 7 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti/algoritma/saran jam | Ya | G2 saran tema harian. G3 "Gak semua yang nanya di komentar mau pindah ke chat." pendapat lunak, tanpa klaim penjualan turun. G4 pertanyaan. "tanggal gajian" bukan angka/klaim, cuma ajakan cerita. |
| 8 | Tanpa harga/promo/klaim produk/"terbaik" | Ya | G3 menyuruh menulis harga, tapi tidak mencantumkan angka harga. Tidak ada promo atau klaim Auto Aja. |
| 9 | Register kamu/gak/udah, tanpa saja/tidak/sudah/Anda/lu | Ya | "udah" (G1), "gak" (G2, G3), "aja" (G3 "DM aja"), "kamu"/"tokomu"/"akunmu". Tidak ada saja/tidak/sudah/Anda/lu di slide maupun caption. |
| 10 | Pilihan gambar PERTANYAAN satu kalimat tanya utuh | Ya | G4 teks[2] "Hari kerja, Sabtu, atau Minggu?" satu elemen. |
| 11 | Tanpa topik foto produk, tanpa gelembung chat (T-55) | Ya untuk naskah, catatan desain G3 | Tidak ada topik foto produk. G3 tidak butuh gelembung chat: “harga?” dan “DM aja” sudah ada di judul sebagai kutipan, isi bicara soal kebiasaan membalas. Lihat catatan Desainer di bawah. |
| 12 | Tidak mengulang sudut hari lain | Tidak (G2, G4) | Lihat bagian Kemiripan sudut. |
| 13 | Tanpa coretan kata, tanpa tanda pisah panjang, kutip melengkung | Ya | Kutip “ ” dipakai di G3 dan caption 3. Tidak ada "—". |
| 14 | Tes baca keras | Tidak, 3 kalimat | Lihat bagian Tes baca keras. |

## Sumber S1 (https://en.wikipedia.org/wiki/Instagram, dibuka ulang dengan WebFetch 1/12/2026)
Kutipan yang ketemu persis:
- Bagian Features and tools, Instagram Stories: "Images uploaded to a user's story expire after 24 hours."
- Bagian yang sama: "the Stories tray, which is situated at the top of the feed."
- Bagian Features and tools (umum): "Users can also "archive" their posts in a private storage area, out of visibility for the public and other users."
Kutipan tambahan yang ketemu dan membantu (belum dicatat Penulis):
- Pembuka artikel: "with each post accessible to others for 24 hours." (menutup batas "images" di kutipan 24 jam)
- Instagram Stories: "rather than standard Stories that disappear after 24 hours." dan soal Highlights/"Permanent Stories": "similar to Instagram Stories, but don't expire."
- Konteks arsip: fitur arsip dibuat untuk mencegah pengguna "deleting photos that don't garner a desired number of "likes"".

Penilaian:
- "Story tampil di deretan paling atas beranda dan hilang sendiri setelah 24 jam." Didukung (tray di atas feed, story hilang setelah 24 jam). Story yang disimpan ke sorotan memang tetap ada, tapi itu pilihan pemilik akun, jadi "hilang sendiri" tetap jujur.
- "Postingan feed ... tetap bisa dilihat orang sampai kamu arsipkan atau hapus." Simpulan ini sebagian didukung: arsip memindahkan postingan "out of visibility for the public", dan arsip dibuat sebagai pengganti menghapus, jadi postingan feed memang gak kedaluwarsa sendiri. Yang terlalu jauh adalah "bisa dilihat orang": di akun privat, yang lihat cuma pengikut yang disetujui, dan artikel tidak menulis kalimat soal siapa yang bisa melihat postingan sebelum diarsipkan. Lunakkan ke versi yang cuma bilang postingan gak hilang sendiri dan tetap ada di profil (wajib no. 1). Itu cukup buat menjawab judul "kok feed masih ada?".
- Label "Sumber: Wikipedia, Instagram" pendek, satu baris, cocok.

## Kemiripan sudut
Dibandingkan dengan hasil/eksperimen-jam-posting-tabel.md (2-16/12), naskah lain T-55 yang sudah ada, dan tema 17-31/12 di hasil/eksperimen-jam-posting-batch3-20261201.md.

- G1 (story vs feed): aman. Topik baru. Bersinggungan dengan 13/12 "Simpan jawabannya di sorotan" (sorotan = story yang disimpan), tapi sudutnya beda. Catatan ke Sari: tema 23/12 malam "Story itu ngobrol di depan toko" dan 25/12 siang "Info libur cuma lewat story" nanti harus menghindari mengulang penjelasan 24 jam. Penutup G1 ("info yang cuma berlaku hari ini di story") juga jangan dibantah oleh 25/12 tanpa penjelasan; 25/12 cukup bahas info yang perlu bertahan lebih lama.
- G2 (tema tetap per hari): BENTROK.
  - Judul "Ide posting baru dicari pas mau posting?" hampir sama kerangkanya dengan judul 20/12 pagi yang sudah ditulis: "Mau posting, bahan kontennya baru dicari?" (hasil/naskah-T-55-20261220-autoaja-final.json). Dua-duanya "X baru dicari pas mau posting".
  - Sudutnya dekat dengan 5/12 pagi CHECKLIST "Tiap hari bingung mau posting apa?" (isinya "Tulis satu ide buat tiap hari"). Isi G2 (tema harian) memang beda dari 5/12 (sekali duduk), dan itu bagus, tapi judulnya justru menarik kembali ke masalah yang sama.
  - "gak perlu mikir dari nol" mengulang 8/12 siang "Tiap posting, bingung nulis caption dari nol?" yang isinya juga "Tiap posting tinggal ganti isinya". Polanya sama: pola tetap, tinggal ngisi.
  - Catatan: isi G2 juga menyimpang dari judul kerja batch 3 ("Jadwalin ide posting seminggu sekali duduk"). Penyimpangan ini malah perlu karena judul kerja itu sama dengan 5/12. Jenis TIPS tetap. Penulis wajib lapor ke Sari bahwa sudutnya diganti ke "tema tetap per hari".
- G3 (“harga?” dibalas “DM aja”): aman terhadap 2-16/12 (7/12 "Pembeli tertarik, tapi gak tau cara pesan" sudutnya beda). Catatan ke Sari: tema 23/12 siang KESALAHAN "“Cek DM aja” tanpa info singkat" nyaris sama dengan G3 ini. Ganti tema 23/12 sebelum ditulis, atau 23/12 wajib pakai sudut lain (mis. DM pembeli yang belum dibalas, bukan balasan komentar).
- G4 (hari paling ramai): BENTROK dengan 9/12 malam PERTANYAAN "Jam berapa chat tokomu paling rame?". Kerangkanya kembar: "[waktu] tokomu paling ramai?" + satu baris pilihan waktu ("Pagi, siang, sore, atau malam?" vs "Hari kerja, Sabtu, atau Minggu?") + penutup "Tulis jamnya di komentar, sekalian sebut jenis usahamu." vs "Sebut harinya di komentar. Kalau ramainya ... ceritain juga." Ditambah 5/12 siang "Kamu biasanya posting jam berapa?" dengan bentuk pilihan yang sama. Tema ini dari Sari, jadi jenis dan topik boleh tetap, tapi sudut dan bentuk penutup harus beda.
- Caption 4/12, 8/12, 10/12 (tema caption): tidak ada gambar hari ini yang membahas caption, aman.

## Tes baca keras
1. G2 judul "Ide posting baru dicari pas mau posting?" Kalau dibacakan, "baru" kebaca dua arti: "ide yang baru" atau "baru (nanti) dicari". Teman awam bisa nanya "maksudnya ide baru?". Lagi pula judul ini juga kena bentrok (lihat atas), jadi ganti judulnya, jangan cuma diperbaiki susunannya.
2. G2 isi "Coba kasih tiap hari satu tema tetap" kedengaran agak kaku ("kasih tiap hari"). Arah: "Coba kasih satu tema tetap buat tiap hari".
3. G2 isi "Kamu tinggal ngisi, gak perlu mikir dari nol." kalimat tempelan (bisa ditempel ke konten mana pun, pola anti-slop no. 6 dan mengulang 8/12). Buang; sekalian menurunkan jumlah kata.
4. G1 judul "kok feed masih ada?" "Feed" di sini maksudnya postingan, bukan seluruh feed. Arah (opsional): "kok postingan feed masih ada?" kalau masih 8 kata ke bawah, atau biarkan karena isi langsung menjelaskan "Postingan feed, yaitu foto atau video biasa".
Kalimat lain lolos baca keras (G3 dan G4 kedengaran kayak orang ngomong).

## Catatan Desainer (gelembung chat, G3)
Naskah G3 tidak butuh gelembung chat dan tidak butuh tampilan kolom komentar. Kutipan “harga?” dan “DM aja” sudah tampil sebagai teks judul. Larangan brand/sistem-desain-autoaja.md baris 57 ("Gelembung chat karangan") dan brief T-55 tetap berlaku: jangan menggambar balon komentar/chat, tiruan kolom komentar, atau ikon pesan sebagai ilustrasi utama. Pakai bentuk lain (mis. label harga kosong tanpa angka, tanda tanya besar, atau tipografi kutipan). Jangan menulis angka harga apa pun di ilustrasi.

## Perbaikan WAJIB (Penulis merevisi, Satpam cek ulang di putaran 2)
1. G1 isi, kalimat "Postingan feed, yaitu foto atau video biasa, tetap bisa dilihat orang sampai kamu arsipkan atau hapus." Lunakkan: hapus klaim "bisa dilihat orang"; cukup bilang postingan feed gak hilang sendiri dan tetap ada di profil sampai diarsipkan atau dihapus. Samakan caption 1 ("tetap bisa dilihat orang sampai kamu arsipkan atau hapus"). Tambahkan ke lembar sumber kutipan pembuka "each post accessible to others for 24 hours" dan konteks arsip-pengganti-hapus.
2. G1 jumlah kata 39 (isi 29 + penutup 10). Turunkan ke sekitar 30 tanpa menambah fakta, mis. dengan memendekkan kalimat pertama atau keterangan "yaitu foto atau video biasa".
3. G2 judul "Ide posting baru dicari pas mau posting?" ganti. Kerangkanya kembar dengan 20/12 pagi "Mau posting, bahan kontennya baru dicari?" dan masalahnya sama dengan 5/12 "Tiap hari bingung mau posting apa?". Judul baru harus menjual sudut "tema tetap per hari" (mis. berangkat dari hari tertentu), bukan masalah "bingung/baru cari ide".
4. G2 buang "Kamu tinggal ngisi, gak perlu mikir dari nol." (tempelan, mengulang 8/12) dan rapikan "Coba kasih tiap hari satu tema tetap". Target isi + penutup sekitar 20-30 kata (sekarang 35).
5. G4 ubah sudut dan bentuk supaya tidak kembar dengan 9/12 "Jam berapa chat tokomu paling rame?". Topik hari ramai boleh tetap (tema Sari), tapi jangan pakai pola "[waktu] tokomu paling ramai? + baris pilihan waktu + sebut di komentar, sekalian X". Arah, tanpa fakta baru: tanya apa yang beda di hari itu (yang paling dicari, siapa yang datang), atau bandingkan hari ramai dengan hari sepi. Samakan caption 4.
6. Lapor ke Sari bahwa sudut G2 diganti dari judul kerja batch 3 ("seminggu sekali duduk") ke "tema tetap per hari" karena judul kerja itu sudah dipakai 5/12.
7. Setelah revisi: jalankan lagi cek-bahasa (Satpam), catat SHA256 baru. G3 tidak perlu diubah.

## Catatan ke Sari (bukan tugas Penulis 17/12)
- Tema batch 3 23/12 siang "“Cek DM aja” tanpa info singkat" nyaris sama dengan G3 17/12. Ganti atau ubah sudut sebelum ditulis.
- Tema 23/12 malam dan 25/12 siang menyentuh story; jangan ulang penjelasan 24 jam dari G1.
- cek-naskah belum bisa jalan sebelum ada index.html; jadwalkan di tahap Desainer.
