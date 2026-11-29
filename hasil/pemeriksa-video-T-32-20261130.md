# Pemeriksa video T-32 (reels autoaja, penghormatan Martha Tilaar, tayang 30/11/2026), putaran 1

**Verdict: BELUM LOLOS (tertahan bukti, bukan cacat berat).** Tidak ada masalah fakta dan tidak ada masalah nada. Pesan autoaja, label "Bukan ucapan beliau", kredit foto, foto hanya di adegan 1, dan zona aman benar di kode dan di dua frame. Yang menahan: ritme dan transisi belum bisa kunilai (video tidak kuputar), audio belum kudengar, dan 3 temuan ringan butuh frame render untuk ditutup. Aspek yang belum dinilai bukan skor 4, jadi belum bisa lolos. Ini putaran 1 dari maksimal 3.

## Yang diperiksa
- video/src/T32.tsx (dibaca penuh), video/naskah-T-32.json (caption berwaktu), hasil/naskah-T-32-20261130.md, hasil/video-T-32-catatan.md, hasil/satpam-T-32-20261130-putaran1.md, brand/standar-reels.md.
- Frame dilihat: hasil/video-T-32-f45.png dan hasil/video-T-32-f1380.png.
- hasil/video-T-32-20261130.mp4: hanya ada dan metadata dari caller (51,1 dtk, 1080x1920, 30 fps, -14,23 LUFS / -2,58 dBTP). Tidak diputar, tidak kuukur ulang.
- Catatan: tidak ada berkas Satpam putaran 2 di hasil/. Satpam putaran 1 minta satu perbaikan (baris 3 buku). Di naskah-T-32.json baris itu sudah "Gandeng mitra untuk membangun merek", jadi perbaikannya masuk. Persetujuan Satpam final belum kulihat tertulis.

## Batas pemeriksaan (jujur)
- Tidak ada Bash dan tidak bisa memutar video. Ritme, transisi pan, sinkron suara-teks, pelafalan, tes mute: belum dinilai.
- Hanya dua frame yang kulihat (f45 dan f1380). Semua yang lain dinilai dari kode dan hitung posisi, bukan dari gambar.
- Hitung posisi memakai transformasi kamera (translate 540,960; scale zoom; translate -x,-400). Cocok dengan f45 dan f1380, jadi hitungannya kupercaya, tapi tetap perkiraan.

## Yang terbukti
1. **Hook: lolos.** f45 menunjukkan "Salonnya cuma 4x6 meter, di garasi." besar di atas (x 72, y 165), tanpa logo. Kode: baris hook p=1 sejak f0. Wordmark hanya di adegan 8. Foto dan denah ikut masuk dalam 10 frame.
2. **Foto: lolos, tanpa distorsi.** Kode objectFit cover, skala seragam, tanpa rotasi. f45: wajah utuh, bingkai kertas, duotone emas-navy yang tenang, tidak sebingkai dengan wordmark. Foto hanya di S1 (adegan lain tidak memuat Img foto). Resolusi kecil tapi tampil sebagai panel, bukan layar penuh.
3. **Kredit foto: lolos.** "Foto: Kemenristekdikti/BRIN, 2017, Wikimedia Commons" tampil di bawah panel dari f22 sampai pan keluar (±f324), terbaca di f45. Ukuran 26 px, kecil tapi terbaca.
4. **Pesan autoaja: lolos.** Label "Pesan autoaja" tampil di f1262, sebelum VO "Pesan" (f1268) dan sebelum tulisan tangan (f1306). Tanpa tanda kutip, tanpa nama atau foto beliau, tanpa elemen riang (hanya fade, tanpa denyut). Di f1380 halaman terbaca penuh. Satpam putaran 1 (label bersamaan dengan kalimat) terpenuhi.
5. **Label "Pelajaran dari kisahnya / Bukan ucapan beliau": lolos.** Tampil bersama buku di S6 (mulai f1069), tiga baris dari layar baku, tiap baris menyorot titik tahun yang benar (1970 | 1972-1977 | 1977).
6. **Zona aman: lolos di kode.** Caption: kanan 150 px, bawah 215 px. Judul dan kotak ajakan: x 72 sampai 940 (kanan tepat 140 px). Elemen S1 sampai S8 selesai di x kurang dari 940 saat diam. Elemen timeline terbawah (label tahun) sekitar y 1457 di zoom 1,04, di atas kotak caption 3 baris (atas ±1543).
7. **Kabel putus-putus: lolos di kode.** Hanya di antara stasiun 1-2, 5-6, 6-7, 7-8 dan mulai x +420 dari pusat stasiun, jadi tidak lewat di bawah teks. Opasitas 0,08 saat kamera diam. f45 dan f1380 menunjukkan garis redup di tepi, tidak menembus teks.
8. **Teks tidak keluar kotak: lolos di f45 dan f1380.** Baris buku Kalam 38 px (±600 px dari kotak 700 px) dan kutipan 60 px dua baris muat di kode. Kartu tanggal dan angka 89 muat. Lainnya belum dilihat (lihat daftar frame).
9. **Fakta dan sumber: lolos.** Teks layar sama dengan naskah beku (diambil dari props, bukan ditulis ulang). Tahun, usia, tanggal sesuai naskah. Ilustrasi (denah, kursi, cermin, pabrik, botol) berlabel "Ilustrasi, bukan fakta". Tidak ada penyebab wafat, harga, atau klaim sumber lemah.
10. **Pengecualian payoff animasi Remotion: diterima** sesuai putusan owner 28/11 untuk reels autoaja. Denah digambar, garis waktu terisi, zoom out ke pabrik, dan tulisan tangan memenuhi syarat "dikerjakan di layar". Buktinya buatan sendiri, jadi dicatat sebagai pengecualian tertulis.
11. **Durasi 51,1 dtk: diterima sebagai pengecualian**, mengikuti T-34 (49 dtk). Catatan: putusan owner baru tertulis untuk T-34, dan T-32 lebih panjang 2 dtk. Sari catat di task bahwa 51 dtk juga diterima.
12. **Tag akun:** task mencatat @martha_tilaar dan @sariayu_mt ditag di caption. Caption di hasil/naskah-T-32-20261130.md belum memuat tag itu. Bukan masalah video, tapi harus masuk caption sebelum jadwal.

