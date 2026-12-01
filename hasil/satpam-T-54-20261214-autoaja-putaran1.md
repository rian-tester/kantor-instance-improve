# Satpam T-54-20261214 autoaja, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Naskah tidak diubah Satpam.
Naskah: hasil/naskah-T-54-20261214-autoaja-final.json
SHA256: 0f074933d9d998fe9de4246b726172421320f4c7fe33a6540a828a2d5a43fff0
Lembar sumber: hasil/sumber-T-54-20261214-autoaja.md
Dibaca: sama dengan lembar 13/12 (brief Penulis/Satpam, ATURAN, pasangan, anti-slop, brand/brief, selera & suara autoaja, naskah 2/12, 3–8/12, 13–16/12).

## Putusan: BELUM LOLOS

Satu-satunya penghalang: cek-bahasa exit 1 (1 temuan). Isi, sumber, dan register aman. Ini yang paling dekat lolos dari empat tanggal.
Lebih dari setengah kalimat kena: tidak.

## cek-bahasa

`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261214-autoaja-final.json` → exit 1, 1 temuan:
- aturan 1, "3 kalimat ≤3 kata": "Belum tentu. / Sebut namanya / Cek sosmed dulu".
  Dua di antaranya ekor judul setelah tanda tanya (G2 "...kaku? Sebut namanya", G4 "...toko? Cek sosmed dulu"), satu awal isi G1.
  Checklist G4 aman (tiap baris 4 kata).

## Tabel cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Tidak | Lihat atas. |
| 2 | Struktur | Ya | G3 label terakhir "Sumber: Bank Indonesia, QRIS" = field `sumber`. G1, G2, G4 `sumber` kosong tanpa label. Caption 4 baris urut, tiap baris ≤3 kalimat + 5 hashtag. |
| 3 | Judul ≤8 kata, bukan instruksi polos | Ya | G1 "“Sosmed cuma buat anak muda”" (5), G2 "Balasan DM terasa kaku? Sebut namanya" (6), G3 "Pembeli nanya “bisa QRIS?” Maksudnya apa?" (6), G4 "Mau tutup toko? Cek sosmed dulu" (6). |
| 3b | Penutup spesifik | Ya | G1 "Siapa pembeli paling senior yang pernah pesan lewat chat?", G3 "Kode QRIS tokomu udah dipajang di meja kasir?", G4 "Mana yang paling sering kelewat di tokomu?". |
| 4 | Sumber dibuka ulang, cocok | Ya (G3) | Lihat bagian Sumber. |
| 5 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti/algoritma/jam posting | Ya | G1 mitos dijawab "Belum tentu" + ajakan cek chat sendiri ("bisa jadi ada yang seumuran orang tuamu"), tanpa data usia pengguna. G2 "Kedengarannya jadi kayak ngobrol" pendapat. G4 checklist. |
| 6 | Tanpa harga/promo/klaim produk; register | Ya | MDR/tarif QRIS sengaja tidak dipakai. Tidak ada Anda/saja/tidak/sudah. "aja", "udah", "gak", "-mu" konsisten. |
| 7 | Tes baca keras | Ya, catatan kecil | Kedengaran kayak ngobrol. "QRIS itu standar kode QR pembayaran dari Bank Indonesia." agak padat kata benda, tapi masih wajar untuk definisi. |
| 8 | Pilihan bersih | Tidak berlaku | Tidak ada gambar pertanyaan berpilihan. |
| 9 | Tidak mengulang | Ya, catatan | G4 "Komentar yang belum dijawab" bersinggungan dengan 3/12 G4 (balas komentar sebelum tutup toko), tapi di sini cuma satu dari empat butir. Diterima. Catatan: "meja kasir" muncul juga di 16/12 G3, dua hari beruntun (opsional). |

## Sumber (dibuka Satpam dengan WebFetch, 1/12/2026)

S1 https://www.bi.go.id/id/fungsi-utama/sistem-pembayaran/ritel/kanal-layanan/qris/default.aspx

Keraguan Penulis no. 1: kutipan dicocokkan ulang kata per kata dalam tiga potongan (alat membatasi panjang kutipan):
1. "Quick Response Code Indonesian Standard (QRIS) atau biasa disingkat QRIS"
2. "(dibaca “Kris”) merupakan standar QR Code Pembayaran yang ditetapkan"
3. "oleh Bank Indonesia untuk digunakan dalam memfasilitasi transaksi pembayaran di Indonesia."
Gabungannya sama persis dengan kutipan Penulis di lembar sumber. (Halaman memuat karakter tak terlihat di kata "digunakan";
tidak mengubah isi.)
- Bagian "Praktis": "Satu QR code untuk semua aplikasi pembayaran." Cocok.
- Tanya jawab "Aplikasi pembayaran apa saja yang dapat menggunakan QRIS?": "Semua aplikasi uang elektronik, dompet digital, atau mobile
  banking dari PJP berizin BI dapat menggunakan QRIS." Cocok.

Penilaian: "standar kode QR pembayaran dari Bank Indonesia" dan "Satu kode bisa dipindai dari dompet digital atau mobile banking
berizin Bank Indonesia" didukung, dan batas "berizin" ikut terbawa. Caption 3 "ditetapkan Bank Indonesia" sama dengan sumber. Lolos sumber.

## Keraguan yang diputus

- (1) Perlu jelasin "kode QR"? Tidak wajib. Kode QR udah dikenal luas oleh pemilik toko (stiker QRIS ada di mana-mana), dan
  menambah "(kotak kode yang dipindai kamera HP)" bikin isi lebih panjang tanpa membantu target pembaca. Boleh dipakai kalau
  Kritikus minta, gak menambah fakta.
- (4) Klaim lunak: "bisa jadi ada yang seumuran orang tuamu", "Kedengarannya jadi kayak ngobrol", caption "bisa terasa lebih hangat",
  "paling sering kelewat" = saran/kemungkinan, bukan sebab-akibat pasti, tanpa angka. Diterima.
- (6) "Halo Kak Rina, stoknya ada": jelas contoh, karena diawali "misalnya" dan ada di kutip. Nama umum, gak terbaca sebagai pelanggan
  asli. Diterima. Desainer jangan memisahkan kutipan ini dari "misalnya".
- (7) Checklist G4: isi 7 + daftar 16 + penutup 6 = 29 kata. Aman.

## Perbaikan WAJIB

1. cek-bahasa harus 0 temuan (aturan 1, minimal dua dari tiga kalimat pendek dipanjangkan tanpa fakta baru):
   - G1 isi "Belum tentu." (arah: satukan dengan kalimat berikutnya, mis. "Belum tentu, coba lihat siapa aja yang chat...", seperti di caption 1).
   - G2 judul "Balasan DM terasa kaku? Sebut namanya" (arah: "...? Coba sebut namanya", tetap ≤8 kata).
   - G4 judul "Mau tutup toko? Cek sosmed dulu" (arah: jadikan pertanyaan utuh, mis. "Sebelum tutup toko, sosmed udah dicek?").
   Jalankan cek-bahasa ulang, catat SHA256 baru.

## Opsional
- G3 penutup "di meja kasir" dan 16/12 G3 "di meja kasir" beruntun; salah satu bisa diganti tempat lain.
