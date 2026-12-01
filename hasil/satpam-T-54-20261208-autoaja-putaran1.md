# Satpam T-54-20261208 autoaja, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261208-autoaja-final.json
SHA256: b95bb8b99cf0fa3bcb1d909504d9b1b8738ea3e5f44adf405fd277b7c356fc43
Lembar sumber: hasil/sumber-T-54-20261208-autoaja.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261208-autoaja-final.json` keluar exit 1, 3 temuan:
- aturan 7, "yang mana": "Kamu biasanya cek angka yang mana?" (G1 penutup)
- aturan 7, "yang mana": "Kamu biasanya cek angka yang mana?" (caption 1)
- aturan 7, "hal ini": "Akhir bulan, coba cek empat hal ini di akun tokomu dan tulis di satu halaman." (caption 4)

## Putusan: BELUM LOLOS
Ada temuan alat (3), klaim "asalnya dari dunia iklan" di caption 1 yang gak ada di sumber, dan lembar sumber belum memuat dasar untuk "tiga impresi".

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Tidak | 3 temuan (W1, W2). |
| 2 | Struktur | Ya | G1 label "Sumber: Wikipedia, Reach (advertising)" = field `sumber`, elemen terakhir. G2–G4 `sumber` "". Caption 4 baris urut, 3 kalimat, 4 hashtag, diakhiri pertanyaan. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Reach dan impresi, bedanya apa?" (5). G2 "Bingung nulis caption tiap posting? Pakai template" (7). G3 "Akunmu kayak toko yang bukanya gak tentu?" (7). G4 "Akhir bulan, sosmed tokomu udah dicek?" (6). |
| 3b | Penutup spesifik | Ya | G2 "Simpan polanya di catatan HP biar gampang disalin.", G3 "Jadwal tetapmu mau di hari apa?", G4 "Tulis hasilnya di satu halaman, lalu bandingkan bulan depan." |
| 3c | Isi + penutup sekitar 20–30 kata | Ya | G1 31, G2 24, G3 28, G4 28. |
| 4 | Sumber dibuka ulang (WebFetch 1/12/2026) | Sebagian | Definisi reach & "lihat berkali-kali tetap satu reach" didukung langsung. "Tiga impresi" baru kebukti lewat halaman Frequency (marketing), yang belum ada di lembar sumber (W4). Caption 1 "asalnya dari dunia iklan" gak ada di sumber (W3). |
| 5 | Gambar tanpa sumber bebas angka/klaim algoritma/jam | Ya | G3 "Toko yang bukanya tetap gampang diingat pelanggan." itu pendapat soal toko, bukan klaim algoritma, dan gak nyaranin jam tertentu ("pilih hari dan jam yang sanggup kamu jaga"). G4 butir checklist tanpa angka. |
| 6 | Tanpa harga/promo/klaim produk; register | Ya | "gak", "udah", "nulis", "bikin", "-mu". Tidak ada saja/tidak/sudah/Anda/lu. |
| 7 | Tes baca keras | Sebagian | Lihat saran S1–S2. |
| 8 | Pilihan gambar pertanyaan | Tidak berlaku | Tidak ada gambar pertanyaan. Butir checklist G4 elemen terpisah. |
| 9 | Tidak mengulang tanggal lain | Ya, dengan catatan | Tema beda. Catatan pengulangan alat/frasa di bawah. |

## Sumber (dibuka ulang 1/12/2026)
- S1 https://en.wikipedia.org/wiki/Reach_(advertising). Ketemu: "refers to the total number of different people or households exposed, at least once, to a medium during a given period." / "Multiple viewings by a single member of the audience in the cited period do not increase reach;" / "U is the total number of unique users (i.e., reach)", "I is the total number of impressions", "F is the frequency". Halaman ini TIDAK mendefinisikan impresi dan F cuma ditautkan ke halaman lain.
- Dibuka Satpam untuk keraguan no. 2: https://en.wikipedia.org/wiki/Frequency_(marketing). Ketemu: "the number of times a target audience is exposed to a particular message or advertisement" / "frequency is calculated by dividing the number of impressions by the total audience population that was reached."
- Dibuka Satpam: https://en.wikipedia.org/wiki/Impression_(online_media). Ketemu: "Each time an ad is fetched, it is counted as one impression." Konteksnya iklan online yang diambil dari server, jadi cocok sebagai pendukung tambahan saja.

Keraguan Penulis no. 2 (contoh "lihat tiga kali"): DIDUKUNG, dengan syarat lembar sumber dilengkapi. Separuh pertama ("satu orang yang lihat tiga kali tetap satu reach") didukung langsung oleh "Multiple viewings ... do not increase reach". Separuh kedua ("tapi tiga impresi") cuma turunan dari U = I/F, padahal F gak dijelaskan di halaman Reach. Halaman Frequency (marketing) menutup celah itu. Di sana frekuensi = berapa kali orang terpapar, dan frekuensi = impresi dibagi reach, jadi 1 orang × 3 kali = 3 impresi. Label slide tetap satu ("Wikipedia, Reach (advertising)"). Dasar hitungannya ditulis di lembar sumber.

## Perbaikan WAJIB
W1. (cek 1, alat aturan 7) G1 penutup dan caption 1 "Kamu biasanya cek angka yang mana?" Arah: "Kamu biasanya lebih sering ngecek reach atau impresi?"
W2. (cek 1, alat aturan 7) Caption 4 "Akhir bulan, coba cek empat hal ini di akun tokomu dan tulis di satu halaman." Buang "hal ini". Arah: "Tiap akhir bulan, coba cek empat catatan di gambar dan tulis di satu halaman."
W3. (cek 4, klaim tanpa sumber) Caption 1 "Istilah ini asalnya dari dunia iklan (Wikipedia, Reach (advertising)), jadi nama di aplikasi bisa sedikit beda." Sumber cuma kasih definisi versi periklanan dan gak bahas asal-usul istilah. Arah: "Ini definisi versi dunia iklan (Wikipedia, Reach (advertising)), jadi nama di aplikasi bisa sedikit beda."
W4. (cek 4, keraguan 2) Lembar sumber: tambah baris S2 https://en.wikipedia.org/wiki/Frequency_(marketing) (akses 1/12/2026) dengan dua kutipan di atas. Batasnya: konteks iklan, dan contoh "3 impresi" itu hitungan dari rumus impresi = reach × frekuensi. Tulis juga bahwa halaman Reach sendiri gak mendefinisikan impresi.

## Saran (gak wajib)
S1. G1 "jumlah orang berbeda yang melihat" kerasa terjemahan "different people". "Impresi itu jumlah tampilnya" belum jelas apa yang tampil. Arah: "Reach (jangkauan) itu jumlah orang yang lihat postinganmu, tiap orang dihitung sekali. Impresi itu berapa kali postingan itu tampil..."
S2. G4 judul "Akhir bulan, sosmed tokomu udah dicek?" tayang 8/12, jauh dari akhir bulan, jadi kedengaran salah waktu. Arah: "Sosmed tokomu dicek tiap akhir bulan?"

## Catatan buat Sari
- "catatan HP" jadi alat di 4/12 siang, 8/12 siang ("Simpan polanya di catatan HP"), dan 9/12 sore. "cara pesan" muncul di 4/12, 7/12, dan 8/12 ("lalu cara pesan"). Belum melanggar, tapi rasanya mulai berulang.
- G3 nyaranin jadwal tetap, padahal akun ini lagi eksperimen jam acak (4 slot sehari). Ini bukan klaim salah, cuma risiko kelihatan gak konsisten kalau ada yang ngeh.
