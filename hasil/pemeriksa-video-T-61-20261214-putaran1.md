# Pemeriksa video T-61, putaran 1 (reels autoaja, Sam Walton aturan 9, tayang Sen 14/12/2026)

Diperiksa 04/12/2026 oleh Pemeriksa video. Aku bukan Sutradara atau Penulis video ini, dan aku tidak mengubah berkas apa pun selain catatan ini.

## Verdict: LOLOS DENGAN CATATAN (hanya visual)

Semua aspek visual yang bisa kunilai dapat skor 4 atau lebih, dan tidak ada temuan berat. Ada 1 temuan sedang, yaitu judul baru menumpuk dengan isi adegan sebelumnya saat kamera pan ke adegan 7. Perbaikannya murah dan sebaiknya dikerjakan sebelum tayang. Audio belum didengar siapa pun. Karena itu video **belum boleh disebut siap tayang** sampai Sari atau owner mendengarnya (lihat "Belum dinilai").

## Berkas yang diperiksa
- Video: hasil/video-T-61-20261214.mp4 (render ReelsT61 selesai 04/12/2026 12:14 UTC, catatan/render-latar/video-T-61-20261214.json). Aku tidak memutar videonya. Bukti yang kupakai:
  - masuk/video-study/t61-out/sheet.jpg dan f_001 sampai f_042.jpg, satu frame per detik. Yang kubuka: f_004, 005, 006, 009, 011, 013, 016, 018, 020, 022, 024, 027, 029, 030, 032, 034, 035, 036, 037, 039, 042.
  - Catatan soal waktu: posisi kamera di f_005 cocok dengan frame sekitar f130-136, jadi label "frame n = detik n-1" bisa meleset sekitar 0,5 dtk. Nomor frame Remotion di bawah kuambil dari kode, bukan dari nama berkas.
  - study.json: 41,749 dtk, 1080x1920, 30 fps, `cuts: []`.
- Still: hasil/still-T61-f0.png, hasil/still-T61-f235.png.
- Sumber tangkapan layar: video/public/T61/walmart-aturan-9-layar.webp.
- Naskah beku: hasil/naskah-T-61-20261214-v2.md. Juga catatan Sutradara hasil/sutradara-T-61-20261214.md dan komposisi video/src/T61.tsx (kamera, `buatBlok`, `Cap`, `SHOT_KF`).
- Waktu kata VO: konten/fal/2026-12-04/suara-1796375481805-355828f5da6d-olah.mp3.kata.json.
- Satpam: hasil/satpam-T-61-20261214-putaran2.md (LOLOS DENGAN CATATAN).
- Standar: brand/standar-reels.md, brand/sistem-desain-autoaja.md.
- Data loudness (-14,76 LUFS, -4,68 dBTP) dan "cek-hasil wajar" berasal dari laporan Sari. Log render tidak memuat angka loudness, jadi aku tidak mengukurnya sendiri.

