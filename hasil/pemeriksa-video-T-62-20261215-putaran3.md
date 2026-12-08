# Pemeriksa video T-62 (Nemesis System), putaran 3 (terakhir), 08/12/2026

Verdict: **LOLOS DENGAN CATATAN**. Semua aspek dapat 4 atau lebih dan gak ada masalah berat. Masih ada dua catatan ringan (F1, F2) yang perlu dibuktikan pakai still ukuran penuh, plus MP4 dan audio yang belum ditonton atau didengar.
Detailnya di `hasil/kritik-T-62-pemeriksa-video-putaran-3.json`.

## Cakupan
File yang aku periksa:
- `hasil/kontak-T-62-20261215-v3-frame-kunci.png`
- `hasil/kontak-T-62-20261215-v3.png`, dengan pembanding `-v2.png`
- `video/src/T62.tsx`
- naskah beku v3
- studi sumber `masuk/video-study/t62-nemesis/` (f_030, f_031, f_032, f_045)

Yang belum aku periksa:
- MP4 belum diputar. Ritme aku nilai dari still, jadi belum terbukti lewat tontonan.
- Audio belum didengar.
- Nama dan angka di kartu f740 gak terbaca di ukuran tile.
- Frame f742-750 belum aku lihat.
- Kedip di adegan 7 belum aku lihat.

Gak ada `brand/aturan-*.md` di kantor.

## Skor
| Aspek | v2 | v3 | Alasan singkat |
|---|---|---|---|
| Hook | 5 | 5 | Gak berubah |
| Payoff bergerak nyata | 4 | 5 | Panel a4 tampil sepanjang adegan 4. Di a5, "Killed You" lalu "Power Increased!" langsung menggambarkan naik pangkat |
| Ritme/gerak | 4 | 4 | Mozg masuk redup sejak t6, balon 2 diketik di slotnya sendiri. Dinilai dari still |
| Tipografi & kebacaan HP | 4 | 4 | R6 beres. "Retreating" kecil, tapi maknanya dibawa balon |
| Kejujuran label/kredit | 5 | 4 | Kartu baru "Power Increased!" muncul, dan nama di kartunya belum terbaca (F1) |
| Kesesuaian naskah beku | 4 | 4 | Teks dari JSON, gak berubah |
| Kerapian layout | 3 | 4 | B1 beres. Isi sampai ±y1545, celah terbesar ±150 px |

## Temuan putaran 2
- **B1: tertutup.** Di f470/f520 panel beku sudah tampil dan Mozg muncul redup. Di f625/f650 balon 2 punya slot sendiri dan panel gak pudar.
- **R6: tertutup** (f860).
- **R7: tertutup.** a5 sekarang masuk dari kartu "Killed You", bukan shot hook. Perubahan ini memunculkan F1.
- **R8: tertutup.**
- **R9: tertutup.** Komentar di kode sudah cocok dengan kodenya.
- **K1: tertutup sebagai catatan.** "Retreating" kelihatan tapi kecil, dan memang gak wajib terbaca.
- **K2 (audio): masih terbuka.**
- **R1 (kedip adegan 7): belum terbukti.**

## "Power Increased!" di f740: Skoth atau Blorg?
**Hampir pasti Skoth.** Buktinya:
- Klip a5 diambil dari 58-64 dtk sumber. Blorg ada di 86-88 dtk (f_045), jadi di luar potongan itu.
- Sosok dan latar di f740 sama dengan kartu "Skoth Ugly Face, Killed You, Elite Warchief Power 17" di 60 dtk (f_031): orc gelap berduri di latar hitam. Blorg tampil dengan sorot cahaya dan lengan terangkat.
- Baris nama di atas tulisan berwarna merah, sama seperti Skoth. Nama Blorg biru.

Masih ada sedikit ragu karena nama dan angka Power gak terbaca di tile.

Kalau benar Skoth, kartu ini sah sebagai pendukung "naik pangkat" menurut paten, karena labelnya sudah bilang "belum tentu persis begitu di game". Angka Power cuma tampil sebagai rekaman, tanpa sorotan dari kita.

## Masalah dan perbaikan
**F1 (ringan).** Render still f740 ukuran penuh.
- Kalau namanya "Skoth Ugly Face", biarkan.
- Kalau bukan Skoth atau tetap gak terbaca, pakai jalan aman: akhiri a5 di frame terakhir yang masih "Killed You" (sekitar 61,3 dtk asli), lalu tahan sampai pan.

**F2 (ringan).** Di sumber, detik 62,0 sudah pindah ke shot pasukan (f_032). Jadi ±3 frame terakhir a5 (f744-747) bisa berkedip ke shot itu. Cek f742-750. Kalau memang ada kedip, set akhir a5 ke ±61,95 dtk.

## Catatan untuk owner
1. Kartu "Power Increased!" di ±24,7 dtk hampir pasti milik Skoth, bukan Blorg. Pastikan dulu lewat still penuh sebelum posting.
2. Putar sekali di HP untuk cek sinkron VO dan kemungkinan kedip di ±24,9 dtk. Aku belum menonton atau mendengar videonya.
3. "Retreating" gak terbaca di HP. Ini wajar karena cuma rekaman.
