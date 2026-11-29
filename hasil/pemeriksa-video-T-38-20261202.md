# Pemeriksa video T-38 (reels autoaja, Buffett lingkaran kompetensi, tayang 2/12/2026), putaran 1

**Verdict: BELUM LOLOS (tertahan bukti, plus 3 perbaikan sedang).** Tidak ada masalah fakta, kredit, label, atau zona aman yang berat. Yang menahan: (1) ritme, transisi, dan mutu gerak belum bisa kunilai (video tidak kuputar); (2) dua adegan terakhir sebelum penutup terlalu sempit waktunya (S5 hasil akhir hanya ±2 dtk penuh, S6 payoff nyaris tanpa tahan); (3) kartu "tren" tanpa kata bisa membuat penonton bingung. Putaran 1 dari maksimal 3.

## Yang diperiksa
- video/src/T38.tsx (dibaca penuh), video/naskah-T-38.json (caption berwaktu), konten/fal/2026-11-28/suara-1795851469089-aa0ae58b644c.mp3.kata.json (waktu kata VO), hasil/naskah-T-38-20261202-v2.md, hasil/satpam-T-38-20261202-putaran2.md, hasil/video-T-38-catatan.md, brand/standar-reels.md, brand/sistem-desain-autoaja.md (palet).
- Frame dilihat: hasil/video-T-38-f75.png dan hasil/video-T-38-f1290.png.
- hasil/video-T-38-20261202.mp4: hanya metadata dari caller (50,8 dtk, 1080x1920, 30 fps, -14,31 LUFS, -2,56 dBTP). Tidak diputar, tidak kuukur ulang.

## Batas pemeriksaan (jujur)
- Tanpa Bash, tidak bisa memutar. Belum dinilai: ritme, transisi pan, sinkron suara-teks sebenarnya, pelafalan, tes mute, mutu gerak.
- Hanya 2 frame yang kulihat. Selebihnya dari kode dan hitung posisi (transformasi kamera translate 540,960 > scale > translate -540,-camY). Hitungan cocok dengan kedua frame (kotak S5 kanan ±931 px, rantai caption bawah 1588 px), jadi kupercaya, tetap perkiraan.
- Waktu kata dari kata.json (suara fal) dipakai untuk cek sinkron secara hitungan.

## Terbukti / lolos
1. **Hook di frame 0: lolos.** f75: 3 baris 68 px, "batasnya" emas, tanpa logo, x 72-920 (di dalam batas 940). Kode: baris hook p=1 sejak f0.
2. **Lingkaran di wajah: lolos.** Tanpa isian (hanya cincin), pusat di wajah (f75: cincin r150 mengelilingi mata-hidung-mulut, wajah utuh). r maksimum 205 menghitung 187-597 px dalam foto 115-646, tidak menyentuh tepi bingkai. Dua catatan kecil di temuan 6.
3. **Foto: lolos.** Skala seragam, tanpa miring, domain publik, hanya di S1, tanpa wordmark satu bingkai, duotone netral.
4. **Kredit foto: ada dan terbaca di f75**, di bawah label Tafsiran, tampil selama S1. Kecil (24 px), lihat temuan 5.
5. **Label Tafsiran untuk UMKM dan SIMULASI: lolos.** Chip Tafsiran dari f0 (f75), di S2 (kalimat chip), S3, S4, S6. SIMULASI: judul S5 emas + chip pada bingkai putus-putus sepanjang stasiun S5 (f1290 terbaca). "Angka rekaan, bukan data nyata" tampil di judul S5 sampai f1277.
6. **Baris "Paling parah rugi semua modal uji = Rp500 ribu": ada** di f1290, kotak koral, terbaca. Hitungan 5 jt x 60% = 3 jt, 500 rb x 60% = 300 rb, bar atas 280 px dari 700 = Rp2 juta sisa (benar).
7. **Teks layar = naskah beku:** semua dari props `layar`, tidak ditulis ulang. Caption = baris -vo.txt. Penutup persis.
8. **Zona aman: lolos di kode dan f1290.** Caption kanan 150 px, bawah 215 px (3 baris puncak ±1543). Kotak S5 kanan ±931 px (batas 940, sisa 9 px, sempit tapi lolos). Isi S2 sampai S6 maksimal x 900 lokal. Stasiun S5 terbawah ±1301 px, jauh di atas caption. Semua judul x 72-940.
9. **Kabel putus-putus: lolos di diam.** Mulai di y 920 lokal (di bawah isi stasiun, x 536-544), tidak melewati teks di f75 dan f1290 (kredit baris 2 hanya sampai x 342). Saat pan opasitas naik ke 0,8, lihat temuan 7.
10. **Teks tidak keluar kotak: lolos di f75 dan f1290.** Dari kode: S2 (kutipan 52 px dibungkus 2 baris tiap potongan), S4 "Hitungan modal tiap barang" 2 baris dalam kotak 104 px, S6 kartu item tinggi minimal, tidak tumpang. S2, S3, S4, S6 belum kulihat gambarnya.
11. **Putusan owner 28/11 dipatuhi:** foto disetujui dan tampil netral, payoff animasi Remotion diterima untuk reels autoaja (dicatat sebagai pengecualian standar-reels poin 2), durasi 50,8 dtk diterima, tidak ada tag akun Buffett di video.
12. **Loudness -14,31 LUFS / -2,56 dBTP dari caller:** dalam target ±-14, tidak kuukur ulang.

