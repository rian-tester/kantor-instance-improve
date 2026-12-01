# Satpam T-54-20261209 autoaja, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261209-autoaja-final.json
SHA256: f048fed4c80ce52c674295661f0c05d8175da70a205f152fde2f8ed326b170a9
Lembar sumber: hasil/sumber-T-54-20261209-autoaja.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261209-autoaja-final.json` keluar exit 1, 1 temuan:
- aturan 1, "4 kalimat ≤3 kata": "Pagi / Siang / Sore / Malam" (pilihan gambar 4)

## Putusan: BELUM LOLOS
Dua perbaikan wajib (W1 alat, W2 janji judul gambar 1). Gambar 2 (sumber) dan gambar 3 udah aman.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Tidak | 1 temuan aturan 1 (W1). |
| 2 | Struktur: wordmark, judul, isi, penutup, label sumber terakhir; `sumber` = label; caption 4 baris urut | Ya | teks[0] "autoaja.agency" di 4 gambar. G2: teks[4] dan `sumber` sama, "Sumber: Wikipedia, Instagram". G1, G3, G4 `sumber` kosong, tanpa label. Caption 4 baris, urut G1–G4, tiap baris maks 3 kalimat + 4 tagar, diakhiri pertanyaan/ajakan. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Foto produkmu gelap dan miring?" 5 kata. G2 "Apa itu carousel di Instagram?" 5. G3 "Capek ngetik jawaban yang sama tiap hari?" 7. G4 "Jam berapa chat tokomu paling rame?" 6. Semua masalah/pertanyaan. |
| 3b | Janji judul dibayar isi/penutup | Tidak (G1) | G1 janji dua masalah, "gelap dan miring". Isi cuma bahas miring: "nyalakan biar produk berdiri lurus". Soal gelap gak ada jawabannya sama sekali. Lihat W2. G2–G4 terbayar. |
| 4 | Sumber dibuka ulang dengan WebFetch, kutipan cocok | Ya (G2) | Lihat bagian Sumber. |
| 5 | Gambar tanpa sumber bebas angka/statistik/klaim algoritma/saran jam posting | Ya | G1 saran bersyarat ("Kalau kamera HP-mu punya garis bantu"). G3 saran kebiasaan. G4 pertanyaan ke pembaca, bukan saran jam posting. |
| 6 | Tanpa harga/promo/klaim produk/"terbaik"; register kamu/gak/udah | Ya | Gak ada saja/tidak/sudah/Anda/lu di naskah (dicek pakai grep). "HP-mu", "tokomu", "kamu" konsisten. |
| 7 | Tes baca keras | Ya, dua catatan | Lihat bagian Tes baca keras. |
| 8 | Pilihan gambar PERTANYAAN elemen bersih | Ya, tapi kena alat | "Pagi", "Siang", "Sore", "Malam" elemen terpisah dan bersih. Alat menghitungnya sebagai kalimat buntung (W1). |
| 9 | Tidak mengulang 2/12 dan 3–8/12 | Ya, satu catatan | G1 (grid kamera) beda sudut dari 2/12 (cahaya jendela) dan 6/12 malam (checklist "Posisi produk gak miring"): di sini alatnya, bukan daftar cek. G3 (simpan jawaban chat) beda dari 4/12 siang (simpan pertanyaan jadi bahan konten). G4: lihat catatan C1. |
| 10 | Panjang isi + penutup (sekitar 20–30 kata) | Ya | G1 24, G2 32 (sedikit lewat, masih wajar), G3 27, G4 15 + 4 pilihan. |

## Sumber S1 (https://en.wikipedia.org/wiki/Instagram, dibuka ulang 1/12/2026)
Kutipan yang ketemu, bagian Features and tools: "up to ten pictures or videos can be included in a single post" dan "appearing as a swipeable carousel."
Penilaian (keraguan Penulis no. 5): definisi "satu postingan Instagram yang berisi beberapa foto atau video" dan "bisa lihat isinya satu per satu di postingan yang sama" didukung langsung. Angka "sepuluh" sengaja gak dipakai: benar, karena angkanya bisa udah berubah. Wikipedia bukan halaman resmi, tapi untuk definisi umum cukup dan sesuai daftar sumber di brief Penulis. G2 LOLOS soal sumber.
Kalimat caption 2 "Formatnya cocok buat menjelaskan sesuatu langkah demi langkah" itu pendapat, bukan klaim sumber. Aman.

## Tes baca keras
- G1 "nyalakan biar produk berdiri lurus": garis bantu bikin fotonya lurus, bukan bikin produknya berdiri. Kedengarannya aneh kalau dibacakan. Arah: "biar posisi produk di foto gak miring". Ikut dibenerin di W2.
- Caption 1 "Detail barang jadi susah kelihatan, jadi coba nyalakan ...": "jadi" dua kali dalam satu kalimat. Pecah jadi dua kalimat.
- G2, G3, G4 kedengarannya kayak orang ngomong.

## Perbaikan WAJIB
W1. (cek 1, alat aturan 1) G4: "Pagi" / "Siang" / "Sore" / "Malam". Alat menandai 3+ kalimat ≤3 kata yang bukan pertanyaan. Ini masalah yang sama dengan 5/12 dan 7/12 (lihat hasil/satpam-T-54-20261207-autoaja-putaran1.md W1). Arah, pilih satu:
   - pilihan tetap elemen terpisah tapi diberi tanda tanya: "Pagi?" / "Siang?" / "Sore?" / "Malam?"; atau
   - Sari minta Builder mengecualikan elemen pilihan gambar pertanyaan di alat/cek-bahasa.py. Sampai itu jadi, naskah ini belum bisa lolos.
   Jalankan cek-bahasa lagi setelah revisi.
W2. (cek 3b, janji judul) G1 judul "Foto produkmu gelap dan miring?" menjanjikan solusi foto gelap, tapi isi cuma bahas grid buat miring. Arah: buang "gelap" dari judul dan caption 1 (jenis KESALAHAN tetap), fokus ke foto miring + garis bantu. Jangan nambal soal gelap pakai cahaya jendela, itu udah 2/12. Sekalian ganti "biar produk berdiri lurus" jadi bentuk yang logis (mis. "biar posisi produk di foto gak miring"). Caption 1 ikut disesuaikan.

## Catatan (gak wajib)
C1. G4 (jam chat paling rame) pakai pilihan yang hampir sama dengan 5/12 siang ("Kamu biasanya posting jam berapa?": Pagi/Siang/Sore/Malam/Gak tentu). Topiknya beda (chat masuk vs jam posting), jadi diterima. Di feed bakal kelihatan mirip; kalau mau, isi G4 bisa lebih jelas nyebut "chat pesanan", bukan cuma jam.
C2. Kata "catatan HP" udah muncul di 4/12 siang dan 8/12 siang, sekarang di G3 lagi. Gak salah, cuma mulai berulang.