## Skor per aspek (1-5)
| Aspek | Skor | Alasan |
|---|---|---|
| Hook | 4 | Pertanyaan utuh 3 baris sudah terbaca di f0 (still-T61-f0), tanpa logo atau intro. "dipotong" disorot emas. Foto Walton duotone berkredit 28 px hanya ada di adegan 1. Ada dua kekurangan. Hook berupa pertanyaan, bukan angka atau hasil konkret, tapi ini sudah disepakati Satpam/Sari. Teks juga mulai pudar di f127 (4,23 dtk), sedangkan VO "kualitas?" baru selesai di 4,48 dtk (temuan 4). |
| Cerita | 4 | Alurnya jelas: aturan asli, alasan dari halaman yang sama, hitungan buku kas, satu pos ditandai beserta alasannya, hasil simulasi, lalu tugas malam ini. Satu metafora (buku kas) dipakai sampai adegan 7. Penutup tidak menambah angka baru. |
| Ritme | 4 | Dinilai dari kode dan frame per detik. Hal baru muncul tiap 0,4-1,5 dtk di adegan 2-7 (stabilo, kutipan per kata, tanda silang, ketik per karakter, gembok, kantong, tombol kalkulator, pena). cek-hasil melaporkan beku wajar. Penutup sekitar 4 dtk hanya berisi gerak kamera mundur dan panel berdenyut, tanpa hal baru (ringan, wajar untuk penutup). Kehalusan gerak sebenarnya belum dinilai. |
| Transisi | 4 | Pindah adegan memakai pan vertikal sepanjang kabel emas. Tidak ada cut (study.json `cuts: []`) dan tidak ada fade antar-adegan, hanya judul yang keluar-masuk. Nilainya turun karena judul overlay tidak ikut kamera, sehingga sesaat menumpuk dengan isi yang masih lewat (temuan 1 sedang, temuan 4 dan 6 ringan). |
| Kebaca HP | 4 | Teks terkecil sekitar 28 px: kredit foto, label sumber, "Angka rekaan". Caption 32 px. Paragraf di tangkapan layar sekitar 31 px. Teks penting ada di x72-940, dan caption berakhir di y1590, di atas zona bawah 330 px. Kontras navy-krem dan putih-navy kuat. Soal jarak mepet yang dicatat Sutradara: di f_029 (sekitar 28 dtk) ujung kantong ada di y≈1457, caption satu baris mulai y≈1519, jadi jaraknya sekitar 60 px dan aman. Saat caption dua baris ("Memang terkecil...", sampai 27,46 dtk), label bawah belum muncul. Yang masih kurang: baris paragraf tangkapan layar terpotong di kanan (temuan 2) dan kantong samar terlihat terlalu dini (temuan 3). |
| Payoff | 4 | Tangkapan layar halaman resmi digeser dari aturan 8 ke aturan 9, judul aturan 9 distabilo, label "Sumber: tangkapan layar corporate.walmart.com" tampil (f_006, f_009, f235). Buku kas dan kalkulator dikerjakan di layar. Tangkapan layar ini gambar diam yang digerakkan, bukan rekaman layar. Ini sudah diterima naskah dan Satpam sebagai pemenuhan standar butir 2, tapi belum sekuat rekaman scroll asli. |
| Fakta | 5 | Teks yang distabilo persis "9. Control your expenses better than your competition". Terjemahan berlabel "Terjemahan sendiri" (adegan 2 dan 3). Ada label "Walton gak bicara soal warung. Ini tafsiran untuk UMKM." Angka 6.000.000 / 2.000.000 / 1.000.000 / 600.000 / 400.000 berjumlah Rp10.000.000, dan persennya 60/20/10/6/4 benar (f_022). Total sampai Rp10.000.000 di f546 (18,2 dtk), cocok dengan VO "sepuluh juta" di 17,72-18,28 dtk. Kalkulator menampilkan "100.000 × 12 = 1.200.000" (f_034). Ada label "Pengeluaran berkurang, bukan janji untung" dan label SIMULASI. Tidak ada saran mengubah harga. Harga saham WMT, footer, dan logo besar tidak terlihat. |
| Penutup / brand | 4 | Wordmark teks "autoaja.agency" dengan "aja" emas, maskot asli dari masuk/autoaja-aset, dan panel ajakan emas berisi kalimat baku "Follow atau repost postingan ini biar yang lain tau juga!" (f_039, f_042). Foto Walton dan tangkapan layar tidak muncul lagi di penutup. Ajakan simpan hanya tampil sekitar 1 dtk (temuan 5). |
| Loudness | 5 (dari data alat) | -14,76 LUFS, dalam ±1 LU dari target -14. -4,68 dBTP, aman di bawah -1. Angka ini dari cek-hasil yang dilaporkan Sari, bukan ukuranku sendiri. |
| Audio (ucapan, jeda, mutu suara) | belum dinilai | Lihat bagian "Belum dinilai". |

