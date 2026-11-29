# Pemeriksa video T-40 (late30_studio, coyote time), putaran 1

Verdict: **LOLOS DENGAN CATATAN (bersyarat)**. Tidak ada masalah berat. Ruang kosong bawah = 3, audio belum dinilai, jadi `lolos: false` formal sampai temuan sedang 1-3 diperbaiki. Detail skor: `hasil/kritik-T-40-pemeriksa-video-putaran-1.json`.

Cakupan: lembar kontak (24 sel, ±1,75 dtk), f_007, f_009, still-3, kode `video/src/T40.tsx` + `T19.tsx`, `video/naskah-T-40.json`, waktu kata dari `...-olah.mp3.kata.json`, naskah beku v2, satpam putaran 2, standar-reels. Video tidak diputar, **audio tidak didengar** (pelafalan "coyote time", "Celeste", "Wile E. Coyote"; -13,95 LUFS dan -3,8 dBTP tidak diukur ulang). Waktu di bawah ±1 dtk.

## Skor
Hook 4, payoff gerak nyata 4 (bersyarat), dikerjakan di layar 4, satu dunia/transisi 4, ritme 4, keterbacaan 4, zona aman 4, ruang kosong bawah **3**, kredit 4, fakta/teks 4, sinkron VO 4, audio belum dinilai.

## Jawaban poin yang diminta
- **Payoff vs standar**: klip Celeste hanya b-roll berlabel, tidak membuktikan coyote time. Bukti mekanik cuma diagram buatan sendiri. Huruf standar butir 2 tidak terpenuhi; bisa diterima hanya karena keputusan owner 28/11 dan ide aset standar untuk "mekanik game". Pastikan keputusan itu tertulis di task. Pelabelan jujur (tidak ada klaim klip memperlihatkan coyote time).
- **Sinkron diagram**: lompat diterima adegan 2 pada ±5,97 dtk, tepat kata "lompat" (5,98). Jatuh adegan 3 sesuai "sebelum jatuh". Tombol telat adegan 5 ±22,8 dtk, kata "telat" 22,96. Bagus. Meleset hanya adegan 7 (temuan 3).
- **Sel 9 hampir gelap**: ada di transisi adegan 3 ke 4 (±14,5 dtk), bukan ±20 dtk (f_009 = adegan 5 normal). Kosong ±0,3-0,5 dtk, bukan terlalu lama (temuan 5, ringan).
- **Teks vs naskah beku**: cocok; tambahan "tanpa/dengan coyote time" dan "LOMPAT" tidak menambah klaim. Tidak ada angka frame. Kutipan Thorson, "Dikutip BlizzardWatch", kredit klip di adegan 1, 4, 8, sumber Kottke.org dan Game Developer (Jennifer Scheurle) ada. Catatan: baris "I don't think we invented any of these." hampir tak terbaca (temuan 1).
- **Ruang kosong bawah** (terhadap atas caption y≈1587): adegan 2 ±240 px, adegan 3 ±220 px, adegan 5 ±180-220 px, adegan 6 ±420 px (1,3-2 dtk), adegan 7 ±550 px (2 dtk), adegan 4 ±600 px (1,9 dtk).
- **Ekor statis/jalur kosong**: jalur kiri adegan 5 kosong ±1,8-2 dtk; adegan 6 diagram diam 2,2 dtk di awal dan kosong ±1 dtk setelah jatuh. Tidak ada frame beku >1 dtk.

## Temuan
1. **Sedang**, adegan 4 ±19,0-20,6 dtk (t=166-177): baris "I don't think we invented any of these." naik t=166, adegan keluar t=177, kutipan utama selesai diketik t=164. Hampir tak terbaca, padahal itu penjaga klaim. Usul: ketikan 70-130, baris kecil t≈135.
2. **Sedang**, ruang kosong adegan 6/7/4 (lihat angka). Usul: majukan "Saran late30" ke d≈20, terminal d≈30, kartu adegan 6 d≈25/35, kartu kutipan adegan 4 d≈30; atau perbesar diagram adegan 7.
3. **Sedang**, adegan 7 ±35,0-35,3 dtk: contoh "ditolak/habis" (RUN7 dari 76, keyT 51) jatuh saat VO "Atau minta asisten AI", padahal "belum habis" di 32,96 dtk. Usul: majukan run kedua ke dari≈45, run ketiga dari≈115.
4. **Ringan**, adegan 5 jalur kiri (t≈85-145) dan adegan 6 setelah jatuh (t≈150): kosong. Usul: ulang jalur kiri / label "jatuh"; respawn dan isi ulang bilah di adegan 6.
5. **Ringan**, transisi 3 ke 4: judul d=6, kartu d=14, o0=0. Usul: judul d=0-2, kartu d=6.
6. **Ringan**, adegan 6 t=0-66: diagram nyaris diam. Usul: karakter berjalan di tanah sejak awal.
7. **Ringan**, adegan 1: karakter Celeste kecil di tepi kanan, frame gelap. Usul: crop lebih dekat ke area aksi.
8. **Catatan**: keputusan owner soal payoff harus tertulis di task; kalau tidak, payoff = 3. Risiko hak cipta klip di owner.
9. **Catatan**: stempel waktu f_ di study.json meleset ±1 dtk dari kode; audio dan gerak harus diputar dan didengar owner sebelum tayang.

Berkas dinilai tidak diubah. Putaran 2 setelah temuan 1-3 diperbaiki (perubahan kecil di T40.tsx).
