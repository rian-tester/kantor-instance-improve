# Pemeriksa video T-62 (Nemesis System), putaran 1, 08/12/2026

Verdict: **BELUM LOLOS**. Ada 2 masalah berat (ruang kosong dan klip kecil), skor kerapian 2 dan payoff 3.
JSON: `hasil/kritik-T-62-pemeriksa-video-putaran-1.json`

## Cakupan
Yang diperiksa: lembar kontak `hasil/kontak-T-62-20261215-v1.png`, isinya 29 tile dengan jarak 1,5 dtk (tile n = (n-1)×1,5 dtk; tile 30-32 hitam karena videonya selesai). Ditambah still 042, 236, 625, 720, 1000, kode `video/src/T62.tsx`, naskah beku v3 (.json dan .md), `brand/standar-reels.md`, `brand/selera-late30.md` dan `skill/video-remotion.md`.
Yang belum diperiksa: MP4-nya gak aku putar (aku gak punya Bash). Gerak per frame, audio, label "Retreating" yang terbaca atau tidak, dan tampilan di HP juga belum dicek.

## Skor
| Aspek | Skor | Alasan singkat |
|---|---|---|
| Hook | 4 | Di frame 0 judul sudah tampil penuh, klip Skoth jalan, dan slot diketik "membunuhmu". Panelnya baru 720 px. |
| Payoff bergerak nyata | 3 | Klip di adegan 4 cuma 520 px dan tampil ±2 dtk. Klip di adegan 5 gelap dan hampir diam. Bukti payoff akhirnya bergantung ke ilustrasi. |
| Ritme/gerak | 4 | Ada hal baru tiap 1-2 dtk. Tapi di adegan 7 ada dua bagian yang nyaris diam. |
| Tipografi & kebacaan HP | 4 | Semua teks minimal 28 px. Baris kode 1 terbungkus, dan label abu 28 px lemah di HP. |
| Kejujuran label/kredit | 5 | Kredit GameSpot tampil di adegan 1, 4, 5 dan 8. Label lengkap. Subtitle dan "Power 17" gak disorot. |
| Kesesuaian naskah beku | 4 | Teks diambil dari JSON. Ada penyimpangan kecil (lihat R5 dan isi JSON). |
| Kerapian layout | 2 | Gak ada yang bertabrakan, tapi tiap adegan punya pita kosong besar (lihat B1). |

## Cek khusus
- (a) Ruang kosong: **gagal**. Tinggi bagian kosong di atas caption: adegan 2 ±545 px (still236), adegan 7 di awal ±1095 px atau 57% layar (still1000, f982-1038), adegan 3 ±400 px, adegan 1 ±345 px, adegan 4 dan 5 ±255-290 px. Ini sama dengan keluhan owner di T-49 v1 ("ruang kosong separuh layar").
- (b) Klip GameSpot: hasilnya **sebagian**. Adegan 1 bergerak dan terbaca. Adegan 4 bergerak tapi kecil (tile 13-14), dan tile 13 malah kelihatan seperti padang berkabut. Adegan 5 gelap dan hampir statis (tile 16-17). Kredit tampil di ketiganya.
- (c) Adegan 4: **lolos**. Gak ada tabrakan (still625, tile 13-15). Panel sudah pudar sebelum balon 2 mulai.
- (d) "Killed You/Power 17" gak disorot: **lolos** (still720).
- (e) Baris kode: **gagal sebagian**. Baris 1 terpotong jadi "…kuat, lemah," lalu "takut }, ingatan }" tanpa indentasi (tile 19-22). Baris 2-4 muat.
- (f) Frame beku: ada yang **mencurigakan**. f1124-1173 (tile 26→27) sekitar 1,6 dtk gak ada hal baru. f±1000-1038 (tile 23) cuma judul. Tile 16-17 klip hampir sama.
- (g) Penutup: **lolos**. Ajakannya persis standar, ada lockup, handle, sumber dan kredit.

## Masalah dan perbaikan
**B1 (berat), ruang kosong.** Bagian kosong harus diisi konten, jangan cuma digeser. Perubahan di kode:
- S7: kartu dimunculkan lebih cepat (`d=56` jadi `d=8-12`), font NodeAuto 40→46, Piala 72→110, kartu Ugrat lebar penuh 868.
- S2: node 300x318 jadi 400x420, ikon 170→230.
- S3: jarak baris tabel 112→140, Node 460→560.
- Panel klip pakai lebar penuh (lihat B2).
- Target: di tiap adegan, isi sampai y≥1500 sejak detik pertama.

**B2 (berat), klip kecil.**
- a4: Panel `w=520 h=293` jadi `w=862 h=485`, area 357 jadi ±550.
- a5: Panel `w=560 h=315` jadi `w=862 h=485`. Tangga chevron dipindah ke kartu Grukh atau dihapus. Rate 0,4 dinaikkan, atau cek bagian 58-60 dtk supaya geraknya lebih banyak. "Power 17" tetap gak disorot.
- S1: Panel 720 jadi 862.

**R1 (ringan).** Ekor adegan 7 nyaris diam. `pudar = pr(t,120,142)` diubah jadi `pr(t,120,170)`, lalu tambahkan kedip slot sampai t±185.

**R2 (ringan).** Baris kode terbungkus. Pakai hanging indent (`paddingLeft:'2ch', textIndent:'-2ch'`), atau pecah manual sebelum `sifat:` dengan indent 2 spasi. Teks JSON tetap.

**R3 (ringan).** Balon 2 sudah diketik waktu VO masih membacakan balon 1. Mulai b2 setelah nyala1 turun (±t204).

**R4 (ringan).** Label abu `C.redup` 28 px (misalnya "Paten US…", "Saran late30_studio") dinaikkan ke 30 px atau pakai warna krem 80%.

**R5 (ringan).** Label contoh ST(2,4) tampil di adegan 4 dan 5 padahal gak ada di teks slide 4/5. Labelnya tetap dipakai, tapi minta Satpam mencatatnya sebagai pengecualian.

**K1, K2 (syarat bukti).**
- Setelah perbaikan, render still 560/590 untuk cek "Retreating".
- Putaran 2 butuh lembar kontak tiap 0,5 dtk atau strip 10 fps di sekitar transisi dan adegan 7.
- Audio (pengucapan "Warner Bros", sinkron balon) harus didengar Sari atau owner.

Yang sudah benar dan jangan diubah: kredit, label kejujuran, cek (c)/(d)/(g), urutan cerita, dan hook di frame 0.
