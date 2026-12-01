# Satpam T-54-20261211 autoaja, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Cek singkat bagian yang berubah sejak putaran 1.
Naskah: hasil/naskah-T-54-20261211-autoaja-final.json
SHA256: e661e987b7d8e0e741a535a9f53068466c3d192df6bc08e1b2fa3f740ce2b286
(putaran 1: f27b16e36018f4d78dd255c3d1166d897494d2587fc1ebcb62b8a99842a6c1ff)
Lembar sumber: hasil/sumber-T-54-20261211-autoaja.md (gak dibuka ulang: klaim G2 cuma dipersempit, gak ada klaim baru)
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261211-autoaja-final.json` keluar `[]` (0 temuan, JSON valid).

## Putusan: LOLOS

## Perbaikan wajib putaran 1

| No | Perbaikan | Beres? | Kalimat baru |
|---|---|---|---|
| W1 | G2 angka "sampai tiga" | Ya | "Di Instagram, kamu bisa menyematkan (pin) postingan pilihan di bagian atas profil." Caption 2: "Kamu bisa menyematkan (pin) postingan pilihan di bagian atas profil, misalnya produk andalan atau testimoni pembeli." Gak ada angka, gak diganti "beberapa". |
| W2 | G2 langkah aplikasi dari berita 2022 | Ya | Penutup sekarang "Postingan mana yang paling pantas kamu sematkan duluan?" Caption 2 juga gak ada "Caranya ... titik tiga". Gak ada langkah tampilan aplikasi lagi. |
| W3 | G1 ngulang 3/12 siang ("jelas jual apa") | Ya | Analogi papan nama tetap, bayarannya ganti: "Papan nama toko biasanya dibaca sekilas sambil lewat. Bio (teks pendek di profil) juga gitu, jadi harus kebaca dalam sekali lirik." Penutup "Coba minta teman melirik bio-mu sebentar. Dia langsung nangkep maksudnya?" Ini soal kebaca sekilas, beda dari "jual apa" di 3/12. Caption 1 ikut diganti. |

Catatan putaran 1 C1 (caption 3 "bahan postingan berikutnya") gak diambil. Gak wajib, gak nahan.

## Cek bagian yang berubah

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]`. |
| 2 | Struktur | Ya | G2 label terakhir = `sumber` "Sumber: Engadget, 7 Juni 2022". G1, G3, G4 `sumber` kosong. Caption 4 baris urut. |
| 3 | Judul + janji | Ya | G1 judul "Bio Instagram itu papan nama tokomu" (6 kata) dibayar isi (dibaca sekilas) + penutup (tes lirik sama teman). G2 judul "Postingan pentingmu udah tenggelam di profil?" dibayar fitur pin + pilih postingan. |
| 4 | Sumber G2 | Ya | Lihat keraguan Penulis di bawah. |
| 5 | G1 tanpa sumber | Ya | "Papan nama toko biasanya dibaca sekilas sambil lewat" itu pengamatan umum dengan "biasanya", bukan statistik/klaim algoritma. |
| 6 | Register | Ya | grep saja/tidak/sudah/Anda/lu/gue: 0. |
| 9 | Gak ngulang | Ya | G1 sekarang beda sudut dari 3/12 siang. |

## Keraguan Penulis

### G1 kata "nangkep" dan "gitu", panjang sekitar 30 kata
Putusan: boleh. Register autoaja di brand/sistem-desain-autoaja.md baris 50: "kamu", "gak", "aja", "sopan dan membumi". "Gitu" dan "nangkep" satu tingkat dengan "gak/udah/kayak" yang udah dipakai di semua naskah; bukan kasar, bukan bahasa Jaksel, bukan lu/gue. Dibaca keras kedengaran kayak orang ngomong ke teman sesama penjual.
Panjang isi + penutup: 7 + 13 + 10 = 30 kata, masih dalam batas sekitar 20–30.
Saran gak wajib: kalau Penulis mau lebih netral, "nangkep" bisa jadi "paham".

### G2 tanpa angka dan tanpa langkah aplikasi: label Engadget masih mendukung?
Putusan: ya. Kalimat yang tersisa cuma "kamu bisa menyematkan (pin) postingan pilihan di bagian atas profil". Kutipan Engadget yang dibaca putaran 1: "Instagram's grid pinning feature is now rolling out to all users" dan "select "pin to your profile."" Itu mendukung keberadaan fitur pin postingan ke profil. Label bertanggal "7 Juni 2022" jujur soal umur sumbernya. "Coba pilih produk andalan atau testimoni pembeli" itu saran, bukan klaim sumber.
Batas yang tetap dicatat: sumbernya berita 2022, bukan halaman resmi Instagram. Klaim yang tersisa (fitur ada) adalah bagian yang paling kecil kemungkinannya berubah, jadi diterima.

## Tes baca keras (kalimat yang berubah)
- G1 "Bio (teks pendek di profil) juga gitu, jadi harus kebaca dalam sekali lirik." Lancar. Kurung penjelasan agak motong ritme kalau dibacakan, tapi perlu buat pembaca yang belum tahu istilah "bio".
- G1 penutup "Coba minta teman melirik bio-mu sebentar. Dia langsung nangkep maksudnya?" Lancar.
- G2 "Di Instagram, kamu bisa menyematkan (pin) postingan pilihan di bagian atas profil. Coba pilih produk andalan atau testimoni pembeli." Lancar.
- Caption 1 "Kayak papan nama toko, bio Instagram biasanya dibaca sekilas sambil lewat, jadi harus kebaca dalam sekali lirik." Kalimatnya agak panjang tapi masih satu napas.

## Perbaikan WAJIB
Tidak ada.
