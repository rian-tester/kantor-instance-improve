# Avatar late30_studio v5 (T-02, putaran tambahan khusus avatar)

Hanya avatar. Lockup tidak diubah: kontak.png memakai lockup v4 apa adanya (dirujuk dari ../logo-late30-svg-v4/). v4 dan versi lain tidak disentuh. SVG murni, tanpa font/URL luar, palet tetap (#11131A, #F5F2EA, #FF3B5C, #FFC93C; terang #E0203F dengan kontur kuning gelap).
Pembuat: `_alat/gen.mjs`, render: `_alat/render.mjs`.

## File
- avatar-gelap / avatar-terang (.svg + .png 1024 px): versi utama, untuk 110 px ke atas
- avatar-kecil-gelap / avatar-kecil-terang (.svg + .png): varian khusus 64 px ke bawah
- kontak.png: avatar 220/110/48 px gelap dan terang (utama, kecil, v4 lama sebagai pembanding) plus lockup v4

## Yang diubah per butir
1. "0" jadi oktagon simetris. Penyebab "D" di v4: potongan sudut kanan atas ikut miring mengikuti sisi kubus sehingga jadi hampir datar dan terbaca siku. Sekarang potongan sudut dihitung dengan kompensasi kemiringan sisi: keempat sudut terpotong sekitar 45 derajat di layar, bentuknya sama dengan "0" wordmark.
2. "3" dirapikan. Titik path digambar ulang (bahu atas, bahu bawah, palang tengah) dengan potongan sudut yang juga dikompensasi, jadi tidak ada lagi tonjolan atau potongan landai kasar. Tebal stroke "3" dan "0" sama (8 unit, varian kecil 9,5). Gumpalan kiri atas hilang.
3. Bobot kawat turun. Garis kawat 6 jadi 3,6 (kontur 3 lebih tebal dari garis), simpul 10 jadi 7, rombus kawat sedikit lebih kecil dan lebih rendah. Angka sedikit lebih tebal dan lebih besar di sisinya. Mata sekarang jatuh ke "30" dulu.
4. Uji 110 dan 48 px (kontak.png). Di 110 px "30" terbaca jelas. Di 48 px utama, "30" terbaca sebagai angka, bukan lagi dua gumpalan. Varian kecil (kecil-*): kawat tanpa simpul dan angka lebih tebal, dipakai untuk 64 px ke bawah (foto profil kecil, favicon).

## Masalah yang masih terlihat
- Di 48 px, "3" masih rapat; terbaca "30" terutama karena "0" jelas dan konteks nama. Varian kecil sedikit lebih tegas tetapi kawat tanpa simpul kehilangan kesan mode edit 3D.
- Varian kecil gelap: sudut kiri atas "3" (angka gelap) hampir menyentuh tepi sisi merah, menyatu dengan latar gelap.
- "3" miring mengikuti sisi dan lengannya terpotong miring, tidak sebersih "3" tegak di wordmark.
- Kontras angka/merah: gelap 5,33; terang 4,22 (krem di #E0203F), sama dengan v4, tidak dihitung ulang.
- Tidak dibuka di latar foto.
