# Cek Satpam ulang T-13 (autoaja, tayang 14/11/2026), putaran 2

Naskah: /home/kantor/kantor/hasil/naskah-T-13-20261114-v2.json
SHA256: d8b0328a8accb0a802a646994207757c2d288f1116a5b5c6f2540706ae07026b
Diperiksa: 13/11/2026
Sumber dibuka ulang lewat WebFetch (Katadata, terbit 31/8/2026 13.23 WIB).

## VERDIK: BELUM LOLOS (balik ke Penulis, satu butir)
Alasan tunggal: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-13-20261114-v2.json` keluar exit 1 dengan 1 temuan. Ini beda dari laporan "0 temuan" di permintaan. Aturan kantor: temuan lebih dari 0 = gagal, tidak bisa diloloskan dengan alasan "alat cuma bantu".

Temuan alat (aturan 1, "3 kalimat ≤3 kata"):
- Kalimat: "Begini daftarnya / 50% / Dua kali verifikasi"
- Saran alat: kalimat dipadatkan seperti telegram, lengkapi (siapa ngapain).
- Letak: slide 1 ("Begini daftarnya", potongan dari hook), slide 2 ("50%", angka jangkar), slide 5 ("Dua kali verifikasi", judul).

Catatan Satpam: ketiganya berfungsi sebagai judul/angka dan ATURAN.md aturan 1 membolehkan judul pendek bila maksudnya jelas. Tapi alat tetap menandai, dan tidak ada wewenang Satpam untuk mengabaikannya. Perbaikan kecil (Penulis yang menulis, bukan Satpam):
- Slide 1: gabung jadi satu kalimat, mis. "Biaya marketplace bisa dipotong 50%, begini daftarnya" (tetap 7 kata, tidak ada fragmen 2 kata).
- Slide 5: judul jadi kalimat, mis. "Kamu perlu lolos dua kali verifikasi".
- Slide 2: "50%" adalah jangkar angka. Kalau alat tetap menandai setelah dua perbaikan di atas, ganti jadi "Potongan minimal 50%" supaya bukan fragmen.
Jalankan ulang alat sampai exit 0, lalu kirim SHA256 baru. Perubahan ini tidak menyentuh fakta, jadi cek ulang sumber di bawah tetap berlaku.

## Status 11 butir putaran 1
| # | Butir | Status | Bukti di v2 |
|---|---|---|---|
| 1 | Slide 6, tambah "aktivasi" (A2) | TERTAMBAL | "verifikasi dan aktivasi selesai". Sumber: "Insentif biaya diberikan setelah proses verifikasi dan aktivasi selesai dilakukan." Cocok. |
| 2 | Slide 5, "memverifikasi usahamu", "kelengkapan persyaratan" (A3) | TERTAMBAL | Sumber: SAPA UMKM memeriksa "status UMK dan kelengkapan persyaratan"; marketplace memastikan UMKM memenuhi ketentuan. Cocok. |
| 3 | Slide 3, "pengguna berisiko tinggi" dan jujur soal definisi (A4) | TERTAMBAL | "Marketplace juga memastikan usahamu gak masuk pengguna berisiko tinggi. Artikelnya gak menjelaskan maksudnya." Sumber: "tidak masuk kategori pengguna berisiko tinggi"; definisi memang tidak ada. Bukan lagi larangan ke pembaca. |
| 4 | Slide 2, pisahkan 12,8 juta (A5) | TERTAMBAL | Angka 12,8 juta dibuang. Jangkar 50% bersih, label sumber satu baris. |
| 5 | Jelaskan SAPA UMKM (B1) | TERTAMBAL | "platform SAPA UMKM dari Kementerian UMKM" di kemunculan pertama (slide 2). Sumber menyebut "platform tersebut" dan Kementerian UMKM; tidak ada kepanjangan baru. Catatan kecil: slide 1 tidak menyebut SAPA UMKM, jadi kemunculan pertama memang slide 2. |
| 6 | Hook (C1) | TERTAMBAL, terkena temuan alat | 7 kata, "bisa dipotong 50%", sub-hook "Empat langkah menurut Katadata". Tapi "Begini daftarnya" masuk temuan alat. |
| 7 | Register (C2) | TERTAMBAL | Tidak ada "tidak", "saja", "sudah" di slide maupun caption. Dipakai konsisten: kamu, gak, aja, udah. Tidak ada campuran. |
| 8 | Caption (C3) | TERTAMBAL | "Artikelnya belum bilang sampai kapan potongan berlaku dan marketplace mana aja yang ikut, jadi cek dulu di kanal resmi Kementerian UMKM." Sumber memang tidak memuat periode atau nama marketplace (dikonfirmasi). Baris "Sumber: Katadata, 31/8/2026" plus URL ada. |
| 9 | Slide 6, buang "Tulis di komentar, simpan buat nanti" (D2) | TERTAMBAL | Diganti "Simpan urutannya buat dicek pas daftar." Ajakan komentar spesifik ("Kamu udah sampai langkah berapa?") tetap. Tidak kena pola template. |
| 10 | Sumber tunggal dibingkai (A1) | TERTAMBAL (lihat penilaian di bawah) | Label slide 2 "Kata Jubir Kementerian UMKM, 28/8 (Katadata, 31/8/2026)" dan caption "kata Jubir Kementerian UMKM (28/8)". Cocok: Faisal Anwar, konferensi pers Jumat (28/8). |
| 11 | Jalankan ulang cek-bahasa + SHA256 | TIDAK TERPENUHI | Laporan "0 temuan" tidak cocok dengan hasil saya (1 temuan, exit 1). |

## Klaim baru di luar sumber?
TIDAK ADA. Semua klaim slide 2 sampai 6 dan caption cocok dengan Katadata:
- 50% minimal: sumber "paling sedikit insentif 50%", "potongan minimal 50% dari biaya layanan marketplace".
- Produk dalam negeri: sumber cocok.
- Data pendaftaran (data usaha, marketplace, ID merchant, produk): cocok. "nomor identitas tokomu" tetap penjelasan Penulis (diakui di catatan naskah, bukan fakta baru; tidak gagal).
- Empat langkah: sumber memang berurutan "Daftar di SAPA UMKM", "Lolos verifikasi SAPA UMKM", "Verifikasi oleh marketplace", "Dapat diskon 50%". Slide 4 (1), slide 5 (2 dan 3), slide 6 (4) cocok urutannya.
- Slide 6 "daftar aja belum cukup": kesimpulan Penulis dari syarat verifikasi + aktivasi, didukung sumber, bukan klaim baru.
Tidak ada harga, promo, produk Auto Aja, "terbaik", atau kompetitor.

## Penilaian sumber tunggal
Cukup untuk LOLOS, dengan syarat. Alasannya: aturan butuh minimal satu fakta bersumber yang URL, kutipan, konteks dan tanggal aksesnya cocok (terpenuhi, saya buka sendiri hari ini). Klaim sekarang dibingkai sebagai pernyataan Jubir per 28/8 di label dan caption, batas sumber (periode, marketplace) diakui di caption, dan pembaca diarahkan ke kanal resmi. Risiko sisa: umur sumber 2,5 bulan, program bisa sudah berubah. Itu dicatat sebagai risiko, bukan alasan gagal. Catatan lemah: cover ("bisa dipotong 50%") tidak bertanggal; cukup dibantu sub-hook "menurut Katadata". Kalau owner/manajer mau lebih aman, cek kanal resmi sekali lagi sebelum tayang. Itu keputusan mereka, bukan syarat Satpam.

## Cek lain
| Cek | Ya/Tidak | Bukti |
|---|---|---|
| Hook maks 8 kata, langsung ke inti | YA (7 kata) | Slide 1. |
| Penutup melunasi janji cover, hasil baru, nyambung lembut | YA | Cover janji urutan; slide 6 melunasi langkah 4 dan memberi yang baru (aktivasi), lalu pertanyaan spesifik. |
| Tipe dan jangkar slide | YA | cover, angka (50% menempel ke label), poin, langkah x2, penutup. Tidak ada paragraf saja. |
| Label sumber satu baris di slide fakta | YA | Slide 2 dan 3. |
| Istilah dijelaskan | YA | SAPA UMKM, ID merchant, berisiko tinggi (jujur tidak dijelaskan). |
| Register | YA | Tidak ada campuran. |
| cek-bahasa.py | TIDAK, exit 1, 1 temuan | Lihat di atas. |

## Tes baca keras
Slide 1 sampai 6 dan caption terdengar seperti orang bicara, kecuali dua titik: "Begini daftarnya" berdiri sendiri (terdengar putus) dan "Dua kali verifikasi" sebagai judul tanpa subjek. Keduanya sama dengan temuan alat. "Langkah terakhir ini bikin daftar aja belum cukup" lumayan wajar; boleh dibiarkan.

## Untuk Penulis (ringkas)
1. Hilangkan fragmen pendek yang ditandai alat (slide 1, 2, 5), jalankan ulang cek-bahasa sampai exit 0.
2. Kirim SHA256 baru. Satpam cek ulang hanya bagian yang berubah plus cek-bahasa.
Setelah itu, selama fakta tidak berubah, naskah LOLOS.
