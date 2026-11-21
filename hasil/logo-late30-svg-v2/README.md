# Logo late30_studio v2 (T-02): kubus isometrik + wordmark "late30"

Versi lama (`hasil/logo-late30-svg/`) tidak diubah. Semua dibuat dari garis/bentuk SVG: huruf dan angka digambar sendiri, tanpa font, tanpa URL luar, tanpa AI gambar. Bukan salinan logo lain.

## File
- `lockup-A-gelap.svg/.png`, `lockup-A-terang.svg/.png`: kubus + "late30", sisi kiri berisi angka 30 (SARAN).
- `avatar-A-gelap.svg/.png`, `avatar-A-terang.svg/.png`: 1:1 penuh (512 SVG, 1024 PNG), IG memotong bulat.
- `lockup-B-*` dan `avatar-B-*`: varian angka 30 di sisi atas kubus (alternatif).
- `kontak.png` (kontak.html): lockup gelap + terang, avatar 220 px dan 110 px bulat, varian A dan B.
- `_alat/gen.mjs` dan `_alat/render.mjs`: pembuat SVG dan render PNG (bisa dijalankan ulang).

## Alasan perubahan (dari kritik Kritikus)
1. Avatar anonim dan mirip ikon kubus 3D generik: sekarang angka 30 digambar di sisi kubus dengan perspektif isometrik (digambar dengan transformasi affine pada bidang sisi), jadi avatar memuat nama dan beda dari ikon "3D object".
   Saran: varian A (angka di sisi kiri). Sisi tegak itu lebar dan angkanya tegak, tetap terbaca di 110 px. Di varian B (sisi atas) angka miring dan lebih kecil; di 110 px jadi tekstur, dan "3" mirip "E".
2. Palet tetap: #11131A, #F5F2EA, #FF3B5C, #FFC93C. Versi terang: atas kubus kuning tua #E8A800 (bukan pink semua), sisi kiri #E0203F, sisi kanan #9E1A33, "late" gelap, "30" #E0203F. Angka di sisi kubus: gelap di atas pink (gelap) dan krem di atas merah (terang).
3. "a" dan "e" dulu sama-sama blok bolong (satu putaran 180 derajat dari yang lain). Sekarang "a" lebih sempit, lubang di kiri-bawah; "e" lebih lebar, lubang di atas. Jarak "late" ke "30" juga dilebarkan sedikit supaya dua kata terpisah.
4. Angka 30 pada kubus memakai garis lebih tebal (13 dari 100) agar tidak hilang di 110 px.

## Masalah yang kulihat
- Di 110 px angka 30 di kubus terbaca, tapi kecil dan "3" gaya blok mirip "E" terbalik. Nama "late" tetap tidak ada di avatar, hanya "30"; sisanya bergantung pada nama akun.
- Kubus isometrik tetap konsep umum; kekhasannya kini dari angka 30 + palet. Belum diuji kemiripan merek ulang, Kritikus perlu cek.
- "a" dan "e" kini beda tapi masih satu keluarga blok; perlu mata Kritikus.
- Sisi kanan kubus kosong (ruang untuk dipakai nanti, misalnya "late" kecil, belum diisi agar tidak ramai).
- PNG lockup berlatar transparan; avatar PNG berlatar penuh.
