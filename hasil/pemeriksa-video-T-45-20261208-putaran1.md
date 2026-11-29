# Pemeriksa video T-45 (autoaja, tayang 8/12/2026), putaran 1

Hasil: **BELUM LOLOS** (1 masalah berat, 3 sedang, beberapa ringan). Perbaikan kecil dan terarah; kerangka dan payoff sudah kuat.

Yang diperiksa: hasil/video-T-45-20261208.mp4 lewat bukti still dari Sari (lembar kontak 7x3 per 2 dtk, 9 frame hero 540 px, strip adegan 5 di 27-35 dtk 1,5 fps), naskah beku hasil/naskah-T-45-20261208.md (sha json d654846b...), video/src/T45.tsx (konstanta V, RENTANG, FS). Aku tidak memutar video. Ritme/gerak aktual hanya disimpulkan dari still berjarak 0,67-2 dtk, jadi smoothness gerak, sinkron VO dan frame beku antar sampel BELUM terbukti. Aksen suara tidak dinilai.

## Skor (1-5)
| Aspek | Skor | Alasan |
|---|---|---|
| Cerita | 4 | Janji hook (hentikan "Berapa, Kak?") dibayar: sumber Echigoya, simulasi chat, daftar diketik, papan, bandingan. Satu dunia meja, mudah diikuti. Fakta sesuai naskah; label SIMULASI dan kredit ada. |
| Hook | 4 | Frame 0.3: kalimat tanya utuh besar di atas gambar Hokusai, terbaca <1 dtk. Kurang: belum ada hasil/angka konkret (standar poin 1), baris "Toko kain di Edo punya caranya" baru muncul sekitar 2 dtk. Cukup, bukan kuat. |
| Ritme | 3 | Tidak bisa dibuktikan dari still. Indikasi buruk: adegan 5 dan 6 tumpang tindih lama (lihat M1) dan adegan 7 sepi di sepertiga bawah. Skor sementara, naik setelah M1 dibereskan dan dicek ulang di render. |
| Transisi | 3 | Pindah adegan lewat kamera pan meja (sesuai standar), tapi sambungan 5 ke 6 kabrakan (M1) dan ponsel terpotong tepi (M3). |
| Kebaca HP | 3 | Teks utama besar dan jelas. Kecil/terpotong: label SIMULASI di atas ponsel, kartu story/bio, "Saran praktis, bukan klaim Echigoya", kredit gambar, teks pojok ponsel yang terpotong. |
| Payoff | 4 | Interaktif nyata: lima baris diketik per karakter dengan kursor, kertas menyusul, baris terbang ke papan, gelembung digeser keluar (X) lalu papan + mata + centang. Bukan slide. Catatan: bukti hanya still, "terbang per baris" berdurasi 24 frame (0,8 dtk) dan mulai tiap 6 frame, mudah tidak terbaca. |
| Fakta | 4 | Isi layar cocok naskah Satpam LOLOS: Echigoya, "tercatat berjualan tunai dengan harga yang dipasang", sumber Perpustakaan Metropolitan Tokyo tampil, SIMULASI di adegan 3-6, "Harga rekaan, bukan data nyata". Tanpa tahun/klaim terlarang di still yang kulihat. Sebagian frame antar-sampel tidak kulihat. |

## Masalah
**M1 (BERAT) kabrakan teks 29,5-31 dtk, sambungan adegan 5 ke 6.**
Strip adegan 5, frame ke-5 (±29,7 dtk): judul adegan 6 "Harga kelihatan duluan" tercetak di atas baris ponsel/papan ("...Rp18.000", "Gorengan 3 pcs Rp5.000") yang masih terlihat, dalam posisi atas. Penyebab di T45.tsx: RENTANG adegan 5 = [570, 935] dan adegan 6 = [870, 1035], jadi dua adegan tampil bareng 870-935 (2,2 dtk), sedangkan V memulai judul adegan 6 di frame 892 (29,7 dtk). Di lembar kontak ±30 dtk, label "Gorengan 3 pcs" juga menimpa "Rp18.0.." di ponsel yang terpotong tepi kiri, dan baris terbang (chip "Kopi susu", "Mie goreng") menimpa baris papan dan ponsel.
Perbaikan: majukan akhir RENTANG adegan 5 ke ≤ 892 (atau tunda judul/Judul adegan 6 sampai 935), pastikan opasitas konten adegan 5 turun ke 0 sebelum judul 6 masuk; pastikan tidak ada dua judul dalam satu frame. Chip terbang (FS = 832-856, FD = 24) jangan melewati baris yang masih tampil: jadikan baris asli di ponsel meredup ke 0 saat chip lepas, dan tiba di slot papan yang sama dengan jalur lurus.

