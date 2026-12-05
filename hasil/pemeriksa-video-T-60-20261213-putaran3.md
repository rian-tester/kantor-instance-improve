# Pemeriksa video T-60 (late30_studio, reels SummerEngine, tayang Min 13/12/2026), putaran 3

Tanggal cek: 05/12/2026. Aku Pemeriksa video, terpisah dari Sutradara dan Sari. Karya gak aku ubah, gak ada yang dikirim ke luar, gak ada file yang dihapus. Temuan dibalikin ke Sutradara lewat Sari.

## Verdict: LOLOS BERSYARAT (tanpa masalah berat)

T2 (penghalang di putaran 2) beres. Perintah `npx -y summer-engine@latest dev` sekarang utuh di layar ±1,37 dtk (global 326-366), lalu pudar 367-374. Still 350 membuktikan perintahnya utuh dan kebaca. C1 juga praktis terbukti: still 480 (1 frame sebelum freeze) masih menampilkan kristal + "Done.", tanpa "Add a wizard" dan tanpa orb merah.
Semua aspek visual sekarang minimal 4 dan gak ada masalah berat. Tapi **cakupan putaran ini terbatas**: di sesi ini aku gak punya akses shell, jadi `alat/study_video.py` gak bisa aku jalankan dan strip per detik v3 belum ada. Penilaian v3 cuma berdasarkan 2 still v3 + kode `T60.tsx` + strip v2 yang udah aku periksa di putaran 2. Makanya syarat di bawah wajib dipenuhi sebelum jadwal. Syarat ini cuma bukti, bukan perbaikan baru.

**Syarat sebelum dijadwalkan:**
1. Sari jalankan `python3 alat/study_video.py hasil/video-T-60-20261213-v3.mp4 -o masuk/video-study/t60-out-v3 --every 1 --colors 8`, terus cocokkan dengan strip v2. Yang dicek: durasinya tetap ±43,07 dtk, potongan terdeteksi sama, dan gak ada adegan yang berubah selain S3. Kalau ada yang beda dari v2 di luar S3, panggil Pemeriksa lagi.
2. Render still 330, 366, dan 482 dari v3. Di 330 dan 366, perintah harus utuh. Di 482, harus kristal + "Done." tanpa "Add a wizard".
3. Owner atau Sari dengarkan VO, terutama "Claude" (kebaca "cloud") dan "slash summer start". Audio belum dinilai siapa pun.

Kalau salah satu syarat gagal, verdict ini batal dan jadi BELUM LOLOS. Aku gak menaikkan skor buat nutupin bagian yang belum terbukti.

## Yang diperiksa
- Video: `hasil/video-T-60-20261213-v3.mp4`. Gak bisa aku putar atau sampel di sesi ini (gak ada shell), jadi gerak aktual v3 belum aku lihat.
- Still v3: `hasil/still-T60-f350-v3.png` dan `hasil/still-T60-f480-v3.png`. Dua-duanya aku buka langsung.
- Kode: `video/src/T60.tsx` (S3 baris 267 `ketik(t, 3, 21, cmd)`, Wrap, S4, S7, KlipBox), `video/src/T19.tsx` (`HALF = 7`, `pr`), dan props `video/naskah-T-60.json` (`mulaiAdegan` sama, payoff 47,9-51,5).
- Acuan: `hasil/pemeriksa-video-T-60-20261213-putaran2.md`, `hasil/naskah-T-60-20261213-v3.md`, `hasil/sutradara-T-60-20261213.md`, `brand/standar-reels.md`, task T-60.
- Gak ada `brand/aturan-*.md`.
- Strip v3 `masuk/video-study/t60-out-v3/` belum ada, dan belum aku buat (lihat syarat 1).

## Cek khusus

### T2 (wajib): perintah npx utuh tampil cukup lama. Status: BERES
Hitungan dari kode: adegan 3 jalan dari B2 = 305 sampai B3 = 374. Ketikan `ketik(t, 3, 21, cmd)` selesai di t 21, yaitu global 326. Pudar keluar (`Wrap`, dip) jalan di global 367-374.

