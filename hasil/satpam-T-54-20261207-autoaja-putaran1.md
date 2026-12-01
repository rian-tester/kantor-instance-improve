# Satpam T-54-20261207 autoaja, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261207-autoaja-final.json
SHA256: c48628abd917498cdc5c1734374dfe4532de34e85d9af71ab9933131ffdbf7e3
Lembar sumber: hasil/sumber-T-54-20261207-autoaja.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261207-autoaja-final.json` keluar exit 1, 1 temuan:
- aturan 1, "5 kalimat ≤3 kata": "Gak harus viral. / Izin dulu / Stok / Ongkir / Ukuran"

## Putusan: BELUM LOLOS
Temuan alat (1), dan dua gambar mengulang isi 4/12 (mitos followers dan pertanyaan pembeli). Sumber WhatsApp terbaca dan mendukung.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Tidak | 1 temuan aturan 1 (lihat W1). |
| 2 | Struktur | Ya | G2 label "Sumber: WhatsApp Help, Click to chat" = field `sumber`, elemen terakhir. G1, G3, G4 `sumber` "". Caption 4 baris urut, maks 3 kalimat, 4 hashtag, diakhiri pertanyaan/ajakan. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "“Konten harus viral biar jualan jalan”" (6). G2 "Pembeli tertarik, tapi gak tau cara pesan" (7, kejadian, bagus). G3 "Mau pajang chat pujian pembeli? Izin dulu" (7). G4 "Pembeli paling sering nanya apa?" (5). |
| 3b | Penutup spesifik | Ya | G2 "Postingan terakhirmu udah nyebut cara pesan?", G3 "Minggu ini, coba minta izin ke satu pembeli langgananmu." |
| 3c | Isi + penutup sekitar 20–30 kata | Ya | G1 22, G2 32, G3 28, G4 23. G2 masih masuk "sekitar". |
| 4 | Sumber dibuka ulang (WebFetch 1/12/2026) | Ya | S1 terbaca, cocok (lihat bawah). |
| 5 | Gambar tanpa sumber bebas angka/klaim algoritma/jam | Ya | G1 "Postingan yang dilihat sedikit orang tetap berguna kalau yang lihat memang butuh produkmu." pendapat, tanpa klaim algoritma/jangkauan. G3 saran izin. |
| 6 | Tanpa harga/promo/klaim produk; register | Ya | "gak", "udah", "tau", "nyimpen", "-mu". Tidak ada saja/tidak/sudah/Anda/lu. |
| 7 | Tes baca keras | Sebagian | Lihat saran S1–S2. |
| 8 | Pilihan gambar pertanyaan bersih | Ya, tapi kena alat | "Stok", "Ongkir", "Ukuran" elemen terpisah dan bersih. Alat menghitung tiga-tiganya sebagai kalimat buntung (lihat W1). |
| 9 | Tidak mengulang tanggal lain | Tidak | G1 vs 4/12 malam, G4 vs 4/12 siang (W2, W3). |

## Sumber (dibuka ulang 1/12/2026)
- S1 https://faq.whatsapp.com/5913398998672934. Judul halaman: "How to use click to chat | WhatsApp Help Center". Ketemu: "allows you to begin a chat with someone without having their phone number saved in your phone's address book." / format "https://wa.me/<number>" / "Omit any zeroes, brackets, or dashes when adding the phone number in international format." Mendukung "pembeli bisa mulai chat tanpa nyimpen nomormu dulu". Penulis bisa melengkapi judul halaman di lembar sumber.

## Perbaikan WAJIB
W1. (cek 1, alat aturan 1) Lima kalimat ≤3 kata: "Gak harus viral." (G1), "Izin dulu" (judul G3, kepotong setelah "?"), "Stok" / "Ongkir" / "Ukuran" (G4). Alat menandai kalau ada 3 atau lebih kalimat pendek yang bukan pertanyaan, jadi tiga pilihan saja sudah cukup bikin gagal. Arah:
   - G1: lengkapi "Gak harus viral." jadi kalimat utuh (siapa ngapain), atau gabung dengan kalimat sesudahnya.
   - G3: bagian judul sesudah "?" minimal 4 kata atau ikut jadi pertanyaan.
   - G4: pilihan tetap elemen terpisah, tapi beri tanda tanya ("Stok?", "Ongkir?", "Ukuran?"); alat tidak menghitung kalimat yang berakhiran "?". Kalau Sari mau pilihan tanpa tanda tanya, minta Builder mengecualikan elemen pilihan di alat. Sampai itu terjadi, naskah ini belum bisa lolos.
   Jalankan cek-bahasa lagi setelah revisi.
W2. (cek 9) G1 mitos viral isinya sama dengan 4/12 malam. 4/12: "Followers banyak, jualan pasti laris" / "gak semuanya datang buat beli". 7/12: "Postingan yang dilihat sedikit orang tetap berguna kalau yang lihat memang butuh produkmu." Intinya sama: angka besar gak sama dengan jualan. Bentuknya juga sama dengan 2/12 sore ("Gak harus baru terus." vs "Gak harus viral."). Arah: tetap mitos viral (tema Sari), tapi bayar dengan sudut lain yang belum dipakai. Contohnya, viral itu gak bisa direncanakan, yang bisa kamu atur cuma rutin posting yang jawab kebutuhan pembeli. Itu pendapat, tanpa angka atau klaim algoritma.
W3. (cek 9) G4 "Pembeli paling sering nanya apa?" / "pertanyaan mana yang paling sering muncul?" sama dengan 4/12 siang. Penutupnya "Hari ini, pertanyaan apa yang paling sering masuk ke chat tokomu?", captionnya "Pertanyaan apa yang paling sering masuk ke tokomu?". Arah: Sari pilih salah satu. Bisa ganti penutup 4/12, atau ganti sudut polling 7/12. Contohnya, polling pembeli paling sering pesan lewat mana (DM, WA, komentar), biar nyambung ke G2 siang. Hindari juga "produk paling sering ditanya" karena sudah dipakai 11/12.

## Saran (gak wajib)
S1. G3 "Tanya pembelinya dulu, boleh diposting atau gak. Kalau dia belum mau kelihatan, tutup nama dan nomornya sebelum diposting." Ada "diposting" dua kali dan "dulu" tiga kali bareng judul. Arah: kalimat kedua "...tutup nama dan nomornya di gambar."
S2. G4 penutup "Tulis jawabanmu di komentar, sebut juga jenis usahamu." hampir sama persis dengan 9/12 malam "Tulis jamnya di komentar, sekalian sebut jenis usahamu." Bedakan salah satunya.

## Catatan buat Sari
- Masalah W1 (pilihan polos kena alat) juga kena 5/12: cek-bahasa 5/12 keluar 1 temuan "Pagi / Siang / Sore / Malam / Gak tentu". 9/12 kemungkinan sama. Aturan brief (pilihan bersih) dan alat saling bentrok; perlu keputusan Sari/Builder.
- "Postingan terakhirmu ..." jadi penutup di 6/12 sore dan 7/12 siang berturut-turut (lihat W2 lembar 6/12).
