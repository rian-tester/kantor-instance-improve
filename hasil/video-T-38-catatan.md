# Catatan Sutradara video T-38: Buffett, lingkaran kompetensi (autoaja, tayang Rab 2/12/2026)

Status: KOMPOSISI ditulis, BELUM dirender, BELUM diuji. Sutradara tidak punya Bash. Tidak ada klaim video selesai.

## File
- video/src/T38.tsx (export `VideoT38`)
- video/naskah-T-38.json (props: vo, voVolume, voDurasi 49.24, layar, caption)
- Naskah beku: hasil/naskah-T-38-20261202-v2.{md,json} dan -vo.txt. Teks layar di props sama persis dengan v2.json; caption sama dengan baris -vo.txt.

## Daftar di video/src/index.tsx (oleh Sari)
```
import {VideoT38} from './T38';
import naskahT38 from '../naskah-T-38.json';
<Composition id="ReelsT38" component={VideoT38} width={1080} height={1920} fps={30} durationInFrames={1523} defaultProps={naskahT38 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 49.24) * 30 + 45)})} />
```
Render: `npm run render -- ReelsT38 ../hasil/video-T-38.mp4 --props=naskah-T-38.json --latar` (video >20 dtk). Durasi 49,24 dtk VO + 45 frame = 1523 frame (50,7 dtk). Perhatian: batas Satpam "maks 45 detik" sudah terlampaui oleh VO fal sendiri (49,24 dtk), ini perlu diputuskan Sari (lihat Hal belum diuji).

## Konsep
Satu dunia meja navy (pola T-34): tujuh stasiun vertikal, kabel emas putus-putus, kamera pan antar stasiun tanpa fade. Metafora tunggal: LINGKARAN dengan GARIS BATAS yang bisa bergeser lewat uji kecil.
| # | Frame | Isi gerak |
|---|---|---|
| 1 | 0-190 | Potret duotone/halftone di bingkai kertas (520x693, tanpa miring). Lingkaran digambar di wajah, membesar/mengecil ("gak harus besar"), garis menebal dan jadi emas saat "batasnya" (~frame 157-176). Hook di frame 0 tanpa logo. Label "Tafsiran untuk UMKM, surat ini tentang saham" dan kredit foto tampil terus. |
| 2 | 197-345 | Kartu kutipan: dua potongan K2 diketik per kata (potongan 1 dan 2 terpisah di titik koma), "boundaries" disorot emas, terjemahan lalu chip "Surat ini tentang saham. Ini tafsiran untuk UMKM." |
| 3 | 346-488 | Dua lingkaran (besar/kecil) digambar, titik putih mengitari garis batas, tiga label masuk satu per satu, kartu tren (ikon panah naik, tanpa kata) meluncur dan terpental di garis batas. |
| 4 | 489-692 | Checklist: PAHAM tercentang satu per satu (isi dari layar adegan 3), BELUM berupa slot kosong + coretan, kartu tren ditarik ke slot BELUM dengan kursor. Chip "Paham = bisa dijelaskan tanpa catatan". |
| 5 | 693-1283 | Bingkai SIMULASI. Bar laba Rp3 juta naik. Bar taruhan Rp5 juta naik (700 px), potongan 60% (koral) meluncur ke atas menutup tepat bar laba, lalu "Kalau rugi 60% = hilang Rp3 juta". Garis pemisah, bar uji kecil Rp500 ribu (70 px, kecil dibanding garis putus-putus laba), 60% koral, "hilang Rp300 ribu", kotak "Paling parah rugi semua modal uji = Rp500 ribu" dengan bar penuh koral. |
| 6 | 1284-1391 | Garis batas lingkaran bergeser keluar, kartu tren dapat centang (uji kecil lulus) lalu pindah masuk, catatan hasil uji diketik (Kalam). |
| 7 | 1373-akhir | Kamera mundur, maskot + wordmark + ajakan persis naskah. Tanpa foto Buffett. |
Waktu adegan dari kata.json: awal adegan (frame) = mulai kalimat * 30 - 6. Pan kamera (P) sengaja bergeser keluar dari V pada adegan 4->5, 5->6, 6->7 supaya hasil simulasi tertahan lebih lama.
Waktu elemen adegan 5 (detik mutlak): laba Rp3 juta 25,3-28,7; taruhan Rp5 juta 29,3-30,5; rugi 60% menutup laba 31,5-33,2; hasil Rp3 juta muncul ~33,2 (tahan sampai ~43,3 = 10 dtk); uji kecil 35,0-38,6; rugi 60% 39,3-40,5; hasil Rp300 ribu ~40,5 (tahan ~3,0 dtk sampai pan); "Paling parah" ~40,9 (tahan ~2,9 dtk). Dua yang terakhir sedikit di bawah 3 dtk penuh, sudah dimaksimalkan tanpa menggeser VO.

## Peta kamera
Stasiun y dunia = i*1500+400. Tiba (frame): 0, 205, 354, 510, 701, 1320, 1412. Keluar (mulai pan): 185, 334, 490, 681, 1300, 1392. Zoom 1.0 ke 1.03-1.05 per stasiun, adegan 7 mundur 1.12 ke 0.9.

## Perubahan visual per 1-2,5 dtk
S1: hook, lingkaran digambar (1,3-2,7 dtk), membesar-mengecil, menebal. S2: kata diketik tiap 0,2 dtk, sorot, terjemahan, chip. S3: lingkaran, titik mengitari, label tiap 0,6 dtk, kartu. S4: PAHAM tiap 0,6 dtk, slot, kartu ditarik, coretan. S5: lihat di atas, ada jeda terpanjang sekitar 1 dtk (frame 843-880) dan sekitar 1,7 dtk di antara frame 1006 dan 1051 diisi garis pemisah yang tumbuh. S6: centang, garis bergeser, kartu pindah, catatan diketik. Pemeriksa video yang akan memutuskan, bukan klaim.

