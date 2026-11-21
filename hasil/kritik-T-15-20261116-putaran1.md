# Kritik T-15 autoaja.agency (tayang 16/11/2026), putaran 1

Kritikus terpisah dari Desainer. Cakupan: DIAM (gerak dicatat 1; bukan setara Ale penuh).
Dibuka: slide-01..06, hp-01..06, strip-01..06, kontak.png, grid.png, qc.json, naskah v2, sistem-desain-autoaja.md, kritik T-14/T-13 sebagai bentuk. Bash tidak dipakai: `cek-bahasa.py` dan `cek-kritik.mjs` wajib dijalankan Sari.

## PUTUSAN: BELUM LOLOS

Skor: hierarki 3, kebaca_hp 4, ritme 3, konsistensi 4, orisinal 3, brand 3, gerak 1, craft 3.

Cover kuat (maskot, "3 jenis" emas, terbaca di grid). Penghambat: slide 5 jangkar lemah dan kotak tanpa huruf hari; penutup tidak dijanjikan cover; tanpa sumber untuk klaim 3 vs 7; tanpa gerak.

## Alasan skor

| Aspek | Skor | Alasan |
|---|---|---|
| hierarki | 3 | Slide 5: judul generik 96 px, kalimat terpenting ("Tiga postingan lebih enak dijalani daripada tujuh") 36 px di bawah; tujuh kotak (1, 3, 5 emas) tanpa huruf hari, banding tidak terhubung ke objek (Kit 7). Slide 6: panel putih tebal ~52 px lebih berat dari judul. |
| kebaca_hp | 4 | Cover terbaca di grid; hp-01..06 tanpa zoom. Catatan: teks 36 px slide 4 dan 5 kecil dan redup. |
| ritme | 3 | Lima tipe, tetapi slide 2 dan 3 kembar. Penutup "satu hari dulu juga boleh" tidak dijanjikan cover dan melonggarkan "seminggu cukup 3 jenis". |
| konsistensi | 4 | Margin 72, wordmark, n/6, garis emas, gak/udah/kamu stabil. Dua penanda brand di cover; jarak judul-elemen beda tiap slide. |
| orisinal | 3 | Slide 4 (susah vs gampang dijawab) dan maskot spesifik. Ikon buku catatan dan kotak generik, "Jenis 1/2/3" terasa template, garis diagonal cover dekoratif. |
| brand | 3 | Wordmark, kartu logo, maskot di cover dan penutup. Dibatasi penutup_payoff_brand false. Warna/font masih perkiraan. |
| gerak | 1 | gerak:false semua slide; strip identik. |
| craft | 3 | Mesin nol, teks sama naskah v2. Tapi tanpa sumber untuk klaim, api roket cover terpotong lurus, janda "di situ.", ruang kosong slide 2/4/5/6. |

## Masalah per slide

| Slide | Berat | Masalah | Perbaikan |
|---|---|---|---|
| 1 | tidak | Api roket terpotong lurus di x~485 (y480-660); kartu logo menempel antena; wordmark + kartu logo ganda. | Gradasi masker 80 px atau geser maskot 40 px kanan; kartu naik 16 px; satu penanda brand saja. |
| 2 | tidak | Kembar dengan slide 3; ikon buku generik; kosong y~1100-1220. | Ubah tipe (contoh tips dalam kartu, butuh izin Penulis) atau ikon 480 px tanpa kartu; isi 48 px. |
| 3 | tidak | Pola sama dengan slide 2. | Variasi susunan atau ukuran ikon. |
| 4 | tidak | Judul 3 baris rapat; kalimat bawah 36 px redup; kosong bawah. | Kartu +20% atau judul lebih pendek (izin Penulis); kalimat bawah 44 px putih. |
| 5 | ya | Jangkar lemah; kotak tanpa hari; teks kunci 36 px; kosong y~930-1080. | Huruf S R K K J S M di kotak (kotak ~190 px tinggi); "Tiga postingan lebih enak dijalani daripada tujuh." 56 px putih di bawah daftar; sisanya 40-44 px; tutup ruang kosong. |
| 6 | ya | Penutup tidak dijanjikan cover; panel 5 baris berat dengan janda "di situ."; kosong y~380-690; maskot kecil terpisah dari garis titik. | Naskah v3 via Sari (janji cover atau penutup ulang 3 hari); panel 44 px weight 500; maskot 340 px di ujung garis titik; rapatkan jarak. |
| semua | ya | Tanpa gerak. | Maskot cover masuk 0,6 s lalu diam; kotak slide 5 menyala berurutan; garis titik slide 6 terisi. |
| 5 | ya | Klaim 3 vs 7 tanpa sumber. | Beri sumber yang dibaca, atau jadikan opini eksplisit. Jangan mengarang. |

## Pertanyaan wajib

| Kunci | Jawaban | Bukti |
|---|---|---|
| logo | true | Slide 1 kartu logo + wordmark; slide 6 kartu logo. |
| dunia_brand | true | Maskot slide 1 dan 6. |
| brand_tanpa_footer | true | Logo + maskot + navy-emas. |
| cover_grid | true | grid.png judul terbaca. |
| cover_stop_scroll | true | Maskot + "3 jenis" emas; "Buat mulai," agak instruksi. |
| cover_janji | true | "Lengkap dengan hari-harinya, tinggal tiru." dibayar slide 5. |
| fakta_bersumber | false | Tidak ada sumber; slide 5 klaim tanpa sumber. |
| jangkar_tiap_slide | false | Slide 5 judul bukan kalimat terpenting. |
| penutup_payoff_brand | false | Slide 6 "satu hari dulu" tidak dijanjikan cover. |
| empat_tipe | true | Lima tipe. |
| suara_konsisten | true | gak/udah/kamu. |
| motif_maks_dua | true | Maskot slide 1 dan 6. |
| bahasa_alami | true | Wajar dibaca keras; "Buat mulai," agak kaku. |
| cek_bahasa_nol | false | Tidak saya jalankan; Sari wajib. |
| angka_banding_jelas | false | Slide 5 tujuh kotak tanpa huruf hari. |
| teks_sesuai_naskah | true | teks_render identik naskah v2. |
| sumber_satu_baris | true | Tidak ada label sumber. |
| post_brand | true | Terbaca post autoaja. |

JSON lengkap: hasil/carousel-T-15-20261116/kritik.json
