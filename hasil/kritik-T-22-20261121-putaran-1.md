# Kritik T-22-20261121, putaran 1 (cakupan penuh)

Dibuka semua: slide-01..06, hp-01..06, strip-01..06, kontak, grid. Juga HTML (CSS animasi), naskah v3, riset, Satpam putaran 3. JSON: hasil/kritik-T-22-20261121-putaran-1.json

## Verdict: BELUM LOLOS
Skor: hierarki 4, kebaca_hp 3, ritme 3, konsistensi 4, orisinal 3, brand 3, gerak 3, craft 3.

## Masalah berat
1. Slide 3, 4, 5 satu cetakan (judul 2 baris, kalimat 32 px, jendela y500-1140). Terasa template.
2. Jendela berkepala bar warna + pin ada di slide 1, 3, 4, 5. Anti-pola sistem: maksimal dua slide. motif_maks_dua false membatasi orisinal dan brand 3.
3. Kalimat penjelas istilah 32 px Regular terlalu kecil di HP (slide 3, 4, 5) dan caption fakta terkuat slide 6.
4. penutup_payoff_brand false: slide 6 membawa fakta baru (KAPLAYGROUND, 90 contoh) yang tidak dijanjikan cover. Ini ada di naskah (catatan Sari/Penulis di bawah).

## Perbaikan per slide (Desainer, satu putaran)
- Slide 1: gerak masuk cover 0-1,4 dtk (bilah perintah berurutan, kabel menggambar 0,6-1,1, jendela game fade-up 1,1-1,4, sprite loncat 2x lalu diam). Judul, sub, lockup diam.
- Slide 2: bungkus "1,8 ribu" dengan span latar #11131A, huruf #FFC93C, padding 0 12px, radius 10. Bintang skala 0,85 sejajar balok (cy 205). Seimbangkan ruang bawah rak (turunkan rak 40 px atau panel 470 menjadi 420).
- Slide 3: terminal panel datar tanpa bar kepala/pin, y 560-1140, kode 72/84 mono dua baris, bilah kemajuan naik ke y 800, buang tiga bilah abu, centang muncul delay 1,3 dtk setelah bilah penuh. Penjelas 40/52 Bold.
- Slide 4: tipe visual besar di atas: browser (bar URL pil, tanpa kepala kuning/pin) y 130-760, sprite 1,6x, judul 96 px di y 800-1010, penjelas 40/52 Bold di y 1040. Hapus dua "rumah" abu.
- Slide 5: pindahkan pin kanan kabel ke atas z-order editor (kini separuh tertutup di x 590). Penjelas 40/52 Bold, jendela turun ke y 560 bila perlu. Tambah gerak: berkas disorot fade-in, kabel menggambar 0,4-0,9, baris kode muncul berurutan sampai 1,6 dtk.
- Slide 6: judul 96/104 tetap (5 baris), caption 40/52 Bold maks 3 baris di y 698-854, deret ikon tinggi 64 px di y 880-944 tanpa tile ke-9 yang terpotong, hapus avatar, lockup terang 420 px di left 72 top 1130 (atau 1118), label sumber rata kiri bila muat.

## Catatan kata (naskah beku, tidak diubah Desainer)
- Cover tidak menjanjikan KAPLAYGROUND/90 contoh; slide 6 dua ajakan "Follow" berurutan; "README menyebut ada lebih dari 90 contoh." bernada laporan. Bila Sari mau v4 lewat Satpam: satu klausa janji di sub cover dan satu ajakan Follow di slide 6. Kalau naskah beku, penutup_payoff_brand tetap false dan ritme/brand tidak bisa melewati 3.
- Riset: README tidak menyebut Node.js atau npm run dev; tulis batas ini di caption/lembar sumber.

## Yang sudah baik
Jangkar 96 px tiap slide; kuning di slide 2 memecah gelap; dunia 2D buatan sendiri (sprite, koin, rak balok) spesifik; cover lolos grid; lockup di cover dan penutup; teks render sama dengan naskah v3; gerak slide 2, 3, 4, 6 bermakna dan teks diam.
