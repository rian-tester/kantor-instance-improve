# Desain T-08-20261110, revisi 4 (v4, di luar batas 3 putaran, atas permintaan owner)

HTML: carousel/karya/T-08-20261110-v4/index.html
Render: hasil/carousel-T-08-20261110-v4/ (slide-01..06, hp, strip, kontak, grid, qc.json)
Naskah: hasil/naskah-T-08-20261110-final.json, SHA256 9f78ff9fa3a41f1693bf4b01c143cd94fdb6cec2b23181845594141a6d8f1020 (cocok). Teks tidak diubah.

## Apa berubah dari v3
- Slide 1 (cover): buku catatan karangan diganti maskot semut astronot asli (mascot_original_V2) + angka 3 emas (diperkecil) + logo horizontal asli di pelat putih. Logo asli navy transparan, jadi wajib di atas pelat putih (di atas navy tidak terbaca).
- Slide 6 (penutup): buku centang diganti logo asli (pelat putih) + maskot terbang (flying-removebg). Ini menutup masalah berat putaran 3 (penutup tanpa dunia brand, brand cuma wordmark teks).
- Slide 2-5 tidak diubah, sengaja tanpa maskot (maskot di 2 dari 6 slide).
- Aset dipanggil lewat path relatif dari masuk/autoaja-aset/ (tanpa cp/mv, tanpa unduhan). Artefak kotak kecil di pojok kiri-atas berkas maskot dipotong dengan clip-path. Tepi kiri berkas flying (garis kecepatan terpotong) disamarkan dengan mask gradasi.
- Peta motif: maskot 1,6; logo 1,6; angka raksasa 1,3; koin 2,5; panah 2,4; dompet 4,5. Tak ada motif lebih dari dua slide. Tipe: cover, poin, angka, langkah, rumus, penutup.
- Sempat ada overflow slide 6 (CTA menabrak nomor 6/6) setelah panel membesar; sudah dirapikan (panel 300 px).

## Warna dari aset
Tidak bisa diukur piksel (tidak ada alat sampel warna, tanpa kode bebas). Dari mata: navy logo dan jas maskot terlihat sedikit lebih terang dan abu dari #14155E (kira-kira #1F2060), emas pada bintang/list jas mirip #E8A33D, wajah maskot oranye lebih hangat dari emas. Perkiraan, bukan ukuran. Palet tetap #14155E / #2B2C8C / #E8A33D. Panel maskot memakai navy2 supaya jas navy maskot terpisah dari latar. Mohon owner/Sari konfirmasi hex asli.

## QC
- node carousel/render.mjs: total_temuan 0, 6 slide, gerak 6.
- cek-naskah.py: lolos true. html_sha256 6e91a062932440ac1eb434dac63eef4d9bf2190d1a8ee89197dba887916d7ca3, qc_sha256 6aae785720578f8e9c8a7e62a5e0d8b08ad95c37bf9fcd55a7dccd719ad633da.
- Dilihat dengan mata: slide 1, slide 6, hp-06, grid, kontak, strip 01 dan 06. Slide 2-5 sama seperti v3 (dilihat di kontak). Kritik diri 4 putaran render (overflow s6, jepitan s1, antena maskot terpotong, artefak pojok).
- Cakupan gerak: cover (3 digambar, maskot masuk) dan penutup (maskot terbang masuk) lalu diam; strip hanya cek CSS, bukan MP4.

## Masalah tersisa
1. Tidak ada fakta bersumber (naskah sumber kosong); keputusan Penulis/Satpam, bukan Desainer.
2. Slide 5: rumus koin - dompet = koin tanpa label di atas ikon. Menambah label berarti mengubah teks naskah, jadi tidak dilakukan.
3. Cover memuat dua penanda brand (wordmark teks wajib dari naskah + logo asli); agak ganda tapi wordmark tidak boleh dibuang.
4. Maskot di penutup hanya 300 px dan agak kecil dibanding logo; flying.png sendiri punya tepi terpotong (api di bawah), disamarkan sebagian.
5. Slide 3 angka "1" tetap di x180 (inline dalam "Hal 1 dari 3"); baris yatim slide 4/5 tidak diperiksa ulang secara khusus.
6. Slide 2-5 masih ikon garis generik; brand hanya wordmark. Kontras teks di atas gambar: tidak ada teks di atas foto/maskot, semua teks di bidang polos.
7. Belum dikritik Kritikus dan belum disetujui owner. Tidak ada kiriman keluar/Drive.
