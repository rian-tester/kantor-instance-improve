# Satpam T-61 (reels autoaja, Sam Walton kendalikan pengeluaran, tayang Sen 14/12/2026), putaran 2

Diperiksa: 04/12/2026 oleh Satpam (pemeriksa naskah). Bukan penilaian desain/video. Pembanding: hasil/satpam-T-61-20261214-putaran1.md.

## Verdict: LOLOS DENGAN CATATAN

Tidak ada temuan berat atau sedang yang tersisa. Dua temuan berat dan tiga temuan sedang dari putaran 1 sudah diperbaiki. Ada satu syarat sebelum render (catatan A, soal tangkapan layar adegan 2) dan empat catatan ringan yang boleh dipakai tanpa Satpam putaran 3, asalkan cek-bahasa dijalankan ulang dan hasilnya tetap nol.

## Berkas yang dinilai
| Berkas | SHA256 |
|---|---|
| hasil/naskah-T-61-20261214-v2.json | 22a2a3e7c04ff415675f39a114aacf90f81d2c0c0ea871262536fe8874cffe2b |
| hasil/naskah-T-61-20261214-v2-vo.txt | a07ad774bcb34a9e37142feae367a27d7045d8a884a7ff06cad8329c75557e5b |
| hasil/naskah-T-61-20261214-v2.md | 49723f37aa358c0ca89dec15f54139c73d03c9c19c2e50d4fbb5e870ec61c6f2 |

Kalau salah satu berkas berubah (termasuk perubahan oleh Desainer atau caption versi tanpa tag), SHA di atas tidak berlaku lagi dan versi barunya harus dicek ulang.

