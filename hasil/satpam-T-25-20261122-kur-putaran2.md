# Satpam T-25 KUR v2 (tayang 22/11/2026), putaran 2

Verdict: LOLOS (naskah), BERSYARAT untuk produksi dan persetujuan owner. Poin A putaran 1 sudah tertutup. Satu gerbang sumber masih terbuka (domain resmi), tidak bisa saya tutup hari ini. Naskah tidak saya ubah.

Naskah: hasil/naskah-T-25-20261122-kur-v2.json (+ .md, -vo.txt)
SHA256 (dihitung ulang 20/11/2026): eedb7d508580d9471bd614503ee2d1f408fbdfb59e4598afa5351febec275e4e, cocok dengan laporan Sari.
cek-bahasa (python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-25-20261122-kur-v2.json): `[]`, nol temuan, dijalankan ulang oleh Satpam.

## 1. Poin putaran 1 vs v2
| Poin | Status | Bukti |
|---|---|---|
| A. Flat disetarakan efektif, jangan terbaca "KUR 3% = Rp300rb" | TUTUP | Adegan 6: "Kalau tiga persen dihitung flat mentah, bunganya tiga ratus ribu rupiah. Tapi aturannya meminta flat disetarakan dengan efektif, jadi ini pembanding cara hitung, bukan biaya KUR." Caption: "Rp300 ribu hanya pembanding cara hitung flat mentah, bukan biaya KUR atau angka bank." Baris batas di .md ditambah |
| Bahasa: "menulis bunganya" | TUTUP | Adegan 2: "Menurut aturannya, bunga KUR Super Mikro tiga persen efektif per tahun." |
| Bahasa: "Tanyakan" | TUTUP | Adegan 7: "Coba tanyakan ke bank atau koperasi penyalur: ..." |
| Saran: hook diperpendek | TERPENUHI | 11 kata VO (10 kata teks layar) dari 14; pengantar lama dibuang |
| Saran: slide 6 dipecah | TERPENUHI | Adegan 4 (label simulasi) dan 5 (angka efektif) terpisah |
| Saran: baris tabel aset adegan penutup | TERPENUHI | Baris adegan 8 ada |
| Saran: kalkulator dari rumus | TERPENUHI DI NASKAH | Tabel aset menyebut rumus anuitas dan flat; belum dibuktikan (itu syarat produksi, lihat bagian 6) |
| Gerbang: pencocokan domain resmi | MASIH TERBUKA | Lihat bagian 2 |

## 2. Fakta vs sumber (WebFetch 20/11/2026)
Salinan DDTC https://perpajakan.ddtc.co.id/sumber-hukum/peraturan-pusat/peraturan-menteri-koordinator-bidang-perekonomian-1-tahun-2026 terbaca (102.359 karakter; 100.000 pertama terbaca, 2.359 terakhir tidak). Judul: Permenko Perekonomian No. 1 Tahun 2026 tentang Pedoman Pelaksanaan Kredit Usaha Rakyat.
| Klaim naskah | Temuan | Status |
|---|---|---|
| Pasal 7 ayat 1: penyalur = lembaga keuangan atau koperasi (adegan 7) | "Penyalur KUR terdiri atas Lembaga Keuangan atau Koperasi." | Cocok dengan DDTC |
| Pasal 29 ayat 1: plafon Super Mikro maks Rp10 juta (caption) | "plafon pinjaman paling banyak Rp10.000.000,00 ... per akad per Penerima KUR super mikro" | Cocok dengan DDTC |
| Pasal 30: 3% efektif per tahun (adegan 2, caption) | "Suku Bunga/Marjin KUR super mikro dikenakan sebesar 3% (tiga persen) efektif per tahun"; flat atau anuitas yang setara dapat menyesuaikan | Cocok dengan DDTC. Penyetaraan (adegan 6) juga sesuai teks |
Catatan: alat mengutip sebagian (batas 125 karakter per kutipan), jadi ayat lain di pasal itu tidak saya baca ulang. Klaim naskah hanya bersandar pada kalimat yang di atas.

