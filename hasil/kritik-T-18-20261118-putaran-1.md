# Kritik T-18-20261118 (autoaja.agency, pembiayaan UMi), putaran 1

Putusan: **BELUM LOLOS** (cakupan diam, bukan setara Ale penuh). Tidak ada masalah berat, tetapi empat skor di bawah 4.
Dibuka: kontak, grid, slide 1 sampai 6, hp 1 sampai 6, strip 1 sampai 6, qc.json (0 temuan mesin), HTML, desain, naskah beku v2 (hash cocok), Satpam putaran 2. File PERAN-kritikus.md tidak ada di peran/, jadi aku memakai rubrik di tugas dan SKILL carousel.

## Skor
| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Satu judul 96 px per slide, frasa emas jelas. Catatan: cakram tanda tanya cover menarik mata dulu. |
| kebaca_hp | 4 | Semua terbaca di HP 412 px. Wordmark cover kecil di grid. |
| ritme | 3 | Slide 2 dan 5 hampir kembar. Cover tanda tanya generik. Penutup ada celah kosong. |
| konsistensi | 4 | Margin, garis, nomor stabil. Token HTML beda dari dokumen sistem, tiga gaya panel. |
| orisinal | 3 | Terasa template infografis, ikon generik, koin slide 2 terbaca rambu minus. |
| brand | 3 | Cover tanpa dunia brand, maskot kecil dan WA di penutup. dunia_brand dan brand_tanpa_footer = tidak. |
| gerak | 1 | Diam, strip identik. Dicatat 1, tidak dihapus. |
| craft | 3 | Mesin nol, tetapi janda "usaha." (slide 2), ikon slide 4 condong, kaca pembesar lepas, celah slide 6. |

Pertanyaan wajib: semua ya kecuali dunia_brand dan brand_tanpa_footer (tidak). Detail ada di JSON.

## Masalah per slide
1. **Cover**: cakram 460 px dengan tanda tanya emas lebih berat dari judul dan generik. Kecilkan ke sekitar 340 px atau hubungkan dengan isi. Wordmark 36 px naikkan ke 44 sampai 56 px agar terbaca di grid dan cover ketahuan milik siapa.
2. **Slide 2**: ikon "koin" terbaca seperti rambu minus. Gambar ulang koin atau tumpukan koin. Janda "usaha." di baris keempat: text-wrap balance atau lebar 900 px. Kekosongan kanan ikon, layout nyaris kembar slide 5.
3. **Slide 3**: baik. Ratakan pecah baris ("bank" sendirian, "pemerintah lain") dengan balance dan tinggi baris seragam.
4. **Slide 4**: ikon condong kiri. Bank mepet kiri, coretan emas keluar margin 72 px, kanan kosong sekitar 175 px. Geser grup ikon sekitar 45 px ke kanan hingga seimbang.
5. **Slide 5**: kaca pembesar melayang lepas dari teks dan kotak. Pindahkan ke atas kotak catatan atau perbesar sebagai latar terpotong. Kotak catatan sebaiknya panel emas penuh bertulisan navy agar jadi penegas kedua dan beda dari slide 2.
6. **Slide 6**: celah kosong sekitar 160 px antara panel komentar dan Follow. Rapatkan panel, perbesar maskot (sekitar 380 px). Ponsel WA di tangan maskot kurang nyambung topik, tetapi itu aset asli owner, jangan digambar ulang. Samakan gaya tiga panel. Follow tidak dinilai (keputusan owner).
7. **Dokumen**: token HTML (#1E2155, #2C2C64, ukuran 44 px) tidak sama dengan brand/sistem-desain-autoaja.md (#14155E, #2B2C8C, empat ukuran). Satukan, dan minta Sari konfirmasi font pengganti dan emas ke owner.

## Catatan untuk Satpam (naskah tidak diubah)
- Slide 4 baris pertama paragraf mengulang judul.
- Slide 5 "Syarat terbaru, coba cek langsung ke lembaga penyalurnya." berbentuk potongan.

## Catatan jujur
- Fakta dan sumber kupercayai dari tabel Satpam putaran 2, sumber asli tidak kubuka ulang sendiri. Cek-bahasa nol juga dari Satpam, tidak kuulang.
- Setelah revisi render, kritik ini tidak berlaku dan hash harus dicocokkan ulang. Sari wajib jalankan node alat/cek-kritik.mjs setelah putaran berikutnya. Untuk putaran ini alat memang akan menolak (lolos=false), itu benar.