| Frame | Isi | Bukti |
|---|---|---|
| 330 (t 25) | perintah utuh | hitungan kode (ketikan selesai di 326), still belum ada |
| 350 (t 45) | `$ npx -y summer-engine@latest dev` utuh, mono besar, kontras tinggi, keterangan "Ilustrasi, bukan rekaman…" kebaca | **still-T60-f350-v3.png, terlihat langsung** |
| 366 | perintah utuh, opacity penuh (q = 0, pudar baru mulai di 367) | hitungan kode, still belum ada |

- Jadi perintahnya tampil utuh ±41 frame, sekitar 1,37 dtk. Sebelumnya cuma ±0,7-1 dtk. Itu sesuai target ±1,4 dtk yang aku minta di putaran 2.
- Ketikan 31 karakter dalam 18 frame (±1,7 karakter per frame) masih kebaca sebagai ketikan.
- Saran nomor 3 di putaran 2 (sorot garis bawah kuning di perintah) gak dikerjakan. Ini opsional, bukan penghalang.

### C1: frame ekor payoff tanpa "Add a wizard". Status: PRAKTIS TERBUKTI
- Kode: klip payoff mulai di global 374, panjangnya 108 frame. Frame hidup terakhirnya global 481 (sumber ±51,47). Mulai 482 ke atas, frame 107 dibekukan.
- `still-T60-f480-v3.png` (sumber ±51,43, sudah di tengah pan keluar): barisan kristal ada di sekitar karakter, panel berisi "YOU / Create a magical forest cle… floating crystals.", "SUMMER / Generating… / Importing 'CrystalShader'… / Adding OmniLight3D…", dan "Done." disorot bingkai kuning. **Gak ada "Add a wizard", gak ada orb merah.**
- Frame beku 482 cuma beda 1 frame sumber (0,03 dtk) dari still 480. Di rec3, "Add a wizard" baru muncul sekitar dtk 52. Risikonya sangat kecil, tapi still 482 tetap diminta (syarat 2).

### T3: angka berjalan dengan nilai antara. Status: BELUM DIUBAH, tetap CATATAN
- `T60.tsx` baris 408-409 masih `AngkaNaik p={pr(t, 44, 66, lin)}` dan `pr(t, 66, 86, lin)`. Hitungannya tetap 22 dan 20 frame, dan kartu 3,7 GB (opsional) masih ikut naik.
- Catatan: `AngkaNaik` udah menampilkan angka berkoma ("3,7") apa adanya (`x.includes(',')`). Artinya kartu d cuma menaikkan "2" di "sekitar 2 GB", dan angka antara yang mungkin muncul cuma bilangan bulat 0-2. "2,4 GB" yang aku lihat di sheet v2 kemungkinan salah baca sampel, atau berasal dari gabungan dua angka. Tanpa strip v3, ini belum bisa aku pastikan.
- Tetap bukan penghalang: nilai akhirnya benar (sudah diverifikasi di v2 f_030), dan naskah memang meminta animasi naik.

### T10: bingkai "Done." mungkin menyala sebelum teksnya ada. Status: BELUM DIUBAH, belum diperiksa
- `sorot = pr(t, 26, 34)` masih sama dengan v2. Still 400-405 gak ada, jadi gak bisa aku buktikan, baik masalahnya ada maupun nggak.
- Dampaknya kecil, paling lama ±0,2-0,3 dtk bingkai kosong sebelum "Done." muncul. Ringan, bukan penghalang. Kalau Sutradara masih sempat: mundurkan ke `pr(t, 32, 40)`.

