# Satpam T-54-20261208 autoaja, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Naskah dibaca utuh (4 gambar + caption), bukan cuma bagian yang diperbaiki.
Naskah: hasil/naskah-T-54-20261208-autoaja-final.json
SHA256: 39c6c684e990c7cb2ca97007ebee1c462535f430ef0a7cfd3413bb90504ea4a5
Lembar sumber: hasil/sumber-T-54-20261208-autoaja.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261208-autoaja-final.json` keluar `[]` (JSON valid, 0 temuan).

## Putusan: LOLOS
Keempat perbaikan wajib putaran 1 sudah beres. S1 dan S2 dibuka ulang dan mendukung contoh "satu reach dan tiga impresi". Tidak ada masalah baru yang menahan.

## Perbaikan wajib putaran 1

| No | Status | Kalimat baru |
|---|---|---|
| W1 (alat, "yang mana" G1 + caption 1) | Beres | G1 penutup dan caption 1 sekarang "Kamu biasanya lebih sering ngecek reach atau impresi?" |
| W2 (alat, "hal ini" caption 4) | Beres | "Tiap akhir bulan, coba cek empat catatan di gambar dan tulis di satu halaman." |
| W3 (caption 1 "asalnya dari dunia iklan") | Beres | "Ini definisi versi dunia iklan (Wikipedia, Reach (advertising)), jadi nama di aplikasi bisa sedikit beda." |
| W4 (lembar sumber S2 Frequency) | Beres | Baris S2 https://en.wikipedia.org/wiki/Frequency_(marketing) sudah ditambah, akses 1/12/2026. Isinya dua kutipan, batas konteks iklan (rumus untuk TV, radio beda), catatan bahwa "3 impresi" itu hitungan Penulis (1 orang × 3 kali), dan label slide tetap satu. Kolom batas S1 juga menulis "Halaman ini sendiri TIDAK mendefinisikan impresi; dasar hitungan impresi ada di S2". |

Saran putaran 1 yang diambil: S1 (G1 "Reach (jangkauan) itu jumlah orang yang lihat postinganmu. Impresi itu berapa kali postinganmu tampil.") dan S2 (judul G4 "Sosmed tokomu dicek tiap akhir bulan?").

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | Keluaran `[]`. |
| 2 | Struktur | Ya | G1 label "Sumber: Wikipedia, Reach (advertising)" jadi elemen terakhir dan sama persis dengan field `sumber`. G2–G4 `sumber` "". Caption 4 baris urut. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Reach dan impresi, bedanya apa?" (5). G2 baru "Tiap posting, bingung nulis caption dari nol?" (7). G3 "Akunmu kayak toko yang bukanya gak tentu?" (7). G4 baru "Sosmed tokomu dicek tiap akhir bulan?" (6). |
| 3a | Judul baru: janji dibayar? | Ya | G2: judulnya masalah ("bingung nulis caption dari nol"), isinya kasih jalan keluar konkret ("pembuka soal produk, satu detail, lalu cara pesan"). Sebelumnya judul ini membocorkan jawabannya ("Pakai template"), sekarang jawabannya ada di isi. G4: pertanyaan kebiasaan, dibayar empat butir yang perlu dicek plus langkah "Tulis hasilnya di satu halaman, lalu bandingkan bulan depan." |
| 3b | Penutup spesifik | Ya | G1 lihat W1. G2 "Simpan polanya di catatan HP biar gampang disalin." G3 "Jadwal tetapmu mau di hari apa?" G4 lihat di atas. |
| 3c | Isi + penutup sekitar 20–30 kata | Ya, dengan catatan | G1 34 (8 + 6 + 12 + 8, isi 3 kalimat), G2 26, G3 26. Lihat saran S1. |
| 4 | Sumber dibuka ulang (WebFetch 1/12/2026) | Ya | Lihat di bawah. |
| 5 | Gambar tanpa sumber bebas angka/klaim algoritma/jam | Ya | G3 gak nyebut jam tertentu. G4 butir tanpa angka. |
| 6 | Tanpa harga/promo/klaim produk; register | Ya | "gak", "nulis", "bikin", "ngecek", "gitu", "-mu". Tidak ada saja/tidak/sudah/Anda/lu. |
| 7 | Tes baca keras | Ya | "Reach (jangkauan) itu jumlah orang yang lihat postinganmu." wajar. "Impresi itu berapa kali postinganmu tampil." wajar. "Kalau satu orang lihat tiga kali, hitungannya satu reach dan tiga impresi." wajar dan langsung kebayang. "Tiap posting, bingung nulis caption dari nol?" wajar. Catatan kecil: "Tiap posting" muncul di judul G2 lalu "Tiap posting tinggal ganti isinya" di isi (gak wajib diubah). |
| 8 | Butir checklist | Ya | Lihat bagian "Butir checklist G4". |
| 9 | Tidak mengulang tanggal lain | Ya, dengan catatan | G3 dekat 7/12 G1 dan 5/12 G1, tapi sudutnya beda (lihat lembar 7/12). Catatan putaran 1 soal "catatan HP"/"cara pesan" masih berlaku. |

## Butir checklist G4 (frasa benda 4–5 kata)
"Postingan yang paling banyak disimpan" (5), "Postingan yang bikin orang chat" (5), "Postingan yang sepi respons" (4), "Satu hal yang mau diubah bulan depan" (7). Bentuknya frasa benda, bukan kalimat ber-predikat. Brief Penulis baris 38 memberi ukuran "kalimat/pertanyaan pendek yang utuh (minimal 4 kata atau diakhiri "?")", dan semua butir lolos ukuran itu. Kalau dibaca keras setelah judul "Sosmed tokomu dicek tiap akhir bulan?", butir-butir ini kedengaran sebagai daftar yang mau dicari ("cari postingan yang paling banyak disimpan..."). Gak kedengaran kayak telegram, dan alat gak menandai. Diterima. Kalau Sari mau ketat ke "kalimat ber-predikat", tinggal tambah kata kerja di depan, mis. "Cari postingan yang paling banyak disimpan". Ini gak wajib.

## Sumber (dibuka ulang 1/12/2026)
- S1 https://en.wikipedia.org/wiki/Reach_(advertising). Ketemu: "refers to the total number of different people or households exposed, at least once, to a medium during a given period." / "Multiple viewings by a single member of the audience in the cited period do not increase reach;" / "U=I/F", "U is the total number of unique users (i.e., reach)", "I is the total number of impressions", "F is the frequency".
- S2 https://en.wikipedia.org/wiki/Frequency_(marketing). Ketemu: "frequency refers to the number of times a target audience is exposed to a particular message or advertisement." / Bagian Television: "In television media, frequency is calculated by dividing the number of impressions by the total audience population" yang dijangkau (F = I/U). Bagian Radio pakai gross impressions dibagi reach. Lembar sumber sudah menulis batas ini dengan benar.
- Contoh "Kalau satu orang lihat tiga kali, hitungannya satu reach dan tiga impresi.": separuh "satu reach" didukung langsung oleh S1 ("Multiple viewings ... do not increase reach"). Separuh "tiga impresi" didukung lewat S2: frekuensi = berapa kali terpapar (3), impresi = frekuensi × reach = 3 × 1. Ini hitungan sederhana, bukan fakta baru. Caption 1 sudah menyebut batasnya ("definisi versi dunia iklan ... nama di aplikasi bisa sedikit beda"). Diterima.

## Perbaikan WAJIB
Tidak ada.

## Saran (gak wajib)
S1. G1 34 kata dan isinya 3 kalimat (brief: isi 1–2 kalimat, sekitar 20–30 kata). Contohnya justru bagian yang paling berguna, jadi jangan dibuang. Kalau mau dipangkas, penutup bisa jadi "Kamu lebih sering ngecek yang mana?". Tapi frasa "yang mana" kena alat aturan 7, jadi lebih aman dibiarkan.
S2. G2 "Tiap posting" dobel (judul dan isi). Isi bisa jadi "Nanti tinggal ganti isinya."

## Catatan buat Sari (bukan penghalang)
- G3 nyaranin jadwal tetap, padahal akun ini lagi eksperimen jam acak. Catatan putaran 1 masih berlaku.
- Kelompok "rutin/konsisten" 5/12 G1, 7/12 G1, 8/12 G3: lihat lembar 7/12.
