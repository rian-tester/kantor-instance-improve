# Satpam T-25 KUR (tayang 22/11/2026), putaran 1

Verdict: BELUM LOLOS. Dua hal yang wajib diperbaiki (A dan B), sisanya saran. Naskah tidak saya ubah.

Naskah: hasil/naskah-T-25-20261122-kur.json
SHA256 (dicek ulang 20/11/2026, cocok dengan yang dilaporkan): 3114336dba5824c95578f7a37a751284812349702356e0cd79d2a7ada2a6e4f7
cek-bahasa (python3 alat/cek-bahasa.py --json --naskah ...): hasil `[]`, nol temuan (dijalankan ulang oleh Satpam).
Catatan berkas: brand/pasangan-bahasa.md TIDAK ada (yang ada kitab-bahasa/pasangan.md, bank netral). Jadi bank pasangan owner untuk T-25 kosong; tidak ada pilihan register owner yang bisa dilanggar selain brief (kamu, sopan, membumi).

## 1. Fakta vs sumber

Verifikasi langsung WebFetch 20/11/2026 ke https://perpajakan.ddtc.co.id/sumber-hukum/peraturan-pusat/peraturan-menteri-koordinator-bidang-perekonomian-1-tahun-2026 (halaman terbaca sampai Pasal 75 ayat 1 huruf b, lalu terpotong; 2.359 karakter terakhir tidak terbaca).

| Klaim naskah | Temuan | Status |
|---|---|---|
| Bunga Super Mikro 3% efektif per tahun (Pasal 30, slide 3, caption) | Pasal 30: "dikenakan sebesar 3% (tiga persen) efektif per tahun, dengan bentuk flat/anuitas yang setara menyesuaikan" | Cocok dengan salinan DDTC. Belum cocok ke domain resmi |
| Plafon Super Mikro maks Rp10 juta (Pasal 29, caption) | Pasal 29 ayat 1: "Rp10.000.000,00 per akad" | Cocok dengan salinan DDTC |
| Penyalur = lembaga keuangan atau koperasi (Pasal 7, 14, slide 8) | Pasal 7 ayat 1: "Penyalur KUR terdiri atas Lembaga Keuangan atau Koperasi". Pasal 14 soal cek kelayakan SLIK | Cocok. "bank atau koperasi" di VO adegan 8 wajar (bank = lembaga keuangan) |

Sumber resmi: jdih.ekon.go.id dan peraturan.go.id dicoba, dua-duanya ECONNREFUSED. kur.ekon.go.id suspended (menurut riset). Jadi: TERVERIFIKASI ke salinan DDTC, BELUM TERVERIFIKASI ke domain pemerintah. Gerbang ini tetap terbuka sebelum owner menyetujui.

Kejujuran label sumber: cukup jujur. Slide 3 dan caption menulis "salinan DDTC" dan tanggal baca, tidak mengaku dari situs pemerintah. Syaratnya: selama belum ada pencocokan resmi, jangan ganti label jadi "Permenko 1/2026" saja. Cadangan di tabel aset (kalimat "menurut teks Permenko 1/2026") sudah wajar.

### A. Temuan wajib: Pasal 30 membantah premis hook (menyesatkan bila tidak diatasi)
Pasal 30 sendiri menyebut "bentuk flat/anuitas yang setara menyesuaikan". Artinya, kalau penyalur memakai bentuk flat, angkanya harus disetarakan dengan 3% efektif (kira-kira 1,6% flat, bukan 3% flat). Naskah memakai "bunga sama-sama 3%" (slide 1) lalu "Dengan cara flat, bunganya Rp300 ribu" (slide 7) lalu "Tanyakan ke penyalur KUR: ini bunga efektif atau flat?" (slide 8). Penonton bisa menyimpulkan bahwa KUR 3% bisa berujung Rp300 ribu bunga. Itu bertentangan dengan pasal yang sama yang dikutip di slide 3. Catatan riset "Belum terverifikasi dan batas" tidak mencantumkan ini.
Perbaikan (tanpa fakta baru, kalimat ada di sumber):
- Slide 7 VO. Sebelum: "Dengan cara flat, bunganya tiga ratus ribu rupiah." Sesudah: "Kalau 3% itu dihitung flat, bunganya tiga ratus ribu rupiah. Tapi aturannya meminta bentuk flat disesuaikan supaya setara dengan efektif."
- Slide 7 teks layar. Sebelum: "SIMULASI yang sama dengan cara flat: bunganya Rp300 ribu." Sesudah: "SIMULASI 3% dihitung flat: Rp300 ribu. Aturan meminta flat disetarakan dengan efektif."
- Slide 8. Sebelum: "Tanyakan ke bank atau koperasi penyalur KUR: ini bunga efektif atau flat?" Sesudah: "Coba tanyakan ke bank atau koperasi penyalur KUR: bunganya dihitung efektif atau flat, dan totalnya berapa?"
- Caption: tambah klausa bahwa teks pasalnya menyetarakan bentuk flat/anuitas (lihat bagian 5).
- Alternatif lebih bersih: ubah hook jadi umum ("Pinjaman Rp10 juta, bunga 3% efektif dan 3% flat totalnya bisa beda hampir dua kali lipat") dan bilang di VO bahwa ini cara membaca penawaran pinjaman apa pun, bukan ketentuan KUR. Tapi slide 3 jadi tidak nyambung ke janji hook; pilih salah satu, jangan dua-duanya.
- Tambah satu baris "Belum terverifikasi dan batas" di .md: "Pasal 30 menyetarakan flat/anuitas dengan 3% efektif."
Catatan jumlah kata: tambahan ini menaikkan VO di atas 104 kata (patokan 55-100 sudah dilampaui sedikit). Hapus slide 2 (hanya pengantar, isinya diulang slide 4-5) atau gabung ke slide 3 untuk mengganti kata yang bertambah.