## Temuan
| # | Berat | Lokasi | Temuan | Perbaikan konkret |
|---|---|---|---|---|
| 1 | sedang | S5 ujung (f1215-1300) | Dua angka baru muncul hampir bersamaan: hasil Rp300 ribu (f1215, 40,5 dtk) dan kotak "Paling parah Rp500 ribu" (f1227-1239). VO baru mengucap "hilang tiga ratus ribu" di 41,02-42,1 dtk; kotak Rp500 ribu tidak diucapkan sama sekali. Hasil Rp300 ribu tampil 0,5 dtk lebih dulu dari suara. Kotak Rp500 ribu penuh hanya f1239 sampai pan f1300 = 2,0 dtk (2,8 dtk bila fade masuk dan pan keluar ikut dihitung), di bawah aturan naskah "tiap hasil minimal 3 detik". Ini baris penjaga kejujuran angka | Tahan pan S5 ke S6 sampai ±f1320 (kotak penuh ≥3 dtk) sambil mempercepat S6 (lihat 2). Mulai fade Rp300 ribu pas VO "hilang" (f1231). Redupkan blok atas ("Laba inti" dan "Pakai Rp5 juta" + hasil Rp3 juta) ke opasitas ±0,45 saat bar uji kecil mulai tumbuh (f1089), supaya mata pindah ke blok bawah dan tidak membaca 8 baris sekaligus |
| 2 | sedang | S6 (f1320-f1392) | Setelah pan tiba f1320, payoff S6 hanya punya 72 frame (2,4 dtk) untuk centang (t30-46), lingkaran bergeser (t42-76), kartu pindah (t56-84), dan catatan Kalam 58 karakter diketik (t58-102 = selesai f1386). Pan ke penutup mulai f1392, jadi keadaan akhir hanya tertahan ±0,2 dtk. Di f1320 cek sudah setengah berjalan, penonton melewatkan awalnya. Padahal ini payoff janji hook ("batas bergeser") | Majukan semua waktu S6 ±12 frame supaya selesai ±f1370 dan tertahan ≥1 dtk, atau geser pan S6 ke S7 (P[6]) ±12 frame sejalan dengan batas VO "tau juga" (f1379 mulai). Jangan memperlambat S5 dan S6 berbarengan. Lihat f1390 |
| 3 | sedang | S3, S4, S6 (kartu tren) | Kartu "tren" (ikon panah naik, tanpa kata) meluncur, ditarik ke BELUM, lalu "lulus" dan pindah ke lingkaran. "Tren" tidak ada di VO atau layar naskah beku, penonton tidak tahu itu apa (hal di luar lingkaran yang diuji kecil?). Cerita bergantung pada benda yang tidak dijelaskan | Tanpa kalimat baru: label pada kartu pakai kata yang sudah ada di naskah beku, "di luar lingkaran" (layar S5 baris 3), atau chip S2. Kalau mau teks baru, Satpam cek ulang. Alternatif tanpa teks: tarik kartu itu ke garis batas S3 tepat saat VO "kamu paham" supaya jelas "yang di luar" |
| 4 | ringan | f1290 (S5/S6) | Judul S6 "Lulus uji, baru geser batasnya" sudah tampil (f1284) sementara isi layar masih simulasi S5 sampai pan f1300. f1290 adalah frame campuran: bukan "adegan 5 bersih". Sesuai VO (43,0 dtk), jadi dimaklumi | Tidak wajib. Kalau pan ditunda (temuan 1), judul S6 sebaiknya ikut tertahan di V[5]=±1300 supaya tidak ada 0,5 dtk judul salah tempat. Bukti S5 bersih ada di f1250 |
| 5 | ringan | S1 kredit foto | 24 px warna redup #C9CBEF di atas navy, 2 baris. Terbaca di f75 tapi paling kecil di video. Kredit lisensi harus terbaca di HP | Naikkan ke 28 px dan warna putih (kantong teks tetap di bawah label Tafsiran, ada ruang sampai y 1500, caption 1588) |
| 6 | ringan | S1 f142-176 | r=130 (f142-150) menurut hitung melewati tepi lensa kanan kacamata (±133 px dari pusat) selama ±8 frame. Pada f170-176 cincin emas 24 px + bayangan navy 34 px menyentuh dagu (batas dalam 138 px dari pusat, dagu ±138) | Pertahankan r minimum 140 dan emas r 160. Cek f176 |
| 7 | ringan | pan S5-S6 (f1300-1320) | Kabel naik ke opasitas 0,8 saat pan, melintas di x 536-544 tepat di belakang judul S6 ("baru geser") beberapa frame. Pola yang sama di semua pan, hanya S5-S6 yang judulnya sudah tampil di tengah pan | Cek f1310. Kalau terbaca ganggu, naikkan batas atas opasitas kabel ke 0,45 atau sembunyikan kabel di bawah judul |
| 8 | ringan | warna koral #FF7A66 (S5) | Di luar palet brand (sistem-desain-autoaja: emas = aksen tunggal; palet masih PERKIRAAN, koreksi owner menang). Di f1290 bar laba Rp3 juta (semula emas) berubah koral penuh setelah ditutup potongan rugi, sedangkan bar uji kecil emas+koral; "Rp3 juta per bulan" putih, "hilang Rp3 juta" koral. Warna dipakai konsisten untuk "rugi", jadi fungsional, tapi melanggar aksen tunggal | Putusan Sari atau owner: terima koral sebagai warna rugi (catat di brand) atau ganti redup+garis putus emas. Bukan pemblok |
| 9 | ringan | VO penutup | VO fal mengucap "tahu" (48,52 dtk), caption "tau" (naskah beku). Satu kata, sudah dicatat Sutradara | Terima atau buat ulang suara. Kalau suara diganti, ukur ulang durasi (49,24 dtk) |
| 10 | info | Hook | Janji hook abstrak (belum angka konkret) padahal standar-reels poin 1 minta hasil/angka. Sudah diputuskan Sari (sudut nomor 2), Satpam mencatat risiko, bukan blok. Eksekusi visualnya kuat | Dicatat risiko ke owner, tidak kuhitung pemblok |
| 11 | info | S5 kepadatan | Pada hitungan: 42 kata / 14 dtk (±3 kata/dtk), 6 angka. Susunan berurutan sudah memecah beban (angka muncul tiap 1-3,5 dtk) dan kata.json menunjukkan Rp3 juta muncul pas VO "hilang" (33,18 dtk). Apakah terbaca di HP belum bisa kunilai tanpa memutar | Lihat f1010 dan f1250 |

