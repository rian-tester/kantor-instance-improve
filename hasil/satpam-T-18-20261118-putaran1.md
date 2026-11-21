# Cek Satpam T-18 (autoaja.agency, tayang 18/11), putaran 1

Putusan: **BELUM LOLOS**. Balik ke Penulis untuk ditambal (kalimat yang kena kurang dari separuh, jadi bukan tulis ulang total). Satpam tidak menulis ulang naskah; usulan di bawah hanya contoh.

Naskah dicek: hasil/naskah-T-18-20261118.json
SHA256: 328dc3d996969c5b87771ea1dec5cabadbcd5131764d562c93a745062e7bf9e5
Alat bahasa: `python3 alat/cek-bahasa.py hasil/naskah-T-18-20261118.json --json --naskah` keluar `[]`, exit 0 (0 temuan). Alat tidak menandai register, hook, dan istilah, jadi temuan manual di bawah tetap berlaku.

## Verifikasi sumber (WebFetch, 17/11/2026)
| Klaim | Sumber | Hasil |
|---|---|---|
| Plafon hingga Rp20 juta per debitur | DJPb KPPN Pelaihari, 1 Mei 2025: "Plafon pembiayaan hingga Rp20 juta per debitur" | Cocok |
| Kebutuhan modal maksimal Rp20 juta | halaman PIP/DJPb 8 Jul 2026: "Kebutuhan modal maksimal Rp 20 juta" | Cocok |
| Tanpa agunan, syarat administrasi, survei kelayakan usaha | artikel 1 Mei 2025 | Cocok |
| Usaha produktif minimal 6 bulan | artikel 1 Mei 2025 | Cocok |
| Belum bankable, tidak sedang menerima kredit program pemerintah lain, KTP elektronik | halaman PIP 8 Jul 2026 | Cocok (artikel 2025 tidak memuat KTP dan kredit program lain, jadi slide 3 memang butuh dua sumber) |
| Disalurkan lewat LKBB, misalnya koperasi | artikel 1 Mei 2025 menyebut "koperasi, perusahaan pembiayaan, lembaga lain yang bekerja sama dengan Pemerintah" | Cocok untuk artikel 2025 saja |
| pip.kemenkeu.go.id, Dinas Koperasi dan UMKM setempat | artikel 1 Mei 2025 | Cocok. Situsnya sendiri tidak dibuka, hanya rujukan dari DJPb |

Daftar "Jangan dipakai": bunga, tenor, KUR, Rp10 juta, "pasti cair", PMK 130/2024 tidak muncul. Tidak ada harga/promo autoaja. Cek 2 (fakta) lolos kecuali temuan F1.

## Temuan dan perbaikan

### F1. Slide 4: judul melebihi sumber (cek 2, klaim)
- Kalimat: "Penyalurnya koperasi, bukan bank" (label sumber: "DJPb Kemenkeu, 1 Mei 2025 dan 8 Jul 2026").
- Masalah: halaman PIP 8 Jul 2026 menyebut penyalur "LKBB dan non-LJK" dan tidak menyebut koperasi sebagai LKBB. Koperasi/LKM di sana hanya "Lembaga Linkage" pola tidak langsung lewat PT Bahana Artha Ventura. Jadi koperasi sebagai penyalur hanya didukung artikel 2025, dan baris "kedua halaman" di tabel riset keliru untuk butir ini.
- Usulan: judul "Penyalurnya lembaga bukan bank". Isi tetap "misalnya koperasi" tapi label sumber dibuat satu: "DJPb Kemenkeu, 1 Mei 2025". Koreksi juga catatan di riset/naskah .md ("dua halaman DJPb").

### F2. Slide 1: hook kelebihan kata (cek 4)
- Kalimat: "Butuh modal sampai Rp20 juta tanpa agunan, tapi bukan lewat bank?" = 11 kata, batas 8.
- Usulan: "Modal sampai Rp20 juta tanpa agunan, bukan bank?" (8 kata) atau "Modal Rp20 juta tanpa agunan, bukan dari bank?". Janji cover tetap sama dan tetap dibayar slide 2 sampai 5.

### F3. Slide 6: penutup generik, tidak melunasi janji (cek 5, anti-slop pola 2, ATURAN no. 8)
- Kalimat: "Suka konten kayak gini? Follow biar update terus." dan "Info program pemerintah buat UMKM kami kabarin di sini."
- Masalah: bisa ditempel ke konten apa pun (tes klise gagal). Tidak memberi hasil baru dan hanya ajakan follow; brief 08/11 meminta ajakan lembut simpan/bagikan/komen. Cover menjanjikan "syarat dan cara cek", penutup tidak menutupnya.
- Usulan (tanpa fakta baru): "Dari empat syarat tadi, mana yang sudah kamu punya? Tulis di komentar, simpan buat dicek ke penyalur." Baris brand boleh tetap: "Info program pemerintah buat UMKM kami kabarin di sini." Ajakan follow boleh sebagai baris kedua, bukan satu-satunya.