## Temuan (semua ringan, perlu bukti frame atau perbaikan kecil)
| # | Berat | Lokasi | Temuan | Perbaikan konkret |
|---|---|---|---|---|
| 1 | ringan | S4, kode T32.tsx baris 240 dan 248 | Botol dengan tulisan "Sariayu" muncul t 100-118 dan memudar t 148-172, sedangkan tag "Ilustrasi, bukan fakta" baru tampil t 150-170 (f778-798). Botol (f728-776) tampil tanpa tag. Gambar botol generik, tapi memuat nama merek asli | Majukan tag S4 ke t 100 agar muncul bersama botol |
| 2 | ringan | S7 sampai S8, f1362-1387 | "Layar tenang ±0,5 dtk" lebih sedikit dari yang dicatat. Teks selesai f1362, pena masih meluncur keluar f1366-1386, kamera mulai bergerak f1374, label "Pesan autoaja" mulai memudar f1374. Diam sungguhan hanya ±0,4 dtk, lalu pan dan fade berjalan di sisa hening suara (0,82 dtk). Wordmark S8 mulai masuk f1383 di posisi yang sama dengan label yang sedang memudar (±3 frame) | Tahan pena, label, dan kamera sampai ±f1380, atau mulai pan hanya setelah f1380 dan masuk wordmark ≥ f1390. Perlu dilihat di frame 1362-1390 |
| 3 | ringan | S7 f1380 dan seterusnya | Setelah menulis, pena tidak hilang tapi tersisa pada opasitas 0,2 (Pena: opacity x (1 - out x 0,8)). f1380 menunjukkan bayangan pena di kanan bawah halaman, di momen yang seharusnya paling tenang. Hal sama di S6 (di luar layar, jadi tidak terlihat) | Jadikan opasitas 1 - out penuh sehingga pena benar-benar hilang |
| 4 | ringan | S1, baris overlay | Hitungan posisi: blok overlay S1 berakhir y 522, tepat di tempat baris "Sumber: Martha Tilaar Group, detikFinance" mulai (y 522, tampil f200). Tidak ada celah antara "Martha Tilaar Group" (36 px) dan sumber (26 px). Belum kulihat di gambar | Cek f230. Kalau terlalu rapat, turunkan sumber S1 ke y 540 (foto mulai 578) |
| 5 | ringan | S1, hampir tidak ada gerak f90-f125 | Setelah "Garasi" (t 90) hingga nama (f125) ±1,2 dtk hanya zoom foto 1,30-1,38 yang lambat, plus grid dan kabel. Mendekati batas 1 dtk tanpa hal baru | Dilihat saat memutar. Kalau terasa mati, majukan nama beberapa frame. Jangan tambah efek meriah |
| 6 | ringan | S1, crop wajah f300-f342 | Di f45 rambut paling atas kira-kira 7 px dari tepi atas crop. Dengan zoom naik ke 1,38 (poros 15%), puncak rambut diperkirakan ±3 px dari tepi. Risiko tersentuh atau terpotong | Cek f300. Kalau terpotong, turunkan poros ke 20% atau berhenti di zoom 1,34 |
| 7 | info | S5 | Angka 89 setinggi 240 px berwarna emas cerah berdampingan dengan kartu tanggal. Pantas (latar redup, fade pelan, tanpa foto, tanpa musik), tapi terlihat paling "statistik" di video ini. Kuputuskan bukan masalah, kecuali di render terasa terlalu menonjol | Cek f1000. Bila terasa mencolok, turunkan opasitas angka ke ±0,85 |
| 8 | info | S1/S2, f1380 | f1380 bukan frame bersih: label "Pesan autoaja" sudah ±25% memudar, kamera sudah mulai bergerak (halaman bergeser ke x 28). f1355 adalah keadaan bersih yang disebut di catatan, tapi belum ada gambarnya | Render f1355 untuk bukti keadaan bersih |