## Temuan
1. **Sedang. Judul adegan 7 menumpuk dengan isi adegan 6 saat pan (sekitar f1012-1025, 33,7-34,2 dtk).** Terlihat di sheet.jpg baris 4 kolom 2: "Malam ini: urutkan 5 pengeluaran terbesarmu bulan lalu" tampil di atas kartu "Plastik dan kemasan Rp400.000 Rp300.000" dan layar kalkulator "1.200.000". Penyebabnya, di T61.tsx `buatBlok` blok 6 mulai `a: 1012`, padahal kamera baru mulai pan di f1010 (`[1010, cy(4), 1.05, 0] → [1030, cy(5), 1.0, 1]`) dan judul berupa overlay tetap di y215. **Perbaikan:** mulai blok 6 sekitar f1024-1026, setelah isi stasiun 4 lewat dari y≈380. Cara lain, pasang judul di dalam stasiun supaya ikut kamera. Cek ulang dengan rangkaian frame tiap 3 frame di f1005-1035.
2. **Ringan. Paragraf aturan 9 di tangkapan layar terpotong di tepi kanan (f235, f_009).** Tertulis "...the competitive advanta" dan "...brilliant and still go out c". Baris kedua adalah kalimat "brilliant ... go out of business" yang sengaja tidak dipakai naskah, dan tampil setengah kata. **Perbaikan:** turunkan tinggi jendela supaya hanya judul aturan 9 dan baris paragraf pertama yang tampil, atau redam paragrafnya (putih 55% seperti aturan 8/10). Judul yang distabilo tetap utuh. Tepi atas jendela juga masih menampilkan sisa huruf "everything you do." aturan 8 (titik samar di y≈440 pada f235). Geser `SHOT_KF` cy sekitar 6-10 px ke bawah.
3. **Ringan. Dua kantong plastik samar sudah terlihat sejak adegan 4 (f_016 sampai f_029, sekitar 15-28 dtk).** Bentuknya kotak abu transparan di x530-790, y≈1330-1450, tepat di atas kotak caption, tanpa arti sampai kantong digambar di f835. Penonton bisa mengira ada elemen yang gagal tampil. **Perbaikan:** opacity kantong 0 sampai mulai digambar (f835).
4. **Ringan. Hook mulai pudar sebelum VO selesai.** Blok 0 `b: 134` dengan fade dari f127 (4,23 dtk), dan kamera sudah naik di f126, sedangkan kata "kualitas?" baru berakhir di 4,48 dtk. Di sheet.jpg baris 1 kolom 3, subjudul "Sam Walton dari Walmart" sesaat tertimpa tepi atas bingkai foto yang lewat. **Perbaikan:** tahan judul hook sampai sekitar f136 dan geser awal pan hook ke sekitar f132. Cara lain, biarkan judul ikut naik bersama kamera.
5. **Ringan. Ajakan simpan hanya tampil sekitar 1 dtk.** Ikon dan label "Simpan video ini buat nanti" muncul di f1090 (36,3 dtk), lalu kamera pindah ke penutup di f1100-1122. **Perbaikan:** munculkan di sekitar f1070, atau bawa ikon simpan kecil ke penutup di bawah panel ajakan.
6. **Ringan. Kabel emas melintas di belakang judul saat pan (f_016, sekitar 15 dtk, "pengeluaran bulan lalu").** Kabel menembus teks judul dengan opacity tinggi. Ini hanya sesaat dan teks tetap terbaca. **Perbaikan:** kecilkan opacity kabel di area y<400, atau tunda judul blok 3 beberapa frame.
7. **Ringan, informasi saja. Ikon dekorasi penutup melewati batas kanan 940 px** di zoom 1,12 (f_039, kotak kalkulator dan ceklis di x≈979). Ini bukan teks, dan di akhir video (f_042, zoom 0,92) posisinya sudah masuk (x≈921). Boleh dibiarkan.

