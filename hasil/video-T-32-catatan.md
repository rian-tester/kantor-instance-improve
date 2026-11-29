# Catatan Sutradara T-32: reels Martha Tilaar (autoaja.agency, tayang Sen 30/11/2026)

Status: komposisi DITULIS, BELUM dirender dan BELUM diuji. Tidak ada klaim video selesai.

## Berkas
- video/src/T32.tsx (export `VideoT32`)
- video/naskah-T-32.json (props: vo, voVolume, voDurasi 49.55, layar 8 adegan, caption 9 kalimat)
- ID komposisi yang disarankan: `ReelsT32`, 1080x1920, 30 fps. Durasi pola T34: `Math.ceil(voDurasi * 30 + 45)` = 1532 frame (51,07 dtk).
- Sari mendaftarkan di video/src/index.tsx: `import {VideoT32} from './T32'; import naskahT32 from '../naskah-T-32.json';` lalu `<Composition id="ReelsT32" component={VideoT32} width={1080} height={1920} fps={30} durationInFrames={1532} defaultProps={naskahT32 as any} calculateMetadata={...sama dengan T34, fallback 49.55} />`.
- Kalimat VO dan teks layar disalin persis dari naskah beku (hasil/naskah-T-32-20261130-vo.txt dan .json). Satu kata pun tidak diubah. Teks kecil (caption) memakai baris VO naskah, bukan hasil transkrip.

## Konsep
Satu dunia navy "papan denah dan garis waktu". Delapan stasiun horizontal, kamera pan ke kanan sepanjang garis waktu emas yang terisi 1970, 1972, 1977, 1981, lalu titik akhir 14 Oktober 2026. Nada hormat: palet T34 sama, tanpa bintang, tanpa denyut atau ketuk, spring teredam, layar sedikit gelap sejak adegan 5, teks adegan 5 sampai 7 hanya fade.

Janji hook (salon 4x6 m di garasi, lanjutannya sampai pabrik) dibayar di adegan 4: denah 4x6 digambar di adegan 1, lalu di-zoom out (kamera mundur ke 0,84 dan denah mengecil ke 0,2) jadi satu kotak kecil di samping gedung pabrik. Buku catatan tiga pelajaran berlabel "Pelajaran dari kisahnya / Bukan ucapan beliau", tiap baris menyorot titik garis waktunya (1970 | 1972 sampai 1977 | 1977). Tanpa kalkulator.

## Peta adegan (frame; mulai = mulai kalimat VO x 30 - 6)
| # | Frame | Kalimat VO (dtk) | Isi |
|---|---|---|---|
| 1 | 0-342 | 1 dan 2 (0,08-10,62) | Hook, foto duotone crop wajah, denah digambar (4 m, 6 m, Garasi), nama, pendiri, tahun 1970 |
| 2 | 342-479 | 3 (11,6-15,32) | Titik 1970 menyala, ikon kursi dan cermin, rute AS ke Menteng, "Modal seadanya" |
| 3 | 479-628 | 4 (16,18-20,24) | Garis ke 1972, salon Martha Griya digambar |
| 4 | 628-876 | 5 (21,12-28,48) | 1977 + botol Sariayu, zoom out denah ke pabrik, 1981 |
| 5 | 876-1063 | 6 (29,4-34,52) | Garis ke ujung, kartu tanggal 14, angka 89, layar meredup |
| 6 | 1063-1262 | 7 (35,64-41,5) | Buku tiga pelajaran + garis waktu mini |
| 7 | 1262-1381 | 8 (42,26-45,4) | Pesan autoaja, halaman bersih, tulisan tangan; lalu layar tenang ±0,5 dtk (frame 1362-1387, kamera baru bergerak setelah 1374) |
| 8 | 1381-1532 | 9 (46,22-49,48) | Kamera mundur, maskot, wordmark, ajakan follow/repost persis. Tanpa foto |

Adegan 1 jadi 11,4 dtk (bukan 7 dtk) karena mengikuti waktu VO: 23 kata kini tersebar 0 sampai 10,6 dtk, perubahan visual tiap 1-2,5 dtk (denah, 4 m/6 m, Garasi, nama, pendiri, 1970).

Adegan 7: label "Pesan autoaja" tampil di frame 1262 (sebelum VO "Pesan" di 1268), sebelum tulisan tangan kalimat mulai (frame 1306), tanpa foto, tanpa elemen riang. Kamera dan teks adegan 7 diam sampai 1374.

## Hook (f0)
Kalimat hook penuh dari frame 0, tanpa logo. Foto dan denah masuk dalam 10 frame.

## 4 frame hero yang disarankan
1. f45: hook + foto Martha Tilaar duotone + denah dengan ukuran 4 m x 6 m.
2. f838: zoom out denah jadi kotak kecil di samping pabrik, titik 1981 menyala.
3. f1245: buku catatan dengan tiga pelajaran dan garis waktu mini.
4. f1355: halaman "Pesan autoaja" dengan kalimat lengkap.
Opsi kelima: f1480 (penutup).

