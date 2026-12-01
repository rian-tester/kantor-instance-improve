# Satpam T-52, naskah batch 1 tanggal 2/12, putaran 3

Tanggal cek: 2026-12-01
Putaran sebelumnya: hasil/satpam-T-52-20261202-putaran2.md
Pemicu: revisi teks dari Kritikus (hasil/kritik-T-52-20261202-late30-putaran-1.md, hasil/kritik-T-52-20261202-autoaja-putaran-1.md), diterapkan Sari.
Cakupan: hanya baris yang berubah dan kalimat di sekitarnya. Gambar lain tetap seperti putaran 2.
Berkas naskah tidak diubah Satpam.

## Naskah yang dicek (bekukan dengan SHA ini)

| Berkas | SHA256 |
|---|---|
| hasil/naskah-T-52-20261202-late30-final.json | 10742be4a6c22e9d8717ed84d4d4f952a56ca84ae792ba46641b097339414025 |
| hasil/naskah-T-52-20261202-autoaja-final.json | 2e8eb4a90858599df2e292e011d19608a8f11c0a47647aecec4c6a5d287213ad |

Kalau ada perubahan lagi (termasuk saran opsional di bawah), SHA berubah dan baris itu dicek ulang.

## Alat

- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-52-20261202-late30-final.json` → `[]` (0 temuan)
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-52-20261202-autoaja-final.json` → `[]` (0 temuan)
- Dibaca: kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, skill/anti-slop-indo.md, brand/brief.md, brand/selera-late30.md.
- Nol temuan alat belum berarti lolos. Cek manual dan tes baca keras ada di bawah.

## Sumber

