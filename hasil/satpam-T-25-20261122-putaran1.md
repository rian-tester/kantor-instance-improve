# Satpam T-25 (reels autoaja, tayang 22/11/2026), putaran 1

Naskah diperiksa: hasil/naskah-T-25-20261122.md, .json, -vo.txt
SHA256 .json: d8da508d216d7ae01f527c2b9b20b9880c3c1d26d8592ae6b37194d6fb2c2fcc
Tanggal cek: 20/11/2026

## VERDICT: BELUM LOLOS
Dikembalikan ke Penulis. Satpam tidak menulis ulang naskah. Kalimat yang kena jauh di bawah setengah, jadi ditambal, bukan ditulis ulang.
Alasan utama: (a) cek-bahasa.py exit 1 (1 temuan); (b) payoff bergerak nyata belum ada asetnya dan cadangannya seluruhnya gambar sendiri; (c) beberapa batas/istilah fakta perlu dirapikan. Tidak ada klaim untung, janji, harga, atau jualan.

## 1. Fakta vs sumber (dibuka langsung via WebFetch, 20/11/2026)

| Klaim naskah | Bukti | Status |
|---|---|---|
| Rp500 juta pertama setahun tidak kena PPh (slide 1, 5) | pajak.go.id/en/node/119950: "Omzet usaha hingga Rp500 Juta pertama yang diperoleh Wajib Pajak Orang Pribadi pelaku UMKM ... tetap mendapatkan fasilitas tidak dikenai PPh"; Pasal 60 ayat (2) PP 55/2022. node/120646 mengutip PP 55/2022: "bagian peredaran bruto sampai dengan Rp500 juta dalam satu tahun pajak yang tidak dikenai PPh" | Terverifikasi (2 halaman resmi DJP). Teks PP asli belum terbuka. |
| Tarif 0,5% (slide 6) | node/120646: "PP-20/2026 mempertahankan tarif PPh Final sebesar 0,5 persen" | Terverifikasi |
| Batas Rp4,8 miliar (slide 7) | node/120646: "...batas peredaran bruto sampai dengan Rp4,8 miliar"; node/119950: akumulasi seluruh peredaran bruto | Terverifikasi |
| Berlaku 2026 (slide 7) | node/119950: PP 20/2026 "ditetapkan dan berlaku pada tanggal 22 April 2026"; selama memenuhi kriteria tanpa khawatir masa berlaku berakhir. JDIH Kemenkeu (jdih.kemenkeu.go.id/dok/pp-20-tahun-2026): metadata PP 20/2026, berlaku 22 Apr 2026, status Berlaku, mengubah PP 55/2022 | Terverifikasi (artikel + metadata JDIH). Isi pasal belum terbaca. |
| Contoh Rp700 juta, kena Rp200 juta, pajak Rp1 juta (slide 4-6) | node/120646 memuat contoh persis itu. Naskah sudah jujur bahwa ini opini pegawai DJP dan hitungannya aritmetika sederhana | Terverifikasi sebagai contoh, bukan teks aturan |
| "Hanya di atasnya" 0,5% (caption) | Sama dengan contoh di atas | Terverifikasi |

Upaya teks asli: peraturan.bpk.go.id memberi HTTP 403. JDIH Kemenkeu hanya metadata (berkas fulltext 642 KB tidak terbaca lewat WebFetch). Jadi pasal PP 20/2026 dan PP 55/2022 tetap BELUM TERVERIFIKASI di teks primer. Dua halaman resmi DJP yang mengutip pasalnya sudah mendukung semua klaim, jadi ini bukan penyebab gagal, tapi catatan "belum terverifikasi di teks PP" harus tetap ada di lembar sumber (sudah ada).

Temuan fakta yang perlu dirapikan:
- F1. Slide 3 VO: "Aturan ini buat pemilik usaha perorangan". Sumber: fasilitas Rp500 juta khusus Wajib Pajak ORANG PRIBADI. Sumber yang sama juga menyebut "perseroan perorangan" (badan, beda) boleh pakai 0,5% tapi Rp500 juta hanya orang pribadi. "Usaha perorangan" bisa dibaca sebagai perseroan perorangan.
  - Sebelum: "Aturan ini buat pemilik usaha perorangan yang memakai pajak final, yaitu pajak yang dihitung langsung dari omzet."
  - Sesudah: "Aturan ini untuk orang pribadi yang punya usaha dan memakai pajak final, yaitu pajak yang dihitung langsung dari omzet."
- F2. Batas yang dihilangkan membuat klaim bisa menyesatkan: node/119950 menyebut omzet suami dan istri digabungkan. Slide 4 "omzetmu" bisa terbaca omzet sendiri saja. Naskah memutuskan menghilangkannya demi durasi, tapi caption tidak menyebutnya. Minimal masukkan di caption (tidak perlu di VO).
  - Tambahan caption: "Omzet suami dan istri dihitung digabung (DJP)."
