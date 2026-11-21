# Catatan produksi video T-25 (KUR, @autoaja.agency), Sutradara

Status: KOMPOSISI DITULIS, BELUM DIRENDER, BELUM DICEK. Sutradara tanpa alat render/Bash. Tidak ada klaim video selesai. Kode belum pernah dikompilasi, jadi kemungkinan ada galat TypeScript/visual kecil yang baru ketahuan saat render.

## Perbaikan label terpotong (dari still frame 1190), BELUM dirender ulang
Masalah: label wajib "pembanding cara hitung, bukan biaya KUR" di kartu FLAT (top 640, tinggi sekitar 80) mentok di tepi bawah kartu (tinggi 720, overflow hidden), baris kedua kepotong.
Perubahan di video/src/T25.tsx (teks tidak diubah):
- Kartu kolom: tinggi 720 jadi 760 (konstanta baru COLH). Kotak kalkulator induk: tinggi 964 jadi 1004 supaya kartu tidak keluar dari kalkulator.
- Blok bawah dinaikkan: "sekitar/flat mentah" top 506 jadi 500, angka total 540 jadi 530, bar progres 618 jadi 606, label 640 jadi 630.
- Hitungan: label (dua baris, sekitar 80 px) berakhir di sekitar y 710 dari kartu tinggi 760, margin bawah sekitar 50 px; jarak bar ke label 12 px, angka total ke bar tidak tumpang tindih. Tidak ada elemen lain di bawah label.
- Berlaku semua frame adegan 6 (label menempel sejak f881). Kartu Efektif (adegan 4-5) memakai kolom yang sama dan tidak punya label bawah, jadi tidak ada pola terpotong; blok bawahnya ikut bergeser sama dan tetap utuh.
- Kamera adegan 6 (y 1470-1490, zoom 1.4): label di dunia y 1550-1630, masih di dalam jendela dunia dan jauh dari tepi memudar bawah (sekitar y 1820 pada zoom itu). Belum dibuktikan render.
- Cek setelah render: still 1190 dan sekitar 1100, 1240 (label berdenyut), dan frame adegan 4-5 (kartu Efektif).

## Berkas
- video/src/T25.tsx (komponen VideoT25)
- video/naskah-T-25.json (props: vo, voDurasi 52,6, layar = teks naskah beku per adegan, caption = 11 baris VO berwaktu dari kata.json, ejaan naskah "tau")
- video/src/index.tsx: composition id `ReelsT25`, 1080x1920, 30 fps, durasi = voDurasi*30+45 = 1623 frame (54,1 dtk). Komposisi lain tidak diubah (hanya import dan satu baris Composition).
- Audio: konten/fal/2026-11-20/suara-1795155678857-1bb7a4e04be9.mp3 (disalin otomatis wrapper ke video/public/fal/). Tanpa musik, tanpa SFX, tanpa fal video, tanpa aset pihak ketiga.
- Font: Jakarta lokal OFL, JetBrains Mono 700 lokal (font/jetbrains-mono-700-latin.woff2).

## Konsep
Satu dunia "meja kalkulator" navy dengan kertas hitung bergeser paralaks. Kalkulator dua kolom (Efektif emas, Flat putih) di tengah; slot di atasnya berisi kutipan pasal (adegan 2) dan gelembung pertanyaan (adegan 7), disambung kabel emas. Perpindahan adegan = kamera (pan/zoom 18 frame), tanpa fade. Jendela dunia dipotong y 585..1610 dengan tepi memudar supaya judul (atas) dan caption VO (bawah) tidak tertabrak. Judul tiap adegan = teks layar naskah persis (dari props layar), kata kunci emas.
Rumus di kode (T25.tsx bagian "rumus"): cicilan anuitas i=3%/12, n=12; jadwal saldo/bunga/pokok per bulan; total efektif = jumlah bunga jadwal; flat = P x 3% x 1 tahun (= Rp300.000), bunga flat/bulan = total/12. Layar menampilkan `Rp{round(total/1000)} ribu` + kata "sekitar" untuk efektif. Batang pokok Efektif = saldo awal bulan/P (menyusut), Flat = P/P (tetap). Batang bunga: skala sama (25.000 = penuh), Efektif mengecil, Flat tetap. Angka berjalan = jumlah kumulatif dari jadwal itu.
Warna/huruf: palet sistem-desain-autoaja (navy, emas aksen tunggal, navy2, putih, redup). Font Jakarta sebagai pengganti (font feed asli belum diketahui). Tanpa maskot dan logo bank.

## Adegan (frame, 30 fps; batas = kalimat mulai - 6 frame)
| # | Frame | VO | Isi/gerak |
|---|---|---|---|
| 1 hook | 0-183 | 0,14-5,42 | judul penuh sejak frame 0; Rp10.000.000, 12 bulan, 3% diketik per karakter (f4-82); jejak batang bertitik muncul f92+; kamera mendorong pelan |
| 2 | 184-352 | 6,34-11,16 | kamera naik ke kartu "KUTIPAN PASAL 30", kutipan diketik, "3% (tiga persen) efektif per tahun" disorot garis emas f~290+; label sumber (satu kali, dari layar[1][1]) di bawah judul |
| 3 | 353-554 | 11,96-17,88 | kamera turun ke kolom; batang pokok Efektif naik dan menyusut, panah putus-putus penurunan; lalu batang Flat sama tinggi (f~460+) |
| 4 | 555-660 | 18,7-21,48 | cap SIMULASI + "bukan angka bank" jatuh (f~575), cincin kejut, kalkulator bergetar, tiga chip input berkedip emas |
| 5 | 661-874 | 22,22-28,56 | zoom ke kolom Efektif; 12 batang bunga naik, total berjalan 0 ke sekitar Rp163 ribu (selesai ~f795), pop |
| 6 | 875-1257 | 29,38-41,24 | geser ke kolom Flat, label "pembanding cara hitung, bukan biaya KUR" menempel dari f881; angka 0 ke Rp300 ribu (f889-1003); zoom keluar, bayangan batang efektif (disetarakan) f1045-1155; selisih disorot emas pada batang total f1095-1127; dorong ke total Flat dan label berdenyut f1149-1237 |
| 7 | 1258-1466 | 42,14-48,12 | kamera naik melintasi kalkulator ke gelembung; ikon bank dan toko, tanda tanya, pertanyaan diketik (f1354-1434) |
| 8 | 1467-1622 | 49,1-52,5 | zoom keluar, wordmark autoaja.agency (aja emas), panel emas berisi ajakan persis; 40 frame terakhir kalkulator di-reset dan kamera kembali ke posisi adegan 1 (loop) |