**M2 (SEDANG) kartu story/bio terlalu kecil dan singkat.** Strip frame ke-4 sampai ke-5 (±29,3 dtk): dua kartu "story" dan "bio" bergambar ±1/6 lebar layar, isinya garis-garis tak terbaca, muncul sebentar lalu tertimpa M1. Payoff "story dan bio" nyaris tak terbaca di HP. Perbaikan: perbesar kartu (≥ 1/3 lebar layar), isi dengan 2-3 baris daftar yang terbaca, tahan ≥ 1,5 dtk sesudah muncul, selaras dengan VO "Atau pasang di story dan bio".

**M3 (SEDANG) ponsel terpotong tepi kiri saat kamera geser (±27,7-31 dtk).** Di strip, "Kopi susu Rp15.000" dan baris lain terpotong dan angkanya terlihat setengah ("Rp15.000" kehilangan nama barang). Penonton HP membaca daftar yang bolong persis di saat baris-baris sedang disalin. Perbaikan: batasi geser kamera di S5 agar kolom nama barang tetap masuk layar (di KF/kamera S5, kurangi pergeseran X atau skala), atau animasi baris dipusatkan pada papan, bukan ponsel yang keluar frame.

**M4 (SEDANG) label dan catatan kecil tak terbaca.** Label "SIMULASI: contoh daftar harga warung kopi", "SIMULASI: contoh papan harga", "Saran praktis, bukan klaim Echigoya", "Harga rekaan, bukan data nyata" ±14-18 px di 1080 lebar, terlalu kecil untuk HP dan di S5 sebagian terpotong tepi kiri. Label SIMULASI wajib dan sudah ada, jadi bagus; naikkan ukuran (≥ 26 px di 1080), singkatkan jadi "SIMULASI" satu chip di atas ponsel dan satu di papan.

**M5 (RINGAN) hook tanpa hasil konkret.** Frame 0.3 hanya pertanyaan. "Toko kain di Edo punya caranya" muncul ±2 dtk. Perbaikan opsional: tampilkan kedua baris sejak frame 0 (atau sedikit lebih awal), agar janji "ada caranya" terbaca ≤1 dtk. Kredit Hokusai sudah tampil di dalam bingkai, bawah gambar, tidak mengganggu hook: tidak ada yang perlu diubah.

**M6 (RINGAN) ruang kosong.** Adegan 1 dan 7 menyisakan ±35-40% layar bawah kosong (frame 0.3, 34, 36.5); adegan 7 awal (±33,5 dtk) hanya wordmark dan bintang. Pertimbangkan menurunkan maskot/CTA sedikit atau memperbesar maskot; jangan menambah elemen di zona 280 px bawah.

**M7 (RINGAN) pojok bawah kotak caption.** Kotak caption berakhir ±y 1630 dari 1920, hampir menyentuh batas zona UI bawah (280 px, y≥1640). Naikkan ±40 px agar aman dari tombol Instagram.

## Hasil cek khusus yang diminta
- Hook frame pertama: terbaca ≤1 dtk, ya (kalimat tanya penuh, 36 px at 540 setara besar). Kurang hasil konkret (M5).
- Kredit Hokusai: tampil (bawah gambar, "Gambar: Katsushika Hokusai, domain publik, Wikimedia Commons"), kecil tapi terbaca, tidak merusak hook. OK.
- SIMULASI di adegan 3-6: ada di 3 (judul + "Pertanyaan rekaan"), 4 (chip + "Harga rekaan"), 5 (dua chip), 6 ("contoh di atas rekaan"). OK, tapi kecil (M4).
- Payoff dikerjakan di layar: ya, lima baris diketik per karakter (kursor terlihat: "Kopi s|", "Goreng|"), baris terbang ke papan. Gerak nyata belum kunilai dari still.
- Kabrakan 29-33 dtk: terbukti, lihat M1 (tidak persis seperti dugaan: yang kabrakan judul adegan 6 + chip terbang, bukan hanya "Gorengan 3 pcs").
- Teks terpotong: ya, M3 (adegan 5). Judul dan caption utuh.
- Zona UI atas 200 px: judul mulai ±y 230, aman. Bawah 280 px: lihat M7.
- Caption bawah: terbaca dan sesuai VO (diketahui dari still).
- Kartu story/bio: ada, kecil (M2). Penutup: wordmark, CTA "Follow atau repost postingan ini biar yang lain tau juga!" ada dan terbaca, maskot jelas. OK.

## Yang belum dinilai
Gerak/ritme aktual, kehalusan pan, sinkron VO dengan teks, frame beku antar sampel, kejelasan baris terbang 0,8 dtk. Tolong cek ulang dengan lembar kontak lebih rapat (0,5 dtk) di 27-35 dtk setelah revisi.

## Berikutnya
Pembuat perbaiki M1-M4 (M5-M7 disarankan), render ulang, kirim bukti baru (lembar rapat 27-35 dtk + frame story/bio) untuk putaran 2.