## 2. Hitung ulang simulasi Rp10 juta, 12 bulan, 3%

Hitung manual Satpam (alat kantor untuk hitung tidak ada; kode bebas dilarang), i = 0,03/12 = 0,0025.
- Anuitas efektif: cicilan = 10.000.000 x 0,0025 / (1 - 1,0025^-12) = sekitar Rp846.900 per bulan. Total bayar sekitar Rp10.163.100, jadi bunga sekitar Rp163.100 (riset menulis ±Rp163.200, selisih pembulatan). "Sekitar Rp163 ribu" benar.
- Bunga menurun, pokok tetap: Rp162.500 (cocok dengan riset). Rp163 ribu aman di dua metode.
- Flat: 10.000.000 x 3% x 1 tahun = Rp300.000. Benar.
- Rasio 300.000 / 163.100 = sekitar 1,84 kali. "Hampir dua kali lipat" wajar tapi sedikit membulat naik. Lebih jujur: "sekitar 1,8 kali" atau "hampir dua kali lipat" asal angka Rp163 ribu dan Rp300 ribu tampil berdampingan (sudah begitu di adegan 7). Boleh dipertahankan.
- Label SIMULASI dan "bukan angka bank" (slide 6, caption): memadai. Naskah tidak menyatakan bank mana pun memakai flat. Kekurangannya hanya poin A di atas (bukan soal label, tapi soal premis).
- Catatan: angka belum dicek alat kantor. Minta Builder/Sutradara menjalankan rumus yang sama dalam kalkulator Remotion supaya angka di layar keluar dari rumus, bukan diketik manual.

## 3. Bahasa, tes baca keras, anti-slop

Alat: nol temuan. Tes baca keras: sebagian besar terdengar seperti orang bicara. Yang janggal:
- Slide 3 (VO, teks, caption JSON): "Aturan KUR Super Mikro menulis bunganya tiga persen efektif per tahun." Pola laporan/terjemahan "X menulis" (ATURAN poin 7, anti-slop 3). Sesudah: "Menurut aturannya, bunga KUR Super Mikro tiga persen efektif per tahun." (teks layar: "Menurut aturannya, bunga KUR Super Mikro 3% efektif per tahun.")
- Slide 8: "Tanyakan ke ... penyalur KUR: ..." perintah langsung (ATURAN poin 6, nada mengajak). Sesudah: "Coba tanyakan ke ..." (sudah di usulan A).
- Slide 1: "Pinjam sepuluh juta, bunga sama-sama tiga persen" terdengar seperti perintah "pinjam". Sesudah: "Pinjaman sepuluh juta dengan bunga sama-sama tiga persen, total bunganya bisa beda hampir dua kali lipat." (teks layar disamakan).
- Slide 6 panjang (21 kata) untuk satu napas. Saran: "Ini simulasi buatan sendiri, bukan angka bank. Pinjaman sepuluh juta, dua belas bulan, bunga efektifnya sekitar seratus enam puluh tiga ribu rupiah." (dua kalimat; kata sama, napas lebih mudah).
- Istilah: "efektif", "flat", "pokok" dijelaskan di slide 4-5 (baik). "Penyalur KUR" di teks layar slide 8 tidak dijelaskan, tapi VO menjelaskan "bank atau koperasi penyalur". Cukup, saran ringan: teks layar ikut "bank atau koperasi penyalur KUR".
- Register: kamu, tidak ada gak/tidak campur di VO. Penutup "biar ... tau juga" adalah kalimat wajib standar reels (poin 7), dikecualikan. Tidak ada gaul, emoji, atau "Anda".
- Anti-slop: tidak ada pembuka pasaran, kiasan, atau klaim "terbaik". Ajakan Follow atau repost memang baku dari standar. Nol pola yang perlu ditambal; kurang dari separuh kalimat kena, jadi balik ke Penulis (bukan tulis ulang dari awal).
- Hook 8 kata (aturan carousel): ini reels, patokannya standar-reels poin 1 (1 kalimat utuh, hasil/angka konkret, tanpa intro/logo, ≤1 detik). Hook sekarang 14 kata, sekitar 5 detik VO. Isi konkret dan tanpa intro, tapi lama. Saran (bukan penghalang): "Bunga sama-sama 3%, total bunganya bisa beda hampir dua kali lipat." (10 kata) atau pastikan teks layar tampil di frame pertama sebelum VO selesai.