## Aset dan lisensi
| Aset | Sumber | Lisensi/izin |
|---|---|---|
| video/public/t32/martha-tilaar.jpg (960x640, foto 15/9/2017) | Wikimedia Commons, "Martha Tilaar speaks during launching of Ristekdikti-MTIC Award 2017.jpg" | Domain publik Indonesia (Pasal 43 UU 28/2014), pembuat Kemenristek/BRIN. Kredit tampil: "Foto: Kemenristekdikti/BRIN, 2017, Wikimedia Commons". SYARAT: persetujuan owner memakai foto beliau belum tercatat (catatan Satpam). Cadangan: siluet atau tipografi MT |
| Maskot (masuk/autoaja-aset/mascot_original_V2-removebg-preview.png) | milik brand autoaja | sama seperti T34 |
| Denah, ikon, pabrik, botol Sariayu, buku, kartu tanggal | dibuat sendiri (SVG/CSS Remotion) | milik sendiri; ditandai "Ilustrasi, bukan fakta" di adegan 1 sampai 4. Gambar pabrik dan botol generik, bukan foto atau logo asli |
| Font: Jakarta, JetBrains Mono, Kalam | lokal video/public/font | OFL |
| Suara | fal, konten/fal/2026-11-28/suara-1795851329641-8e01be29748c.mp3 (49,55 dtk) | dibuat sendiri |
Tanpa musik, tanpa SFX, tanpa fal video.

Foto: hanya adegan 1, bingkai kertas, tidak sebingkai dengan wordmark (wordmark hanya adegan 8). Crop: objectFit cover, objectPosition 17% 50%, scale 1,30 ke 1,38 berporos 50% 15% (wajah di sekitar x 34%, y 22% foto asli). Tanpa distorsi, tanpa rotasi, halftone dikurangi (opasitas 0,25).

## Label tambahan di luar naskah (non-VO, di komponen)
"Ilustrasi, bukan fakta", "4 m", "6 m", "Garasi", "AS", "Menteng" (dari teks layar), ikon kursi/cermin, tahun garis waktu (dari layar), "tahun" dan "89" (dari layar), nama merek pada botol (dari layar). Satpam sebaiknya melihat ini sekali di render.

## Pelajaran T34 yang diterapkan
- Kabel putus-putus hanya di antara stasiun tanpa garis waktu, opasitas dinamis (redup saat kamera diam).
- Pena buku: satu offset (px = kiri buku + 90 + n x CW; py = atas buku + 72 + baris x 130), pola T34.
- Teks dalam kartu/baris nowrap; label panjang pakai font lebih kecil (baris buku 38 px, kutipan Kalam 60 px).
- Tidak ada petak dekor; elemen penting di x < 940 dan di atas y 1540 (caption bawah di bottom 215 px).

## Hal yang BELUM diuji (wajib dicek Sari sebelum klaim apa pun)
- Belum dirender sama sekali; kompilasi TypeScript belum dijalankan (tidak ada Bash). Mungkin ada galat ketik kecil.
- Pengukuran lebar teks (Jakarta 800 pada hook 70 px dua baris, "Naik bertahap: dari jasa ke produk" 38 px Kalam, "Gandeng mitra untuk membangun merek" muat 800 px) hanya perkiraan; cek di still: f45, f1245, f1355.
- Crop wajah (objectPosition 17% 50%, scale 1,30 ke 1,38) hanya dihitung dari gambar; cek kepala tidak terpotong di f45 dan f300.
- Posisi pena S6 dan S7 (rumus T34 dipindah), tepi kanan halaman S7 (x 910), tumpang tindih teks overlay S1 (sampai y 510) dengan sumber (y 522) dan foto (y 580).
- Zoom out S4 (kamera 0,84 + denah): periksa denah kecil tidak menabrak pabrik dan tag Ilustrasi di f800 dan f838.
- Transisi: render frame tiap 3 frame di sekitar 324-348, 461-485, 610-634, 858-882, 1045-1069, 1374-1398.
- Hening adegan 7 ke 8 (1362-1387): cek terasa ±0,5 dtk dan layar tenang.
- Pelafalan suara: transkrip fal menulis "Martha Tilar", "Sari Ayu" (dua kata), "auto aja", "tahu" (bukan "tau"), dan angka tahun. Dengarkan MP3: kalau "Tilaar"/"Sariayu"/"autoaja" salah dilafalkan, putuskan ulang suara sebelum render. Teks layar tetap ejaan naskah.
- Loudness (-16 LUFS, peak -1,5 dBTP), pemeriksa video, lembar kontak 360 px, tes mute: belum.
- Persetujuan owner atas foto beliau dan atas pemakaian pihak ketiga: belum tercatat.
- Wordmark adegan 8 berupa teks (pola T34), bukan berkas logo.
