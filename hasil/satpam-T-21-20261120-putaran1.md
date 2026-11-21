# Cek Satpam T-21 (autoaja.agency, tayang 20/11), putaran 1

Putusan: **BELUM LOLOS** (6 temuan wajib, 3 catatan opsional). Belum ada hash karena belum dibekukan. Kalimat kena kurang dari setengah, jadi ditambal, bukan ditulis ulang.

Naskah dicek: hasil/naskah-T-21-20261120.json
Alat bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-21-20261120.json` keluar `[]` (0 temuan). Nol temuan alat tidak menutup temuan tes baca keras di bawah. brand/pasangan-bahasa.md tidak dibaca (tidak ada pasangan pembeli), dipakai kitab-bahasa/pasangan.md netral.

## Verifikasi sumber (WebFetch, 17/11/2026)
| Klaim | Sumber | Hasil |
|---|---|---|
| "1,35 juta kuota sertifikat halal gratis bagi Pelaku Usaha Mikro dan Kecil" | BPJPH, kriteria SEHATI 2026 | Cocok (slide 1, 2, caption). Halaman mengacu Keputusan Kepala BPJPH No. 146 Tahun 2025, kuota terbatas, periode pendaftaran tidak disebut |
| NIB skala mikro/kecil | kriteria 1 | Cocok |
| Omzet maksimal Rp15 miliar | kriteria 5 ("dibuktikan dengan pernyataan mandiri") | Cocok |
| Satu lokasi produksi, satu outlet | kriteria 6: **maksimal** satu fasilitas produksi dan satu outlet | Sebagian: slide menghilangkan "maksimal" (lihat W1) |
| Bahan halal, produksi sederhana | kriteria 2, 3 (bahan "kehalalannya sudah dipastikan") | Cocok sebagai ringkasan, lebih aman dengan "sudah dipastikan" (W1) |
| Online lewat SiHalal, ptsp.halal.go.id | kriteria 15 + tautan "Daftar Sertifikat Halal" | Cocok |
| Diverifikasi pendamping | kriteria 10 "Telah diverifikasi kehalalannya oleh Pendamping PPH" | Cocok, tetapi istilah belum dijelaskan (W2) |
| "Menyatakan sendiri" / self declare | kriteria 8 + sumber B 2023 | Cocok. Sumber B (dateline Minggu 11/6/2023) memakai "self declare" dan menyebut "Pendamping Proses Produk Halal"; hanya dipakai untuk istilah, tanpa angka 2023. Cocok |
| 15 kriteria | halaman memuat 15 butir | Cocok |

Catatan riset: riset menulis kepanjangan PPH "tidak terbaca". Sumber B (yang sudah dibuka Penulis) menulis "Pendamping Proses Produk Halal", jadi istilahnya bisa diurai tanpa fakta baru.

Hedge tanggal: label slide "BPJPH, Program SEHATI 2026" tanpa tanggal cukup untuk slide (satu label). Tanggal terbit memang tidak tertulis ("11 bulan yang lalu" dari 17/11/2026 kira-kira akhir 2025, cocok dengan Kepka 146/2025, tapi jangan ditulis sebagai tanggal). Namun caption belum memuat tanggal akses dan belum mengakui batas ini, jadi belum cukup (W5).

## Temuan wajib (balik ke Penulis)

### W1. Slide 3 baris 3 dan 4 melemahkan/menggeser sumber (cek 2)
Kalimat kena, slide 3: "Satu lokasi produksi, satu outlet" dan "Bahan halal, produksi sederhana".
Alasan: sumber bilang **maksimal** satu fasilitas produksi dan satu outlet; tanpa "maksimal" pembaca bisa mengira harus punya outlet. Bahan di sumber "kehalalannya sudah dipastikan", bukan sekadar "halal".
Pengganti siap pakai:
- Baris 3: **"Maksimal satu tempat produksi dan satu outlet"**
- Baris 4: **"Bahan sudah dipastikan halal, produksi sederhana"**

### W2. Slide 4 kalimat janggal dan istilah "pendamping" tanpa penjelasan (cek tes baca keras, kitab aturan 4 dan 7)
Kalimat kena, slide 4: "Jalurnya pernyataan halal: produk kamu nyatakan sendiri, lalu diverifikasi pendamping."
Alasan: "produk kamu nyatakan sendiri" susunannya terbalik, tidak terdengar seperti orang bicara; titik dua gaya laporan; "pendamping" belum dijelaskan (pendamping apa?).
Pengganti siap pakai, slide 4 isi: **"Kamu menyatakan sendiri kehalalan produkmu di aplikasi, lalu pendamping proses produk halal memverifikasinya. Mulai dari ptsp.halal.go.id."**
(Judul "Daftarnya online lewat SiHalal" tetap. Label tetap.)

### W3. Slide 5 bertipe `cara` tapi cuma satu langkah (cek tipe/jangkar slide)
Kalimat kena, slide 5: "Empat syarat tadi baru sebagian dari 15 kriteria. Coba cek daftar utuh dan info terbaru di bpjph.halal.go.id."
Alasan: tidak ada urutan langkah, dan tidak bilang cari artikel yang mana.
Pengganti siap pakai, slide 5 isi: **"Empat syarat tadi baru sebagian dari 15 kriteria. Buka bpjph.halal.go.id, cari artikel kriteria Program SEHATI 2026, lalu cocokkan 15 poinnya dengan usahamu."**
(Judul "Cek daftar lengkapnya dulu" tetap. Judul artikel itu persis dari sumber, jadi bukan fakta baru.)

### W4. Penutup belum membayar janji cover, hanya mengulang (cek 5, payoff, kitab aturan 5 dan 8)
Kalimat kena, slide 6: "Dari empat syarat tadi, mana yang sudah kamu punya?" dan "Tulis di komentar, simpan buat dicek ke BPJPH."
Alasan: cover berjanji menjawab "usahamu masuk kriteria?". Penutup tidak menjawabnya, hanya mengulang pertanyaan slide 3-5. "Tulis di komentar" bisa ditempel ke konten apa pun (anti-slop pola 2). Tidak ada hasil baru.
Pengganti siap pakai, slide 6 (judul, isi, lalu ajakan owner tetap di baris terakhir):
- Judul: **"Masuk kriteria atau belum, baru pasti setelah 15 poin dicek."**
- Isi: **"Dari empat syarat tadi, mana yang sudah kamu punya? Tulis di komentar."**
- Ajakan: "Follow atau repost postingan ini biar yang lain tau juga!" (aturan tetap owner, tidak dinilai, tidak disentuh, tetap baris terakhir)
Payoff: jawaban jujur untuk janji cover tanpa fakta baru; angka 15 sudah dijanjikan slide 5. Tidak ada angka turunan baru (jangan tulis "tinggal 11 syarat", karena slide 3 baris 4 menggabung dua butir sumber, jadi hitungan sisa tidak bersih).
Saran opsional (baris tambahan sebelum ajakan owner, bila layout muat, sebagai pengganti kalimat "simpan buat dicek ke BPJPH" yang sudah dibuang): **"Kenal pemilik usaha yang belum punya sertifikat halal? Kirim postingan ini ke dia."** Tidak menambah fakta.

### W5. Caption tidak mencatat batas bukti dan tanggal akses (aturan sumber, hedge)
Kalimat kena, caption: "...cek daftar lengkap dan info terbarunya langsung ke BPJPH."
Alasan: sumber utama tanpa tanggal terbit, program tahunan dengan kuota terbatas dan periode pendaftaran tidak disebut. Ajakan cek sudah bagus, tapi pembaca perlu tahu kapan info ini dibaca.
Pengganti siap pakai (ganti kalimat kedua caption): **"Empat syarat di slide 3 baru sebagian dari 15 kriteria. Info ini dibaca dari halaman BPJPH per 17/11/2026 (tanggal terbit tidak tertulis di halaman), dan kuotanya terbatas, jadi cek daftar lengkap dan info terbarunya langsung ke BPJPH."**
Kalimat terakhir caption diganti agar sama dengan penutup: **"Dari empat syarat itu, mana yang sudah kamu punya?"** (sudah sama, tidak perlu diubah). Hashtag tetap.
Dengan tambahan ini hedge "per akses 17/11/2026" di caption plus label slide tanpa tanggal: **cukup**.

### W6. Slide 1 dan 2: register buat/untuk bercampur dan kalimat angka janggal (kitab aturan 3 dan 7, tes baca keras)
- Slide 1 baris 3: "Geser buat cek syaratnya." sementara slide 2 memakai "untuk usaha mikro dan kecil" dan caption "untuk usaha mikro". Campuran "buat/untuk".
- Slide 2 isi: "sertifikat halal gratis dibuka BPJPH untuk usaha mikro dan kecil" dibaca janggal (pasif tanpa "oleh", tidak jelas yang dihitung).
Pengganti siap pakai:
- Slide 1 baris 3: **"Kuotanya 1,35 juta. Geser untuk cek syaratnya."**
- Slide 2 isi: **"kuota sertifikat halal gratis yang dibuka BPJPH untuk usaha mikro dan kecil"**
(Angka "1,35 juta" tetap menempel di kuota. Label tetap.)

## Tes baca keras dan register
| Kalimat | Masalah | Pengganti |
|---|---|---|
| Slide 4 "produk kamu nyatakan sendiri" | susunan terbalik, tidak terdengar seperti orang bicara | lihat W2 |
| Slide 2 "sertifikat halal gratis dibuka BPJPH" | pasif janggal | lihat W6 |
| Slide 3 "Cek empat syarat ini" | wajar sebagai judul | tetap |
| Cover "Sertifikat halal gratis: usahamu masuk kriteria?" | wajar, pertanyaan yang diucapkan pembaca | tetap |
Register: "kamu" konsisten, tidak ada "Anda", tidak ada "gak" maupun "tidak" di slide (tidak ada campuran gak/tidak), tidak ada "aja/saja" campur. Satu-satunya campuran: "buat/untuk" (W6). Kalimat owner "biar yang lain tau juga" memakai "tau" dan tidak dinilai.

## Pagar carousel
- Berhenti scroll: ya. Pertanyaan soal usahanya sendiri + kata "gratis"; 6 kata, lolos cek 4.
- Manfaat geser: ada (kuota, syarat, cara daftar, daftar lengkap).
- Payoff penutup: gagal (W4).
- Tipe slide: cover, angka, daftar, isi, cara, penutup, semuanya ada dan berbeda. Slide `cara` lemah (W3). Slide angka: 1,35 juta menempel pada kuota (aman setelah W6).
- Fakta/klaim produk autoaja: tidak ada; tidak ada harga/promo; tidak ada larangan brief dilanggar (tidak ada "terbaik/nomor 1").
- Klise AI: tidak ada pembuka pasaran atau kiasan. Ajakan "tulis di komentar" kena pola 2 (W4). Kalimat telegram: tidak ada selain judul.
- Risiko program berubah/kuota habis: terjawab lewat W5 dan slide 5. Jangan menyebut tenggat atau periode pendaftaran (tidak ada di sumber).

## Cek per nomor daftar
1 kena (ajakan komentar slide 6); 2 kena (slide 3 baris 3 dan 4, caption tanpa tanggal akses); 3 lolos (tidak ada larangan brief); 4 lolos (6 kata); 5 kena (penutup mengulang).

Setelah revisi, Penulis jalankan ulang `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-21-20261120.json` dan kirim JSON baru untuk putaran 2 (hash dicatat saat LOLOS).

## Catatan tidak menghalangi
1. Slide 3 "Omzet setahun maksimal Rp15 miliar": sumber menambah "dibuktikan dengan pernyataan mandiri". Boleh tidak ditulis di slide.
2. Slide 5 dan caption sama-sama mengarahkan ke BPJPH; boleh, itu sengaja.
3. "SiHalal" adalah nama aplikasi resmi, tidak perlu diurai.
