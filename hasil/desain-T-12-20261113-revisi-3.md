# Desain T-12 late30_studio, revisi 3 (putaran terakhir)

HTML: carousel/karya/T-12-20261113-v3/index.html
Render: hasil/carousel-T-12-20261113-v3/ (kontak, grid, slide-NN, hp-NN, strip-NN, qc.json)
Teks: hasil/naskah-T-12-20261113-final-v2.json, SHA256 5f7591a256eddde4c47fde62d9a6c6b53a95e2827741a9d09fae24758737f4bd (hash diverifikasi sebelum kerja).
QC render: 0 temuan. cek-naskah: lolos (html_sha256 terakhir 80de954f...). v1 dan v2 tidak disentuh.

## Yang diubah
- S1: judul 88 px (pecah baris sama); denah baru 628 px tinggi: alien berkepala memanjang bergaya helm berduri (lebar 227 px, buatan sendiri), kerucut menjangkau celah pintu dan masuk ruangan, bidik kuning besar di ruangan sebagai jawaban visual, tanda tanya di ujung kerucut, lockup 300 px di lorong.
- Ukuran judul semua slide jadi 88 px supaya tetap empat tingkat (88/40/32/28).
- Cincin konsentris: hanya S2 kanan dan S4. S6 petak 2 diganti lima batang suara mengecil (bukan cincin).
- S3: kepala kiri kuning (pin + dua kotak, sama dengan S2), kepala kanan pink putus-putus; garis bawah "gak tahu" offset 20 px tebal 8 px, ekor "g" tidak menembus (offset diminta 14, dinaikkan karena 14 masih menyentuh ekor g).
- S6: petak jadi 380 px, nomor 1-2-3 digambar sebagai garis SVG (bukan teks, jadi teks naskah tidak bertambah), jarak 60 px petak ke batang merah, lockup 360 px dirapatkan ke ajakan (ajakan 40 px tebal merah, tetap lebih berat).
- S2: kabel pink melengkung ke bawah dengan simpul tengah mengisi ruang kosong, ditambah kabel kuning atas yang lama.
- S4 dan S5: teks diganti ke final-v2 (hanya dua slide ini yang berbeda).

## Peran slide
1 cover (denah, jangkar judul) | 2 poin (node+kabel) | 3 fakta (dua panel banding) | 4 poin visual (kerucut makin terang) | 5 poin (jejak memudar) | 6 penutup (tiga petak, ajakan, lockup).

## Gerak (CSS, sekali, selesai di bawah 3 dtk, lalu diam; teks diam; prefers-reduced-motion mematikan semua; kondisi akhir = statis)
S1 kerucut menyapu sekali lewat celah lalu bidik berkedip; S2 kabel tergambar; S3 bidik kiri berkedip; S4 kerucut makin terang + panah tergambar; S5 titik memudar bertahap; S6 petak muncul berurutan. Strip antar-frame berbeda sudah dilihat di S1, S2, S6. Ini cek CSS, bukan video.

## Kelemahan sisa (jujur)
- Alien S1 masih kecil dibanding bidang denah dan bergaya geometris; bisa terbaca seperti roket berduri, bukan makhluk. Tidak meniru materi resmi, tapi karakternya belum kuat.
- Cover hanya ada satu fokus kuat (kerucut kuning); tidak diuji kontras mata di atas foto karena tidak ada foto.
- S6: jarak teks isi ke petak dan ruang kosong di bawah lockup cukup lebar.
- S5 memakai tipe jejak titik yang sudah terpakai di S6 (petak 3), maksimal dua slide terpenuhi tapi motifnya mirip.
- Bidik S1 berkedip hanya sekali sehingga bisa terlewat bila slide dibuka lambat.
- Tidak ada foto; tidak diberi skor.