- F3. Slide 3 dan caption belum menyebut bahwa CV/firma/PT tidak termasuk. Caption sudah "orang pribadi pelaku UMKM", cukup. Opsional: satu frasa "CV dan PT tidak termasuk" di caption.

## 2. Bahasa, anti-slop, tes baca keras

Perintah (persis): `python3 alat/cek-bahasa.py hasil/naskah-T-25-20261122.json --json --naskah`
Hasil: exit 1, 1 temuan, aturan 1: "11 kalimat <=3 kata". Kalimat: "Rp500 JUTA PERTAMA / TIDAK KENA PAJAK / OMZET / PAJAK FINAL / CONTOH". Saran alat: "kalimat dipadetin kayak telegram, lengkapin (siapa ngapain)". Exit 1 = gagal; tidak boleh diloloskan. Jalankan ulang setelah revisi.

Perbaikan (teks layar, sebelum -> sesudah). Biar tetap pendek di layar tapi berkalimat:
- Slide 1: "Rp500 JUTA PERTAMA / TIDAK KENA PAJAK" -> "Omzet Rp500 juta pertama tidak kena pajak"
- Slide 2: "OMZET / uang masuk sebelum biaya" -> "Omzet itu uang masuk dari jualan, sebelum dikurangi biaya"
- Slide 3: "PAJAK FINAL / dihitung langsung dari omzet" -> "Pajak final dihitung langsung dari omzet"
- Slide 4: "CONTOH / omzet Rp700 juta" -> "Contoh: omzetmu setahun Rp700 juta"
- Slide 5: "Rp500 juta bebas / Rp200 juta dihitung" -> "Rp500 juta bebas pajak, Rp200 juta dihitung"
- Slide 6: "0,5% / pajak Rp1 juta" -> "Tarif 0,5% dari Rp200 juta, pajaknya Rp1 juta"
- Slide 7: "BERLAKU 2026 / omzet maks Rp4,8 miliar" -> "Berlaku 2026, selama omzet tidak lewat Rp4,8 miliar" (plakat sumber tetap satu kali)
- Slide 8: tetap (ajakan wajib dari standar-reels).
Jalankan ulang cek-bahasa setelah ini; alat mungkin masih menandai label yang pendek, tulis kalimat sampai nol temuan.

Tes baca keras VO (dibacakan ke teman awam):
- Slide 1 (13 kata): terdengar wajar, tapi panjang untuk hook. Lihat cek 3.
- Slide 3: "pemilik usaha perorangan yang memakai pajak final, yaitu ..." sedikit kaku dan ambigu. Perbaikan di F1.
- Slide 5: "yang dihitung cuma dua ratus juta sisanya" -> "cuma" bercampur dengan "tidak"/"dibebaskan" yang formal.
- Slide 6: "sehingga pajaknya" terdengar tulis. Sebelum: "Tarifnya setengah persen, sehingga pajaknya satu juta rupiah." Sesudah: "Tarifnya setengah persen, jadi pajaknya satu juta rupiah." (atau pakai "hanya" di slide 5 jika slide ini tetap "sehingga").
- Slide 7 (21 kata): terlalu padat, dua klaim dalam satu napas. Usulan pecah: "Aturan ini masih berlaku di tahun dua ribu dua puluh enam. Syaratnya, omzetmu setahun tidak lewat empat koma delapan miliar rupiah." Jumlah kalimat jadi 9; durasi tetap muat di ~40 dtk.
- "Aturan ini" muncul di slide 3 dan 7: ganti slide 7 jadi "Ketentuan ini" atau "Tarif ini".

Register (pasangan: kamu; aja/saja, gak/tidak mengikuti brand "kamu, sopan, membumi"; naskah memakai tidak/kamu):
- Campuran: "cuma" (slide 5, casual) vs "tidak", "dibebaskan", "sehingga" (formal); "buat" (slide 3) vs "untuk".
  - Sebelum: "yang dihitung cuma dua ratus juta sisanya" -> Sesudah: "yang dihitung hanya dua ratus juta sisanya"
  - Sebelum: "Aturan ini buat pemilik" -> Sesudah: "Aturan ini untuk" (lihat F1)
  - "tau" di "biar yang lain tau juga!" adalah kalimat baku dari standar-reels. Dibiarkan, tidak dihitung campuran.
- Istilah: "omzet" dipakai di slide 1 sebelum dijelaskan di slide 2. Boleh karena kata umum UMKM dan dijelaskan di adegan 2. "Pajak final" dijelaskan sekali, bagus. "PPh" tidak diucapkan di VO (VO pakai "pajak penghasilan"), bagus.

