# Kritik T-55 late30 19/12/2026, putaran 2 (v2)

Kritikus, sesi terpisah dari Desainer. Cakupan: DIAM (gerak 1, bukan setara Ale penuh).
Render: hasil/carousel-T-55-20261219-late30-v2/ (14 gambar dibuka: slide-01..04, hp-01..04, strip-01..04, kontak, grid; sha256 dari qc.json v2, sha256 berkas qc.json 2979bf6c...).
Pembanding seri dibuka: hasil/carousel-T-55-20261218-late30/kontak.png + slide-04.png, hasil/carousel-T-55-20261220-late30/kontak.png.
Naskah: hasil/naskah-T-55-20261219-late30-final.json (bcdd1405). JSON: hasil/kritik-T-55-20261219-late30-putaran-2.json

## Putusan: LOLOS (cakupan diam)
Tujuh aspek 4, gerak 1, tanpa masalah berat. Masalah berat putaran 1 (G4 kembar 18/12 G4) beres.

## Verifikasi permintaan Sari
- G4 kerangka baru: monitor berkaki, lantai, karakter kotak, dan lintasan putus-putus sudah tidak ada. Sekarang close-up HUD: bingkai bleed kanan, jam kuning sekitar 300 px tanpa angka, bar nyawa bos bermahkota pink hampir habis, enam penanda ronde krem + satu kotak pink putus-putus. Tidak kembar dengan 18/12 G4 (monitor + kapsul + busur + HP) atau 20/12 G1 (ruangan isometrik + kapsul + jalur). Ya.
- Susunan G1/G3/G4: G4 sekarang judul penuh lalu dua kolom (teks kiri, layar kanan). G1 dan G3 masih sama pola judul-isi-ilustrasi-penutup, tapi cuma dua gambar. Ya.
- G1: lompat jadi state aktif kuning, lampu bawah menyala, panah balik lompat ke diam ada, nunduk redup dengan sambungan pink putus-putus bertanda silang terbaca di slide dan hp-01. Ya.
- G3: rumput sekarang helai krem di tanah gelap. Di panel tileset terbaca rumput, tapi di baris grid masih terbaca pola kecil. Ya, dengan catatan.
- G4: ruang kosong sekitar 160 px antara isi dan penutup terbaca disengaja (sejajar atas/bawah layar), tidak mengganggu. G1: jarak penutup ke label sumber sekitar 25 px, rapat tapi tidak menempel. Dua-duanya tidak berat.

## Skor
| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Judul 96 jadi jangkar di keempatnya. G1 sekarang menyalakan 'lompat', sesuai pertanyaan; G4 judul lalu jam, kuning satu makna |
| kebaca_hp | 4 | Semua teks di 412 terbaca tanpa zoom, isi G4 di kolom sempit sekitar 12 px masih enak. Kontak dan grid aman |
| ritme | 4 | Kembar tumpukan pecah, G4 dua kolom. G1/G3 masih satu pola (dua). Lockup G2 = G4 |
| konsistensi | 4 | Skala 96/44/32/28 seragam, margin, token dan suara stabil |
| orisinal | 4 | G4 HUD spesifik (bos hampir kalah = hampir menang, penanda ronde = satu ronde lagi). Bukan 5: makhluk putih + busur putus-putus masih 18/12 G4, 19/12 G2, 20/12 G1 |
| brand | 4 | Wordmark + lockup di keempatnya, dunia game dev di semua gambar |
| gerak | 1 | Statis, strip identik |
| craft | 4 | QC 0, teks = naskah bcdd1405, sumber satu baris. Catatan kecil: janda 'menang.' di G4, rumput grid G3, jarak G1 |

## Masalah berat
Tidak ada.

## Masalah tidak berat
- **G4 (desain):** baris terakhir isi 'menang.' sendirian. Lebarkan kolom ke sekitar 380 px atau patah 'apalagi pas / hampir menang.'.
- **G4 (desain, opsional):** bingkai menampilkan sudut kiri atas dan kiri bawah, jam di tengah. Jadi lebih terbaca 'panel HUD' daripada 'pojok kanan atas layar'. Biarkan bingkai bleed juga ke bawah, atau tambah siluet gameplay redup di kiri bawah bingkai.
- **G1 (desain):** penutup ke sumber sekitar 25 px. Naikkan penutup 16 px atau kecilkan tinggi ilustrasi 16 px supaya jaraknya sekitar 40 px.
- **G3 (desain, opsional):** di baris grid, pakai satu rumpun tiga helai per tile yang lebih tinggi (sekitar 18 px) atau jarangkan rumpunnya.
- **G2/G4 (desain, opsional):** lockup sama persis (gelap 300 kanan bawah). Misalnya G2 pindah ke kanan atas dan G1 ke kanan bawah.
- **Seri (desain):** makhluk putih + busur putus-putus tiga hari berturut (18/12 G4, 19/12 G2, 20/12 G1). Liburkan minimal 5 hari mulai 21/12.
- **G4 (naskah, opsional, Sari):** 'mulut masih bilang' bisa jadi 'kamu masih bilang'. Kalau diubah, perlu cek ulang dan kritik ulang.

Kalau render diubah untuk catatan di atas, kritik ini tidak berlaku lagi dan perlu putaran 3 (putaran terakhir).
Aku tanpa Bash: cek-bahasa [] dan cek-naskah lolos untuk bcdd1405 diambil dari catatan desain V2. Sari menjalankan cek-kritik.
