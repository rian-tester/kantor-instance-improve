# Satpam T-54-20261215 autoaja, putaran 2

Tanggal cek: 1/12/2026. Ini cek singkat: yang dilihat cuma bagian yang berubah dari putaran 1. G2 dicek penuh karena isinya baru. Naskah tidak diubah Satpam.
Naskah: hasil/naskah-T-54-20261215-autoaja-final.json
SHA256: cf8214380064da2a80b45190b4fea21ee69b2350f4e8707845a5fab928805750
Lembar sumber: hasil/sumber-T-54-20261215-autoaja.md
Putaran 1: hasil/satpam-T-54-20261215-autoaja-putaran1.md (SHA256 lama d95ffcec…27754)
Pembanding pengulangan: hasil/naskah-T-54-20261203-autoaja-final.json (G3)

## Putusan: LOLOS DENGAN CATATAN

Empat perbaikan wajib sudah beres. cek-bahasa 0 temuan. Klaim baru di G2 cocok dengan sumber yang dibuka ulang. Catatannya soal analogi dan penutup yang dekat dengan 3/12, tapi bukan alasan menahan.

## cek-bahasa

`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261215-autoaja-final.json` → `[]`, 0 temuan, perintah selesai tanpa galat.

## Perbaikan wajib putaran 1

| No | Wajib | Beres? | Kalimat baru |
|---|---|---|---|
| 1 | Buang "yang mana" di G1 dan caption 1 | Ya | G1: "Pembeli bisa bingung, produk mana yang mau dilihat duluan." Caption 1: "...bisa bikin pembeli bingung, produk mana yang mau dilihat duluan." |
| 2 | Aturan 1 (kalimat ≤3 kata) | Ya | "Buka profilmu sekarang." hilang. Pilihan G4 jadi satu kalimat tanya: "Video, foto produk, caption, atau story?" |
| 3 | G2 mengulang 3/12 G3 (feed = etalase) | Ya, ada catatan | Judul "Barang paling dicari ditaruh di rak bawah?" (7 kata). Isi "Di toko, barang yang sejajar mata pembeli lebih banyak dilirik. Di Instagram, posisi itu kira-kira baris postingan paling atas di profil." Penutup "Baris paling atas di profilmu sekarang isinya produk apa?" Kata "etalase", "berantakan", definisi feed, dan "Buka profilmu sekarang" udah gak dipakai. |
| 4 | G3 "dari HP sejauh satu lengan" | Ya | "Sebelum unggah, coba lihat gambarnya dari HP yang dipegang sejauh satu lengan." |

## Sumber G2 (dibuka ulang Satpam dengan WebFetch, 1/12/2026)

https://en.wikipedia.org/wiki/Visual_merchandising, bagian Methodology > Techniques > Point of purchase display:
- "Products at eye level also get more attention." Ketemu, kata per kata.
- "Eye level is buy level." Ada di bagian yang sama. Penulis sengaja gak memakainya, dan itu benar karena kalimatnya terbaca sebagai klaim penjualan.
- Konteks paragraf: penempatan barang di toko fisik (barang harus kelihatan dan gampang dijangkau, posisi memengaruhi perhatian pembeli).

Penilaian: "Di toko, barang yang sejajar mata pembeli lebih banyak dilirik." = "Products at eye level also get more attention", konteksnya juga toko fisik. "Dilirik" setara "get more attention", gak dinaikkan jadi "lebih laku". **Didukung.** Label "Sumber: Wikipedia, Visual merchandising" (39 karakter) sama persis dengan field `sumber`.

## Kalimat Instagram: kebaca sebagai analogi?

"Di Instagram, posisi itu kira-kira baris postingan paling atas di profil."
Ya, cukup. "Kira-kira" plus "posisi itu" bikin kalimatnya terbaca sebagai padanan, bukan data. Gak ada angka dan gak ada klaim algoritma/jangkauan/penjualan. Lembar sumber juga jujur mencatatnya sebagai analogi atau pendapat. Logikanya juga masuk akal tanpa sumber: baris paling atas memang yang pertama kelihatan pas profil dibuka.
Opsional, kalau mau lebih tegas sebagai perumpamaan: "Di Instagram, yang mirip posisi itu ya baris postingan paling atas di profil." Gak menambah fakta.

## Penutup 15/12 G2 vs penutup 3/12 G3: cukup beda?

- 3/12 G3 (slide): "Coba buka profilmu sekarang. Postingan mana yang pengin kamu taruh paling depan?" Caption 3/12: "Postingan mana yang pengin kamu taruh paling depan?"
- 15/12 G2 (slide): "Baris paling atas di profilmu sekarang isinya produk apa?" Caption 15/12: "Produk apa yang sekarang ada di baris paling atas profilmu?"

Putusan: **cukup beda, dengan catatan.** Dua-duanya memang mengarah ke "bagian depan profil". Bedanya, 3/12 nanya keinginan (mau taruh apa di depan) dari analogi etalase secara umum. 15/12 ngajak ngecek kondisi sekarang (apa yang ada di baris atas), dari fakta bersumber soal posisi sejajar mata. Judul, analogi, fakta, dan kata kuncinya ("paling depan" vs "baris paling atas") juga beda. Jaraknya 12 hari. Pembaca yang lihat dua-duanya bakal ngerasa temanya nyambung, tapi isinya gak diulang.
Catatan buat Sari: sudut "bagian atas/depan profil" udah dipakai dua kali (3/12, 15/12). Jangan dipakai lagi di tanggal lain dalam T-54.

## Tes baca keras (kalimat yang berubah)

| Kalimat | Hasil |
|---|---|
| "Pembeli bisa bingung, produk mana yang mau dilihat duluan." | Wajar diucapkan. Komanya bikin bagian kedua kedengaran kayak pikiran si pembeli. Diterima. |
| "Barang paling dicari ditaruh di rak bawah?" | Bikin berhenti, ada rasa "kok gitu?". Bukan instruksi polos. |
| "Di toko, barang yang sejajar mata pembeli lebih banyak dilirik." | Kedengaran kayak ngobrol, gak terdengar terjemahan. |
| "Di Instagram, posisi itu kira-kira baris postingan paling atas di profil." | Bisa dimengerti, sedikit padat. Lihat opsional di atas. |
| "Baris paling atas di profilmu sekarang isinya produk apa?" | Wajar. |
| "Video, foto produk, caption, atau story?" | Wajar sebagai pertanyaan pilihan. |
| "...dari HP yang dipegang sejauh satu lengan." | Udah gak ambigu lagi. |

## Cek lain

- Struktur: G2 label terakhir = field `sumber`. G1, G3, G4 kosong. Caption 4 baris urut. Ya.
- Register: "aja", "gak", "-mu" konsisten. Gak ada Anda/saja/tidak/sudah/lu.

## Perbaikan WAJIB

Tidak ada.

## Opsional

- Kalimat analogi G2 bisa ditegaskan: "Di Instagram, yang mirip posisi itu ya baris postingan paling atas di profil."