Anti-slop (skill/anti-slop-indo.md): tidak ada pembuka pasaran, kiasan bikinan, klaim "terbaik", ekspresi tempelan, atau pola terjemahan ("hal ini", "menariknya"). Ajakan penutup berpola template, tapi itu kalimat wajib standar-reels (poin 7), jadi diizinkan. Ritme: kalimat pendek-pendek mirip rumus, slide 7 yang panjang justru jadi pengecualian; pecah slide 7 memperbaiki ritme.

## 3. Standar reels (brand/standar-reels.md)

| # | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | Hook 1 kalimat utuh, hasil/angka konkret, tanpa intro/logo | Ya, dengan catatan | Slide 1: angka Rp500 juta, "langsung muncul tanpa intro". Catatan: VO 13 kata (kira-kira 5 detik) vs target <=1 detik. Teks layar boleh langsung terbaca; persingkat VO: "Omzet lima ratus juta pertama tidak kena pajak." (8 kata). |
| 2 | Payoff bergerak nyata, bukan hanya gambar sendiri | Belum | Tabel aset: rekaman layar pajak.go.id "belum ada", rekaman owner "belum ada", yang "siap" cuma kalkulator Remotion (animasi sendiri). Cadangan juga semuanya digambar sendiri. Standar: ilustrasi sendiri TIDAK boleh jadi satu-satunya bukti. Perlu: Sari merekam layar halaman node/119950 dengan kalimat Rp500 juta disorot (informasi publik, tanggal akses dicatat) sebelum produksi, bukan sekadar cadangan kartu kutipan. |
| 3 | Ada yang "dikerjakan" di layar | Ya | Adegan 4-6: AngkaJalan, hitungan 700 - 500 = 200 x 0,5% = 1 juta diketik di kalkulator. |
| 4 | Tabel "Kebutuhan aset" ada | Ya | Ada, kolom lengkap. Catatan: baris adegan 2-3 "bebas" di kolom lisensi sebaiknya "milik owner". |
| 5 | Satu dunia, ada hal baru tiap 1-2,5 detik | Belum bisa dinilai | Per adegan ~4-5 detik, perlu pecahan gerak (slide 7 diperpanjang bila VO tidak dipecah). Dinilai di Pemeriksa video. |
| 6 | Sumber resmi, istilah dijelaskan sekali | Ya | Plakat sumber sekali di adegan 7, caption menyebut DJP + tanggal akses. |
| 7 | Penutup "Follow atau repost postingan ini biar yang lain tau juga!" | Ya | Slide 8 kalimat persis. |
| 8 | Video tanpa fal | Ya | Naskah menyebut tanpa fal. |
Janji hook dibayar: hook menjanjikan Rp500 juta pertama bebas; slide 4-6 membuktikan lewat contoh Rp700 juta -> pajak Rp1 juta. Penutup melunasi dengan "kembali ke angka 500 juta, arti baru". Bagus. Ajakan penutup bukan spesifik ke topik (ajakan standar), diizinkan oleh standar-reels.

## 4. Klaim untung, janji, jualan
Tidak ada. Tidak ada harga produk, tidak ada produk Auto Aja, tidak ada "hemat", "pasti". Contoh Rp700 juta ditulis "misalnya". Lolos.
Satu kewaspadaan: "pajaknya satu juta rupiah" di VO tidak menyebut "dalam contoh ini". Slide 4 sudah "misalnya", jadi aman; opsional "Di contoh ini, pajaknya satu juta rupiah."

## Daftar perbaikan untuk Penulis (urutan prioritas)
1. Teks layar 7 slide dijadikan kalimat lengkap (cek-bahasa.py harus nol temuan, exit 0). Lihat daftar sebelum -> sesudah di bagian 2.
2. Slide 3 VO + teks: "usaha perorangan" -> "orang pribadi yang punya usaha" (F1).
3. Aset: jadikan rekaman layar pajak.go.id (node/119950, kalimat Rp500 juta) sebagai aset wajib untuk adegan 1/7 supaya ada bukti bergerak asli; cadangan kartu kutipan tidak cukup sendirian. Lisensi kolom kasir owner jangan "bebas", tulis "milik owner".
4. Hook VO diringkas ("Omzet lima ratus juta pertama tidak kena pajak.").
5. Slide 7 VO dipecah dua kalimat; hindari "Aturan ini" dua kali.
6. Register: "cuma" -> "hanya", "buat" -> "untuk", "sehingga" -> "jadi".
7. Caption: tambah "Omzet suami dan istri dihitung digabung (DJP)." (F2), dan jaga catatan di lembar sumber bahwa teks PP 20/2026/PP 55/2022 belum dibaca langsung (peraturan.bpk.go.id 403, JDIH hanya metadata).
8. Setelah revisi: jalankan ulang cek-bahasa dan kirim ulang ke Satpam (putaran 2) dengan SHA256 versi baru.
