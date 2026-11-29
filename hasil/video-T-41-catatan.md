# Catatan Sutradara T-41: reels autoaja "Tulis dulu cara bikin usahamu rugi" (Munger, inversi), tayang Min 6/12/2026

Status: KOMPOSISI SIAP DIDAFTARKAN. Belum dirender, belum diuji, belum ada MP4. Sutradara tanpa Bash; Sari yang daftarkan dan render.

## Berkas
- video/src/T41.tsx (export `VideoT41`), disalin gayanya dari T34.tsx (T34 tidak diubah)
- video/naskah-T-41.json (props: vo, voVolume 1, voDurasi 48.12, layar 8 adegan, caption 10 baris)
- Naskah beku tidak diubah: semua string layar di JSON disalin kata per kata dari hasil/naskah-T-41-20261206-v2.json; caption dari -v2-vo.txt (ejaan naskah "tau juga", "Di simulasi ini", bukan hasil ASR "tahu"/"Disimulasi"). Waktu kalimat dari kata.json (awal-akhir tiap baris VO).

## Daftar di video/src/index.tsx (Sari)
```
import {VideoT41} from './T41';
import naskahT41 from '../naskah-T-41.json';
<Composition id="ReelsT41" component={VideoT41} width={1080} height={1920} fps={30} durationInFrames={1516} defaultProps={naskahT41 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 48.12) * 30 + 72)})} />
```
Pakai padding +72 (1516 frame, 50,5 dtk): S8 dari frame 1334 jadi 182 frame (6,07 dtk, syarat minimal 5 dtk; dengan +45 tetap 5,2 dtk). Render: `npm run render -- ReelsT41 ../hasil/video-T-41-20261206.mp4 --props=naskah-T-41.json --latar` (video >20 dtk).

## Konsep
Satu dunia meja navy ala T34, delapan stasiun vertikal, kabel emas putus-putus, kamera pan antar stasiun tanpa fade. Metafora: halaman buku catatan, tiap cara rugi diketik per karakter di layar atas, dicoret (garis emas), lalu kartu aturan pembalik (hijau, dengan centang) muncul. Payoff: daftar "Aturan usahaku sekarang" terisi di S8, lima cara rugi tercoret kecil di atas tiap aturan.

Batas adegan (frame) dari awal kalimat VO x 30 - 6: S1 0, S2 242, S3 413, S4 634, S5 785, S6 926, S7 1042, S8 1334.
| # | Waktu | Isi | Gerak |
|---|---|---|---|
| 1 | 0-8 dtk | hook 6 kata di frame 0, potret kecil, kredit, judul buku diketik | panah emas dibalik (inversi), garis bawah judul, zoom lambat |
| 2 | 8-13,8 | kartu kutipan Inggris diketik per kata, terjemahan, bingkai saran kantor, sumber | kata muncul tiap 6 frame, sorot "inversion", 4 lapis menyusul |
| 3 | 13,8-21 | cara 1, aturan, nota SIMULASI diketik, sisa Rp80.000 | angka naik dari 0 dan menyala, tahan sekitar 3 dtk |
| 4 | 21-26 | cara 2, laci Rp3.000.000 jadi Rp1.500.000, amplop "gaji" | chip Rp1.500.000 keluar dari laci lalu masuk amplop |
| 5 | 26-31 | cara 3, kolom kas dan gaji | cicilan menurunkan kas ke Rp1.200.000, pindah ke gaji, kas kembali Rp2.000.000 |
| 6 | 31-34,9 | cara 4, kalkulator diketik per tombol (tombol 000 dan 00) | kursor terbang antar tombol, batang omzet menyusut ke Rp900.000 |
| 7 | 34,9-44,5 | cara 5, sepuluh pesanan, tiga telat dicentang di daftar | lalu kamera turun 700 px ke kartu Munger terpisah: garis putus emas, tab emas di kiri, header "Munger, soal gagal dalam hidup:", "sloth and unreliability" diketik per kata, terjemahan disorot "malas" lalu "gak bisa diandalkan" sinkron VO |
| 8 | 44,5-50,5 | daftar Aturan usahaku sekarang | lima baris terisi tiap 18 frame (ketik, centang), ajakan, maskot dan wordmark masuk, kamera mundur |

