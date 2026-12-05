# Satpam T-61 (reels autoaja, Sam Walton kendalikan pengeluaran, tayang Sen 14/12/2026), putaran 1

Diperiksa: 04/12/2026 oleh Satpam (pemeriksa naskah). Bukan penilaian desain/video.

## Verdict: BELUM LOLOS

Alasan utama: (1) `cek-bahasa --json --naskah` exit 1 (1 temuan aturan 1), dan menurut aturan Satpam exit 1 = gagal, belum bisa diloloskan dengan alasan "cuma label"; (2) hook memuat klaim umum tanpa sumber ("satu bisa dipotong tanpa turun kualitas" berlaku untuk semua penonton). Dua-duanya gampang diperbaiki. Sisanya sedang/ringan. Kurang dari setengah kalimat yang kena, jadi cukup revisi per kalimat, gak perlu tulis ulang dari awal.

## Berkas yang diperiksa
| Berkas | SHA256 |
|---|---|
| hasil/naskah-T-61-20261214.json | 0fe8c0ed59b35608e0022cb4d77afb8fa0dcd51ce8020b29ad96f8d517a7cf67 |
| hasil/naskah-T-61-20261214-vo.txt | 18e5611b14e3b2b3c26c961cb2437cba242dff6fc03726fb80411a86c39c0b51 |
| hasil/naskah-T-61-20261214.md | 54c5e18e350b7ef8a31c229ecd8cb0ed1dbe5cdb55201500b2eec43dd704ad0f |

Dibaca: brand/brief.md, brand/fakta.md, brand/standar-reels.md, brand/selera-autoaja.md, sop/produksi-konten-mingguan.md, kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, .claude/skills/anti-slop-indo/SKILL.md, dua berkas riset T-61. `brand/pasangan-bahasa.md` tidak ada (belum ada bank pasangan pembeli), jadi tidak bisa dicek.

