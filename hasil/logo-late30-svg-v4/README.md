# Logo late30_studio v4 (T-02, putaran 3 dari 3)

Kubus isometrik + wordmark "late30". SVG murni (huruf digambar dari garis, tanpa font/URL luar). v3, v2 dan versi lama tidak disentuh.
Pembuat: `_alat/gen.mjs` (angka kontras: `node gen.mjs kontras`), render: `_alat/render.mjs`.

## File
- lockup-gelap / lockup-terang (.svg + .png, PNG transparan)
- avatar-gelap / avatar-terang (.svg + .png 1024 px)
- kontak.png (avatar 220/110/48 px bulat gelap+terang, lockup besar dan 200 px)

## Yang diubah per butir
1. Ciri khas kubus. Segitiga setengah kerangka dan garis horizontal dibuang. Sisi atas sekarang rombus kawat penuh (tanpa isi, tanpa garis pembagi), tebal garis 6 dari lebar kubus 86,6 (sekitar 7%, kritik minta minimal 4%), dengan empat simpul persegi di sudut (kesan mode edit 3D). Kubus yang sama dipakai di lockup, jadi lockup tidak lagi kotak polos.
2. Avatar. "3" dan "0" di sisi kubus digambar dari titik yang sama dengan "30" di wordmark (bahu bersudut, kanan tertutup, palang tengah menyambung), lalu dimiringkan mengikuti sisi. Tebal stroke "3" dan "0" sama (7,5), dihitung di ruang layar, jadi tidak lagi tebal-tipis. "0" tidak lagi dipotong tepi sisi. Angka diberi ruang lebih lega dari tepi sisi.
3. Warna terang. #B87A00 dibuang. Kuning asli #FFC93C dengan kontur #11131A. Merah #E0203F, angka krem #F5F2EA.

## Kontras (WCAG)
- Gelap: kuning/bg 12,08; angka/sisi merah 5,33; sisi/bg 5,33; teks late/bg 16,58; "30" kuning/bg 12,08.
- Terang: kuning/bg krem hanya 1,37, jadi kuning TIDAK berdiri sendiri; kontur gelap/krem 16,58 dan kuning/kontur 12,08 yang membawa kontras. Merah/krem 4,22 (bidang besar, lolos 3:1); angka krem/merah 4,22; teks late/bg 16,58; "30" merah/krem 4,22.

## Masalah yang masih terlihat
- Di 48 px kawat kuning paling dominan; "30" merah-gelap terbaca sebagai dua bentuk padat, bisa dikenali "30" hanya jika nama sudah diketahui. Tebal angka sudah maksimal yang muat di sisi (sisi kubus hanya setengah tinggi).
- Angka di avatar miring mengikuti sisi; "3" kiri lebih rapat daripada "3" wordmark yang tegak.
- Di versi terang kawat kuning memakai kontur hitam tebal; terasa lebih keras daripada versi gelap.
- Lockup kecil (200 px): simpul kawat tinggal beberapa piksel.
- Lockup PNG transparan: bagian dalam rombus kawat mengikuti latar.
