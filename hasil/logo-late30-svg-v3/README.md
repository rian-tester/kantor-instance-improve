# Logo late30_studio v3 (T-02, putaran 2 dari maks 3): kubus isometrik + wordmark "late30"

v2 dan versi lama tidak diubah. Semua dari garis/bentuk SVG, tanpa font, tanpa URL luar, tanpa AI gambar. Hanya satu varian.

## File
- `lockup-gelap.svg/.png`, `lockup-terang.svg/.png`: kubus tanpa angka + "late30" (PNG transparan)
- `avatar-gelap.svg/.png`, `avatar-terang.svg/.png`: 512 SVG, 1024 PNG, memuat angka 30
- `kontak.png` (kontak.html): lockup gelap/terang, avatar 220 / 110 / 48 px bulat (gelap dan terang), lockup 200 px
- `_alat/gen.mjs` (SVG; `node gen.mjs kontras` cetak angka kontras), `_alat/render.mjs` (PNG)

## Perubahan per butir kritik
1. Angka 30 terbaca "3D"/"ED": varian B dibuang. Kubus sekarang monogram: "3" di sisi kiri, "0" di sisi kanan, masing-masing satu sisi jadi jauh lebih besar (tinggi sekitar 66% tinggi sisi, garis tebal). "0" oktagon tertutup tanpa stik tengah (tidak bisa jadi D). "3" bahu bersudut potong, palang tengah lebih pendek dari atas/bawah, supaya tidak jadi E cermin. Wordmark "3" dan "0" di lockup memakai bentuk yang sama.
2. Ciri khas: sisi atas setengah dirender. Segitiga depan terisi, segitiga belakang hanya kerangka kawat, jadi kubus terlihat sedang dirender, bukan ikon 3D bawaan.
3. Lockup: kubus tanpa angka, ukuran lebih besar (tinggi 130 dari 150). Avatar tetap memuat 30.
4. Kontras versi terang (WCAG): puncak lama #E8A800 di #F5F2EA = 1,87:1 (gagal). Sekarang #B87A00 = 3,22:1 (lolos 3:1 untuk grafis). Ini PENGGANTI palet terang yang disetujui (#E8A800); perlu persetujuan owner. Lain-lain terang: #E0203F di krem 4,22:1; angka krem di atas #E0203F 4,22:1; "late" #11131A di krem 16,58:1. Gelap: puncak #FFC93C di #11131A 12,08:1; #FF3B5C di gelap 5,33:1; angka gelap di atas #FF3B5C 5,33:1; "late" 16,58:1.
5. Uji avatar 110 dan 48 px: ada di kontak.png (gelap dan terang, bulat).

## Masalah yang masih kulihat
- Di 48 px "30" masih kecil; terbaca sebagai dua bentuk tebal, 3 dan 0 bisa dikenali tapi tipis. Perlu mata Kritikus.
- "3" (palang tengah pendek, sisi kanan tertutup) masih agak mirip gaya angka 7-segmen/"Ǝ" jika dilihat sekilas.
- Segitiga kerangka puncak kubus bisa terbaca seperti tutup kotak/amplop terbuka; bukan logo merek lain, tapi bukan juga kesan 3D render yang jelas.
- Di lockup kecil (200 px) kerangka kawat puncak tipis (garis sekitar 2 px).
- Warna terang #B87A00 lebih cokelat daripada kuning; menggeser rasa brand di versi terang.
- Kemiripan merek belum diuji ulang; Kritikus perlu cek.