## Skor per aspek (1-5)
| Aspek | P1 | P2 | P3 | Alasan P3 |
|---|---|---|---|---|
| Cerita | 4 | 4 | 4 | Alurnya gak berubah dari v2 (kode adegan lain sama). Hook, repo, terminal, payoff, galeri, Claude Code, syarat, biaya, penutup tetap runtut. |
| Hook | 4 | 4 | 4 | S1 gak diubah. Bukti dari v2 f_001: judul 4 baris tampil penuh di frame 0 dan klip udah jalan. Belum disampel ulang di v3. |
| Ritme | 3 | 3 | 4 | Penghalang T2 hilang. Langkah yang bisa ditiru sekarang punya jeda baca ±1,37 dtk sebelum dip. Masih ada catatan ringan T5 (slot kosong ±1,4 dtk), T7 (Founderstar ±2,6 dtk nyaris statis), dan T9 (ekor penutup diam). Gerak aktual v3 belum aku tonton, jadi skor ini dari timing kode + still 350. |
| Transisi | 4 | 4 | 4 | Wrap/dip gak berubah. Still 480 menunjukkan pan keluar adegan 4 bersih (kartu berikutnya masuk dari kanan, tanpa bocor). T8 (potongan 8 ke 9 terdeteksi alat) masih catatan. |
| Kebaca HP | 3 | 3 | 4 | Still 350: perintah mono ±40 px kontras tinggi dan tampil ±1,37 dtk. Teks pendukung, keterangan ilustrasi, dan caption kebaca. T6 masih ada ("cle:" dan "Energy" terpotong di panel payoff, still 480), tapi kalimat lengkapnya udah tampil besar di hook. |
| Payoff | 2 | 4 | 4 | Kristal + "Done." tetap terlihat (still 480), dan ekornya bersih dari "Add a wizard" (C1). Belum 5 karena jendela tampil penuh masih pendek (±1-1,3 dtk sebelum pan). |
| Fakta | 4 | 4 | 4 | Perintahnya sesuai README dan naskah v3 ("npx -y summer-engine@latest dev", Node 22 ke atas), keterangan "Ilustrasi, bukan rekaman" ada, nilai akhir syarat benar (v2). T3 tetap catatan. |
| Audio | belum dinilai | belum dinilai | belum dinilai | Belum didengar siapa pun (syarat 3). |

## Temuan

### Berat
Gak ada.

### Syarat bukti sebelum tayang
- **K1. Strip per detik v3 belum ada.** Lokasi: seluruh video. Masalahnya, penilaian regresi di luar S3 bertumpu pada kode + strip v2, bukan pada file v3. Perbaikan: jalankan `study_video.py` (syarat 1), lalu bandingkan durasi, potongan terdeteksi, dan sampel per adegan dengan `masuk/video-study/t60-out-v2/`.
- **K2. Still 330, 366, dan 482 belum dirender.** 330 dan 366 terbukti lewat hitungan kode, 482 lewat still 480 yang selisihnya 1 frame. Perbaikan: render ketiganya (syarat 2).
- **K3. Audio belum didengar.** Perbaikan: dengarkan "Claude" dan "slash summer start" (syarat 3).

### Ringan (gak menghalangi, boleh dikerjakan kalau sempat)
- **T3.** Persingkat hitungan kartu c dan d jadi ≤12 frame, atau tampilkan angka akhirnya langsung (`T60.tsx` baris 408-409).
- **T10.** Mundurkan `sorot` ke `pr(t, 32, 40)` (`T60.tsx` baris 305). Bukti yang diminta: still 400-405.
- **T2 lanjutan.** Garis bawah kuning di bawah perintah setelah ketikan selesai (t ≥ 21), biar mata langsung ke situ.
- **T5, T6, T7, T8, T9.** Sama dengan putaran 2, belum diubah.

## Tidak bisa dinilai (belum diperiksa, bukan skor 4)
- Gerak aktual v3: kehalusan ketikan baru, dip 3 ke 4, pan, frame dobel dari sumber 25/50 fps.
- Audio dan sinkron VO dengan teks layar.
- Frame 400-405 (T10) dan pan Founderstar (S1, dijamin lewat clamp `BATAS_REC2 = 840`).
- Ketajaman di HP sungguhan.

## Langkah berikut
1. Sari: penuhi syarat 1-3. Kalau semuanya cocok, video ini lolos. Lanjut ke rencana posting dan keputusan owner.
2. Kalau ada syarat yang gagal: laporkan ke owner sebagai gagal di putaran 3 (ini putaran terakhir). Jangan putaran 4 tanpa keputusan owner.
3. T3/T10/T5-T9 opsional. Kalau dikerjakan, render ulang dan lakukan cek still singkat lagi, karena revisinya menyentuh S4/S7.
