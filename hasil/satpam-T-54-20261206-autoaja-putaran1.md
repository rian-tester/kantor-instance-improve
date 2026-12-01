# Satpam T-54-20261206 autoaja, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261206-autoaja-final.json
SHA256: 249ab02c7a8636e06afefe4e00689006b492b6953721ec69062ee8ca933644e1
Lembar sumber: hasil/sumber-T-54-20261206-autoaja.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261206-autoaja-final.json` keluar exit 1, 1 temuan:
- aturan 7, "hal ini": caption 4 "Sebelum posting, cek empat hal ini: produk tajam, latar bersih, posisi lurus, gak ada yang kepotong."

## Putusan: BELUM LOLOS
Ada temuan alat (1), payoff gambar 3 mengulang 2/12 siang, satu kalimat tanpa subjek-predikat di gambar 2, satu rujukan ambigu dan isi kepanjangan di gambar 1. Sumber S1 dan S2 terbaca dan mendukung.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Tidak | 1 temuan aturan 7 (caption 4, "hal ini"). |
| 2 | Struktur: teks[0] wordmark, judul, isi, penutup, label terakhir; `sumber` = label; caption 4 baris | Ya | G1 & G3 label = field `sumber` persis ("Sumber: Wikipedia, Hashtag", "Sumber: Wikipedia, Call to action (marketing)"). G2 & G4 `sumber` "". Caption 4 baris urut, tiap baris 3 kalimat + 4–5 hashtag, diakhiri pertanyaan. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Hashtag buat apa? Anggap papan petunjuk jalan" (7). G2 "Cuma posting barang jadi? Coba tunjukin prosesnya" (7). G3 "CTA itu singkatan apa, sih?" (5). G4 "Foto udah siap posting? Cek empat hal" (6). Semua dibuka pertanyaan. |
| 3b | Penutup spesifik | Sebagian | G2 "Besok, foto satu langkah kerja sebelum produknya jadi." spesifik. G3 "Coba buka postingan terakhirmu, ada kalimat kayak gitu gak?" spesifik tapi mengulang 2/12 (lihat no. 9). G4 "Foto mana yang paling sering gagal di cek ini?" janggal (lihat no. 7). |
| 3c | Isi + penutup sekitar 20–30 kata | Tidak (G1) | G1 = 37 kata (12 + 14 + 11). G2 28, G3 31, G4 26. |
| 4 | Sumber dibuka ulang (WebFetch 1/12/2026) | Ya | S1 & S2 terbaca, kutipan cocok (lihat bawah). |
| 5 | Gambar tanpa sumber bebas angka/klaim algoritma/jam | Ya | G2 & G4 saran saja. "Pembeli jadi bisa lihat kerja di balik produkmu." bukan klaim jangkauan. |
| 6 | Tanpa harga/promo/klaim produk/"terbaik"; register kamu/gak/udah | Ya | Tidak ada harga/promo/Auto Aja. "gak", "udah", "tunjukin", "-mu". Tidak ada saja/tidak/sudah/Anda/lu. |
| 7 | Tes baca keras | Tidak | Lihat perbaikan W3, W4, saran S1–S3. |
| 8 | Pilihan gambar pertanyaan | Tidak berlaku | Tidak ada gambar pertanyaan. Butir checklist G4 elemen terpisah, bersih. |
| 9 | Tidak mengulang 2/12 atau tanggal lain | Tidak (G3) | Lihat W2. Catatan G4 vs 9/12 di bawah. |

## Sumber (dibuka ulang 1/12/2026)
- S1 https://en.wikipedia.org/wiki/Hashtag. Ketemu: "A hashtag is a metadata tag operator that is prefaced by the hash symbol, #." / "Hashtags help users find content similar interest." / "a search within Instagram for the hashtag #flowers returns all posts that have been tagged with that term." / "may deactivate certain hashtags either for being too generic to be useful, such as #photography on Instagram". Sisa halaman (10 ribu karakter terakhir) dibaca juga: cuma navigasi/kategori, tidak mengubah apa pun.
- S2 https://en.wikipedia.org/wiki/Call_to_action_(marketing). Ketemu: "Call to action (CTA) is a marketing term for any text designed to prompt an immediate response" / "In marketing, a call to action (CTA) is an instruction to the audience designed to provoke an immediate response," / "usually using an imperative verb such as "call now", "find out more" or "visit a store today"." Contoh "watch this video" juga ada.

Keraguan Penulis no. 3 (#kuebasah): DITERIMA. Sumber kasih mekanisme yang sama dengan contoh #flowers di Instagram. Mengganti nama tag dengan contoh lokal itu ilustrasi, bukan fakta baru, dan kalimatnya sudah dilunakkan jadi "bisa ikut muncul". Syaratnya W4 (rujukan "tanda itu") dibenerin.

Keraguan Penulis no. 1 (CTA vs 2/12 siang): TOPIK BOLEH, PAYOFF MENGULANG. Nama istilah "CTA" dan artinya memang hal baru dibanding 2/12. Tapi penutup dan pertanyaan caption balik ke pesan 2/12 (cek postinganmu ada ajakannya gak). Lihat W2.

## Perbaikan WAJIB
W1. (cek 1, alat aturan 7) Caption 4: "Sebelum posting, cek empat hal ini: produk tajam, latar bersih, posisi lurus, gak ada yang kepotong." Buang "hal ini". Arah: "Sebelum posting, pastiin produknya tajam, latarnya bersih, posisinya lurus, dan gak ada yang kepotong."
W2. (cek 9, keraguan 1) G3 penutup "Coba buka postingan terakhirmu, ada kalimat kayak gitu gak?" dan caption 3 "Postingan terakhirmu pakai CTA apa?" mengulang 2/12 siang ("Coba tambahkan satu ajakan", "Satu postingan, satu ajakan.", caption "Ajakan apa yang paling sering kamu pakai?"). Juga menempel ke 7/12 siang besoknya ("Postingan terakhirmu udah nyebut cara pesan?"). Arah: pakai sudut baru yang ada di S2, yaitu CTA biasanya dibuka kata kerja perintah ("usually using an imperative verb such as "call now""). Penutup bisa ngajak cek apakah ajakanmu dibuka kata kerja kayak "chat", "pesan", "simpan". Tambahkan kutipan itu ke lembar sumber S2.
W3. (cek 7, kitab aturan 1) G2 isi "Adonan yang lagi diuleni, jahitan yang dirapiin, atau paket yang lagi dibungkus." Ini deretan kata benda tanpa siapa-ngapain. Arah: "Misalnya adonan yang lagi kamu uleni, jahitan yang lagi dirapiin, atau paket yang lagi dibungkus."
W4. (cek 7, kejelasan) G1 "postingan yang pakai tanda itu bisa ikut muncul". "Tanda" sebelumnya dipakai buat simbol #, jadi bisa kebaca "semua postingan yang pakai #". Ganti "tanda itu" jadi "hashtag itu" atau "#kuebasah".
W5. (cek 3c, panjang) G1 isi + penutup 37 kata, di atas batas sekitar 30. Pangkas sekitar 5 kata tanpa membuang penjelasan istilah "(kata berawalan tanda #)", mis. ringkas penutup.

## Saran (gak wajib)
S1. Caption 3 "Contohnya diambil dari Wikipedia, artikel Call to action (marketing)." kedengaran laporan. Cukup sisip "(Wikipedia, Call to action)" setelah contohnya, kayak caption 2 di 7/12.
S2. G3 "artinya ajakan bertindak, yaitu kalimat yang mengajak orang..." ajakan/mengajak dobel dan "yaitu" agak baku. Arah: "CTA (call to action) itu kalimat yang ngajak orang langsung melakukan sesuatu."
S3. G4 penutup "Foto mana yang paling sering gagal di cek ini?" Yang ditanya mestinya butir cek, bukan fotonya, dan "gagal di cek ini" kerasa terjemahan. Arah: "Dari empat ini, mana yang paling sering kelewat?" (caption 4 juga).

## Catatan buat Sari (bukan penghalang 6/12)
- G4 "Posisi produk gak miring" dekat dengan 9/12 pagi "Foto produkmu gelap dan miring?" (3 hari jaraknya). Pas cek 9/12, pastikan sudutnya beda.
- Pola judul "X itu apa, sih?" sudah dipakai 3/12, 4/12, 6/12 ("CTA itu singkatan apa, sih?") dan 10/12. Rumusnya mulai kelihatan.
