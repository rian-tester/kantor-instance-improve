# Catatan Sutradara video T-34 (reels autoaja, tayang 4/12/2026)

Status: KOMPOSISI + PROPS SUDAH DITULIS. BELUM DIRENDER, BELUM DILIHAT SATU FRAME PUN (Sutradara tanpa Bash). Jangan sebut siap tayang.

## Berkas
- video/src/T34.tsx (export `VideoT34`)
- video/naskah-T-34.json (props: vo, voVolume 1, voDurasi 47.57, layar, caption)
- Disarankan di index.tsx: id `ReelsT34`, 1080x1920, 30 fps, `calculateMetadata`: durasi = ceil(voDurasi*30 + 45) = 1473 frame (pola sama dengan ReelsT28; ekor 1,5 dtk setelah VO).

## Konsep
Satu dunia "meja kerja" navy, tujuh stasiun vertikal disambung kabel emas putus-putus. Kamera pan antar stasiun (tanpa fade), zoom pelan di tiap stasiun, mundur di penutup. Metafora: jatah kecil 10% dari tiap penjualan yang dicatat tiap hari.

Batas adegan (frame): 0, 171, 336, 597, 822, 992, 1329 (= mulai kalimat VO x 30 - 6). Waktu kalimat dari kata.json; baris VO 3 dan 4 di kata.json (Itu bagi hasil / Tiap ada penjualan...) digabung jadi satu caption sesuai -vo.txt (9 baris).

| # | Frame | Isi gerak |
|---|---|---|
| 1 | 0-171 | Hook penuh di frame 0 tanpa logo. Potret CT di bingkai kertas (duotone navy-emas + halftone, zoom pelan 1,0 ke 1,06, tanpa miring/distorsi). Chip "Rp25" naik jadi "Rp2,5" menyala (f40-56). Kredit foto 36 px di bawah bingkai |
| 2 | 171-336 | Kartu kutipan krem diketik per kata (8 kata, tiap 11 frame, kursor emas), "Rp2,5." disorot spidol emas f104-122. Label sumber detikFinance |
| 3 | 336-597 | Uang Rp25 terbelah (f40-64), potongan terbang ke slot "Rp2,5 jatah CT" (f78-112), ketikan "Rp2,5 dari Rp25 = 10%" lalu "10%" besar muncul f171 (tahan sampai akhir adegan, 3 dtk), chip "Hitungan sendiri" |
| 4 | 597-822 | Kalkulator diketik per tombol dengan cincin ketuk. 100 x 25 = 2.500 (hasil f64, baris layar "100 lembar x Rp25 = Rp2.500" tetap tampil sampai akhir), lalu 2.500 x 10% = 250 (hasil f130, tahan 95 frame = 3,2 dtk). Chip SIMULASI + catatan "bukan harga sekarang" |
| 5 | 822-992 | Garis pemisah emas, chip "SIMULASI buku catatan", buku krem terisi 3 baris (tulisan tangan Kalam, mulai f8, f30, f52). Baris ke-3 selesai f70, tahan 100 frame = 3,3 dtk. Kalimat cerita + "Counter = ..." + label sumber ada di atas garis (overlay judul), terpisah dari blok SIMULASI |
| 6 | 992-1329 | Tiga kartu (mesin, lapak, jam kosong) disapu satu-satu mengikuti VO, Mesin dikunci f128. Empat langkah dicentang berurutan f150, 185, 232, 282 |
| 7 | 1329-end | Kamera mundur (zoom 1,12 ke 0,9), maskot, empat petak motif (kalkulator, Rp2,5, 10%, centang), wordmark dengan "aja" emas, panel emas "Follow atau repost ...". Tanpa foto CT |

Kepatuhan syarat Satpam: hook di f0 tanpa logo (ya, teks ada sejak frame 0; foto juga); hasil kalkulator dan buku tahan >=3 dtk (ya, dihitung di atas); kutipan diketik per kata (ya); kalimat layar dan caption diambil dari props (isi sama dengan naskah-T-34-20261204-v2.json untuk layar dan -vo.txt untuk caption; kata `tau` di caption dipertahankan, bukan `tahu` dari transkrip); foto hanya S1; label SIMULASI di S4 dan S5; penutup persis; tanpa fal video; hanya useCurrentFrame/interpolate/spring.