## Hasil alat (dijalankan ulang Satpam, 04/12/2026)
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-61-20261214-v2.json` → `[]` (0 temuan, exit 0).
- `python3 alat/cek-bahasa.py hasil/naskah-T-61-20261214-v2-vo.txt` → "0 temuan. Nol temuan tetap perlu tes baca keras."
- `wc -w` VO → 99 kata. Acuan SOP: 110 kata ≈ 47-49 dtk, jadi 99 kata ≈ 42-44 dtk. Masuk target ±45 dtk. Ukur ulang dari VO fal.

## Verifikasi sumber (dibuka langsung Satpam lewat WebFetch, 04/12/2026)
| Klaim | URL | Hasil |
|---|---|---|
| K1 aturan 9 | https://corporate.walmart.com/about/sam-walton/10-rules-for-building-a-better-business | Cocok persis: judul aturan "Control your expenses better than your competition". |
| K2 | sama | Cocok persis, kalimat ke-2 paragraf aturan 9: "You can make a lot of different mistakes and still recover if you run an efficient operation." Terjemahan layar ("Kamu bisa bikin banyak kesalahan dan tetap pulih kalau usahamu efisien") dan VO ("masih bisa pulih walau banyak salah langkah") setia pada makna. |
| K3 "Sam Walton dari Walmart" | https://corporate.walmart.com/about/sam-walton | Cocok: "Sam opened the first Walmart in 1962 at the age of 44 in Rogers, Arkansas." Frasa "dari Walmart" lebih lemah dari "pendiri", jadi tidak menambah fakta. Kolom kutipan K3 di tabel klaim sudah kutipan persis. LOLOS. |
| K4 foto | Commons (dicek putaran 1) | Tidak berubah dari v1, kredit sama di layar adegan 1 dan caption. |
| K5 @walmart | https://corporate.walmart.com/about/sam-walton | Cocok: footer menautkan https://www.instagram.com/walmart/. Centang dan status aktif tetap belum terverifikasi (syarat cek di aplikasi sebelum posting tetap berlaku). |
| A1 tangkapan layar | sama dengan K1 | Belum diambil, belum bisa dicek. Lihat catatan A. |

## Status temuan putaran 1
| No | Tingkat | Status | Bukti di v2 |
|---|---|---|---|
| 1 | berat | Beres | Hook pertanyaan, identik di tiga tempat: VO baris 1 "Lima pengeluaran terbesarmu, mana yang bisa dipotong tanpa turun kualitas?", layar adegan 1 di .md, json slide[0].teks[0]. Tidak lagi menjanjikan bahwa pasti ada pos yang bisa dipotong. |
| 2 | berat | Beres | Label diperpanjang ("Ini tafsiran untuk UMKM" slide 1 dan 5, "Efisien artinya gak boros" slide 3, caption "Simpan video ini buat nanti."). Alat `--naskah` → `[]`. |
| 3 | sedang | Beres | VO adegan 5: "Tandai satu, misalnya plastik. Memang terkecil, tapi paling gampang dipotong tanpa nyentuh gaji atau mutu." Alasan sekarang diucapkan. Lihat catatan ringan R1 soal kata "paling gampang". |
| 4 | sedang | Beres dengan syarat | Adegan 2 dibuka dengan tangkapan layar halaman resmi, ada di tabel aset dan tabel klaim (A1). Lihat catatan A. |
| 5 | sedang | Beres | 106 → 99 kata. "Coba di warung simulasi ini." dan "Simpan video ini buat nanti." keluar dari VO. |
| 6 | ringan | Beres | Ajakan simpan hanya di layar adegan 7 (label kecil + ikon) dan caption. |
| 7 | ringan | Beres | "Aturan kesembilan Sam Walton: kendalikan ...", "masih bisa pulih walau banyak salah langkah", "Kalau plastiknya turun ...", caption "Contoh warung di video ini tafsiran kami untuk UMKM, angkanya cuma simulasi." |
| 8 | ringan | Beres | Siapa adegan 8, tautan CC BY 2.0, baris tangkapan layar, "mutu barang dagangan". |
| 9 | ringan | Beres | K3 kutipan persis, "pendiri" diganti "Sam Walton dari Walmart". |
| 10 | ringan | Beres | Caption ada terjemahan sendiri; klaim "tanggal akses di caption" dihapus. |

## Lembar cek (ya/tidak + bukti)
| No | Cek | Jawaban | Bukti |
|---|---|---|---|
| 1 | Pola anti-slop | Tidak ada pola berat | Ajakan template sudah keluar dari VO. Tidak ada "di era digital", "bukan X tapi Y" yang dibuat-buat, atau kalimat penutup normatif. Satu superlatif ringan "paling gampang" (R1). |
| 2 | Harga/promo/klaim di fakta.md | Ya | Tidak ada harga, promo, atau produk Auto Aja. Klaim publik K1-K3, K5 bersumber dan dibuka ulang. Angka warung berlabel SIMULASI. |
| 3 | Gaya bahasa sesuai brief | Ya | "kamu/-mu" (terbesarmu, pengeluaranmu, usahamu), "gak" konsisten (VO adegan 3, layar 2, 3, 5), "nyentuh", "cuma", "tau" di CTA wajib. Tidak ada "tidak/Anda/lu/saja/aja" di VO dan layar. "Memang" (bukan "emang") wajar untuk register sopan-membumi, bukan campuran yang mengganggu. |
| 4 | Hook ringkas, langsung ke inti | Ya | 10 kata, pertanyaan konkret dengan angka "lima", tampil utuh sejak frame pertama. Hook 10 kata melebihi patokan 8 kata cek nomor 4, tapi sudah disepakati putaran 1 dan Sari; dibiarkan. |
| 5 | Ajakan penutup spesifik | Ya | VO adegan 7 "Malam ini, urutkan pengeluaranmu, lalu tandai satu." + layar "Malam ini: urutkan 5 pengeluaran terbesarmu bulan lalu". |
| 6 | Janji cover dibayar penutup | Ya | Janji: "mana yang bisa dipotong tanpa turun kualitas?" Dibayar adegan 5 (plastik ditandai, gaji dan belanja barang digembok), adegan 6 (Rp100 ribu sebulan = Rp1,2 juta setahun, simulasi), adegan 7 (tugas malam ini). Penutup tidak menambah angka baru. |
| 7 | Terjemahan berlabel | Ya | Layar adegan 2 dan 3 "Terjemahan sendiri: ...", caption "(terjemahan sendiri: ...)". |
| 8 | Bingkai tafsiran jujur | Ya, cukup | Lihat bagian "Kata tafsiran di VO". |
| 9 | Alasan plastik jujur sebagai SIMULASI | Ya | VO "misalnya plastik" sesudah "Di warung contoh"; layar adegan 5 "Contoh: paling kecil, tapi paling gampang dipotong" + "Ini tafsiran untuk UMKM"; catatan .md baris 40 menyatakan bukan ucapan Walton dan bukan klaim plastik ukuran pas pasti lebih murah; T1 di tabel klaim. Saran R1 untuk mengurangi superlatif. |
| 10 | Angka simulasi konsisten | Ya | 6.000.000+2.000.000+1.000.000+600.000+400.000 = 10.000.000; 60+20+10+6+4 = 100; 400rb → 300rb = 100rb; 100.000 x 12 = 1.200.000. Sama di VO, layar, catatan. |
| 11 | Tanpa saran ubah harga, tanpa janji untung | Ya | Layar adegan 6 "Pengeluaran berkurang, bukan janji untung". |
| 12 | Durasi ±45 dtk | Ya | 99 kata ≈ 42-44 dtk; tabel waktu berakhir di 44 dtk; urutan pangkas cadangan sudah ditulis. |
| 13 | Payoff bergerak nyata (standar reels butir 2) | Ya, bersyarat | Lihat catatan A. |
| 14 | Tabel aset lengkap | Ya | Semua adegan, kolom sumber/lisensi/siapa/status/cadangan terisi; baris tangkapan layar ada. |
| 15 | Tag akun tokoh | Ya, bersyarat | @walmart terbukti resmi lewat situs; syarat cek centang di aplikasi tetap. Keputusan posting di owner (Pagar 3). |

## Jawaban pertanyaan khusus Sari

**Hook konsisten?** Ya. Teks persis sama di VO, layar adegan 1, dan json slide[0].teks[0].

**"Sam Walton dari Walmart" + kutipan K3?** Ya. Kutipan "Sam opened the first Walmart in 1962 at the age of 44 in Rogers, Arkansas." dibuka ulang dan cocok. "Dari Walmart" didukung penuh.

**Alasan plastik di adegan 5 jujur sebagai SIMULASI?** Ya. Kata "misalnya", "warung contoh", label "Contoh:" dan "Ini tafsiran untuk UMKM" di layar sudah cukup. Satu-satunya kelemahan: "paling gampang dipotong" adalah superlatif yang tidak dibuktikan, padahal listrik juga gak nyentuh gaji atau mutu (R1, ringan).

**Adegan 2 tangkapan layar cukup untuk standar reels butir 2?** Cukup, dengan syarat (catatan A). Standar butir 2 meminta "gerak/hasil asli (GIF/video/rekaman layar)" dan melarang ilustrasi buatan sendiri jadi satu-satunya bukti. Standar baris 44 juga menyebut "rekaman layar situs/formulir resmi ... sebagai bukti sumber" sebagai aset untuk autoaja tips UMKM. Tangkapan layar halaman resmi adalah materi asli dari sumber, bukan gambaran sendiri, jadi semangat butir 2 terpenuhi. Hanya saja gambar diam yang di-pan bukan "rekaman layar" seperti bunyi standar, dan statusnya belum diambil.

**Kata "tafsiran" tidak diucapkan di VO: cukup?** Cukup, tidak wajib ditambah frasa. Alasannya: (1) VO sendiri sudah memberi batas: "Menurut halaman Walmart" untuk kutipan, lalu pindah ke "Di warung contoh" dan "misalnya plastik", jadi pendengar tidak mendengar klaim bahwa Walton bicara soal warung; (2) label "Walton gak bicara soal warung. Ini tafsiran untuk UMKM." tampil di adegan 2 tepat saat aturan disebut, ditambah adegan 1, 5 dan caption; (3) reels ditonton dengan teks layar. Kalau Sari ingin lebih aman untuk penonton yang cuma mendengar, opsi R2 di bawah (+3 kata, total 102, masih ≈ 44-45 dtk).

## Tes baca keras (VO v2, dibacakan per kalimat)
Semua kalimat terdengar seperti orang ngobrol. Yang masih agak tersendat:
- "Memang terkecil, tapi paling gampang dipotong tanpa nyentuh gaji atau mutu." → "terkecil" agak tulisan, orang ngomong "paling kecil" (layar juga sudah "paling kecil"). "mutu" sendirian menggantung: mutu apa? Lihat R1.
- "Kalau plastiknya turun seratus ribu, setahun hemat satu koma dua juta." → yang mendengar tidak tahu seratus ribu itu per bulan, padahal hitungannya x12. Layar adegan 6 menulis "sebulan". Lihat R3.
- "Aturan kesembilan Sam Walton: kendalikan pengeluaran lebih baik dari pesaing." → aman asalkan TTS memberi jeda di titik dua. Cek di VO fal; kalau jeda hilang dan terdengar seperti satu kalimat, ganti titik dua dengan titik ("... Sam Walton. Kendalikan ...").

## Catatan

### Syarat sebelum render
A. **Tangkapan layar adegan 2 (payoff nyata) harus benar-benar ada sebelum render.**
   - Kalau Sari memakai cadangan kartu kutipan Remotion, butir 2 standar reels kembali gagal (semua bukti digambar sendiri). Itu bukan sekadar "catat alasan di task": naskah wajib balik ke Satpam dan keputusan pakai video tanpa bukti nyata masuk "Keputusan kamu" owner.
   - Disarankan rekaman layar scroll halaman yang sama (MP4 3-4 dtk, crop area teks aturan 9, tanpa header/logo besar) daripada gambar diam. Itu persis bunyi standar ("rekaman layar") dan sama mudahnya diambil. Gambar diam + pan + stabilo tetap diterima.
   - Saat diambil: baris yang disorot harus persis "Control your expenses better than your competition", catat tanggal ambil di task, dan pemakaian materi pihak ketiga perlu persetujuan owner (sudah ditulis Penulis, lewat Sari).

### Ringan (boleh dipakai tanpa putaran 3, asal cek-bahasa dijalankan ulang)
R1. VO adegan 5 "Memang terkecil, tapi paling gampang dipotong tanpa nyentuh gaji atau mutu." → "Memang paling kecil, tapi gampang dicek dan dipotong tanpa nyentuh gaji atau mutu barang." (+3 kata). Superlatif "paling gampang" hilang, "mutu" jelas, sama dengan layar. Layar adegan 5 ikut: "Contoh: paling kecil, tapi gampang dicek dan dipotong". Kalau durasi lewat, pakai versi pendek "Memang paling kecil, tapi gampang dipotong tanpa nyentuh gaji atau mutu barang." (+2).
R2. (Opsional, lihat jawaban soal tafsiran) VO adegan 4 "Di warung contoh, total lima pengeluarannya sepuluh juta." → "Kalau dipakai di warung contoh, total lima pengeluarannya sepuluh juta." (+3).
R3. VO adegan 6 "Kalau plastiknya turun seratus ribu, setahun hemat satu koma dua juta." → "Kalau plastiknya turun seratus ribu sebulan, setahun hemat satu koma dua juta." (+1).
R4. Hook 10 kata melewati patokan 8 kata di daftar cek Satpam. Sudah disepakati Sari dan isinya langsung ke inti, jadi dibiarkan; dicatat supaya tidak jadi preseden diam-diam.

Kalau R1 + R3 dipakai: 99 + 3 + 1 = 103 kata (≈ 44-46 dtk). Kalau VO fal lewat 45 dtk, pangkas "lalu" di adegan 7 dan pakai R1 versi pendek. Jangan ubah hook.

## Yang sudah aman (jangan diubah)
- Kutipan Inggris adegan 2 dan 3 persis sumber, label "Terjemahan sendiri" dan "Sumber" ada.
- "Walton gak bicara soal warung. Ini tafsiran untuk UMKM." di adegan 2.
- Semua hitungan simulasi, label SIMULASI dan "Angka rekaan, bukan data nyata" di adegan 4 dan 6.
- Gembok di gaji dan belanja barang sebelum plastik dipilih (alasan terlihat sebelum pilihan).
- Foto PD hanya di adegan 1, kredit benar, tidak sebingkai wordmark.
- Daftar "Sengaja TIDAK dipakai" (buku, rasio biaya, kalimat ketiga, Rolls-Royce, 65.000 mil) tetap tidak muncul di VO, layar, maupun caption.
- Dua versi caption netral; tag sebagai sumber, bukan kerja sama.
