# Desain T-12-20261113 revisi putaran 2 (v2)

HTML: carousel/karya/T-12-20261113-v2/index.html (v1 tidak ditimpa). Render: hasil/carousel-T-12-20261113-v2/.
Teks: hasil/naskah-T-12-20261113-final.json, SHA256 00d4041d736003c64ec325777345cb05cb1ce99dcc349d54041984d012a22fbd (diverifikasi). Tidak ada kata berubah.
QC mesin: 0 temuan. cek-naskah: lolos (html sha 518dfee9...f69a79).

## Yang diubah
1. S1 cover: judul pecah "Alien di / Alien: Isolation / gak tahu / posisi pastimu" (lewat br, teks DOM tetap). Alien 1,8x (dari 1,3), kerucut 1,54x (dari 1,1), lockup 238 px (dari 250 tapi sekarang di pojok kecil, bidang 262 px), bidik dan tanda tanya tersisa.
2. Motif: siluet alien hanya S1 dan S4. S2 ikon abstrak (pohon perilaku pink vs cincin posisi kuning dengan dua titik), kabel 216 px dengan titik tengah, kepala node berisi pin + dua penanda. S3 bidik kiri vs lingkaran putus-putus + tanda tanya kanan, tanpa alien; penanda kiri-kanan lewat bentuk (bar kepala solid kuning vs bar putus-putus). S5 tanpa alien, jejak titik besar (r 42) memudar plus panah garis waktu mengisi ruang bawah. S6 petak: jam singkat, cincin kecil, jejak pudar (tanpa alien); ajakan merah tebal di bawah batang merah, lockup dikecilkan jadi 400 px, petak 290 px tinggi.
3. S4: tiga baris alien + kerucut makin terang atas ke bawah, panah kuning tebal sebagai urutan waktu (segitiga dibuang), cincin suara di zona terpisah kanan.
4. Gerak CSS bermakna (sekali, selesai maks 3 dtk, lalu diam; kondisi akhir = tampilan statis): S1 kerucut menyala lalu bidik berkedip; S2 kabel tergambar; S3 bidik berkedip pelan sekali; S4 kerucut menyala bertahap lalu panah tergambar; S5 titik memudar bertahap dari terang; S6 petak muncul berurutan. Teks tidak bergerak. prefers-reduced-motion mematikan semua. Strip-01..06 dibuka: S1, S2, S3, S4, S5, S6 frame berbeda (S4 dan S5 dicek langsung).

## Tipe, jangkar, motif
1 cover | judul 96 | alien, kerucut, bidik, tanda tanya, lockup
2 poin | judul 96 | node+kabel
3 fakta kuning | judul 96 | bidik, tanda tanya (dua panel)
4 poin visual | judul 96 | alien, kerucut, cincin suara
5 poin | judul 96 | jejak titik
6 penutup | judul 96 + ajakan 40 | jam, cincin suara, jejak titik, lockup
Motif maksimal dua slide. Lima dari enam tipe.

## Kelemahan sisa (jujur)
- Judul cover 4 baris menghabiskan ruang; tidak mungkin "gak tahu posisi pastimu" satu baris di 96 px. Cover terbaca di grid tapi ilustrasi ikon kecil di grid.
- Alien tetap siluet sederhana (lonjong + garis); belum ikon khas. Kerucut cover menyentuh ujung kanan area, ruang kiri atas agak kosong.
- S2 ruang tengah antar node kosong; kabel hanya di kepala node.
- S3 bar penanda kepala cuma bentuk, tanpa teks "tahu/gak tahu"; pembaca mengandalkan judul.
- S6 ruang krem tengah agak longgar; petak jam/cincin tanpa label teks (teks tak boleh bertambah), maknanya bergantung kalimat isi.
- Pengecekan HP dari hp-NN saja; kontras di atas gradasi kerucut dicek mata, tidak ada teks di atasnya.
- Satpam sedang memeriksa hash final; belum ada catatan lolos saat desain ini ditulis.

## Cakupan gerak
Gerak CSS ada di 6 slide dan nyata terlihat di strip; bukan video. Tidak diklaim setara Ale penuh (loop utuh tidak ada: setelah masuk, diam). Mode reduced-motion = statis.