## Dua keputusan Sutradara yang menyimpang dari naskah
- **"Efisien artinya gak boros" muncul saat VO "alias gak boros" (f352, VO 11,76 dtk), bukan "masuk terakhir": wajar.** Label ini menjelaskan istilah, jadi lebih kuat bila sinkron dengan VO. Unsur terakhir adegan tetap garis naik (f413-445), dan makna adegan tidak berubah (f_013).
- **"Plastik dan kemasan Rp400.000" tampil sebagai baris buku kas yang distabilo, bukan label terpisah: wajar dan lebih baik.** Teksnya sama persis, metafora buku kas tetap satu, dan urutan gembok dulu baru stabilo membuat alasannya terlihat sebelum pilihannya (f_024, f_027).
- Keputusan lain juga wajar: stabilo baris ke-3 di adegan 7 dan kotak caption yang tidak mengulang hook/ajakan.

## Cek per butir permintaan
1. Hook utuh sejak f0: ya. Foto duotone berkredit hanya di adegan 1: ya.
2. Hanya blok aturan 8-10, tanpa WMT, tanpa logo footer, ada label sumber, aturan 9 disorot dan terbaca, terjemahan berlabel: ya. Catatan ada di temuan 2.
3. Buku kas diketik per karakter (f_018 "Gaji 1 penjaga Rp2.000." dan "Se"), total sinkron dengan VO, persen benar, gembok di gaji dan belanja, plastik distabilo, label SIMULASI, kalkulator, "bukan janji untung", tanpa saran harga: semua ya.
4. Ritme 1-2,5 dtk dan tanpa beku >1 dtk: ya, menurut kode, frame, dan laporan cek-hasil. Pan vertikal sepanjang kabel: ya. Tanpa cut: ya. Tanpa fade antar-adegan: ya. Gerak sebenarnya belum dinilai.
5. Keterbacaan: ya, dengan temuan 1-3. Jarak y1470/y1478 yang dikhawatirkan Sutradara tidak terjadi di render karena kantong muncul saat caption satu baris.
6. Dua penyimpangan: wajar (lihat di atas).
7. Penutup: ya. Ajakan simpan terlalu singkat (temuan 5).
8. Loudness: lolos menurut data alat.

## Belum dinilai (bukan berarti lolos)
- **Seluruh audio:** pelafalan "tahu" di VO (kata.json 39,32 dtk), padahal naskah dan layar memakai "tau". Juga jeda setelah "Sam Walton:" (transkrip menulis "Walton,", 5,98-6,34 dtk), intonasi tanya "Ukurannya pas atau kebesaran" (transkrip berakhir titik), kejernihan suara Kore, artefak TTS, dan ada tidaknya musik atau efek. Skor cek-suara 0,99 hanya kemiripan teks, bukan mutu dengar.
- **Gerak antar frame:** kehalusan pan dan easing, kecepatan ketik, kedip kursor, getar atau flicker, dan lama persis tumpukan di temuan 1 dan 4. Ini perlu rangkaian frame tiap 3 frame atau ditonton langsung.
- **Sinkron caption-VO di pemutaran nyata.** Dari kode, caption muncul di `mulai` kalimat. Dari frame 1 dtk terlihat cocok, tapi selisih di bawah 0,5 dtk belum bisa kunilai.
- **Loudness tidak kuukur sendiri.** Angkanya dari laporan cek-hasil Sari.
- Caption posting dan tag @walmart: di luar cakupan, dicek Satpam terpisah.

## Langkah berikut untuk pembuat (Sutradara/Sari)
1. Perbaiki temuan 1. Temuan 2-5 boleh dikerjakan sekalian karena semuanya angka di T61.tsx.
2. Render ulang, lalu buat rangkaian frame tiap 3 frame di f120-150 dan f1000-1035.
3. Sari atau owner mendengarkan audio penuh (khususnya "tahu", jeda "Walton", intonasi tanya) dan mencatat hasilnya di task.
4. Kirim ke Pemeriksa video putaran 2 bila temuan 1 diubah. Kalau hanya audio yang didengar dan tidak ada perubahan visual, putaran 2 cukup mencatat hasil dengar.
