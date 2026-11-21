# Desain T-08 20261112, revisi 2 (v2)

Sumber: carousel/karya/T-08-20261112-v2/index.html
Render: hasil/carousel-T-08-20261112-v2/ (slide-01..06, hp, strip, kontak, grid, qc.json)
Naskah beku: hasil/naskah-T-08-20261112-final.json, SHA256 46981aa35638b98adfd63e836f9156a6dde1b6e68b029b7eca3fe47d07a06623
Cek: render QC 0 temuan; cek-naskah lolos (teks HTML dan DOM sama dengan naskah beku). v1 tidak ditimpa.

## Komposisi per slide (tipe | jangkar | motif)
1 cover | judul 96 + tanda tanya | logo asli di pelat putih + tanda tanya bercabang ke tiga ikon mini buatan sendiri (foto, kartu, gelombang) | logo, tanda tanya
2 poin | judul di atas | tiga chat berulang + kurung ke kartu ide, paragraf bar di bawah | chat
3 langkah | label + judul | satu kartu postingan: foto (matahari, gunung, sudut fokus), paragraf menjadi caption di dalam bingkai | bingkai foto
4 langkah | judul | tumpukan kartu carousel besar DI ATAS (kartu pertama berisi), label + judul + paragraf di bawah, titik halaman | kartu
5 langkah | label + judul | paragraf kiri, maskot jempol (avatar-03) kanan, ponsel lebar dengan gelombang rekam + progres menyatu | maskot, gelombang
6 penutup | judul + ajakan | panel y160 (sama dengan cover): logo + maskot terbang 350 px, fade api kiri dan bawah, panel emas | logo, maskot

Motif maksimal dua slide. Maskot pakai di slide 5 dan 6 saja.

## Perubahan dari putaran 1
- Slide 2-5 tidak lagi kembar: tiap slide beda komposisi (judul atas + bubble, kartu postingan, ilustrasi atas, maskot kanan + ponsel lebar).
- Cover pakai logo asli horizontal-trans-crop.png. Kotak cabang diberi jarak 32 px ke tepi panel, diisi ikon mini, garis berhenti di atas kotak. Tanda tanya naik.
- Judul cover tidak bergeser (hanya fade, tanpa translate). strip-01 stabil.
- Wordmark, label Postingan N dari 3, dan nomor 44 px (sebelumnya 36).
- Slide 6: celah garis ke panel emas sekitar 64 px, panel y160, maskot 350 px.

## Keputusan yang perlu diketahui
- Maskot dicabut dari cover agar tidak 3 slide (maks 2). Cover hidup dari logo + tanda tanya. Kalau owner mau maskot di cover, satu slide lain harus melepasnya.
- Warna navy/emas tetap perkiraan (belum ada hex resmi owner).
- Gerak: CSS masuk sekali lalu diam; strip dicek. Bukan video MP4.
- Fakta bersumber: bukan tugas Desainer (saran praktis disetujui owner).