- Tidak ada fakta, angka, harga, atau klaim baru di baris yang berubah. Kalimat soal tim ("Banyak game juga dikerjakan
  tim yang bagi tugas.") cuma dipindah, isinya sama dengan versi yang diterima putaran 1 dan 2.
- Field `sumber` gambar 1 dan 3 late30 sekarang terisi dan sama persis dengan teks[4]:
  - Gambar 1: "Sumber: Wikipedia, Polygon mesh dan Low poly" (S1, S2 putaran 1). Ya, cocok.
  - Gambar 3: "Sumber: dokumentasi Unreal Blueprint, Unity Visual Scripting" (S3, S4, dibuka ulang putaran 2). Ya, cocok.
  - Catatan wajib putaran 2 soal field sumber: beres.
- "Cube.027" sekarang naik jadi hook. Klaim di baliknya: Blender memberi nama bawaan seperti Cube, Cube.001, dst.
  Satpam mencoba membuka sumber hari ini: docs.blender.org (data_blocks.html dan duplicate.html) → HTTP 403,
  blender.stackexchange.com → tidak bisa diambil, wikibooks → 404. **Belum terverifikasi lewat web di putaran ini.**
  Putaran 1 dan 2 menerimanya sebagai contoh nama di antarmuka Blender, bukan angka atau klaim hasil. Satpam tidak
  mengarang sumber. Lihat catatan wajib gambar 2.
- Lembar sumber T-52 (S1–S7 dengan URL, kutipan, tanggal akses) belum ada sebagai berkas di hasil/. Ini masih
  tunggakan dari putaran 2 (langkah 1).

## Ringkasan putusan (hanya gambar yang berubah)

| # | Akun / jam | Judul sekarang | Putusan |
|---|---|---|---|
| 2 | late30 siang | Cube.027 itu apa, ya? | LOLOS DENGAN CATATAN (sumber nama bawaan Blender di lembar sumber) |
| 3 | late30 sore | “Game dev wajib jago coding” | LOLOS (saran opsional; catatan jumlah kata untuk Kritikus) |
| 5 | autoaja pagi | Foto produk pakai cahaya jendela | LOLOS (saran opsional) |
| 6 | autoaja siang | Jangan posting tanpa ajakan | LOLOS (saran opsional) |
| 7 | autoaja sore | “Konten harus selalu baru” | LOLOS |

Gambar 1 (field sumber terisi), 4, dan 8 tidak berubah di teks slide. Putusan putaran 2 tetap berlaku.
Lebih dari setengah kalimat kena: tidak. Tidak perlu tulis ulang.

---

## Gambar 2: late30 siang → LOLOS DENGAN CATATAN

Teks sekarang:
- Judul: "Cube.027 itu apa, ya?"
- Isi: "Nama bawaan kayak “Cube.027” bikin pusing waktu scene udah penuh. Rename sejak awal: “Pintu_Depan”, “Kursi_Kayu”."
- Penutup: "Nanti pas scene udah rame, kamu langsung nemu objek yang dicari."

Cek:
1. Anti-slop: tidak kena. "Cube.027 itu apa, ya?" bukan pembuka pasaran (pola 1) dan tidak bisa ditempel ke konten
   lain. Ini persis kalimat yang diucapkan pemula Blender waktu lihat outliner penuh. Jadi wajar dan tidak klise.
   Hook 4 kata, langsung ke inti. Tes orang asing: pengguna Blender langsung kenal. Orang yang belum pernah pakai
   Blender mungkin tidak paham, tapi itu memang bukan sasaran akun ini.
2. Fakta: tidak ada angka. "Nama bawaan" belum terverifikasi lewat web hari ini (lihat bagian Sumber).
3. Register late30: "kayak", "udah", "pas", "nemu", "kamu" sesuai. Tidak ada "sudah", "tidak", atau "lo/gue".
4. Janji dan bayaran: cover bertanya apa itu Cube.027, isi menjawab (nama bawaan yang bikin pusing) dan memberi
   langkah, lalu penutup memberi hasilnya (objek langsung ketemu). Karena ini satu gambar mandiri, pasangan janji dan
   bayaran masih utuh.
5. Caption baris 2: "Nama bawaan kayak Cube.027 bikin pusing kalau scene udah penuh. Rename sejak awal, nanti kamu
   gampang nemu objeknya. Kamu biasa kasih nama apa buat objek di scene?" Isinya sama dengan slide, tanpa klaim baru.
   Pertanyaannya spesifik. Ya, cocok.

Tes baca keras:
- "Rename sejak awal: “Pintu_Depan”, “Kursi_Kayu”." Kalau diucapkan, bunyinya seperti daftar, bukan kalimat
  (ATURAN 1). Opsional: "Rename sejak awal, misalnya jadi “Pintu_Depan” atau “Kursi_Kayu”." Tanda baca tetap di luar
  chip.
- "waktu scene udah penuh" lalu "pas scene udah rame": ide yang sama muncul dua kali. Masih wajar diucapkan, jadi
  tidak wajib diubah.
- Opsional: caption baris 2 tidak dibuka dengan hook, padahal baris 1, 3, dan 4 dibuka dengan judul. Kalau mau
  seragam, tambahkan "Cube.027 itu apa, ya?" di awal.

Wajib (bukan perubahan kalimat): sebelum render final, Penulis mencatat satu sumber untuk penamaan bawaan Blender
(URL, kutipan, tanggal akses) di lembar sumber. Contohnya halaman manual Blender soal nama data-block. Satpam cek
kutipannya. Kalau sumber tidak bisa dibuka siapa pun, owner perlu tahu bahwa hook ini bersandar pada pengamatan
antarmuka, bukan sumber tertulis.

## Gambar 3: late30 sore → LOLOS

Teks sekarang:
- Judul: "“Game dev wajib jago coding”". Kutipnya melengkung. Ya.
- Isi: "Gak selalu. Di Unreal dan Unity ada visual scripting: logika disusun dari kotak yang disambung, tanpa ngetik kode."
- Penutup: "Banyak game juga dikerjakan tim yang bagi tugas. Mulai dari tugas yang kamu suka."
- Sumber: "Sumber: dokumentasi Unreal Blueprint, Unity Visual Scripting" (sama dengan field).

Cek:
1. Anti-slop: tidak kena.
2. Fakta: tidak ada klaim baru. Isi didukung S3 dan S4. Kalimat tim isinya sama dengan versi putaran 1 dan 2.
3. Register: "Gak selalu", "ngetik", "kamu" sesuai.
4. Logika: "tugas" di penutup sekarang merujuk ke "bagi tugas" di kalimat sebelumnya, jadi masalah rujukan "bagian"
   di putaran 2 sudah beres.
5. Caption baris 3: "Ada visual scripting, dan banyak game dikerjakan tim yang bagi tugas. Kamu mulai dari bagian
   apa?" Tidak ada klaim baru, jadi masih cocok. Ada dua hal kecil (opsional): slide sekarang memakai "tugas",
   sedangkan caption masih "bagian". Lalu ada koma sebelum "dan", pola yang sama dengan yang dibuang di autoaja
   gambar 1. Usul: "Ada visual scripting dan banyak game dikerjakan tim yang bagi tugas. Kamu mau mulai dari tugas apa?"

Tes baca keras:
- "Mulai dari tugas yang kamu suka." "dulu" sudah dibuang, jadi kalimatnya terdengar sedikit lebih seperti perintah
  (ATURAN 6). Opsional: "Coba mulai dari tugas yang kamu suka."

Catatan untuk Kritikus (bukan putusan bahasa): Kritikus minta isi dipangkas ke ≤30 kata, dengan kalimat tim dipindah
ke caption. Sari memindahnya ke penutup slide, bukan ke caption. Hitungan Satpam: judul 4 + isi 18 + penutup 14 = 36
kata, ditambah 7 kata di label sumber. Jumlah kata di slide praktis sama dengan sebelumnya, cuma blok yang berubah.
Kalau batas 30 kata memang wajib, Kritikus perlu memutuskan ulang. Satpam tidak mengubah naskah.

## Gambar 5: autoaja pagi → LOLOS

Teks sekarang:
- Isi: "Coba taruh produk dekat jendela dan matikan lampu kuning di ruangan. Warna produk di foto jadi lebih mirip
  aslinya. Pakai alas polos dan satu produk per foto."
- Penutup: "Besok pagi, tes di jendela rumahmu."

Cek:
1. Koma "jendela, dan" sudah dibuang dan "Coba" tidak dobel lagi. Ya.
2. Fakta: tidak ada yang baru. "lebih mirip aslinya" tetap bersandar pada S7, yang harus dicatat di lembar sumber
   (tunggakan putaran 2).
3. Register autoaja: "kamu" (dalam bentuk "-mu"), sopan dan membumi. Tidak ada "Anda".
4. Penutup spesifik ke konten ini (jendela, pagi). Tidak kena pola 2.
5. Caption baris 1 tidak berubah dan masih cocok ("taruh produk dekat jendela, matikan lampu kuning, ...").

Tes baca keras (opsional):
- "tes di jendela rumahmu": "tes" tidak punya objek, jadi pendengar bisa bertanya "tes apa?". Usul: "Besok pagi,
  tes cara ini di jendela rumahmu." Usul ini tidak menambah fakta dan tidak memunculkan "Coba" lagi.

## Gambar 6: autoaja siang → LOLOS

Teks sekarang:
- Judul: "Jangan posting tanpa ajakan" (4 kata)
- Isi: "Orang udah suka fotonya, lalu bingung harus ngapain. Coba tambahkan satu ajakan: “chat buat pesan” atau “simpan dulu”."
- Penutup: "Satu postingan, satu ajakan."

Cek:
1. Menggurui? Sedikit tegas, tapi tidak berlebihan. Ada tiga alasan. Judulnya menyebut satu tindakan yang spesifik,
   bukan nasihat moral. Isinya langsung melunak dengan "Coba tambahkan" (ATURAN 6). Tipe slidenya juga "kesalahan",
   dan judul ini membuat sifat kesalahannya terbaca di feed, sesuai permintaan Kritikus. Judul ini masih dalam
   batas "sopan, membumi" di brief autoaja.
2. Kutip melengkung di isi: ya. Titik ada di luar kutip penutup, jadi aman untuk chip.
3. Fakta: tidak ada klaim baru. Register: "udah", "ngapain" sesuai.
4. Caption baris 2: "Postingan tanpa ajakan bikin orang bingung mau ngapain. Coba tambahkan satu ajakan di tiap
   postingan. Ajakan apa yang paling sering kamu pakai?" Caption ini tetap cocok dengan judul baru, karena judul dan
   caption menyampaikan pesan yang sama.

Opsional, kalau owner atau Sari merasa "Jangan" terlalu keras: "Lupa kasih ajakan di postingan?" Judul ini berupa
pertanyaan yang wajar diucapkan pembaca (ATURAN 5) dan tetap terbaca sebagai kesalahan. Tidak wajib.

## Gambar 7: autoaja sore → LOLOS

- Judul "“Konten harus selalu baru”" sudah memakai kutip melengkung. Ya.
- Saran opsional putaran 2 juga diterapkan dan sudah dicek: "dari sisi lain atau pakai contoh lain" dan "ceritain
  ulang". Bacaannya wajar, tanpa klaim baru. Register juga sekarang seragam dengan gambar 8 ("Ceritain").
- Caption baris 3 ("... ceritain ulang?") cocok dengan slide.

---

## Tes baca keras (ringkas)

Semua baris yang berubah dibaca seperti diucapkan ke teman. Hasilnya terdengar seperti orang ngobrol. Masih ada
yang agak janggal, semuanya opsional:
- Gambar 2: "Rename sejak awal: “Pintu_Depan”, “Kursi_Kayu”." → "Rename sejak awal, misalnya jadi “Pintu_Depan” atau “Kursi_Kayu”."
- Gambar 3: "Mulai dari tugas yang kamu suka." → "Coba mulai dari tugas yang kamu suka."; caption "bagian apa?" → "tugas apa?"
- Gambar 5: "Besok pagi, tes di jendela rumahmu." → "Besok pagi, tes cara ini di jendela rumahmu."

## Langkah berikutnya

1. Wajib sebelum render final: Penulis menyimpan lembar sumber T-52 (S1–S7, ditambah sumber penamaan bawaan Blender
   untuk gambar 2) berisi URL, kutipan, dan tanggal akses. Satpam membuka dan mencocokkan sumber Blender.
2. Saran opsional di atas boleh dipakai. Kalau dipakai, kirim ulang ke Satpam untuk cek baris itu dan jalankan
   `cek-bahasa.py` ulang (SHA berubah).
3. Kritikus memutuskan soal jumlah kata gambar 3 late30 (36 kata di luar label sumber).
4. Setelah desain: jalankan `python3 alat/cek-naskah.py` per akun dengan JSON ber-SHA di atas. Kalau Desainer mengubah
   kalimat, versi barunya dicek dulu sebelum render.
