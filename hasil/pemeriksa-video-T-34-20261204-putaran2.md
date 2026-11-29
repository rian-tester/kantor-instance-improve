# Pemeriksa video T-34 (reels autoaja, tayang 4/12/2026), putaran 2

**Verdict: BELUM LOLOS (tertahan bukti, bukan cacat yang ketemu).** Tidak ada masalah berat dan tidak ada masalah fakta. Semua perbaikan putaran 1 yang bisa kunilai sudah benar. Yang menahan: ritme dan transisi belum dinilai (tidak ada gerak yang kulihat), audio belum didengar. Aturan: aspek belum dinilai bukan skor 4, jadi tidak bisa lolos.

## Yang diperiksa
- video/src/T34.tsx (versi sekarang, dibaca penuh), hasil/video-T-34-20261204.mp4 (hanya metadata dari caller: 49,15 dtk, 1080x1920, 30 fps, -15 LUFS / -3,39 dBTP; tidak diputar, tidak kuukur ulang)
- Frame yang kulihat: f930-v2, f870, f1150 (versi baru), plus f720 dan f1400 (lihat catatan basi di bawah)
- hasil/naskah-T-34-20261204-v2.md, brand/standar-reels.md, putaran 1 (md + json)

## Batas (jujur)
- Tidak ada akses Bash di sesi ini, jadi frame f130, f250, f560, f1100, f1250, f1329 TIDAK dirender dan TIDAK kulihat. Hanya dinilai dari kode.
- Video tidak diputar, audio tidak didengar. Ritme, transisi pan, tes mute, "CT" vs "Site": belum dinilai.
- f720 dan f1400 di hasil/ adalah render LAMA (f720: kabel emas terang menembus "Rp25"; f1400: petak kanan berakhir x~975). Keduanya tidak bisa dipakai sebagai bukti perbaikan. Perlu render ulang.

## Status perbaikan putaran 1
1. **Kabel: terbukti sebagian.** Kode baris 375 sudah opacity dinamis (0,1 saat kamera diam, 0,8 dekat pan). f930-v2 menunjukkan garis sangat redup, judul adegan 5 terbaca bersih. Belum terbukti di f720 dan f1400 (frame lama). Sisa kecil: garis redup masih lewat di belakang baris "Cerita CT..." (f930-v2) dan "nganggur" (f1150), dan ujung segmen menyentuh descender "y" wordmark (f1400 lama). Ringan, tidak menghalangi baca.
2. **Pena: terbukti.** f870: pena ikut ujung tulisan, badan miring ke bawah-kiri di area kosong, tidak menutupi teks. Ujung pena menutupi angka terakhir "Rp200" saat menulis, wajar untuk gerak menulis.
3. **Petak penutup: benar di kode (x=790), belum terbukti di frame.** Hitungan: tepi kanan 540+400*zoom. Di f1400 (zoom ±1,02) tepi ±948, di batas 940 yang ditetapkan. Di awal S7 (f1335, zoom 1,12) tepi ±988 selama beberapa frame sambil fade-in. Dekoratif dan transien, ringan. Kolom kiri tampil glyph aneh di petak "÷ ×" (ada tanda kecil mirip panah balik di sebelah "×", f1400 lama): cek di render baru.
4. **Kartu "Jam kosong": lolos (f1150).** Satu baris, di dalam kotak, terbaca. Ketiga kartu rapi, daftar centang jelas, caption tidak menabrak, zona aman terjaga.
5. **Foto CT, label SIMULASI, hook, fakta: tetap lolos** seperti putaran 1 (tidak ada perubahan kode di bagian itu). SIMULASI berlabel di S4 dan S5 dengan garis pemisah, hitungan benar.
6. **Pengecualian payoff dan durasi: diterima** sesuai putusan Sari/owner 28/11 (payoff animasi Remotion untuk reels autoaja, 49 dtk, foto CT). Kucatat sebagai pengecualian tertulis, bukan kelolosan diam-diam. Perlu tercatat di task.

## Skor (1-5)
| Aspek | Skor | Alasan |
|---|---|---|
| Cerita | 4 | Urutan hook, kutipan, 10%, simulasi, catatan, langkah, ajakan jelas dan sesuai naskah beku |
| Hook | 4 | Hook layar 8 kata, foto, Rp2,5, tanpa logo sejak frame 0 (kode: judul baris 1 p=1 di f0) |
| Ritme | belum dinilai | Gerak tidak kulihat. Dari kode: jeda 3 dtk (10%, hasil kalkulator, buku) hanya latar bergerak |
| Transisi | belum dinilai | Pan 18 frame hanya dibaca dari kode, f1329 belum dilihat |
| Kebaca HP | 4 | Frame baru (f870, f930-v2, f1150) bersih, teks besar, zona aman terjaga. Sementara: f720 dan f1400 belum dirender ulang |
| Payoff | 4 | Uang terbelah, kalkulator per tombol, buku terisi, centang bergerak jelas. Buatan sendiri, dikecualikan putusan Sari/owner |
| Fakta | 4 | Teks cocok naskah beku, hitungan benar, SIMULASI berlabel, sumber dan kredit tampil |

## Yang harus dilakukan supaya LOLOS (oleh yang bisa Bash dan memutar)
1. Dari folder video: `npm run still -- ReelsT34 <frame> ../hasil/<nama>.png --props=naskah-T-34.json` untuk f130, f250, f560, f720 (ulang), f1100, f1250, f1329, f1400 (ulang). Periksa: kabel tidak menembus teks, kredit foto terbaca (f130), kutipan utuh (f250), 10% tidak bertabrakan dengan ekspresi (f560), tepi petak tidak bocor dan stasiun tetangga tidak muncul (f1329, f1400), glyph petak "÷ ×".
2. Putar mp4 sekali penuh dan nilai ritme (jeda 3 dtk terasa mati atau tidak) dan transisi pan antar stasiun. Boleh pakai lembar kontak 360 px.
3. Dengarkan VO: "CT" harus terdengar "Ce Te" (bukan "Site"), sinkron dengan caption, tidak terpotong. Tes mute. Ukur ulang loudness hanya kalau ada perubahan audio.
4. Pastikan task mencatat: persetujuan foto CT, pengecualian payoff, durasi 49 dtk diterima.
5. Kalau ritme atau transisi ternyata mati, usulkan ke Sutradara: tambah gerak foreground kecil (angka berdenyut, kursor) pada jeda 3 dtk. Itu kalau ketemu, bukan temuan sekarang.

Lolos kalau 1-3 bersih dan ritme/transisi terlihat bernilai 4 ke atas. Ini putaran 2 dari maksimal 3.
