# Eksperimen jam posting 1 gambar (T-52)

Dibuat 01/12/2026 oleh Sari atas permintaan owner. Berlaku untuk @late30_studio dan @autoaja.agency.

## Pertanyaan yang dijawab
Jam tayang mana (dan tema gambar apa) yang paling banyak menghasilkan views, simpan, dan bagikan untuk postingan 1 gambar?
Kesimpulannya jadi aturan jam baru. Angka asli dari Repliz (`sosmed/performa/terbaru.md`), tidak ada angka karangan.

## Ketentuan (dari owner)
- 1 postingan = 1 gambar. 4 postingan per hari per akun, 2 akun, 60 hari: 240 per akun, 480 total.
- Mulai Rabu 2 Des 2026, selesai Sabtu 30 Jan 2027 (hari ke-60). Cek sementara di hari 30 (Jum 31 Des), analisis akhir 31 Jan.
- Gambar dibuat sendiri, murni desain Claude: HTML sesuai sistem desain brand lalu dirender (`carousel/render.mjs`).
  Tanpa fal, biaya gambar nol. Late30 ikut `brand/sistem-desain-late30.md`, autoaja ikut `brand/sistem-desain-autoaja.md`. Aset dua akun tidak dicampur.
- Tema per postingan: 1 gambar acak yang nyambung ke niche masing-masing (lihat brand/brief.md).
- Tema dan gambar dibikin per batch 7 hari (56 gambar per batch). Tiap postingan tetap disetujui owner di Konten.

## Cara menentukan jam (acak terkendali)
Supaya jam bisa dibandingkan adil, tiap hari tiap akun dapat satu jam di tiap jendela. Jam dan menit di dalam jendela diacak,
dan dua akun tidak pernah sama.

| Jendela | Rentang WIB | Alasan |
|---|---|---|
| Pagi | 06.00–08.59 | sebelum kerja/sekolah |
| Siang | 11.00–13.59 | istirahat |
| Sore | 15.30–17.59 | pulang |
| Malam | 19.30–21.59 | puncak scroll malam; mulai 19.30 supaya tidak nabrak reels 19.00 |

Aturan acak: tiap jendela dibagi tiga jam (mis. 19, 20, 21). Dalam satu batch tiap jam dipakai 2–3 kali per akun (seimbang),
menitnya acak dan bukan kelipatan 5. Batch berikutnya diacak ulang, tidak mengulang pola batch sebelumnya.
Catatan: ini jam yang aku susun dari pola umum scroll Instagram, bukan angka dari akun kalian. Hasil eksperimen yang membuktikannya.

## Faktor pengganggu (dicatat, bukan dihindari)
- Reels tetap tayang 19.00 di beberapa hari, dan reels menarik views jauh lebih besar dari gambar. Tiap hari ada reels kucatat di tabel batch.
- Topik/tema ikut mempengaruhi angka. Karena itu tiap tema diberi label jenis (tips, fakta, definisi, dll) supaya bisa dipisah dari efek jam.
- Akun masih kecil (±95 pengikut), angka per postingan kecil. Kesimpulan dibaca dari rata-rata per jam dan per jendela, bukan per postingan.

## Batch 1 (Rab 2 – Sel 8 Des): jadwal jam
Tema dan gambar menyusul di berkas batch.

| Tgl | late30 (pagi / siang / sore / malam) | autoaja (pagi / siang / sore / malam) |
|---|---|---|
| Rab 2/12 | 07.12 / 12.41 / 16.08 / 20.23 | 08.03 / 11.36 / 17.14 / 21.29 |
| Kam 3/12 | 06.37 / 11.19 / 17.26 / 21.04 | 07.31 / 13.22 / 15.56 / 19.38 |
| Jum 4/12 | 08.21 / 13.07 / 15.47 / 19.52 | 06.18 / 12.09 / 16.42 / 20.57 |
| Sab 5/12 | 07.48 / 12.16 / 17.03 / 21.37 | 08.36 / 11.48 / 15.33 / 20.11 |
| Min 6/12 | 06.09 / 13.34 / 16.29 / 20.46 | 07.54 / 12.47 / 17.39 / 19.34 |
| Sen 7/12 | 08.44 / 11.52 / 15.38 / 19.41 | 06.51 / 13.15 / 16.17 / 21.46 |
| Sel 8/12 | 07.26 / 12.58 / 16.51 / 21.18 | 07.07 / 11.03 / 17.22 / 20.35 |

Reels terjadwal di batch ini (faktor pengganggu, 19.00): Rab 2 autoaja, Kam 3 late30, Jum 4 autoaja, Sab 5 late30, Min 6 autoaja, Sen 7 late30, Sel 8 autoaja.

## Cara mencatat dan membaca hasil
- Id rencana: `YYYYMMDD-<akun>-img<1-4>` (mis. `20261202-late30-img1`), `task` = T-52.
- Tabel induk `hasil/eksperimen-jam-posting-tabel.md`: id, akun, tanggal, jam, jendela, jenis tema, judul gambar. Diisi tiap batch.
- Pembacaan: tiap Senin ambil `sosmed/performa/terbaru.md`, kutip views/like/simpan/bagikan per postingan apa adanya, rata-rata per jam dan jendela.
- Hari 30 (31 Des): analisis sementara. Hari 60+1 (31 Jan 2027): kesimpulan dan aturan jam baru, diajukan ke owner.