Kata yang di dalam kode (bukan dari props): pecahan kata kutipan S2 (`KATA`: Dulu, fotokopi, Rp 25., Jadi, saya, cas, dia, Rp2,5., sama dengan kutipan beku), tombol kalkulator dan angka tampilan (100 x 25, 2.500, 10%, 250), serta isi petak penutup. Tidak ada kalimat baru.

## Frame hero yang disarankan
1. f60 (hook + Rp2,5 menyala + potret)
2. f720 (kalkulator hasil 250, baris layar "100 lembar x Rp25 = Rp2.500" dan "Bagian 10% = Rp250" sudah tampil)
3. f930 (buku catatan tiga baris, garis pemisah, label SIMULASI)
Cadangan: f1400 (penutup) atau f560 (10% besar).

## Aset dan lisensi
- Foto CT: video/public/t34/ct-wantimpres-2026.jpg, 570x743, PD-IDGov (Wantimpres RI, 2/10/2026, Wikimedia Commons). Kredit tampil. Persetujuan owner untuk potret masih syarat Satpam, cek di task. Hanya gaya warna (duotone/halftone), tanpa distorsi/miring/candaan.
- Maskot: masuk/autoaja-aset/mascot_original_V2-removebg-preview.png (milik brand, diimpor seperti T28).
- Font: Jakarta, JetBrains Mono 700, Kalam 700 (OFL, lokal, video/public/font/).
- VO: ElevenLabs Rachel lewat fal, konten/fal/2026-11-28/suara-1795836355208-048342ed506b.mp3, 47,57 dtk. Tanpa musik/SFX. Tanpa aset late30.

## Temuan dan masalah yang saya ketahui
1. Di Buku (stasiun 5), pena posisinya salah: ada offset ganda. Perbaikan dua baris di T34.tsx: `const py = 192 + Math.max(0, aktif) * 130;` dan pada elemen pena `left: px - 30 + penOut * 500, top: py - 36 + penOut * 100`. Tanpa perbaikan pena melayang ±100 px di kanan-bawah teks, tidak merusak teks.
2. Transkrip menulis "Site" (bukan "CT") di baris VO 2 dan "tahu" di baris 9. Caption layar memakai teks naskah beku ("CT", "tau"). Itu suara, jadi dengarkan dulu: apakah Rachel mengucap "CT" atau "Site/Si Ti"? Kalau terdengar "Site", sebut ke Sari (naskah tidak diubah oleh saya).
3. Naskah menyebut "empat langkah"; di layar jadi satu kartu pilih (Cari satu yang nganggur) lalu empat baris centang (Tawarkan, Bagi hasil, Catat, Tulis kesepakatan).

## Belum diuji (semua)
- Kompilasi TypeScript, render, still, kontak lembar. Belum ada satu frame pun dilihat.
- Duotone via CSS blend (multiply emas lalu lighten navy, dengan isolation) dan halftone: hasil warna belum terlihat, kalau terlalu gelap/oranye ubah opacity atau urutan lapis.
- Teks hook 72 px tiga baris dan baris nama 40 px: cek tidak menabrak bingkai foto (bingkai mulai sekitar y 560).
- S5 judul empat baris: cek tidak menyentuh garis pemisah (y sekitar 560).
- Kamera: transisi 18 frame antar stasiun, zoom stasiun 7 mundur, tepi stasiun tetangga tidak bocor ke layar.
- Teks tidak masuk 200 px bawah / 140 px kanan: dirancang (konten lokal x 100-900, selesai sebelum y sekitar 1480), caption VO bawah 215 px, belum diukur.
- Frame beku dan perubahan tiap 1-2,5 dtk: dirancang, belum dicek dengan cek-hasil.
- Loudness: belum diukur (target -16 LUFS bila mengikuti skill, benchmark T-19 menyebut ±-14). voVolume 1.
- Pemeriksa video terpisah, tes mute, dan persetujuan owner belum.