## 4. Standar reels

| Poin | Penilaian |
|---|---|
| Hook konkret | Ya. Angka dan janji jelas (Rp10 juta, 3%, hampir dua kali lipat). Tanpa logo/intro |
| Janji dibayar | Ya. Slide 6-7 melunasi "hampir dua kali lipat" (Rp163 ribu vs Rp300 ribu). Slide 8 memberi hasil baru yang bisa dibawa ke bank. Dengan catatan poin A |
| Payoff bergerak nyata | Kalkulator buatan sendiri: CUKUP bersyarat. Alasan: standar-reels (autoaja tips UMKM) menyebut "simulasi hitungan/nota/kalkulator ... dikerjakan di layar" sebagai bentuk aset sah; yang dibuktikan adalah hitungan, bukan klaim yang butuh rekaman situs, dan situs resmi memang suspended. Syarat: angka muncul dari rumus nyata dan gerak batang pokok per bulan benar secara aritmetika. Poin 2 standar (ilustrasi tidak boleh satu-satunya bukti) tertutup oleh kartu kutipan pasal sebagai bukti sumber, tapi kartu itu juga buatan sendiri dari salinan swasta. Maka bukti sumber nyata baru ada setelah pencocokan ke domain resmi (atau rekaman halaman resmi bila sudah terbuka) |
| Dikerjakan di layar | Ya. Angka diketik per karakter, batang pokok turun, AngkaJalan, pertanyaan diketik |
| Tabel Kebutuhan aset | Ada, format sesuai standar (adegan, aset, sumber, lisensi, siapa, status, cadangan). Tidak ada aset pihak ketiga, jadi lisensi aman. Kurang: tidak ada baris adegan 9 (kalkulator zoom keluar, dibuat sendiri). Tambahkan satu baris |
| Penutup persis | "Follow atau repost postingan ini biar yang lain tau juga!" persis, di VO, teks layar, dan caption. Lolos |
| Tanpa fal video | Ya, video Remotion. Suara VO fal diizinkan, cek batas harian di produksi |

## 5. Caption, VO, janji/untung

- Caption: 4 kalimat (kalimat 1 pasal, kalimat 2 simulasi, kalimat 3 sumber, kalimat 4 ajakan). Di brief.md dan standar-reels.md tidak ada aturan "maks 3 kalimat"; kalau aturan itu ketat dari Sari, gabung sumber ke kalimat pertama. Usul sesudah, sekaligus menutup poin A: "Di teks Permenko 1/2026 (salinan DDTC, dibaca 20/11/2026), bunga KUR Super Mikro, pinjaman sampai Rp10 juta, tertulis 3% efektif per tahun, dan bentuk flat atau anuitasnya harus setara. Hitungan efektif dan flat di video ini simulasi buatan sendiri, bukan angka bank, dan hasil di penyalur bisa beda. Follow atau repost postingan ini biar yang lain tau juga!" (3 kalimat). Hashtag tetap.
- VO: hitungan saya 103 kata, 9 kalimat, cocok dengan klaim Penulis (~104). Di atas patokan 55-100 sedikit; perbaikan A menambah kata, jadi pangkas slide 2.
- Janji/untung/jualan: tidak ada. Tidak ada klaim "terbaik", harga, promo, atau produk Auto Aja. Tidak ada nama bank. Larangan riset (flat 6%, Rp1 miliar, gratis, pasti disetujui) tidak dipakai. Lolos.

## Daftar perbaikan untuk Penulis (ringkas)
1. (Wajib, poin A) Slide 7, 8, caption, dan baris batas: akui Pasal 30 menyetarakan flat/anuitas dengan 3% efektif; jangan biarkan "3% flat = Rp300 ribu" berdiri sebagai gambaran biaya KUR.
2. (Wajib, bahasa) Slide 3: "menulis bunganya" diganti "Menurut aturannya, bunga ... ". Slide 8: "Tanyakan" diganti "Coba tanyakan".
3. (Saran) Slide 1 kalimat tidak terdengar seperti perintah; slide 6 dipecah dua kalimat; hook diperpendek bila memungkinkan.
4. (Aset) Tambah baris adegan 9 di tabel; pastikan kalkulator dihitung dari rumus, bukan angka diketik.
5. (Gerbang owner) Cocokkan Pasal 30, 29, 7 ke domain resmi (JDIH/ekon.go.id) atau tulis "belum terverifikasi resmi" di catatan ke owner; jangan hapus label "salinan DDTC".

Putaran 2: kirim versi baru dengan SHA256 baru; Satpam jalankan ulang cek-bahasa dan cek hitung.
