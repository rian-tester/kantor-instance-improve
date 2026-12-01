# Satpam T-54-20261209 autoaja, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Cek singkat bagian yang berubah sejak putaran 1.
Naskah: hasil/naskah-T-54-20261209-autoaja-final.json
SHA256: 57f9977f723870faf32584202415648db0fb3cf951e39b9a984c04fe9665af33
(putaran 1: f048fed4c80ce52c674295661f0c05d8175da70a205f152fde2f8ed326b170a9)
Lembar sumber: hasil/sumber-T-54-20261209-autoaja.md (gak dibuka ulang: kalimat G2 yang bersumber gak berubah klaimnya)
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261209-autoaja-final.json` keluar `[]` (0 temuan, JSON valid).

## Putusan: LOLOS

## Perbaikan wajib putaran 1

| No | Perbaikan | Beres? | Kalimat baru |
|---|---|---|---|
| W1 | G4 pilihan "Pagi / Siang / Sore / Malam" kena alat | Ya | Satu elemen kalimat tanya utuh: "Pagi, siang, sore, atau malam?" (sesuai ralat cek 8). cek-bahasa 0 temuan. |
| W2 | G1 judul janji "gelap" gak dibayar; "produk berdiri lurus" gak logis | Ya | Judul "Foto produkmu sering kelihatan miring?" (5 kata, "gelap" hilang). Isi "...coba nyalakan biar posisi produk di foto gak miring." Caption 1 "Foto produkmu sering kelihatan miring? Kalau kamera HP-mu punya garis bantu (grid), coba nyalakan biar posisi produk di foto gak miring." Soal gelap gak ditambal pakai cahaya jendela (gak ngulang 2/12). |

Catatan putaran 1 yang ikut diambil: "jadi" dobel di caption 1 hilang; C1 G4 sekarang nyebut pesanan ("Kapan HP-mu paling sering bunyi karena pesanan?"); C2 G3 dikasih contoh "misalnya soal ongkir atau cara pesan".

## Cek bagian yang berubah

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]`. |
| 2 | Struktur | Ya | teks[0] "autoaja.agency" di 4 gambar. G2 label terakhir = `sumber` "Sumber: Wikipedia, Instagram". G1, G3, G4 `sumber` kosong. Caption 4 baris urut. |
| 3 | Judul maks 8 kata, janji dibayar | Ya | G1 judul cuma janji soal miring, isi kasih garis bantu, penutup "Coba foto ulang satu produk, lalu bandingkan." |
| 5 | Gambar tanpa sumber bebas angka/klaim pasti | Ya | Lihat keraguan Penulis di bawah. |
| 6 | Register | Ya | grep saja/tidak/sudah/Anda/lu/gue: 0. |
| 8 | Pilihan = satu kalimat tanya utuh | Ya | "Pagi, siang, sore, atau malam?" |

## Keraguan Penulis: G1 "Foto yang miring bikin tampilan tokomu kelihatan kurang rapi."
Putusan: pendapat/penilaian visual, bukan klaim yang butuh sumber. Kalimatnya soal kesan ("kelihatan kurang rapi"), gak nyebut angka, penjualan, jangkauan, atau algoritma, dan hampir semua orang yang lihat foto miring setuju. Gak kena cek 5. Boleh tetap.
Saran gak wajib: "bisa bikin" lebih lembut, tapi gak perlu.

## Tes baca keras (kalimat yang berubah)
- G1 "Foto yang miring bikin tampilan tokomu kelihatan kurang rapi. Kalau kamera HP-mu punya garis bantu (grid), coba nyalakan biar posisi produk di foto gak miring." Kedengaran kayak orang ngomong. Kata "miring" muncul 3 kali di G1 (judul + isi dua kali), agak berulang tapi gak janggal.
- G3 "Coba simpan jawabannya di catatan HP, misalnya soal ongkir atau cara pesan. Tinggal salin, sesuaikan sedikit, lalu kirim." Lancar.
- G4 "Jam berapa chat tokomu paling rame?" / "Kapan HP-mu paling sering bunyi karena pesanan?" / "Pagi, siang, sore, atau malam?" Tiga tanya berturut-turut, masih wajar kayak orang nanya. Penutup "Tulis jamnya di komentar" sedikit gak pas dengan pilihan yang berupa waktu (pagi/siang), tapi pembaca tetap paham. Gak wajib.

## Perbaikan WAJIB
Tidak ada.