### F4. Slide 3: padat karena berbentuk paragraf (cek tipe/jangkar, pertanyaan owner no. 4)
- Kalimat: "Usaha produktif sudah jalan minimal 6 bulan. Belum punya akses pembiayaan bank. Punya KTP elektronik. Tidak sedang menerima kredit program pemerintah lain." (sekitar 157 karakter, 4 kalimat tanpa subjek).
- Penilaian: empat syarat dalam satu slide masih muat di HP, asalkan jadi 4 baris bernomor pendek, bukan paragraf. Sebagai paragraf 56 px sekitar 5 sampai 6 baris di bawah judul dua baris, dan itu gagal aturan "paragraf saja gagal". Tidak perlu dipecah jadi dua slide.
- Usulan: 4 baris dengan angka emas kecil, masing-masing maks 7 sampai 8 kata, mis.
  1. Usahamu sudah jalan minimal 6 bulan
  2. Belum punya akses pembiayaan bank
  3. Punya KTP elektronik
  4. Gak sedang menerima kredit program pemerintah lain
- Catatan: "6" menempel pada baris 1. Jangan mengganti "sedang" dengan "belum" karena maknanya bergeser.

### F5. Register campur (cek 3, brief dan sistem-desain: "kamu", "gak", "aja")
- "Gak" dipakai di caption ("gak selalu lewat bank") dan slide 6 "kayak", tapi slide 3 "Tidak sedang menerima...". Slide 3 "Usaha produktif... Tidak..." dan slide 5 "mengajukan", "datangi" kontras dengan slide 6 "kabarin", "buat". Dua ragam bahasa dalam satu carousel.
- Usulan: seragamkan ke ragam santai sopan: "Tidak sedang" menjadi "Gak sedang"; slide 5 "mengajukan" menjadi "ngajuin" atau "mengajukan" dipertahankan jika memakai ragam sopan di seluruh slide, tapi pilih satu dan catat; "datangi" menjadi "datang ke".

### F6. Slide 5: nada perintah (ATURAN no. 6)
- Kalimat: "Buka pip.kemenkeu.go.id, tanya Dinas Koperasi dan UMKM setempat, atau datangi penyalur UMi resmi."
- Usulan: "Kamu bisa buka pip.kemenkeu.go.id, tanya Dinas Koperasi dan UMKM setempat, atau datang ke penyalur UMi resmi." Baris "Syarat terbaru cek ke penyalur" tetap, mis. "Syarat terbaru, coba cek langsung ke penyalur."

### F7. Istilah belum dijelaskan (ATURAN no. 4)
- Slide 2 judul "plafon" dan isi "survei kelayakan usaha", slide 3 "usaha produktif", slide 4 "penyalur", "LKBB".
- Usulan: judul slide 2 "Pembiayaan UMi: modal sampai Rp20 juta"; "survei kelayakan usaha" tambahkan "(petugas menilai usahamu)" hanya jika sumber mendukung, kalau tidak, biarkan istilah saja tanpa tafsir; slide 4 "penyalur" jadi "lembaga yang menyalurkan" saat pertama muncul. Jangan menambah fakta di luar sumber.

### F8. Kalimat fragmen dan "ternyata" (ATURAN no. 1, anti-slop pola 1)
- Slide 2: "Tanpa agunan, tapi ada syarat administrasi dasar dan survei kelayakan usaha." Usulan: "Tanpa agunan, tapi tetap ada syarat administrasi dan survei kelayakan usaha." (tetap sama maknanya.)
- Caption: "Pinjaman usaha ternyata gak selalu lewat bank." Usulan: "Pembiayaan usaha gak selalu lewat bank." (tanpa "ternyata", dan memakai "pembiayaan" seperti di sumber.)

### F9. Catatan sumber di lembar naskah (pagar carousel)
- Lembar .md memuat URL dan tanggal halaman, tetapi belum memuat kutipan sumber per klaim dan tanggal akses Penulis (riset hanya bertuliskan "Dicari 17/11"). Tambahkan kolom kutipan dan tanggal akses 17/11/2026. Kutipan sudah saya cocokkan sendiri (lihat tabel verifikasi).
- JSON hanya punya `teks` dan `sumber`, tanpa `tipe` slide dan jangkar. Tambahkan label tipe (cover, poin, daftar/langkah, fakta, penutup) supaya Desainer memenuhi minimal 4 tipe di sistem-desain.

## Cek per nomor daftar
1. Pola anti-slop: kena di slide 6 (pola 2) dan caption "ternyata" (pola 1, ringan). Lainnya bersih.
2. Fakta/harga: lolos, kecuali F1. Tidak ada harga/promo autoaja.
3. Gaya brief: gagal ringan (F5, F6).
4. Hook maks 8 kata: gagal (11 kata, F2).
5. Penutup spesifik: gagal (F3).

## Pagar carousel
- Cover berhenti scroll? Cukup kuat (angka jelas, kontras "bukan bank"), setelah dipendekkan.
- Janji cover dibayar? Ya: "tanpa agunan, bukan bank" dibayar slide 2 dan 4; "syarat dan cara cek" dibayar slide 3 dan 5. Penutup belum melunasi (F3).
- Tes baca keras: slide 3 terdengar seperti formulir; slide 5 seperti perintah; slide 1 terlalu panjang untuk sekali tarik napas. Sisanya wajar.
- Sumber dibaca sendiri: kedua URL DJPb berhasil dibuka dan kutipan cocok, kecuali F1.

Setelah revisi: jalankan lagi cek-bahasa dan kirim ke Satpam putaran 2. Jangan render sebelum lolos.
