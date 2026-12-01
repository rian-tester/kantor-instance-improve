# Satpam T-54-20261203 autoaja, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261203-autoaja-final.json
SHA256: a746604b8a5ef101be89167167e1becfa83d1ccce651a337dcb565cdba143778
Lembar sumber: hasil/sumber-T-54-20261203-autoaja.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261203-autoaja-final.json` keluar exit 1, 2 temuan:
- aturan 7, "hal ini": "Coba cek empat hal ini ada atau belum:" (gambar 2)
- aturan 1, "5 kalimat ≤3 kata": "Jualan apa / Area atau kota / Cara pesan / Jam buka / Buka profilmu sekarang." (gambar 2 butir checklist + gambar 3 penutup)

## Putusan: BELUM LOLOS
Penyebab: cek-bahasa 2 temuan (gambar 2) dan satu kalimat janggal di gambar 3. Sumber gambar 1 terbaca dan mendukung (dengan catatan soal "komentar"). Gambar 4 bersih.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Tidak | 2 temuan, lihat atas. |
| 2 | Struktur (wordmark, judul, isi, penutup, label terakhir, `sumber` sama, caption 4 baris urut) | Ya | Gambar 1 teks[4] = field `sumber` = "Sumber: Wikipedia, Social media reach". Gambar 2-4 `sumber` kosong, tanpa label. Caption 4 baris, urut engagement / bio / feed / balas komentar, tiap baris 3 kalimat + 5 hashtag. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Engagement itu sebenarnya apa, sih?" (5). G2 "Orang buka profilmu, langsung tahu kamu jual apa?" (8, pas batas). G3 "Kalau feed-mu etalase, pembeli lihat apa?" (6). G4 "Komentar pembeli kemarin udah kamu balas?" (6). Semua bentuk pertanyaan. |
| 4 | Penutup spesifik | Ya | G1 "Cek postingan terakhirmu: ada komentar apa aja di situ?", G2 "Mana yang belum ada di bio tokomu?", G3 "Postingan mana yang pengin kamu taruh paling depan?", G4 "Malam ini, komentar mana yang mau kamu balas duluan?". Semua nyambung ke gambarnya, bukan "follow ya". |
| 5 | Sumber dibuka ulang dan mendukung | Ya, dengan catatan | A1 dibuka WebFetch 1/12/2026. Lihat bagian Sumber. |
| 6 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti/algoritma/jam posting | Ya | G2-G4 isinya saran dan pertanyaan. G4 "Komentar yang nanya stok atau cara pesan itu dari calon pembeli yang lagi nunggu jawaban." itu pengamatan umum, bukan angka, algoritma, atau sebab-akibat. Masih pendapat (lihat keraguan 4). "sebelum hari berganti" tanpa angka jam. |
| 7 | Tanpa harga/promo/klaim produk/terbaik | Ya | Tidak ada. |
| 8 | Register kamu/gak/udah/aja | Ya | "apa aja", "udah kamu balas", "profilmu", "tokomu". Tidak ada saja/tidak/sudah/Anda/lu. |
| 9 | Tes baca keras | Tidak | G2 "Coba cek empat hal ini ada atau belum:" (terjemahan). G3 "Orang yang mampir melihatnya kayak lihat etalase toko" ("melihatnya kayak lihat" dobel, janggal). Catatan ringan G1 "berinteraksi sama postinganmu setelah melihatnya" agak laporan. |
| 10 | Butir pilihan/checklist elemen bersih | Ya, tapi kena alat | Butir G2 terpisah dan bersih, tapi bentuk frasa ≤3 kata dihitung telegram oleh alat. Bisa diperbaiki di naskah (lihat Wajib 2). |
| 11 | Tidak mengulang 2/12 atau tanggal lain | Ya | Engagement, bio, feed-etalase, balas komentar tidak ada di naskah T-52 2/12 autoaja. Catatan: tema 8/12 pagi "reach dan impresi" nanti bersinggungan dengan kalimat "beda sama jumlah orang yang cuma lihat" di G1; Penulis 8/12 perlu sudut lain. |

## Sumber A1 (https://en.wikipedia.org/wiki/Social_media_reach, dibuka WebFetch 1/12/2026)
Kutipan yang ketemu, sama dengan lembar Penulis:
- Pembuka: "engagement looks at how people interact with the content that they see on a social platform such as like, share or retweet."
- Pembuka: reach = "the number of users who have come across a particular content on a particular social media platform."
- Bagian "Commenting For Better Reach": "Genuine and meaningful comments are key to effective engagement."
- Bagian yang sama (sengaja tidak dipakai, benar): "Algorithms tend to favor posts with substantial likes and comments".

Putusan keraguan 2 ("like, komentar, atau share"): **didukung, boleh tetap.** Definisinya memakai "such as", jadi like/share/retweet itu contoh, bukan daftar tertutup. Inti definisinya "how people interact with the content", dan berkomentar jelas bentuk interaksi dengan konten. Halaman yang sama menulis "Genuine and meaningful comments are key to effective engagement." Jadi "komentar" sebagai contoh engagement itu turunan wajar dari halaman, bukan fakta baru. Halaman tidak pernah menulis "comment" di dalam kalimat definisi, jadi batas ini sudah benar dicatat di lembar sumber. Jangan menambah "retweet" (tidak relevan buat IG).
"Jadi beda sama jumlah orang yang cuma lihat" didukung definisi reach.

## Keraguan 4 (G4 malam: pendapat atau klaim)
Masih pendapat/pengamatan. Kalimatnya tidak memuat angka, algoritma, atau akibat pasti. Saran (gak wajib): tambah "biasanya" ("Komentar yang nanya stok atau cara pesan biasanya dari calon pembeli...") biar gak kedengaran seperti hukum.

## Perbaikan WAJIB
1. G2, cek-bahasa aturan 7: "Coba cek empat hal ini ada atau belum:" Arah: "Coba cek, empat isi ini udah ada di bio kamu belum?"
2. G2, cek-bahasa aturan 1: butir "Jualan apa" / "Area atau kota" / "Cara pesan" / "Jam buka" dihitung kalimat telegram. Arah: tulis tiap butir sebagai pertanyaan pendek yang lengkap, tetap satu elemen per butir, misalnya "Kamu jualan apa?" / "Tokomu di kota mana?" / "Cara pesannya gimana?" / "Jam bukanya kapan?". Isi tetap sama, gak nambah fakta. Samakan di caption 2 kalau perlu.
3. G3, tes baca keras: "Orang yang mampir melihatnya kayak lihat etalase toko: barangnya apa, tertata atau berantakan." Arah: "Orang yang mampir ke profilmu kayak lagi lihat etalase toko: barangnya apa, rapi atau berantakan." (sekalian membuang "Buka profilmu sekarang." dari hitungan telegram kalau digabung, mis. "Coba buka profilmu sekarang, lalu pilih postingan yang pengin kamu taruh paling depan.")
4. Setelah revisi: jalankan cek-bahasa lagi sampai `[]`, catat SHA256 baru.

## Saran (gak wajib)
- G1: "cara orang berinteraksi sama postinganmu setelah melihatnya" agak laporan. Usulan: "Engagement itu apa yang orang lakukan setelah lihat postinganmu, misalnya like, komentar, atau share."
- "cara pesan" muncul di G2 dan G4; besok (4/12) muncul lagi tiga kali. Variasikan contoh.
- Judul definisi "...apa, sih?" dipakai juga 4/12 sore. Satu boleh, dua hari berturut kerasa template.
