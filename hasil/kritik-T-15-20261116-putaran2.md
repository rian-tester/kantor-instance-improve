# Kritik T-15 autoaja.agency v2 (tayang 16/11/2026), putaran 2

Kritikus terpisah dari Desainer. Cakupan: PENUH (gerak dinilai dari strip; strip bukan bukti MP4).
Dibuka: slide-01..06, hp-01..06, strip-01..06, kontak.png, grid.png, qc.json, naskah v4, kritik putaran 1, sistem-desain-autoaja.md, autoaja-acuan.md. Bash tidak dipakai: `cek-bahasa.py` dan `cek-kritik.mjs` wajib dijalankan Sari.

## PUTUSAN: BELUM LOLOS

Skor: hierarki 4, kebaca_hp 4, ritme 4, konsistensi 4, orisinal 4, brand 3, gerak 3, craft 3 (putaran 1: 3, 4, 3, 4, 3, 3, 1, 3).

Naik karena slide 5 kini punya jangkar (kotak huruf S R K K J S M + kalimat kunci 56 px), penutup membayar cover, gerak ada di slide 1, 5, 6. Tertahan di brand (navy perkiraan), gerak (3 dari 6 slide), craft (tanpa sumber, detail slide 2, 5, 6).

## Alasan skor

| Aspek | Skor | Alasan |
|---|---|---|
| hierarki | 4 | Slide 5: tiga dari tujuh kotak emas terhubung ke Senin/Rabu/Jumat; kalimat kunci bold 56 px. Catatan kecil: judul generik 96 px masih lebih besar dari kalimat kunci; slide 4 judul 3 baris lebih berat dari dua contoh. |
| kebaca_hp | 4 | Cover terbaca di grid; hp-01..06 tanpa zoom, isi minimal 44 px. Catatan: "Hari lain boleh kosong." redup. |
| ritme | 4 | Lima tipe; penutup "Tiga hari itu udah cukup buat mulai." membayar cover. Slide 2 paling lemah, masih dekat dengan slide 3. |
| konsistensi | 4 | Margin 72, n/6, garis emas, gak/udah/kamu stabil. Panel maskot slide 6 mentok x~1028 (batas 1008), tingkat 44 px di luar sistem, blok slide 3 menjorok. |
| orisinal | 4 | Kontras "Gimana pendapatmu soal produk kami?" vs "Pedas atau gak pedas?", kalender huruf, jalur titik ke maskot. Ikon buku catatan (2) dan kotak centang (3) masih stok. |
| brand | 3 | Wordmark, kartu logo, maskot di cover dan penutup. Tapi navy #14155E; acuan mengukur logo asli #1E2155 ("bukan #14155E"). Font Liberation Sans, belum dikonfirmasi owner. |
| gerak | 3 | Slide 1: maskot masuk 0,4 s lalu diam. Slide 5: S, R, J menyala berurutan. Slide 6: jalur titik terisi lalu maskot. Teks diam. Tapi slide 2, 3, 4 statis, cover paling singkat, frame 0 cover lingkaran kosong, belum ada MP4/loop. |
| craft | 3 | qc 0 temuan, teks sama naskah v4, bahasa wajar. Tapi tidak ada sumber (fakta_bersumber false), cek-bahasa belum dijalankan, janda "sehari-hari." slide 2, jeda ~130 px slide 5, ~150 px slide 6. |

## Masalah per slide

| Slide | Berat | Masalah | Perbaikan |
|---|---|---|---|
| semua | ya | Tanpa fakta bersumber; klaim slide 5 hanya opini ("Menurutku"). | Tambah satu fakta bersumber yang dibaca (naskah v5, label satu baris), atau catat ke owner bahwa pagar tidak terpenuhi. Jangan mengarang. |
| semua | ya | Navy #14155E padahal acuan logo asli #1E2155; font perkiraan. | --navy #1E2155, --navy2 #2C2C64, cek kontras; font tebal rapat bila tersedia; perbarui sistem-desain. |
| semua | ya | Gerak hanya slide 1, 5, 6; cover paling singkat; frame 0 cover kosong. | Cover: maskot + jejak masuk 0-0,6 s, judul ada dari frame 0. Slide 4: kartu gampang menyala setelah panah. Slide 2/3: ikon menggambar 0-0,8 s lalu diam. MP4 loop utuh. |
| 1 | tidak | Dua penanda brand (wordmark teks + kartu logo). | Satu saja, atau wordmark 32 px. |
| 2 | tidak | Janda "sehari-hari."; paragraf patah di "merawat barang / yang kamu jual"; kiri bawah kosong; "2/6" menempel bayangan ikon. | Lebar 880 px + text-wrap:pretty; ikon ke tengah atau 520 px dari x72; potong bayangan 40 px. |
| 3 | tidak | Blok isi menjorok x~116 beda dari slide lain; 44 px di luar sistem. | Geser bar ke x72 atau hilangkan; masukkan 44 px ke sistem. |
| 5 | tidak | Jeda ~130 px (y850-980); "Hari lain boleh kosong." redup; judul lebih besar dari kalimat kunci. | Rapatkan, atau judul 88 px. |
| 6 | tidak | Panel maskot x688-1028 melewati margin; jeda ~150 px; S, R, J tidak dijelaskan. | Diameter 320 sampai x1008; naikkan jalur 60 px; label Sen/Rab/Jum 36 px (cek izin Penulis). |

## Pertanyaan wajib

| Kunci | Jawaban | Bukti |
|---|---|---|
| logo | true | Slide 1 dan 6: wordmark + kartu logo. |
| dunia_brand | true | Maskot semut astronot slide 1 dan 6. |
| brand_tanpa_footer | true | Kartu logo + maskot + navy-emas. |
| cover_grid | true | grid.png: judul dua baris + "3 jenis" emas terbaca. |
| cover_stop_scroll | true | Maskot roket + jejak, bukan instruksi polos. |
| cover_janji | true | "Lengkap dengan hari-harinya, tinggal tiru." dibayar slide 5. |
| fakta_bersumber | false | Tidak ada sumber; slide 5 opini. |
| jangkar_tiap_slide | true | Slide 5 kini kotak huruf + kalimat 56 px. |
| penutup_payoff_brand | true | Slide 6 membayar "3 jenis", maskot + logo. |
| empat_tipe | true | Enam tipe. |
| suara_konsisten | true | gak/udah/kamu. |
| motif_maks_dua | true | Maskot slide 1 dan 6; huruf S-R-J slide 5 dan 6. |
| bahasa_alami | true | Dibaca keras wajar. |
| cek_bahasa_nol | false | Tidak saya jalankan; Sari wajib. |
| angka_banding_jelas | true | Tiga dari tujuh kotak = S, R, J = Senin/Rabu/Jumat. |
| teks_sesuai_naskah | true | teks_render identik naskah v4; huruf kotak adalah glif SVG di luar naskah. |
| sumber_satu_baris | true | Tidak ada label sumber (tidak berlaku). |
| post_brand | true | Terbaca post autoaja. |

JSON lengkap: hasil/carousel-T-15-20261116-v2/kritik.json