Domain resmi, dicoba lagi hari ini:
- jdih.ekon.go.id: ECONNREFUSED
- peraturan.go.id: ECONNREFUSED
- ekon.go.id: "unable to verify the first certificate" (gagal)
- peraturan.bpk.go.id (pencarian): HTTP 403
Hasil: BELUM TERVERIFIKASI ke domain pemerintah. Terverifikasi hanya ke salinan swasta DDTC. Label "salinan DDTC, dibaca 20/11/2026" di adegan 2 dan caption jujur dan harus dipertahankan. Tidak ada klaim sumber yang dinaikkan jadi "resmi".

## 3. Hitungan Rp163 ribu vs Rp300 ribu
Hitung manual, i = 3%/12 = 0,25% per bulan, n = 12 (alat hitung kantor tidak ada, kode bebas dilarang).
- Flat: 10.000.000 x 3% x 1 tahun = Rp300.000. Benar.
- Efektif anuitas: bunga total sekitar Rp163 ribu. Batas bawah bunga menurun pokok tetap = 10.000.000 x 0,0025 x 6,5 = Rp162.500 (pasti). Anuitas sedikit di atasnya (Rp163.1xx sampai Rp163.4xx menurut pembulatan manual saya dan riset). "Sekitar Rp163 ribu" benar di kedua metode.
- Koreksi catatan putaran 1: pembulatan cicilan saya (Rp846.900) kurang presisi, jadi jangan pakai "Rp163.100" sebagai target angka tepat. Yang berlaku: angka di layar keluar dari rumus, ditampilkan dibulatkan "sekitar Rp163 ribu".
- Rasio 300.000 / sekitar 163.300 = sekitar 1,84 kali. "Hampir dua kali lipat" boleh dipertahankan karena dua angka tampil berdampingan (adegan 6) dan .md menyebut 1,84x.
- Peringatan hook: janji "bunga sama-sama 3%" dibayar adegan 6 dengan pengakuan bahwa Rp300 ribu bukan biaya KUR. Janjinya terbayar sebagai perbandingan cara hitung, tidak sebagai "KUR bisa dua kali lipat". Cukup jujur; jangan diperlunak lagi di produksi (jangan hilangkan kalimat "bukan biaya KUR").

## 4. Tes baca keras (VO, 9 kalimat)
Hitungan kata Satpam: 11 + 10 + 16 + 7 + 15 + 25 (dua kalimat) + 14 + 10 = sekitar 108 kata, bukan "sekitar 105". Di atas patokan 55-100, sekitar 42-45 detik. Tidak menghalangi (tidak ada aturan keras), tapi catat.
Dibacakan ke teman:
- Adegan 1, 2, 4, 5, 7, 8: terdengar seperti orang bicara.
- Adegan 3 (16 kata, satu napas): "Efektif dihitung dari sisa pokok yang belum kamu bayar, flat dari pokok awal sampai lunas." Terdengar agak buku, tapi bisa dibawakan. Saran: "Efektif itu dihitung dari sisa pokok yang belum kamu bayar. Kalau flat, dari pokok awal sampai lunas."
- Adegan 6 (25 kata, panjang): "flat mentah" tidak dijelaskan, "pembanding cara hitung" agak laporan. Saran: "Kalau tiga persen itu dihitung flat tanpa disetarakan, bunganya tiga ratus ribu rupiah. Tapi aturannya meminta flat disetarakan dengan efektif, jadi ini cuma pembanding, bukan biaya KUR." (tetap fakta yang sama, kata lebih lisan).
- Register: kamu, tanpa gak/tidak campur, tanpa Anda atau gaul. Penutup baku standar reels dikecualikan.
Semua saran bagian ini bukan penghalang.

