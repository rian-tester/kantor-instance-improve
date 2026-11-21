# Catatan produksi video T-28 (autoaja, markup vs margin), Sutradara + operator render

Hasil: hasil/video-T-28-20261126.mp4 (render penuh ke-3, sesudah perbaikan putaran Pemeriksa). Status: dirender dan dicek mesin; gerak dan audio belum didengar/diputar manusia.

## Berkas
- video/src/T28.tsx (komponen VideoT28), composition `ReelsT28` di video/src/index.tsx (1080x1920, 30 fps, 1710 frame = voDurasi 55,48 x 30 + 45).
- video/naskah-T-28.json: props (vo, voDurasi 55,48, layar = teks naskah beku, caption 11 baris berwaktu). Perubahan saya: `voVolume` 1 jadi 1,15 supaya loudness masuk sasaran.
- Render: `npm --prefix video run render -- ReelsT28 ../hasil/video-T-28-20261126.mp4 --props=naskah-T-28.json --latar` (jalur sama dipakai untuk still `run still -- ReelsT28 <frame> ../hasil/video-T-28-<frame>.png`). Tanpa cd. Render ~11 menit; render sempat menunggu render lain (T-29) karena VPS cuma kuat satu.

## Konsep
Satu dunia "meja hitung" navy, tujuh stasiun vertikal disambung kabel emas; kamera pan/zoom, tanpa fade. Adegan 1-2 satu stasiun: kalkulator buatan Remotion + jari stilisasi menekan tombol (100.000 x 1,3), lalu struk keluar dari layar (MODAL 100.000, NAIK 30% +30.000, HARGA JUAL 130.000). Adegan 3 bar 30% turun ke 23% (angka berjalan, stempel "untung kotor"). Adegan 4 dua pecahan, penyebut disorot emas, garis sapu di pembilang, panah 30% ke 23%. Adegan 5 kalkulator kedua mengetik 100.000 ÷ 0,7 = 142.857 + catatan 1 - 0,3 = 0,7. Adegan 6 dua jalur (benar: 130.000 ÷ 0,8 = 162.500, bersih 130.000 dengan centang; salah: 130.000 + 20% = 156.000, bersih 124.800, kurang 5.200 berjalan, tanda silang). Adegan 7 nota bergaris tulisan tangan (Kalam), pensil, rumus margin diketik, garis bawah dan lingkaran emas. Adegan 8 maskot autoaja + wordmark + panel ajakan persis.
Batas adegan (frame) = mulai kalimat x 30 - 6: 0, 145, 313, 464, 715, 1029, 1374, 1555.
Angka: semua dihitung dari konstanta di T28.tsx (MODAL, NAIK, JUAL, MARGIN, HARGA_M, BENAR, SALAH, BERSIH_SALAH), tidak diketik. Teks layar diambil dari props `layar`, tidak diubah.

## Aset dan lisensi
- Tanpa musik, tanpa SFX, tanpa fal video, tanpa aset pihak ketiga. Suara VO dari fal (konten/fal/2026-11-20/suara-1795166067365-86bc52131125.mp3).
- Font lokal OFL: Jakarta, JetBrains Mono 700, Kalam 700.
- Maskot: masuk/autoaja-aset/mascot_original_V2-removebg-preview.png (aset brand autoaja, milik brand). Tidak disalin (cp dilarang): diimpor langsung dari jalur itu di T28.tsx, dibundel Remotion; bundling berhasil. Catatan: gambar maskot memuat ikon WhatsApp di layar ponselnya (bagian dari aset brand aslinya).
- JUJUR: REKAMAN OWNER TIDAK ADA/TIDAK DIPAKAI. Kalkulator, tangan (jari stilisasi), struk, nota, pensil semua animasi buatan Remotion (cadangan di konsep final). Jangan diklaim rekaman nyata. Standar-reels poin 2 (payoff gerak nyata) tidak terpenuhi sesuai catatan Pemeriksa M2; keputusan owner.

