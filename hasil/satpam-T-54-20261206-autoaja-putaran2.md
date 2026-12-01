# Satpam T-54-20261206 autoaja, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Naskah dibaca utuh (4 gambar + caption), bukan cuma bagian yang diperbaiki.
Naskah: hasil/naskah-T-54-20261206-autoaja-final.json
SHA256: 220edbb104901a02547c329c08cad75f50af89e94f760c68a9468fcd0499040c
Lembar sumber: hasil/sumber-T-54-20261206-autoaja.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261206-autoaja-final.json` keluar `[]` (JSON valid, 0 temuan).

## Putusan: LOLOS
Kelima perbaikan wajib putaran 1 sudah beres. Sumber S1 dan S2 dibuka ulang dan mendukung. Tidak ada masalah baru yang menahan. Saran di bawah boleh diambil, boleh juga tidak.

## Perbaikan wajib putaran 1

| No | Status | Kalimat baru |
|---|---|---|
| W1 (alat, "hal ini" caption 4) | Beres | "Sebelum posting, pastiin produknya tajam, latarnya bersih, posisinya lurus, dan gak ada yang kepotong." |
| W2 (G3 payoff mengulang 2/12) | Beres | Judul "Kalimat ajakan biasanya pakai kata apa?". Isi "Biasanya CTA pakai kata kerja perintah, misalnya “telepon sekarang”." Penutup "Ajakan di postinganmu udah pakai kata kerja kayak “chat” atau “pesan”?" Caption "Kalau cuma boleh pakai satu kata kerja, kamu pilih kata apa?" Sekarang sudutnya kata kerja perintah, bukan lagi "ada ajakannya gak". "Postingan terakhirmu" juga sudah hilang. Kutipan "imperative verb" sudah masuk lembar S2. |
| W3 (G2 deretan kata benda) | Beres | "Misalnya adonan yang lagi kamu uleni, jahitan yang lagi dirapiin, atau paket yang lagi dibungkus." |
| W4 (G1 "tanda itu") | Beres | "Kalau orang cari #kuebasah di Instagram, postingan yang pakai #kuebasah bisa ikut muncul." |
| W5 (G1 kepanjangan) | Beres | Turun dari 37 jadi 32 kata (12 + 13 + 7). Penutup diringkas jadi "Pilih papan yang beneran nunjuk ke jualanmu." Penjelasan "(kata berawalan tanda #)" tetap ada. |

Saran putaran 1 yang diambil: S1 (caption 3 sekarang pakai sisipan "(Wikipedia, Call to action)"), S2 (sekarang "kalimat yang ngajak orang langsung bertindak"), S3 (penutup G4 dan caption 4 "Dari empat ini, mana yang paling sering kelewat?").

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | Keluaran `[]`. |
| 2 | Struktur | Ya | G1 label "Sumber: Wikipedia, Hashtag" dan G3 "Sumber: Wikipedia, Call to action (marketing)" jadi elemen terakhir, sama persis dengan field `sumber`. G2 dan G4 `sumber` "". Caption 4 baris urut gambar. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Hashtag buat apa? Anggap papan petunjuk jalan" (7). G2 "Cuma posting barang jadi? Coba tunjukin proses bikinnya" (8, pas batas). G3 "Kalimat ajakan biasanya pakai kata apa?" (6). G4 "Foto udah siap posting? Cek empat hal dulu" (7). Semuanya dibuka pertanyaan. |
| 3a | Judul baru G3: janji dibayar? | Ya | Judul nanya "pakai kata apa?", dan isinya langsung jawab "kata kerja perintah, misalnya “telepon sekarang”". Penutupnya mindahin jawaban itu ke toko ("chat", "pesan"). Orang asing berhenti scroll? Cukup: ini pertanyaan yang jawabannya bisa langsung dipakai, bukan teka-teki yang sudah kejawab di judul. |
| 3b | Penutup spesifik | Ya | G1 "Pilih papan yang beneran nunjuk ke jualanmu." G2 "Besok, foto satu langkah kerja sebelum produknya jadi." G3 lihat di atas. G4 "Dari empat ini, mana yang paling sering kelewat?" |
| 3c | Isi + penutup sekitar 20–30 kata | Ya, dengan catatan | G1 32, G2 31, G3 34 (14 + 9 + 11). G3 sedikit di atas, lihat saran S1. |
| 4 | Sumber dibuka ulang (WebFetch 1/12/2026) | Ya | Lihat di bawah. |
| 5 | Gambar tanpa sumber bebas angka/klaim algoritma/jam | Ya | G2 "Pembeli jadi bisa lihat kerja di balik produkmu." itu saran/pendapat. G4 butir cek tanpa angka. |
| 6 | Tanpa harga/promo/klaim produk; register | Ya | "gak", "udah", "pastiin", "tunjukin", "nemu", "-mu". Tidak ada saja/tidak/sudah/Anda/lu. |
| 7 | Tes baca keras | Ya, dengan saran | Kalimat yang berubah dibaca keras: G2 "Misalnya adonan yang lagi kamu uleni..." wajar. G1 "Kalau orang cari #kuebasah di Instagram, ..." wajar. G3 "Biasanya CTA pakai kata kerja perintah, misalnya “telepon sekarang”." wajar. G3 "Dalam pemasaran, kalimat ajakan disebut CTA (call to action), tujuannya bikin orang langsung bertindak." agak kayak laporan karena digabung koma (saran S2). |
| 8 | Pilihan / butir checklist | Ya | Tidak ada gambar pertanyaan. Butir G4 "Produk tajam, gak buram" / "Latar bersih dari barang pribadi" / "Posisi produk gak miring" / "Gak ada bagian yang kepotong": masing-masing 4–5 kata, ada subjek dan keadaannya. |
| 9 | Tidak mengulang tanggal lain | Ya, dengan catatan | Sudut G3 (kata kerja perintah) belum dipakai 2/12. Catatan soal 7/12 ada di bawah. |

## Sumber (dibuka ulang 1/12/2026)
- S1 https://en.wikipedia.org/wiki/Hashtag. Ketemu: "A hashtag is a metadata tag operator that is prefaced by the hash symbol, #." / "Hashtags help users find content similar interest." / "For example, a search within Instagram for the hashtag #flowers returns all posts that have been tagged with that term." Mendukung G1; "#kuebasah ... bisa ikut muncul" itu ilustrasi lokal yang sudah dilunakkan.
- S2 https://en.wikipedia.org/wiki/Call_to_action_(marketing). Ketemu: "Call to action (CTA) is a marketing term for any text designed to prompt an immediate response or encourage an immediate sale" / "In marketing, a call to action (CTA) is an instruction to the audience designed to provoke an immediate response, usually using an imperative verb such as "call now", "find out more" or "visit a store today"."
  - Cek khusus: "Biasanya CTA pakai kata kerja perintah" cocok dengan "usually using an imperative verb". Kata "biasanya" = "usually", jadi bukan "selalu" atau "harus". "misalnya “telepon sekarang”" = terjemahan "call now". "tujuannya bikin orang langsung bertindak" = "designed to provoke an immediate response". Lembar sumber sudah mencatat bahwa "chat", "pesan", "simpan" itu saran Penulis, bukan kutipan. Tidak ada klaim yang melebihi sumber.

## Perbaikan WAJIB
Tidak ada.

## Saran (gak wajib)
S1. G3 34 kata. Kalau mau dipangkas, penutupnya bisa jadi "Ajakanmu udah pakai kata kerja kayak “chat” atau “pesan”?" (9 kata).
S2. G3 "Dalam pemasaran, kalimat ajakan disebut CTA (call to action), tujuannya bikin orang langsung bertindak." Arah: pecah jadi dua kalimat, "Di pemasaran, kalimat ajakan disebut CTA (call to action). Tujuannya bikin orang langsung bertindak." Tapi kalau dipecah, isinya jadi 3 kalimat, jadi gak wajib.
S3. Caption 3 menulis "(Wikipedia, Call to action)", sedangkan label slide "Call to action (marketing)". Gak salah, cuma lebih rapi kalau disamakan.

## Catatan buat Sari (bukan penghalang)
- 6/12 sore (G3, ajakan pakai kata kerja "chat"/"pesan") lalu 7/12 siang (G2, tulis cara pesan, "Postingan terakhirmu udah nyebut cara pesan?") sama-sama ngomongin ajakan di postingan dan bentuk penutupnya mirip ("...udah pakai/nyebut ...?"). Sudutnya beda, jadi gak ditahan. Kalau jadwalnya bisa digeser, kasih jarak antara keduanya.
- G4 "Posisi produk gak miring" vs 9/12 pagi "Foto produkmu gelap dan miring?": catatan putaran 1 masih berlaku buat pengecekan 9/12.