## 5. Standar reels dan larangan
| Poin | Penilaian |
|---|---|
| 1 Hook | Ya: 1 kalimat utuh, angka konkret (3%, hampir dua kali lipat), tanpa intro/logo. Teks layar harus tampil di frame pertama |
| 2 Payoff bergerak nyata | Kalkulator buatan sendiri: cukup, bersyarat (lihat bagian 6). Bukti sumber (kartu pasal) buatan sendiri dari salinan swasta, jadi masih bersyarat pada domain resmi |
| 3 Dikerjakan di layar | Ya: ketikan, batang turun, AngkaJalan |
| 5 Sumber/biaya jujur, istilah dijelaskan sekali | Ya: efektif dan flat dijelaskan adegan 3, penyalur lewat "bank atau koperasi penyalur", label simulasi, label sumber sekali |
| 7 Penutup persis | "Follow atau repost postingan ini biar yang lain tau juga!" persis di VO, teks layar, caption |
| 8 Tanpa fal video | Ya (Remotion). Suara fal boleh |
| Tabel Kebutuhan aset | Ada dan sesuai format; tidak ada aset pihak ketiga; dilarang rekam kur.ekon.go.id (suspended) |
Tanpa klaim untung, janji, atau jualan: tidak ada harga, promo, produk Auto Aja, nama bank, "gratis", "pasti disetujui", flat 6%, Rp1 miliar. Lolos. Penutup (adegan 7 pertanyaan ke penyalur, adegan 8 ajakan) memberi hasil baru yang bisa dibawa ke bank dan nyambung lembut ke brand lewat konten, bukan jualan.
Caption: 3 kalimat, jujur soal sumber (salinan DDTC, tanggal baca), simulasi, dan batas. Lolos.

## 6. Syarat produksi dan persetujuan (WAJIB sebelum rilis)
1. Kalkulator Remotion: angka efektif, flat, dan batang pokok per bulan keluar dari rumus (anuitas i = 3%/12, n = 12; flat P x 3% x 1 tahun), tidak diketik manual. Layar menampilkan "sekitar Rp163 ribu" dan "Rp300 ribu". Satpam video mencocokkan hasil rumus dengan perhitungan saya (di kisaran Rp163 ribu, Rp162.500 sebagai batas bawah) dan memeriksa batang Efektif memang menyusut, Flat tetap.
2. Pencocokan domain resmi (JDIH/ekon.go.id/peraturan.go.id, atau rekaman halaman resmi bila sudah dibuka) untuk Pasal 7, 29, 30. Hari ini semuanya gagal dibuka. Sampai ada pencocokan: owner diberi tahu terang "terverifikasi ke salinan DDTC, belum ke domain resmi" di task sebelum menyetujui; label "salinan DDTC" tetap di adegan 2 dan caption. Jika pencocokan memperlihatkan teks beda, naskah balik ke Penulis.
3. Teks layar adegan 6 (kalimat "bukan biaya KUR") tidak boleh dipotong, dan Rp300 ribu tidak boleh tampil tanpa label pembanding dalam kuadran yang sama. Tidak boleh ada versi pendek yang membuang pengakuan itu.
4. Jika Desainer/Sutradara mengubah kalimat apa pun, Satpam periksa versi baru sebelum render; SHA256 baru dan cek-bahasa dijalankan ulang.
5. Pemeriksa video terpisah, cek-hasil (durasi, beku, loudness), dan lembar kontak 360 px tetap wajib. Hook tampil di frame pertama.
6. Pasal 30 pada teks yang terpotong (2.359 karakter terakhir halaman DDTC tidak terbaca): klaim naskah tidak bergantung pada bagian itu, jadi tidak menghalangi.

## 7. Saran ringan (bukan syarat)
- Adegan 3 dan 6 dilisankan seperti saran bagian 4 (dua kalimat pendek).
- Koreksi di .md: "VO sekitar 105 kata" menjadi "sekitar 108 kata"; ganti "hitung manual Satpam sekitar Rp163.100" di tabel aset menjadi "di kisaran Rp163 ribu".

Verdict akhir: LOLOS untuk lanjut ke produksi (Sutradara/Builder) dengan syarat 1, 3, 4, 5. Syarat 2 menahan persetujuan owner, bukan produksi.
