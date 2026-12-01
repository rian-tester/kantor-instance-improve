# Satpam T-54-20261205 autoaja, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261205-autoaja-final.json
SHA256: f807ea5cb0e45056a73914a9e5e5791ca3bc25f17258bf6567ec90b5c96376fc
Lembar sumber: hasil/sumber-T-54-20261205-autoaja.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261205-autoaja-final.json` keluar exit 1, 1 temuan:
- aturan 1, "5 kalimat ≤3 kata": "Pagi / Siang / Sore / Malam / Gak tentu" (gambar 2, pilihan jawaban)

## Putusan: BELUM LOLOS
Penyebab: cek-bahasa 1 temuan (G2, bentrok alat vs aturan pilihan bersih), klaim G3 lebih kuat dari sumbernya, G1 kalimat ambigu, G3 dan G4 pakai rumus kalimat yang sama.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Tidak | 1 temuan di G2. |
| 2 | Struktur | Ya | G3 teks[4] = `sumber` = "Sumber: Wikipedia, Visual brand language". G1, G2, G4 `sumber` kosong tanpa label. Caption 4 baris urut seminggu / jam posting / warna / sapaan. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Tiap hari bingung mau posting apa?" (6). G2 "Kamu biasanya posting jam berapa?" (5). G3 "Feed kamu ganti warna tiap posting?" (6). G4 "Minggu lalu santai, minggu ini kaku banget?" (7). |
| 4 | Penutup spesifik | Ya | G1 "Minggu ini, ide pertamamu apa?", G2 "Kenapa jam itu? Ceritain alasannya di komentar.", G3 "Kalau harus pilih satu warna buat tokomu, warna apa?", G4 "Sapaan apa yang paling sering kamu pakai ke pembeli?". |
| 5 | Sumber dibuka ulang dan mendukung | Sebagian | C1 terbuka, tapi kalimat "bikin merek terasa akrab" lebih kuat dari halaman. Lihat bagian Sumber. |
| 6 | Gambar tanpa sumber bebas angka/sebab-akibat pasti/algoritma/jam posting | Ya | G1 tanpa angka (tema "satu jam" sudah dibuang, bagus). G2 tidak menyarankan jam, lihat keraguan 5. G4 "Kalau ..., akunmu kedengaran kayak dikelola orang yang beda tiap minggu" bentuk pengandaian/pendapat. Caption 4 lebih mutlak ("Sapaan dan gaya tulisan yang ganti-ganti bikin akunmu kedengaran...") tapi masih pendapat soal kesan; ikut dibenahi di Wajib 4. |
| 7 | Tanpa harga/promo/klaim produk/terbaik | Ya | Tidak ada. Nama merek contoh di halaman (BMW, Starbucks, Home Depot) tidak ditulis, sesuai selera-autoaja. |
| 8 | Register | Ya | "gak tentu", "kamu", "tokomu", "Ceritain". Tidak ada saja/tidak/sudah/Anda/lu. |
| 9 | Tes baca keras | Tidak | G1 "Coba siapkan konten seminggu sekali duduk:" bisa dibaca "seminggu sekali" (frekuensi) padahal maksudnya "konten buat seminggu, dikerjakan sekali duduk". |
| 10 | Pilihan elemen bersih | Ya | G2: "Pagi" / "Siang" / "Sore" / "Malam" / "Gak tentu" lima elemen terpisah, kapital, tanpa koma. Sesuai brief. Tapi kena alat, lihat Wajib 1. |
| 11 | Tidak mengulang 2/12 atau tanggal lain | Ya, dengan catatan | Topik tidak ada di 2/12. G3 vs G4 lihat keraguan 6. |

## Sumber C1 (https://en.wikipedia.org/wiki/Visual_brand_language, dibuka WebFetch 1/12/2026, dua kali)
Kutipan yang ketemu:
- Pembuka: "Visual brand language is the intentional use of design elements—such as shape, color, materials..."
- "Effective visual brand language aims to create a consistent experience for consumers."
- Contoh BMW: "Another distinguishing iconic design element is the BMW 'split grille' continuously employed to represent the brand." lalu "While the grille size and design details evolve over time, the underlying idea is consistent, allowing it to stay familiar to its audience."
- "Color can be used similarly as consistent imagery, as demonstrated by The Home Depot's application" (oranye dipakai di semua materi merek).
- Tidak ada kalimat dengan "recognize/recognition" yang menyangkut warna atau pengenalan merek.

Putusan keraguan 3 ("terasa akrab" dan warna): **warna didukung, kata kerjanya terlalu jauh.**
- Warna sebagai tampilan yang dipakai konsisten: didukung langsung oleh kalimat Home Depot ("Color can be used similarly as consistent imagery"). Kalimat ini yang jadi jembatan ke warna, bukan contoh gril.
- "terasa akrab": "stay familiar" artinya *tetap* akrab/tetap dikenal walau detailnya berubah, dan itu ditulis untuk satu contoh (gril BMW). Halaman tidak bilang tampilan konsisten "bikin" merek jadi akrab secara umum. "bikin ... terasa akrab" mengubah satu contoh "menjaga" jadi aturan sebab-akibat umum.
- Arah: lemahkan kata kerjanya dan ikuti kata halaman. Lihat Wajib 2.

## Keraguan 5 (G2 pilihan dan jam posting)
Pilihan sudah elemen terpisah dan bersih. Tidak ada saran jam di gambar maupun caption 2 ("Kamu biasanya posting jam berapa: pagi, siang, sore, malam, atau gak tentu? Ceritain juga kenapa milih jam itu."). Isi lolos. Satu-satunya masalah: alat cek-bahasa menghitung lima pilihan itu sebagai kalimat telegram (aturan 1 menghitung kalimat ≤3 kata yang tidak diakhiri "?"). Exit 1 tetap gagal, jadi tidak bisa diloloskan dengan alasan "itu cuma pilihan". Penulis JANGAN mengubah pilihan jadi kalimat atau menambah "?" ke tiap pilihan (itu melanggar aturan pilihan bersih dan cuma mengakali alat).

## Keraguan 6 (G3 sore dan G4 malam dobel soal konsisten)
Topiknya boleh: G3 soal tampilan (warna), G4 soal suara tulisan (sapaan, gaya), dan dua-duanya memang tema Sari untuk 5/12. Yang dobel kalimatnya: G3 "Coba pilih satu warna utama dan pakai terus" dan G4 "Coba pilih satu sapaan, misalnya “kak”, lalu pakai terus", ditambah caption 3 "Coba pilih satu warna utama buat postinganmu, lalu pakai terus." dan caption 4 "Coba pilih satu sapaan, lalu pakai terus." Rumus "pilih satu X, lalu pakai terus" empat kali sehari. Wajib dibedakan di salah satu.

## Perbaikan WAJIB
1. G2, cek-bahasa aturan 1 pada "Pagi / Siang / Sore / Malam / Gak tentu": bentrok antara alat dan aturan brief (pilihan harus elemen bersih). Ini perlu keputusan Sari dan perbaikan alat oleh Builder (mis. cek-bahasa melewati elemen pilihan di slide tipe pertanyaan, atau field `pilihan` terpisah yang dikecualikan). Gambar ini belum lolos sampai cek-bahasa keluar `[]`. Penulis jangan mengubah pilihannya.
2. G3 isi dan caption 3: "Dalam desain merek, tampilan yang konsisten bikin merek terasa akrab buat yang lihat." Arah, sesuai halaman: "Dalam desain merek, warna juga bisa dipakai sebagai ciri yang konsisten, biar merek tetap akrab di mata yang lihat." Intinya: warna = ciri konsisten (kalimat Home Depot), "tetap akrab" bukan "bikin akrab". Caption 3 disamakan. Lembar sumber: tambahkan kalimat Home Depot sebagai pendukung utama untuk warna dan catat bahwa "stay familiar" berasal dari contoh gril.
3. G1 isi: "Coba siapkan konten seminggu sekali duduk:" Arah: "Coba siapkan konten buat seminggu dalam sekali duduk:". Caption 1 ("Konten seminggu bisa disiapkan sekali duduk.") boleh tetap atau disamakan.
4. G4 (atau G3): ubah rumus "pilih satu ..., lalu pakai terus" di salah satu gambar dan caption-nya. Arah untuk G4: "Coba tentuin satu sapaan buat pembeli, misalnya “kak”, dan pakai di semua balasan." Caption 4 ganti "bikin akunmu kedengaran" jadi bentuk pengandaian seperti di gambar ("Kalau sapaan dan gaya tulisanmu ganti-ganti, akunmu bisa kedengaran...").
5. Setelah revisi: jalankan cek-bahasa lagi, catat SHA256 baru.

## Saran (gak wajib)
- G3 judul "Feed kamu ganti warna tiap posting?": tiap gambar mandiri, dan 3/12 sore sengaja menjelaskan "feed". Pertimbangkan "Postinganmu ganti warna terus?" biar gak perlu penjelasan istilah.