## Skor (1-5)
| Aspek | Skor | Alasan |
|---|---|---|
| Cerita | 4 | Satu tokoh, satu garis waktu, satu pesan. Hook (4x6, garasi) dibayar adegan 4 lewat zoom out denah ke pabrik. Pelajaran diberi label bukan ucapan beliau. Urutan sama dengan naskah beku |
| Hook | 4 | Kalimat hook 6 kata dari f0, tanpa logo, hasil/angka konkret (4x6 meter), foto dan denah masuk ≤10 frame (f45 membuktikan) |
| Ritme | belum dinilai | Video tidak kuputar. Dari kode: ada hal baru tiap 1-2,5 dtk di S1 dan S4, S5 punya ±1,9 dtk diam (f1006-1063), S6 menulis 3 baris dengan pena. Belum terbukti terasa |
| Transisi | belum dinilai | Pan 24 frame antar stasiun dan pan S7 ke S8 hanya dibaca dari kode. Tidak ada frame transisi yang kulihat (f1380 hanya satu titik) |
| Kebaca HP | 4 (sementara, baru 2 frame) | f45 dan f1380 bersih, teks besar, zona aman terjaga. Kredit 26 px kecil tapi terbaca. Sisa frame belum dirender |
| Payoff | 4 | Denah digambar, garis waktu terisi, zoom out ke pabrik, tulisan tangan. Buatan sendiri, dikecualikan putusan owner 28/11. Nada hormat terjaga |
| Fakta | 4 | Teks cocok naskah beku, tahun dan usia benar, ilustrasi berlabel, sumber dan kredit tampil, Satpam putaran 1 sudah masuk. Catatan: temuan 1 (botol berlabel merek tanpa tag sebentar) |

Tidak ada masalah berat. Belum lolos hanya karena ritme dan transisi belum dinilai dan audio belum didengar.

## Daftar frame yang kuminta Sari render (dari folder video)
Perintah pola T-34: `npm run still -- ReelsT32 <frame> ../hasil/<nama>.png --props=naskah-T-32.json`. Kembalikan ke aku.

Bukti isi dan keterbacaan:
- f130 (S1, foto dan denah penuh, nama belum muncul)
- f230 (S1: blok nama, pendiri, sumber, cek temuan 4)
- f300 dan f340 (crop wajah, temuan 6, dan kredit foto masih ada)
- f400 (S2: ikon, rute AS ke Menteng, tag, baris "Modal seadanya")
- f560 (S3: salon kedua Martha Griya, label, tag)
- f740 dan f780 (S4: botol tanpa tag, temuan 1, dan tumpukan 4 baris judul tanpa menabrak sumber)
- f838 (S4: denah kecil di samping pabrik, titik 1981)
- f1000 (S5: kartu tanggal dan angka 89)
- f1100 dan f1245 (S6: label "Bukan ucapan beliau", baris buku, pena tidak menutup teks)
- f1330 dan f1355 (S7: keadaan bersih, label dan kutipan lengkap)
- f1480 dan f1520 (S8: ajakan persis, maskot tidak menabrak kotak, bawah di atas zona aman)

Bukti transisi dan jeda (tiap 3 frame di sekitar):
- 324-348, 461-485, 610-634, 858-882, 1045-1069
- 1362, 1368, 1374, 1380, 1386, 1392, 1398 (jeda hening S7 ke S8, temuan 2 dan 3)

Bila tidak ingin 40 gambar: cukup lembar kontak 360 px dari mp4 tiap 0,5 dtk (102 frame), ditambah f230, f300, f740, f780, f1355 sebagai pelengkap.

## Yang harus dilakukan supaya LOLOS (Sari yang bisa Bash dan memutar)
1. Render daftar frame di atas, kembalikan ke aku. Aku periksa kabel tidak menembus teks, teks tidak keluar kotak, tumpukan S1 dan S4, crop wajah, kredit foto, dan tenang atau tidaknya f1362-1390.
2. Putar mp4 satu kali penuh dengan suara. Nilai ritme (terutama S1 f90-125 dan S5 f1006-1063 apakah terasa mati) dan transisi pan. Tes mute: pesan dan label tetap terbaca tanpa suara.
3. Dengarkan VO: "Tilaar", "Sariayu", "autoaja" dan "tau/tahu" harus jelas, tidak terpotong, caption berwaktu sinkron. Satu kata salah lafal di video penghormatan lebih berat daripada di tips biasa. Ukur ulang loudness hanya kalau audio berubah.
4. Terapkan perbaikan ringan 1, 2, 3 (dan 4, 6 bila frame membuktikan). Setelah itu render ulang hanya frame terkait. Naskah beku tidak berubah.
5. Catat di task: foto beliau disetujui (28/11), payoff animasi Remotion diterima, durasi 51 dtk diterima, tag @martha_tilaar dan @sariayu_mt masuk caption (belum ada di naskah.md). Satpam putaran 2 untuk baris 3 buku belum ada berkasnya.

Lolos bila 1-3 bersih, ritme dan transisi terlihat 4 ke atas, dan tidak ada masalah berat baru. Perbaikan 1 sampai 3 ringan, jadi diperkirakan satu putaran lagi cukup. Aku tidak menaikkan skor sendiri.
