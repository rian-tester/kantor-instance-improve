# Desain T-21-20261120 revisi 2 (v2)

Naskah: hasil/naskah-T-21-20261120-v2.json, SHA256 76277aedaa35d2b7686dd05fa2c35bcddce8cb6a2405961ff96a2607bcb75856 (teks tidak diubah).
HTML: carousel/karya/T-21-20261120-v2/index.html. Render: hasil/carousel-T-21-20261120-v2/ (kontak, slide-01..06, hp-01..06, grid, strip-01..06, qc.json).
Mesin: qc 0 temuan; cek-naskah lolos (html_sha256 8368b74b78d97034f45e83589dea7da1394393205cae9cfffafdafb5bb0daa7a, qc_sha256 116da555b10ef2c915e3ad39737c063fcc94541563bf3954557395ca43a27432).

## Perubahan dari v1 (kritik putaran 1)
- Semua slide: .src 36 px, line-height 48, satu baris, data-kecil dihapus. Ukuran jadi empat tingkat: 220/96/48/36.
- Slide 1: logo asli horizontal-trans-crop-logo.png di pelat putih 400x120 radius 28 (logo 336 px) kiri atas; segel 600 px rata kanan (x 408-1008, y 170-770); margin subjudul 96 jadi 56; subjudul max 936 dan balance. Tanpa centang, tanpa logo halal/bulan sabit.
- Slide 2: segel 104 px, 8 kolom penuh 936 px (sisa ruang dibagi rata, gap vertikal 12). Segel tanpa centang (titik navy).
- Slide 3: kotak emas solid 84x84 radius 22, titik navy 20 px, muncul berurutan 0,5/0,9/1,3/1,7 dtk.
- Slide 4: ilustrasi naik (y 737-1167), ponsel 290x420, dokumen 240x360, panah 56 px; lensa polos, stempel emas bulat polos 88 px.
- Slide 5: susunan dibalik: daftar 15 butir di atas (kotak 64, pitch 84, empat emas solid tanpa centang), judul di y 620 (bukan 660, karena paragraf empat baris akan lewat y 1170), garis, paragraf (berakhir sekitar y 1100).
- Slide 6: logo asli di pelat sama; .spasi dihapus; baris maskot margin-top 72; maskot 360 px (bawah sekitar y 1196, di bawah batas isi 1170 sedikit tapi di atas nomor/area aman; QC nol).
- Gerak cover: segel scale 0,4 > 1,12 > 1 (0,6 dtk), inti emas muncul 0,7 dtk (pengganti centang tergambar, karena centang dilarang di slide 1 sampai 5), garis emas tumbuh 0 ke 140 px (0,5 dtk mulai 1,3). Teks diam; strip 3 dan 5,5 dtk identik.

## Peta (tipe | jangkar | motif)
1 cover | judul 96 pertanyaan | segel besar + logo asli
2 angka | "1,35 juta" 220 | 40 segel kecil (segel: slide 1 dan 2)
3 daftar | "Cek empat syarat ini" | empat kotak emas bertitik
4 isi | "Daftarnya online lewat SiHalal" | alur ponsel > pendamping + lensa > dokumen berstempel
5 cara | "Cek daftar lengkapnya dulu" | daftar periksa 15 butir (kotak emas: slide 3 dan 5)
6 penutup | "Masuk kriteria atau belum..." | logo asli + maskot + panel ajakan

## Catatan jujur
- Logo di cover/penutup berupa gambar, jadi teks wordmark "autoaja.agency" dari naskah ditaruh di span transparan (opacity 0) di atas pelat agar teks DOM sama dengan naskah. Kalau Satpam/Kritikus menganggap ini tidak pantas, alternatifnya naskah cover/penutup tidak memuat wordmark teks (keputusan Satpam).
- Slide 6: maskot 360 px membuat bawahnya sekitar y 1196, lebih rendah dari anjuran 1170 di kritik, karena logo di pelat (120 px) lebih tinggi daripada wordmark lama. Tidak bertabrakan dengan nomor 6/6.
- Catatan kata Kritikus (usul subjudul cover) tidak diterapkan: naskah beku, buat Satpam.
- Cakupan gerak: CSS sekali jalan, bukan loop, tidak mengaku standar Ale penuh. Font Liberation Sans lokal belum dikonfirmasi owner. Tidak ada skor sendiri.
- Dibuka: kontak, slide-01/03/04/05/06, hp-02, grid, strip-01. Slide-02, hp lain dan strip lain tidak dibuka satu per satu.
