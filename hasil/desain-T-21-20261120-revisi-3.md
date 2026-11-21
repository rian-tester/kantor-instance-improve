# Desain T-21-20261120 revisi 3 (v3, terakhir)

Naskah beku: hasil/naskah-T-21-20261120-v2.json, SHA256 76277aedaa35d2b7686dd05fa2c35bcddce8cb6a2405961ff96a2607bcb75856 (teks tidak diubah).
HTML: carousel/karya/T-21-20261120-v3/index.html (html_sha256 074656916d06470f234f242c7fad4110d6862c47b699ec8c4b6337b07ae4285d).
Render: hasil/carousel-T-21-20261120-v3/ (kontak, slide-01..06, hp, grid, strip, qc.json).
Mesin: render 0 temuan; cek-naskah lolos (qc_sha256 0c4ec7da978c64d1fd561fc5bb9d930a26806014d2db7a7758f6b5e1fe20d8a5).

## Perubahan dari v2 (kritik putaran 2)
- Cover: segel 500 px (x508-1008, y215-715, crop viewBox); lembar sertifikat navy2 420x300, bingkai putih 6, tiga garis, miring -6 derajat, tanpa teks/centang; segel menimpa sudut kanannya. Subjudul dua blok span "Kuotanya 1,35 juta." / "Geser untuk cek syaratnya." (teks sama, spasi tetap di antara).
- Gerak cover: sertifikat meluncur dari kiri 0,5 dtk; segel mengecap 1,4 ke 1 (0,5 dtk mulai 0,5); cincin titik berputar 360 derajat 1,2 dtk mulai 0,9 lalu berhenti; inti emas 1,0; garis emas 1,5 dtk. Teks diam. Strip cover dilihat: urutan terbaca.
- Slide 2: segel crop viewBox, 84 px, 8 kolom space-between, jarak baris 28.
- Slide 4: panah kanan berujung x 750 (v2 menempel); garis abu di ponsel jadi bidang navy bertitik emas 12 px radius 14 (190x44).
- Slide 5: batang rounded 10 px seragam 180 px; kotak kosong 35%, terisi emas 60%.
- Slide 6: judul turun 24 px; maskot margin 56.
- Pelat logo slide 1 dan 6: titik samar hilang (clip-path 1 px bawah pada gambar logo).
- Pelajaran ukuran 220/96/48/36 dan pelat logo 400x120 dicatat di brand/sistem-desain-autoaja.md.

## Peta (tipe | jangkar | motif)
1 cover | pertanyaan 96 | lembar sertifikat + segel + logo asli
2 angka | "1,35 juta" 220 | 40 segel kecil (segel: slide 1 dan 2)
3 daftar | "Cek empat syarat ini" | empat kotak emas bertitik
4 isi | "Daftarnya online lewat SiHalal" | alur ponsel > pendamping > dokumen
5 cara | "Cek daftar lengkapnya dulu" | daftar periksa 15 butir
6 penutup | "Masuk kriteria atau belum..." | logo asli + maskot + panel ajakan

## Penyimpangan jujur
- Sertifikat cover di left 124 (bukan 72) agar benar-benar tertimpa segel; dengan x72-492 tidak ada tumpang tindih. Tepi kiri sertifikat tidak rata margin 72 (sekitar x115).
- Bidang di ponsel slide 4 berwarna navy (#14155E), bukan navy2, karena badan ponsel sudah navy2 sehingga bidang navy2 tak terlihat.
- Grid segel slide 2 tampak x 78-1002 (isi segel 78/100 dari kotak 84), bukan tepat 72-1008; selisih 6 px per sisi.
- Maskot slide 6 berakhir sekitar y 1204 (bukan 1180) karena judul diturunkan 24 px; tidak menabrak nomor 6/6.
- Batang slide 5: panjang 180 px, ujung kanan kolom 3 di x 964 (dalam margin).
- Subjudul cover memakai dua span block; text DOM tetap sama menurut cek-naskah.
- Dibuka: kontak, slide-01 sampai 06, hp-01, strip-01. hp-02..06, grid, strip lain tidak dibuka satu per satu. Gerak cakupan CSS sekali jalan, bukan MP4, bukan loop, bukan standar Ale penuh. Tidak ada skor sendiri.
- Font Liberation Sans lokal belum dikonfirmasi owner. Catatan Kritikus soal janji "15 poin" di cover: naskah beku, buat Satpam.
