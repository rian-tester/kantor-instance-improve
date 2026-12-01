# Satpam T-54-20261215 autoaja, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Naskah tidak diubah Satpam.
Naskah: hasil/naskah-T-54-20261215-autoaja-final.json
SHA256: d95ffcecfc498dc4cc384563597b0891ea302aad2df172f3f187c8b933027754
Lembar sumber: hasil/sumber-T-54-20261215-autoaja.md
Dibaca: sama dengan lembar 13/12.

## Putusan: BELUM LOLOS

Alasan: cek-bahasa exit 1 (2 jenis temuan), dan G2 (feed = etalase) mengulang G3 tanggal 3/12 hampir sama persis.
Lebih dari setengah kalimat kena: tidak.

## cek-bahasa

`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261215-autoaja-final.json` → exit 1, 3 temuan:
- aturan 7 "yang mana": G1 "Pembeli bisa bingung mau lihat yang mana."
- aturan 7 "yang mana": caption 1 "Satu postingan bahas lima produk sekaligus bisa bikin pembeli bingung mau lihat yang mana."
- aturan 1 "4 kalimat ≤3 kata": "Buka profilmu sekarang. / Video / Foto produk / Story" (pilihan G4 ikut terhitung; lihat catatan
  sistem di lembar 13/12, bentrok brief no. 8 dengan alat).

## Tabel cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Tidak | Lihat atas. |
| 2 | Struktur | Ya | G2 label terakhir "Sumber: Wikipedia, Visual merchandising" = field `sumber`. G1, G3, G4 kosong tanpa label. Caption 4 baris urut, ≤3 kalimat + 5 hashtag. |
| 3 | Judul ≤8 kata, bukan instruksi polos | Ya | G1 "Satu postingan bahas lima produk sekaligus?" (6), G2 "Etalase berantakan, pembeli masih mau mampir?" (6), G3 "Tulisan di gambar harus di-zoom dulu?" (6), G4 "Konten apa yang paling susah kamu bikin?" (7). |
| 3b | Penutup spesifik | Ya | G1 "Kabar apa yang mau kamu bahas di postingan besok?", G3 "coba lihat gambarnya dari HP sejauh satu lengan", G4 "Tulis pilihanmu di komentar, plus alasannya." |
| 4 | Sumber dibuka ulang, cocok | Ya (G2) | Lihat bagian Sumber. |
| 5 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti/algoritma/jam posting | Ya, catatan | "lima produk" di judul G1 itu skenario, bukan statistik. "Pembeli bisa bingung", "pesannya bisa kelewat" = kemungkinan, bukan sebab-akibat pasti. Tidak ada klaim jangkauan. |
| 6 | Tanpa harga/promo/klaim produk; register | Ya | Tidak ada Anda/saja/tidak/sudah. "aja", "gak", "-mu" konsisten. "di-zoom" dijelaskan di isi ("memperbesar layar"). |
| 7 | Tes baca keras | Tidak | G3 "coba lihat gambarnya dari HP sejauh satu lengan" bikin pendengar nanya "HP-nya yang sejauh satu lengan?". Caption 3 udah lebih jelas ("dari HP yang dipegang sejauh satu lengan"). |
| 8 | Pilihan G4 bersih | Ya | "Video" / "Foto produk" / "Caption" / "Story". |
| 9 | Tidak mengulang | Tidak (G2) | 3/12 G3: "Kalau feed-mu etalase, pembeli lihat apa?" / "Feed itu deretan postingan di profilmu. Orang yang mampir melihatnya kayak lihat etalase toko: barangnya apa, tertata atau berantakan." / "Buka profilmu sekarang. ..." 15/12 G2: "Etalase berantakan, pembeli masih mau mampir?" / "Feed (deretan postingan di profil) kerjanya mirip etalase itu." / "Buka profilmu sekarang." Analogi, kata "berantakan", definisi feed, dan kalimat penutup sama. |

## Sumber (dibuka Satpam dengan WebFetch, 1/12/2026)

S1 https://en.wikipedia.org/wiki/Visual_merchandising
- Lead: "Visual merchandising is the practice in the retail industry of optimizing the presentation of products and services"
- Lead: "The purpose of such visual merchandising is to attract, engage, and motivate the customer towards making a purchase."
- Forms > Window displays: "Window displays are often used by stores to entice customers into the store."
Penilaian: definisi "cara memajang barang biar pembeli tertarik masuk" didukung (gabungan definisi + fungsi etalase). "Feed kerjanya
mirip etalase" analogi, dan lembar sumber jujur menyebutnya pendapat. Sumber lolos. Masalah G2 ada di pengulangan, bukan di sumber.

## Keraguan yang diputus

- (5) G1 "satu postingan, satu pesan" vs 2/12 siang ("Jangan posting tanpa ajakan" / "Satu postingan, satu ajakan."): cukup beda.
  2/12 soal ajakan (CTA) di akhir postingan, 15/12 soal isi postingan (jumlah produk/kabar). Kalimat "Satu postingan, satu ..."
  juga gak dipakai lagi di slide. Diterima.
- (4) "bisa bingung", "bisa kelewat": masih saran, diterima. Tapi kalimat "bisa bingung" kena cek-bahasa karena "yang mana" (wajib 1).
- (7) Tidak ada checklist di tanggal ini.

## Perbaikan WAJIB

1. Buang "yang mana" di G1 dan caption 1. Arah: "Pembeli bisa bingung, produk mana yang mau dilihat duluan." (tanpa fakta baru).
2. cek-bahasa aturan 1: "Buka profilmu sekarang." ikut terhitung. Kalau G2 diganti (wajib 3), kalimat ini kemungkinan hilang. Pilihan G4
   (Video/Foto produk/Story) tetap terhitung 3; ikut keputusan Sari soal bentrok alat vs brief no. 8 (lihat lembar 13/12, wajib 1).
   Tanpa keputusan itu, tetap belum lolos.
3. G2 mengulang 3/12 G3. Penulis ganti sudut yang jelas beda dan tetap didukung S1, atau Sari tukar tema siang 15/12. Arah yang
   masih pakai sumber yang sama: fokus ke "window display" sebagai bagian depan yang pertama dilihat (mis. postingan yang dipasang
   paling atas), bukan analogi feed = etalase lagi. Jangan pakai lagi "Buka profilmu sekarang" dan "berantakan".
4. G3 penutup: "dari HP sejauh satu lengan" → arah sesuai caption 3: "dari HP yang dipegang sejauh satu lengan".

Setelah revisi: jalankan cek-bahasa ulang, catat SHA256 baru, kirim balik ke Satpam (G2 baru dicek sumbernya lagi).
