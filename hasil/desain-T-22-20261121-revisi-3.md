# Desain T-22 (late30, 21/11) revisi 3 (v3)

HTML: carousel/karya/T-22-20261121-v3/index.html (basis v2). Render: hasil/carousel-T-22-20261121-v3/.
Naskah: hasil/naskah-T-22-20261121-v3.json, sha256 312173196a62e7712bbe28634dfcc5c3f83186aed9cec9bb80df5a757b0256d3 (tidak diubah).

## Perbaikan
1. Slide 2: paragraf top 500; svg rak top 750, tinggi 400, viewBox 0 0 936 400, rect latar 400. Tidak menimpa lagi.
2. Slide 4: URL line-height 70px, top 185, left 96, lebar 900; kini di tengah pil.
3. Slide 4: sprite translate(300 438) scale(1.6), simbol #sprite berasal dari 0,0, kaki di y540 (di atas tanah). Tambah platform krem kecil di kiri (x90, y470).
4. Slide 3: bilah y950 jadi y900 (di dalam panel y290), centang ikut naik 50 px. Slide 2: bintang pil tampil sejak 0 dtk (delay 0).

## Cek
- Render: 6 slide, total_temuan 0.
- cek-naskah.py: lolos true (QC hasil/carousel-T-22-20261121-v3/qc.json).
- Dilihat mata: hp-02, hp-04, slide-03. Slide lain tidak diubah dari v2.

## Catatan jujur
- Batas naskah yang dicatat Kritikus (penutup tanpa janji cover, dua Follow, kalimat README) tidak bisa saya ubah; butuh naskah v4 dari Sari.
- Gerak: hanya diperiksa lewat CSS, bukan MP4. Belum lewat Kritikus putaran 3.