Syarat Satpam putaran 2 dan caranya:
- Hook layar 6 kata ("Tulis dulu cara bikin usahamu rugi") tampil di frame 0 tanpa animasi masuk, tanpa logo.
- Adegan 8 minimal 5 dtk: lihat padding di atas.
- Kartu Munger di S7 terpisah: header dan kartu hanya muncul setelah aturan kantor memudar dan kamera turun, ada garis pemisah dan label "Munger, soal gagal dalam hidup:".
- Label SIMULASI (chip emas) ada di S3-S7. Bingkai "saran praktis kantor, Munger hanya mendukung idenya" berupa chip emas di kartu S2.
- Tanpa tahun lahir/wafat. Foto tidak dipakai di S8, tidak sebingkai dengan wordmark.
- Hasil simulasi: S3 tahan ±3 dtk, S4 ±3,3 dtk, S5 masing-masing sekitar 1,7 dtk (dua hasil berurutan), S6 ±2 dtk, S7 ±2,7 dtk (karena VO barisnya pendek). Yang di bawah 3 dtk tidak mungkin tanpa menggeser VO; Sari/Satpam boleh putuskan.

## Aset dan lisensi
| Aset | Sumber | Lisensi | Catatan |
|---|---|---|---|
| video/public/t41/munger.jpg (477x663) | Wikimedia Commons "Charlie Munger (cropped).jpg", pembuat "Nick" (Flickr) | CC BY 2.0 | kredit "Foto: Nick, CC BY 2.0, Wikimedia Commons" tampil di S1; diolah duotone/halftone (dicatat di caption); ukuran tampil 440x611, rasio asli, tidak miring |
| maskot masuk/autoaja-aset/mascot_original_V2-removebg-preview.png | milik brand | - | hanya S8 |
| font JetBrains Mono, Kalam (video/public/font/), Jakarta | lokal | OFL | sama dengan T34 |
| suara VO | fal (konten/fal/2026-11-28/suara-1795851432765-d0050cb0e324.mp3, 48,12 dtk) | - | owner dengarkan sebelum tayang |
| Selain itu | dibuat sendiri di Remotion | milik sendiri | tanpa rekaman layar pihak ketiga, tanpa fal video |
Satpam: persetujuan owner atas foto CC BY 2.0 Munger harus dicatat di "Keputusan kamu" task T-41 (atau pakai cadangan tanpa foto).

## Empat frame hero
1. f60: hook 6 kata, potret Munger duotone, kredit, judul buku diketik, panah.
2. f553 (S3, t=140): nota SIMULASI dengan sisa Rp80.000 menyala.
3. f1242 (S7, t=200): kartu Munger terpisah dengan "sloth and unreliability" dan terjemahan.
4. f1454 (S8, t=120): "Aturan usahaku sekarang" terisi lima baris, ajakan, maskot dan wordmark.
Cek tambahan: f1300 (kamera menuju S8), f270 (kartu S2 penuh), f1130 (pergantian ke kartu Munger).

## Belum diuji (jujur)
- Belum dirender atau dibuka di still sama sekali. Tidak ada pengecekan tabrakan teks, wrap dua baris (aturan 40 px, kutipan Inggris S2, kartu S8), dan posisi 140 px kanan / 200 px bawah. Aturan lebar teks saya hitung manual.
- Foto belum dilihat dalam hasil duotone; kontras bisa terlalu terang atau gelap (filter sama dengan T34, sumber berbeda).
- Panah S1 hanya berputar sekali 180 derajat (kode rotasi `flip + balik` tidak dipakai, tetap benar secara makna). Kalau ingin balik lagi saat VO "inversi", ganti ke `180 * (flip + balik)`.
- Transisi kamera S7 ke kartu Munger (turun 700 px, kabel redup saat diam) belum dilihat; frame sekitar 1130-1180 perlu dibuka.
- Hijau #3DDC97 untuk aturan/centang bukan warna brand; dipakai karena naskah menyebut "aturan hijau". Sari boleh minta ganti emas.
- Label grafis "gaji", "kas", "cicilan HP", "Pesanan 2/5/9" ditulis di komponen, bukan dari naskah JSON; naskah beku Satpam tidak memuatnya.
- Waktu adegan memakai awal kalimat VO fal ini. Kalau suara dibuat ulang, B[] di T41.tsx dan caption di JSON harus dihitung ulang.
- Loudness, sinkron suara, pemeriksa video, lembar kontak 360 px: belum.