## Aset dan lisensi
| Aset | Sumber | Lisensi |
|---|---|---|
| video/public/t38/buffett.jpg (818x1090) | Wikimedia Commons, Warren Buffett at the 2015 SelectUSA Investment Summit (cropped).jpg, pembuat U.S. International Trade Administration, 17/4/2015 | Domain publik di AS (Public Domain Mark 1.0). Kredit tampil di adegan 1 (layar). Persetujuan owner harus dicatat di "Keputusan kamu" T-38 sebelum render akhir (syarat Satpam). Foto hanya di adegan 1, tanpa wordmark di bingkai yang sama. |
| Maskot masuk/autoaja-aset/mascot_original_V2-removebg-preview.png | milik brand | dipakai adegan 7 |
| Font Jakarta, JetBrains Mono, Kalam | video/public/font | OFL (lokal) |
| Semua grafik lain (lingkaran, kartu, bar, checklist) | dibuat sendiri di Remotion | milik sendiri |
| Suara | konten/fal/2026-11-28/suara-1795851469089-aa0ae58b644c.mp3 (49,24 dtk) | fal, tanpa musik/SFX |
Tidak ada video fal. Tidak ada CSS animation.

## Syarat Satpam dan cara dipenuhi
- Label "Tafsiran untuk UMKM, surat ini tentang saham": chip di adegan 1 selalu tampil dari frame 0. Label "Tafsiran untuk UMKM" juga di adegan 3, 4, 6; chip kalimat di adegan 2.
- Label SIMULASI: kata SIMULASI di judul adegan 5 (emas), di chip pada bingkai putus-putus adegan 5, dan chip di stasiun adegan 6. TIDAK dipasang di adegan 4 (checklist PAHAM/BELUM bukan simulasi dan naskah v2 tidak mengisinya). Kalau Sari memang ingin SIMULASI di adegan 4, beri tahu (tambahan 1 chip), tapi itu menambah label yang tidak ada di naskah beku adegan 4.
- K2 dua potongan diketik per kata, potongan 1 sampai titik koma, potongan 2 mulai "knowing". Teks diambil dari layar[1][1] dan layar[1][2].
- Adegan 5: baris muncul berurutan, "Paling parah rugi semua modal uji = Rp500 ribu" ada. Angka rekaan di judul (layar[4][7]).
- Hook di frame 0, tanpa logo.
- Payoff gerak: checklist dicentang, dua lingkaran dengan garis batas yang bergeser (adegan 6 setelah uji), bar rugi simulasi.

## Frame hero (untuk still, belum dirender)
1. Frame 75: hook penuh + potret + lingkaran sedang digambar + label Tafsiran.
2. Frame 310: kartu kutipan lengkap, "boundaries" disorot, terjemahan.
3. Frame 1290: adegan 5 semua hasil terlihat (Rp3 juta, Rp300 ribu, Paling parah Rp500 ribu).
4. Frame 1360: lingkaran bergeser + kartu lulus + catatan hasil uji.
Opsi: frame 640 (checklist PAHAM/BELUM), frame 1480 (penutup).

## Hal belum diuji / catatan untuk Sari
- Belum render apa pun. Belum dibuka PNG, belum cek-hasil, belum Pemeriksa video, belum diukur loudness. Kode belum dikompilasi: kemungkinan kecil ada salah tipe/impor yang baru ketahuan saat render.
- Durasi VO 49,24 dtk > batas Satpam 45 dtk. Rencana Penulis untuk memangkas kalimat adegan 4 tidak dipakai karena VO sudah jadi. Ini keputusan Sari/Satpam, bukan Sutradara.
- VO fal mengucap "tahu" di akhir (kata.json: "tahu juga"), naskah beku "tau juga!". Caption di layar memakai "tau" sesuai naskah, jadi ada selisih satu kata antara suara dan teks. Perlu diputuskan (regenerasi suara atau ganti caption) dan Satpam cek ulang kalau teks berubah.
- Posisi lingkaran di wajah (pusat 268,285 di bingkai 520x693) dipilih dari melihat foto, belum dicek di render. Lingkaran besar maksimal r=205 mungkin menyentuh tepi kiri kanan, cek di still.
- Susunan adegan 5 (bar 700 px, tata letak 6 baris) belum dicek terpotong atau menabrak zona 140 px kanan / 200 px bawah. Perhitungan: elemen paling kanan x=900 lokal, zoom 1.04 jadi sekitar 937 piksel.
- Caption 3 baris (baris VO 7, 101 karakter) memakai 3 garis dan bisa mendekati bawah adegan 1 (kredit foto di sekitar piksel 1506 pada zoom 1.05, caption mulai sekitar 1549). Cek tumpukan di still.
- Koral #FF7A66 untuk bagian rugi adalah tambahan warna di luar palet navy/emas T-34. Putusan desain Sutradara, bisa diganti.
- Kartu tren tanpa teks (ikon panah): "tren" tidak ada di layar naskah beku, jadi tidak ditulis. Slot BELUM sengaja kosong + coretan karena naskah tidak memberi isi.
- Kerapatan adegan 5 (14+ dtk, 6 angka) tetap risiko utama, tergantung hasil render dan pembacaan Pemeriksa video.
- Pengecekan audio, loudness, dan tes mute belum dilakukan.