Tiga frame hero (usulan untuk still): 150, 830, 1190.

## Pemenuhan syarat (menurut kode, BELUM terbukti render)
1. Angka dari rumus: ya. Cap SIMULASI dan "bukan angka bank": ya (adegan 4, tetap sampai penutup).
2. "bukan biaya KUR": ada utuh di judul adegan 6 (5-6 baris, 50 px) dan di label kartu Flat; Rp300 ribu hanya muncul bersama label itu. Cek manual: judul tidak terpotong; label kartu Flat kini diberi ruang bawah (lihat bagian perbaikan).
3. Hook di frame 0: judul tanpa animasi masuk.
4. Hal baru tiap 1-2,5 dtk: kamera, kertas hitung, dan kabel bergerak terus. Dua jeda yang perlu diperiksa: f~1000-1045 dan f~1434-1467 (hanya gerak kamera/ping).
5. Label sumber: sekali, adegan 2.
6. Penutup: panel emas "Follow atau repost postingan ini biar yang lain tau juga!" persis.
7. Zona aman: judul x72-940, atas y180; caption VO bottom 215/right 150. Teks terkecil 30 px (label), 34 px caption.
8. Tanpa fal video: ya.

## Catatan jujur / batasan
- Kutipan pasal di kartu adegan 2 memakai kalimat yang dikutip Satpam (satpam-T-25-...putaran2.md): "Suku Bunga/Marjin KUR super mikro dikenakan sebesar 3% (tiga persen) efektif per tahun". Satpam melaporkan kutipan 125 karakter dari salinan DDTC; cocokkan kata per kata sebelum tayang. Domain resmi belum terverifikasi (syarat 2 Satpam).
- Judul adegan 7 dan gelembung mengulang kalimat pertanyaan (judul penuh dari naskah, gelembung diketik). Disengaja sesuai tabel naskah; ganti bila owner menganggap berlebihan.
- Caption kecil memakai ejaan naskah ("tau"); suara fal bisa terdengar "tahu" (kata.json). Dengarkan.
- Kata kecil tambahan di antarmuka kalkulator di luar naskah: KALKULATOR, EFEKTIF, FLAT, SISA POKOK, POKOK AWAL, BUNGA TIAP BULAN, sekitar, flat mentah, KUTIPAN PASAL 30. Satpam video mungkin ingin memeriksanya.
- Durasi 54,1 dtk (di atas patokan ±44 dtk T-19); ekor 1,5 dtk setelah VO.
- Loudness belum diukur. Suara tanpa musik.

## Yang harus dicek setelah render
1. Kompilasi tanpa galat; still frame 0, 150, 830, 1190 dan tiap sisi batas adegan (176-192, 345-361, 547-563, 653-669, 867-883, 1250-1266, 1459-1475).
2. Judul tidak melewati y~585 (adegan 1 dan 6 paling panjang; bila lima baris tabrakan, kecilkan SZ).
3. Teks adegan 6 utuh, "bukan biaya KUR" tidak terpotong; label kartu Flat utuh dua baris dengan margin bawah dan tidak 3 baris (still ulang 1190).
4. Angka akhir persis "sekitar Rp163 ribu" dan "Rp300 ribu" (dari rumus); cocokkan dengan hitung manual Satpam (batas bawah Rp162.500).
5. Batang Efektif menyusut, Flat tetap; tinggi bunga Efektif bulan ke-1 = Flat.
6. Tepi memudar jendela dunia tidak memotong teks penting; kolom Flat yang redup di adegan 5 tidak mengganggu.
7. Lembar kontak 360 px, cek-hasil (durasi, frame beku, loudness -16 LUFS/-1,5 dBTP), Pemeriksa video terpisah, dengarkan MP4.
8. Perilaku wrapper: caption array di JSON sudah valid (urut, akhir <= voDurasi+0,1); vo disalin wrapper ke video/public/fal/.

## Render (skill video-remotion)
```
cd video
npm run render -- ReelsT25 ../hasil/video-T-25-20261122.mp4 --props=naskah-T-25.json --latar
npm run status-latar
npm run still -- ReelsT25 0 ../hasil/video-T-25-0.png --props=naskah-T-25.json
npm run still -- ReelsT25 150 ../hasil/video-T-25-150.png --props=naskah-T-25.json
npm run still -- ReelsT25 830 ../hasil/video-T-25-830.png --props=naskah-T-25.json
npm run still -- ReelsT25 1190 ../hasil/video-T-25-1190.png --props=naskah-T-25.json
node video/cek-hasil.mjs hasil/video-T-25-20261122.mp4
```
