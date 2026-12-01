# Satpam T-52-20261202 autoaja, putaran 4 (cek singkat gambar 1)

Tanggal cek: 1/12/2026. Satpam sesi terpisah.
Naskah: hasil/naskah-T-52-20261202-autoaja-final.json
SHA256: a76b09dbe188dee8c1792014362c2641c575b6093e1d401b848f80687f8f1563
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-52-20261202-autoaja-final.json` keluar `[]` (0 temuan).
Cakupan: hanya gambar 1 (judul, label sumber, caption baris 1) + pendapat soal pilihan gambar 4. Gambar 2-3 tidak diubah, tidak dicek ulang.

## Putusan: LOLOS (gambar 1)
Ada satu saran kecil yang gak wajib (no. 6). Pilihan gambar 4: sarannya diubah (lihat bawah).

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | Anti-slop | Ya, bersih | Judul "Foto produk kekuningan? Coba cahaya jendela" langsung ke masalah, bukan pemanasan ("Kalian tau gak sih" dkk tidak ada). Penutup "Besok pagi, tes di jendela rumahmu." spesifik, bukan ajakan template. |
| 2 | Klaim bersumber (S7 dibuka ulang dengan WebFetch, 1/12/2026) | Ya | Lihat bagian Sumber. |
| 3 | Register autoaja (kamu, gak, udah) | Ya | Gambar 1: "rumahmu" (bentuk kamu). Caption 1: "Kamu mau coba di produk apa?". Tidak ada "Anda", "lu", "saja", "tidak", atau "sudah" di gambar 1 maupun caption 1. |
| 4 | Hook maks 8 kata, langsung ke inti | Ya | "Foto produk kekuningan? Coba cahaya jendela" = 6 kata. Bentuk masalah, lalu solusi, sesuai saran Kritikus putaran 2 no. 1. |
| 5 | Janji cover dibayar penutup | Ya | Janji: foto kekuningan bisa dibenerin pakai cahaya jendela. Isi: "matikan lampu kuning ... Warna produk di foto jadi lebih mirip aslinya." Penutup: "Besok pagi, tes di jendela rumahmu." jadi langkah nyata, bukan mengulang isi. |
| 6 | Tes baca keras | Ya, satu catatan | Kedengarannya kayak orang ngomong. Catatan: "Coba" muncul dua kali berurutan, di judul ("Coba cahaya jendela") lalu awal isi ("Coba taruh produk dekat jendela..."). Saran (gak wajib): "Taruh produk dekat jendela dan matikan lampu kuning di ruangan." |
| 7 | Label sumber | Ya | teks[4] dan field `sumber` sama: "Sumber: Wikipedia, Color temperature". Cukup satu label di slide fakta. |
| 8 | Tidak ada harga, promo, klaim produk | Ya | Gambar 1 dan caption 1 tanpa harga/promo/klaim Auto Aja. |

## Sumber S7 (https://en.wikipedia.org/wiki/Color_temperature, dibuka 1/12/2026)
Kutipan yang ketemu:
- Bagian Photographic film: "the yellowish-orange light of the tungsten incandescent lamps" (lampu pijar cahayanya kuning-oranye).
- "An object that appears to the observer to be white may turn out to be very blue or orange in a photograph." (yang kelihatan putih di mata bisa jadi oranye di foto)
- "If there is more than one light source with varied color temperatures, one way to balance the color is ... place color-correcting gel filters over each light source." (campuran sumber cahaya perlu diseimbangkan)
- Bagian The Sun: cahaya siang sekitar 5.500 sampai 6.500 K.

Penilaian:
- "kekuningan" sebagai hook: jujur. Halaman nyebut lampu pijar kuning-oranye dan benda putih bisa jadi oranye di foto. Judulnya pertanyaan ("kekuningan?"), bukan klaim bahwa semua foto pasti kuning, jadi gak dilebih-lebihkan.
- "matikan lampu kuning ... warna produk di foto jadi lebih mirip aslinya": didukung secara tidak langsung. Halaman bilang campuran cahaya bikin warna perlu dikoreksi dan cahaya lampu pijar kuning-oranye. Kalau lampu kuning dimatikan, cahayanya tinggal satu jenis (siang) dan bias kuningnya hilang. Halaman tidak menulis kalimat "matikan lampu" secara langsung, tapi "lebih mirip" itu klaim pembanding yang lunak dan masih sejalan dengan sumber. Diterima.
- Batasnya: halaman bahas lampu pijar/tungsten. "Lampu kuning" di rumah sekarang sering LED warm white, bukan pijar. Arahnya sama (cahaya hangat), dan ini gak bikin klaim menyesatkan. Cukup dicatat di lembar sumber, gak perlu masuk slide.

## Pendapat: pilihan gambar 4
Saran: diubah. Tombol "Waktu," / "ide," / "atau foto?" kebawa koma, huruf kecil, dan "atau", jadi kelihatan kayak kalimat yang kepotong (sama dengan catatan Kritikus no. 3). Usulan naskah (tanpa fakta baru):
- teks pilihan: "Waktu" / "Ide" / "Foto"
- pertanyaan isi: "Kamu paling mentok di mana?"
- "Waktu, ide, atau foto?" tetap di caption 4 (udah ada).
Bentuknya bisa satu field terpisah (mis. `pilihan`) biar Desainer gak motong kalimat. Ini perubahan naskah, jadi abis diubah jalankan cek-bahasa lagi dan catat SHA256 baru. Bukan penghalang lolos gambar 1.