## Skor (1-5; null = belum dinilai)
- cerita: **4** (alur hook > arti > batas > simulasi > geser jelas dan tidak menyuruh Buffett bicara warung; dipotong 1 oleh kartu tren tak jelas)
- hook: **4** (frame 0 kuat dan terbaca; janji abstrak dicatat info 10)
- ritme: **null** (belum diputar; dari hitungan hanya S5 hasil akhir dan S6 sempit)
- transisi: **null** (pan tidak kulihat)
- kebaca HP: **4 sementara** (f75 dan f1290 terbaca jelas; S2, S3, S4, S6 dari hitungan kode)
- payoff: **null** (rencana memenuhi syarat gerak, mutu gerak aktual belum dinilai)
- fakta: **4** (hitungan, sumber, kredit, label benar; tahu/tau satu kata)

## Frame yang kuminta di-render (8, bukan puluhan)
| # | Frame | Detik | Untuk memeriksa |
|---|---|---|---|
| 1 | 115 | 3,8 | Cincin terbesar r=205: tepi bingkai, tidak menutup wajah, hook + kredit |
| 2 | 176 | 5,9 | Cincin emas tebal di "batasnya": dagu/kacamata, kredit masih terbaca |
| 3 | 310 | 10,3 | S2 kutipan penuh: teks dalam kotak, sorot "boundaries", jarak chip |
| 4 | 640 | 21,3 | S4 checklist: teks tidak keluar kotak, kartu ditarik, caption 2 baris |
| 5 | 1010 | 33,7 | S5 akhir "hilang tiga juta": bar koral menutup bar laba, kanan <=940, caption |
| 6 | 1250 | 41,7 | S5 terpadat: caption 3 baris, Rp300 ribu + kotak Rp500 ribu, tumpang dengan caption |
| 7 | 1310 | 43,7 | Pan S5 ke S6: kabel vs judul, transisi |
| 8 | 1390 | 46,3 | S6 akhir: keadaan terakhir payoff (catatan penuh, cincin bergeser), caption |
Tidak diminta: S3 (hanya dari kode, tidak ada risiko tumpang), S7 (cukup dari kode, zoom 1,12 mundur ke 0,9 di dalam zona). Jangan ganti frame di atas dengan f1290, karena f1290 sudah ada dan campuran S5/S6.

## Arahan berikutnya
Putaran 2 setelah: render 8 frame, perbaikan temuan 1-3 (sedang), serta jawaban untuk 8-9. Lalu aku kuminta bukti ritme dari lembar kontak 360 px atau potongan video bila Sari punya alat memutar. Keputusan owner tetap terpisah dari penilaianku.
