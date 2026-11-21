# Desain T-27 (late30_studio, tayang 25/11/2026), revisi 2

Naskah beku: hasil/naskah-T-27-20261125-v2.json, SHA256 99cf7ffb6d4424273546dac8c7027bf91baddcc5c1ae061b84665925f938bfd4. Nol kata diubah.
HTML: carousel/karya/T-27-20261125-v2/index.html (sha256 c5d294f63846598c7a27c621077bcf9b2f82bc24e173187dd35376c1886ae4e3). Render: hasil/carousel-T-27-20261125-v2/.

## Perubahan dari kritik putaran 1
- Cover: terminal selebar kolom (936) + tiga kartu template 288x280 (sebelumnya 140x250), ruang kosong terisi, kabel tinggal satu ke kartu terpilih, lockup di bawah. Centang dihapus dari cover.
- Motif maks 2 slide: jendela berbilah pin = slide 1 dan 3; kartu template + wajah piksel = slide 1 dan 5; centang = slide 4 dan 5; lockup = 1 dan 6. Slide 6 tanpa jendela/wajah/centang (bilah alamat + adegan blok + tanda plus); slide 4 tanpa jendela (tiga kontrol formulir terpisah).
- Slide 3: kode satu baris 40 px mono (muat 936, terbaca di HP), jarak judul-isi 52 px, terminal krem diisi keluaran menunggu.
- Slide 4: formulir konkret (radio, dropdown, segmen) + bilah unduh berujung centang, tanpa teks di gambar; pita kosong bawah hilang.
- Slide 5: centang menyatu sebagai label di kotak; kartu keluar menyebar; susunan judul-visual-isi (beda dari 3 dan 4).
- Slide 6: lockup 480 px (sebelumnya 400), bidang krem lebih tinggi.
- Slide 2: sub dan slab diberi ruang, bintang besar, angka berdiri di slab sendiri.

## Peta (tipe | jangkar | motif)
1 cover | judul 96 | terminal+kabel, kartu template, wajah, lockup
2 fakta | judul 96 + angka 40,7 ribu | bintang raksasa, slab gelap
3 poin visual | judul 96 | terminal krem (kode satu baris)
4 poin visual | judul 96 | formulir + bilah unduh + centang
5 poin | judul 96 | kotak paket + kartu + centang
6 penutup | judul 96 + ajakan 40 | bilah alamat, blok, plus, lockup
Lima tipe sistem. Ukuran 96 / 40 / 28 (kode dipakai 40, tingkat sama dengan isi).

## Hasil cek
- Render: 0 temuan, gerak 6/6. qc-ringkas: nol.
- cek-naskah: lolos (html sha di atas, qc sha fc548262...).
- cek-bahasa: [].
- Dibuka sendiri: slide 1-6, grid, kontak, hp-03 (slide 4/5/6 dan slide 1-3 sudah dilihat lewat kontak/grid).

## Yang tidak dikerjakan / batas jujur
- Sub cover tetap 40 px (tidak 44-48): sistem hanya mengizinkan tingkat 40; ukuran ekstra menambah tingkat kelima.
- Angka 40,7 ribu tetap 96 px (setara judul): sistem tidak punya tingkat angka lebih besar; menonjol lewat slab gelap, bintang besar dan warna kuning.
- Sub slide 2 dan 3 tiga baris (isi 33 kata di slide 2, 5; naskah beku).
- Masalah teks (judul cover tanpa Phaser, kata slide 1/4/5/6) tidak disentuh.
- Loop gerak belum terbukti (strip bukan video). Cakupan gerak: CSS saja.
- Tanda plus di slide 6 hanya blok adegan; tidak berarti apa-apa selain dekorasi adegan game.