## Frame yang dibuka (via Read)
Putaran 1: 90, 230, 420, 690, 985, 1200, 1360, 1520, 1650 (plus 1345, 1360 versi lama). Putaran perbaikan (komposisi terbaru): 420-v2, 700-v2, 1005-v3, 1015-v2, 1020-v3 (tengah whip), 1100-v2, 1345-v2. File di hasil/video-T-28-<frame>[-v2|-v3].png. Lembar kontak lama (hasil/video-T-28-20261126-lembar.jpg) dibuka dari render 1.

## Perbaikan sesudah Pemeriksa putaran 1
- M1 adegan 3: stempel "untung kotor" kini pindah ke tempat kosong (y 830) dan tidak jatuh melewati teks (muncul dengan skala+opasitas, latar opak); "turun 7 poin" di y 720, skala 34 px putih. Terlihat rapi di still 420-v2.
- M3 adegan 5: tata letak ulang (strip 1-0,3=0,7 di atas, kalkulator turun, banner emas "Rp100.000 ÷ 0,7 = Rp142.857" dan label "Hitungan turunan dari rumus margin (Majoo, 24/6/2026)" 34 px putih di bawah), zoom ke display dihapus; kamera zoom 0,9. Keduanya terbaca penuh di still 1005-v3.
- M4: still dirender ulang dari komposisi terbaru (1345-v2). Perbedaan 1345/1360 lama berasal dari penjadwalan lajur salah yang kemudian saya ubah (lajur salah dipercepat 1,4x dan selesai sebelum zoom keluar).
- M5: kartu adegan 6 lebar 470, margin 40 px di kiri dan kanan (still 1345-v2).
- M6: label sumber 36 px putih (adegan 4, 6), label turunan 34 px putih (adegan 5), skala bar dan "naik harga 30%" 34-36 px, label lajur 34 px.
- M7 gerak tambahan: adegan 4 garis emas menyapu di bawah pembilang (t 132-156), tanda tidak-sama berdenyut, hasil % berdenyut kontinu, panah emas dari 30% ke 23% (t 225-245), garis alir terus bergerak. Adegan 6: "kurang 5.197 sampai 5.200" berhitung (t 140-170 lokal lajur), centang berdenyut, tanda silang dipindah ke area bawah judul lajur. Adegan 5: display kalkulator berpendar emas setelah hasil. Belum dibuktikan dengan memutar video.
- Kabel emas antarstasiun dimulai di bawah label terakhir stasiun supaya tidak memotong teks.

## Hasil cek-hasil (render akhir, voVolume 1,15)
durasi 57,05 dtk, 1080x1920, 30 fps, audio ada, frame beku (ambang 1 dtk): tidak ada, cut keras 0, input_i -14,1 LUFS, input_tp -2,3 dBTP, loudnessWajar true. (Render pertama voVolume 1: -15,31 LUFS, ditolak alat; sudah diperbaiki.)

## Batasan / belum
- Lembar kontak 360 px: `--lembar` menolak menimpa lembar lama (hasil/video-T-28-20261126-lembar.jpg dari render 1, sebelum perbaikan). Menghapusnya butuh izin owner (pagar), jadi belum dibuat ulang. Isi visual lembar lama masih benar untuk adegan 1, 2, 7, 8; adegan 3-6 sudah berubah. Solusi: owner izinkan hapus lembar lama, atau render ke nama -v2.
- MP4 belum diputar dan audio belum didengar (tidak ada alat putar). Minta owner/Pemeriksa dengarkan: kesesuaian suara dengan caption ("tau"), pengucapan angka.
- Ritme tiap 1-2,5 dtk dan hilangnya frame beku hanya terbukti dari alat beku otomatis dan dari kode, bukan dari menonton.
- Zona aman belum diuji di HP (judul mulai y 180, caption 34 px di y 1590-1705, kanan 150 px). Jari menutup tombol "3" di frame ~90 (saran Pemeriksa, belum diubah).
- Payoff nyata (rekaman owner) tidak ada; lihat Jujur di atas.