## Hasil alat (dijalankan Satpam, 04/12/2026)
- `python3 alat/cek-bahasa.py hasil/naskah-T-61-20261214-vo.txt` → "0 temuan. Nol temuan tetap perlu tes baca keras."
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-61-20261214.json` → **exit 1**, aturan 1, "4 kalimat ≤3 kata": "Tafsiran untuk UMKM" (adegan 1), "Efisien = gak boros" (adegan 3), "Tafsiran untuk UMKM" (adegan 5), "Simpan buat nanti." (caption, bukan adegan 7). Perbaikan di temuan 2.
- Wajib dijalankan ulang setelah revisi (dua perintah, satu per satu).

## Verifikasi sumber (dibuka langsung Satpam lewat WebFetch, 04/12/2026)
| Klaim | URL | Hasil |
|---|---|---|
| K1 aturan 9 | https://corporate.walmart.com/about/sam-walton/10-rules-for-building-a-better-business | Cocok persis: "Control your expenses better than your competition" |
| K2 penjelasan | sama | Cocok persis: "You can make a lot of different mistakes and still recover if you run an efficient operation." |
| K3 "pendiri Walmart" | https://corporate.walmart.com/about/sam-walton | Halaman TIDAK memakai kata "founder/founded". Kalimat persisnya: "Sam opened the first Walmart in 1962 at the age of 44 in Rogers, Arkansas." Halaman sejarah https://corporate.walmart.com/about/history juga tidak memakai "founder" untuk Sam. **Keputusan: "pendiri Walmart" LOLOS.** Membuka Walmart pertama = mendirikan Walmart, artinya sama, tidak menambah fakta. Syarat: kolom kutipan K3 diganti kutipan persis di atas (lihat temuan 9). |
| K4 foto | https://commons.wikimedia.org/wiki/File:Sam_Walton_(1992).jpg | Cocok: "public domain in the United States", Public Domain Mark 1.0, "Photo credit: George Bush Presidential Library and Museum", 17 Maret 1992, hasil crop dari "President George H. W. Bush and Sam Walton.jpg". Kredit di layar dan caption sudah benar. |
| K5 @walmart resmi | https://corporate.walmart.com/about/sam-walton | Cocok: halaman memuat tautan https://www.instagram.com/walmart/. Centang/aktif tetap belum terverifikasi (tembok login). |
| Buku Made in America, Rolls-Royce/anjing, 65.000 mil, rasio biaya | - | Tidak ada di naskah, VO, layar, maupun caption. Aman. |

## Lembar cek (ya/tidak + bukti)
| No | Cek | Jawaban | Bukti |
|---|---|---|---|
| 1 | Pola anti-slop | Ada, sedikit | VO "Simpan video ini buat nanti." (pola 2, ajakan template). Hook kalimat tanpa kata kerja utama. Lihat temuan 1, 6. |
| 2 | Harga/promo/klaim di fakta.md | Ya, tidak ada harga/promo/produk Auto Aja | Semua angka berlabel SIMULASI; klaim Walton bersumber dan sudah dicek. Kecuali klaim umum di hook (temuan 1). |
| 3 | Gaya bahasa sesuai brief | Ya | "kamu" konsisten (pengeluaranmu, terbesarmu, usahamu), "gak" konsisten, tidak ada "tidak/Anda/lu/saja". "tau" di CTA wajib. |
| 4 | Hook ringkas & langsung ke inti | Sebagian | Hook 9 kata, langsung ke inti, tapi klaimnya terlalu umum (temuan 1). |
| 5 | Ajakan penutup spesifik | Ya | Adegan 7: "Malam ini, urutkan lima pengeluaranmu dan tandai satu." spesifik ke konten ini. |
| 6 | Terjemahan berlabel "terjemahan sendiri" | Ya | Adegan 2 dan 3 layar: "Terjemahan sendiri: ..." |
| 7 | Bingkai tafsiran UMKM, tidak bilang Walton bahas warung | Ya | Adegan 2: "Walton gak bicara soal warung. Ini tafsiran untuk UMKM." + label adegan 1, 5, caption. |
| 8 | Angka SIMULASI berlabel dan konsisten | Ya | 6.000.000+2.000.000+1.000.000+600.000+400.000 = 10.000.000; 60+20+10+6+4 = 100%; 400rb→300rb = turun 100rb (25%); 100.000 x 12 = 1.200.000. Listrik dinaikkan 500rb (riset) → 600rb supaya total Rp10 juta, sudah dicatat Penulis, sah karena rekaan. Label "SIMULASI" + "Angka rekaan, bukan data nyata" di adegan 4 dan 6. |
| 9 | Tanpa saran ubah harga/janji untung | Ya | Adegan 6: "Pengeluaran berkurang, bukan janji untung". Tidak ada saran harga jual. Gaji dan mutu dikunci. |
| 10 | Durasi ±45 dtk | Berisiko lewat | 106 kata (wc). SOP: 110 kata ≈ 47-49 dtk, jadi 106 kata kira-kira 45-47 dtk (temuan 5). |
| 11 | Hook ≤1 dtk, konkret | Ya | "Hook tampil utuh sejak frame pertama, tanpa logo atau intro", ada angka "lima". |
| 12 | Ada yang dikerjakan di layar | Ya | Baris diketik, diurutkan, total berjalan, stabilo, kalkulator per tombol. |
| 13 | Payoff bergerak nyata (standar reels butir 2) | Tidak | Semua bukti digambar sendiri (Remotion); Penulis sendiri mengakuinya (temuan 4). |
| 14 | Foto domain publik berkredit, satu adegan | Ya | Hanya adegan 1, kredit tampil, adegan 8 "Tanpa foto Walton". |
| 15 | Tabel Kebutuhan aset lengkap | Hampir | Kolom lengkap, ada cadangan. Dua kekurangan kecil (temuan 8). |
| 16 | Janji cover dibayar penutup | Ya, setelah temuan 1 | Janji: satu pengeluaran yang bisa dipotong tanpa turun kualitas. Dibayar: adegan 5 (plastik ditandai, gaji/barang digembok), adegan 6 (Rp1,2 juta setahun, simulasi), adegan 7 (tugas malam ini). Penutup tidak menambah angka baru. |

## Temuan

### Berat
1. **Hook = klaim umum tanpa sumber.** Adegan 1 VO + layar: "Lima pengeluaran terbesar, satu bisa dipotong tanpa turun kualitas." Kalimat ini menjanjikan ke SEMUA penonton bahwa pasti ada satu pos yang bisa dipotong tanpa turun kualitas. Itu bukan kata Walton dan tidak ada sumbernya. Videonya sendiri cuma menunjukkan simulasi bersyarat ("Kalau turun seratus ribu"). Kalimatnya juga tidak lengkap (tidak jelas siapa melakukan apa, aturan 1 kitab).
   Perbaikan persis (VO adegan 1, layar adegan 1, json slide 1 teks[0]): ganti jadi pertanyaan, misalnya "Lima pengeluaran terbesarmu, mana yang bisa dipotong tanpa turun kualitas?" (10 kata, wajar diucapkan, janji tetap sama). Samakan juga kalimat "Tandai satu yang bisa dipotong tanpa turun kualitas" di adegan 5 dan 7, ini sudah aman karena ajakan.

2. **cek-bahasa --naskah exit 1 (aturan 1).** Label memang boleh singkat, tapi alat gagal = naskah gagal, dan perbaikannya cuma tambah satu-dua kata:
   - json slide 1 teks[2] "Tafsiran untuk UMKM" → "Ini tafsiran untuk UMKM"
   - json slide 3 teks[2] "Efisien = gak boros" → "Efisien artinya gak boros" (tanda "=" juga susah dibaca keras)
   - json slide 5 teks[4] "Tafsiran untuk UMKM" → "Ini tafsiran untuk UMKM"
   - caption "Simpan buat nanti." → "Simpan video ini buat nanti." (atau hapus, lihat temuan 6)
   Samakan di tabel .md. Lalu jalankan ulang dua perintah cek-bahasa sampai exit 0.

### Sedang
3. **Logika "kenapa plastik" gak diucapkan.** VO adegan 4-5: "Belanja barang enam puluh persen, plastik cuma empat persen. Lalu tandai satu. Misalnya plastik, ..." Penonton diajak mengurutkan dari yang terbesar, lalu langsung memilih yang terkecil. Alasannya (gaji dan barang dagangan gak disentuh) cuma ada di layar ("Gaji dan mutu bahan gak ikut dipotong"), tidak di VO. Kalau dibacakan ke teman, dia akan tanya: "kok yang kecil?"
   Perbaikan: VO adegan 5 jadi "Lalu tandai satu yang gak nyentuh gaji dan mutu barang. Misalnya plastik, ukurannya pas atau kebesaran?" Untuk mengimbangi tambahan kata, potong "Coba di warung simulasi ini." (lihat temuan 5).

4. **Standar reels butir 2 belum terpenuhi.** Semua bukti digambar sendiri (Remotion). Standar: "Ilustrasi yang digambar sendiri boleh melengkapi, TIDAK boleh jadi satu-satunya bukti." Penulis menyerahkan ke Sari.
   Perbaikan (pilih satu, keputusan Sari, catat di task): (a) rekaman layar halaman corporate.walmart.com yang di-scroll ke aturan 9, dipotong ke area teks saja (tanpa header/logo Walmart), ±2-3 dtk di adegan 2, `Sari cari`, cadangan: kartu kutipan sekarang. Ini aset yang disarankan standar untuk autoaja ("rekaman layar situs ... resmi sebagai bukti sumber"); atau (b) jadikan rekaman tangan owner menulis buku kas (adegan 7) sebagai rencana utama dengan kartu Remotion sebagai cadangan. Kalau Sari tetap memakai preseden T-34/T-45, tulis alasannya di task.

5. **Durasi berisiko lewat 45 dtk.** 106 kata, sedangkan SOP mencatat 110 kata ≈ 47-49 dtk. Pangkas sekarang, jangan menunggu VO fal (hemat satu putaran TTS). Target ≤100 kata setelah temuan 3. Urutan pangkas: (1) hapus "Coba di warung simulasi ini." (-5), label SIMULASI tetap di layar; (2) hapus "Simpan video ini buat nanti." di VO (-5, lihat temuan 6).

### Ringan
6. **Ajakan template (anti-slop pola 2).** VO adegan 7: "Simpan video ini buat nanti." Ini ajakan pasaran ("Save biar gak lupa"), dan berdempetan dengan CTA wajib adegan 8, jadi ada dua ajakan dalam 8 detik. Perbaikan: hapus dari VO (layar boleh tetap ikon simpan), atau ganti spesifik: "Simpan, buka lagi pas tutup buku akhir bulan."

7. **Tes baca keras, kalimat janggal.**
   - VO adegan 4 "Coba di warung simulasi ini." → janggal ("warung simulasi"?). Kalau tidak dihapus (temuan 5): "Ini contoh warung, angkanya rekaan."
   - VO adegan 2 "Kendalikan pengeluaran lebih baik dari pesaing." langsung setelah "Ini tafsiran untuk UMKM dari aturan kesembilan ..." → pendengar bisa mengira kalimat itu tafsiran kita, bukan bunyi aturannya. Perbaikan: "Bunyinya, kendalikan pengeluaran lebih baik dari pesaing." (+1 kata). Jangan "Artinya," karena itu malah terdengar seperti tafsiran.
   - VO adegan 3 "bisa banyak salah dan tetap pulih" → terdengar seperti "boleh banyak salah". Perbaikan: "usaha yang efisien, alias gak boros, masih bisa pulih walau banyak salah langkah." (makna sumber tetap: "make a lot of different mistakes and still recover").
   - VO adegan 6 "Kalau turun seratus ribu, ..." → subjek hilang. Perbaikan: "Kalau plastiknya turun seratus ribu, setahun hemat satu koma dua juta." (+1 kata).
   - Caption "Penerapan ke warung di video ini tafsiran untuk UMKM, dan angka warungnya hanya simulasi." → kaku. Perbaikan: "Contoh warung di video ini tafsiran kami untuk UMKM, angkanya cuma simulasi."

8. **Tabel Kebutuhan aset.**
   - Baris adegan 8, kolom "Siapa" diisi "sudah ada" (itu status). Ganti "milik brand (owner sediakan, sudah di folder)".
   - Cadangan (b) foto CC BY 2.0: kredit wajib juga menautkan lisensi. Tambahkan: "tautan lisensi https://creativecommons.org/licenses/by/2.0 di caption".
   - Kalau temuan 4 opsi (a) dipakai, tambah baris rekaman layar (Sari cari, crop tanpa logo, cadangan kartu kutipan).
   - Layar adegan 5 "Gaji dan mutu bahan gak ikut dipotong" vs visual gembok di "gaji dan belanja barang": warung jual barang, bukan bahan. Ganti "Gaji dan mutu barang dagangan gak ikut dipotong".

9. **Tabel Klaim K3.** Kolom kutipan masih ringkasan riset ("buka Walmart pertama 1962"). Ganti dengan kutipan persis yang sudah dicek Satpam: "Sam opened the first Walmart in 1962 at the age of 44 in Rogers, Arkansas." (https://corporate.walmart.com/about/sam-walton, dibuka 04/12/2026). Hapus catatan "minta Satpam cek" dan baris di "Belum terverifikasi" soal K3.

10. **Caption.** (a) Aturan 9 cuma ditulis dalam bahasa Inggris. Tambahkan terjemahan yang sama dengan layar: "(terjemahan sendiri: kendalikan pengeluaranmu lebih baik dari pesaing)". (b) Naskah bilang tanggal akses "ada di caption/naskah", padahal caption tidak memuatnya. Cukup di naskah; hapus klaim "ada di caption" atau tambahkan "(dibuka 4/12/2026)" di caption.

## Tag @walmart: pendapat Satpam
**Boleh tag, dengan satu syarat.** Status resminya sudah terbukti: Satpam membuka ulang https://corporate.walmart.com/about/sam-walton dan halaman itu menautkan https://www.instagram.com/walmart/. Itu bukti lebih kuat dari centang. Yang belum terbukti cuma akunnya masih aktif dan bercentang. Syaratnya: sebelum posting, Sari/owner membuka profil di aplikasi (centang + post terakhir). Kalau belum dicek, pakai versi tanpa tag. Kalimat caption sudah netral (tag sebagai sumber, bukan kerja sama). Jangan tag akun lain. Keputusan akhir dan posting tetap di owner (Pagar 3).

## Yang sudah aman (jangan diubah)
- Kutipan Inggris adegan 2 dan 3 persis sama dengan sumber; label "Terjemahan sendiri" dan "Sumber: corporate.walmart.com" sudah ada.
- Kalimat "Walton gak bicara soal warung. Ini tafsiran untuk UMKM." sudah jujur dan alami.
- Semua hitungan simulasi benar dan konsisten di VO, layar, dan catatan; label SIMULASI menempel; "Pengeluaran berkurang, bukan janji untung".
- Tidak ada buku Made in America, Rolls-Royce/anjing, 65.000 mil, rasio biaya, harga, promo, atau produk Auto Aja.
- Gaji dan mutu dikunci (gembok), tanpa saran ubah harga jual.
- Register konsisten: kamu/-mu, gak, tau; CTA wajib adegan 8 sesuai standar.
- Foto PD dicek ulang: kredit benar, hanya di adegan 1, tidak sebingkai wordmark.
- "Menurut halaman Walmart" atribusinya tepat (yang terverifikasi memang halaman itu, bukan bukunya).
- Ajakan adegan 7 spesifik dan bisa dikerjakan malam itu juga.

## Untuk putaran 2
Penulis revisi temuan 1-3 (wajib), 5-10 (disarankan), Sari putuskan temuan 4. Jalankan ulang dua perintah cek-bahasa (harus exit 0) dan hitung ulang kata VO (target ≤100). Satpam memeriksa versi baru beserta SHA256-nya.
