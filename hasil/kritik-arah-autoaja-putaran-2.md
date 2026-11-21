# Kritik arah 3 v2 autoaja.agency (T-02, putaran 2 dari 3)

Kritikus (terpisah dari Desainer). Cakupan: PENUH dengan batas (gerak dinilai dari strip saja, MP4 belum ada).
Dibuka: kontak.png, grid.png, slide-01..05, hp-01..05, strip-01..05 di hasil/arah-autoaja-3-v2/; qc.json (temuan mesin 0,
sumber [] di semua slide). Bahan dibaca: kritik putaran 1, arah-3-v2.md, fakta.md, autoaja-acuan.md.
Tidak mengubah file desain. Hash render: lihat qc.json (slide-01 be06e07f..., slide-05 387f3654...).

## Keputusan: BELUM LOLOS standar penuh
Skor 8 aspek ada yang di bawah 4 (ritme 3, orisinal 3, brand 3, gerak 3, craft 3), ada kunci pertanyaan wajib yang false.
Kemajuan dari v1 nyata (tipe 3 jadi 5, motif gelembung sah, label terbaca, placeholder hilang), tapi belum layak terbit.

## Skor (1-5) dan alasan
| Aspek | Skor | Alasan dan bukti |
|---|---|---|
| hierarki | 4 | Slide 1-4 satu fokus jelas: judul 120 px (1, 2, 4), "24/7" emas 300 px dengan judul langsung di bawahnya (3, angka terhubung objek). Catatan kecil slide 5: wordmark "autoaja" 120 px dan "Mulai 1,25jt/bln" 120 px berebut; harga harus menang. |
| kebaca_hp | 4 | hp-01..05 semua terbaca tanpa zoom, pil emas 52 px, tag "balasan otomatis AI" kini jelas. Cover lolos grid (judul terbaca di tiga thumbnail). Catatan: "Geser, ini cara menghentikannya." 36 px redup jadi garis kecil di grid. |
| ritme | 3 | Lima tipe (cover, poin, angka, banding, penutup): tipe terpenuhi. Tapi cover_janji false: "Geser, ini cara menghentikannya." hanya menjanjikan "cara", tidak menyebut hasil; fakta terkuat penutup (harga 1,25jt, konsultasi gratis) tidak dijanjikan cover. Slide 3, 4, 5 punya ruang kosong besar (slide 5 jeda kosong y 260-780). Cover belum stop-scroll kuat: tiga gelembung cukup, tapi judul tanya biasa. |
| konsistensi | 4 | Margin 72 px, satu keluarga huruf, navy/emas/putih, kaki "autoaja · WhatsApp Broadcast + Reply Agent" identik di slide 1-4. Suara "kamu" stabil. Catatan: slide 5 tanpa kaki (wordmark di kepala), wajar. |
| orisinal | 3 | Metafora chat cocok untuk Reply Agent dan motif gelembung kini cuma slide 1-2. Tapi keseluruhan masih terasa template navy + judul putih tebal + pil emas; slide 3 ("24/7" besar) dan slide 4 (dua kotak sebelum/sesudah) bentuk generik. Tidak ada elemen yang hanya milik autoaja (maskot belum ada). |
| brand | 3 | Wordmark ada di cover (kaki, kecil) dan penutup (120 px). Dunia brand: gelembung di cover, blok emas di penutup, tapi maskot semut tidak ada. Kalau footer ditutup, cover tidak ketahuan brand siapa. Wordmark teks pengganti. |
| gerak | 3 | Strip menunjukkan masuk jelas: cover gelembung 1, 2, 3 berurutan (strip-01), balasan putih setelah pertanyaan (strip-02), "24/7" lalu judul (strip-03), Sesudah muncul setelah Sebelum (strip-04), blok harga terakhir (strip-05). Teks diam setelah 1,5 s, gerak bermakna. Kurang: frame 0 dan 0,4 s slide 3 hampir kosong (hanya kaki), cover tidak lebih kuat dari slide lain. Belum diuji sebagai video. |
| craft | 3 | Klaim cocok fakta.md. Tapi kunci bahasa/naskah false: cek-bahasa dan cek-naskah belum dijalankan (arah-3-v2.md: "cek-naskah.py tidak dijalankan"). qc.json sumber [] dan tidak ada label sumber. "Kak, ready?" campur Inggris tapi wajar di chat. Slide 4 "Balasan otomatis AI, dikelola penuh tim kami." menyalin pil slide 2 dan "Balasan otomatis" slide 3 (tiga kali). |

## Cek 9 perbaikan putaran 1
1. Motif gelembung maks dua: TERPENUHI. Penutup blok emas "Mulai 1,25jt/bln" 120 px, tanpa gelembung.
2. Tag "balasan otomatis AI" dan pil emas: TERPENUHI. Tag 36 px tebal di gelembung putih (slide 2); pil 52 px satu baris per pil.
3. Cover: SEBAGIAN. Judul 120 px, gelembung 52 px, garis emas 140 px sudah. Janji ada tapi samar ("cara menghentikannya", bukan hasil), kecil di grid.
4. Teks chat contoh: SEBAGIAN. Balasan generik diganti "Mulai 1,25jt/bln, setup gratis." (dari fakta.md, bagus). Tapi tanda "contoh percakapan" hanya komentar HTML, tidak tampil; persetujuan owner/Pemeriksa belum ada.
5. "Fully managed" jadi "Dikelola penuh tim kami": TERPENUHI. Kalimat Sheets dibuang (boleh).
6. Tipe ke-4 dan ke-5: TERPENUHI. Slide 3 angka, slide 4 banding, mono dibuang.
7. Kaki dan ajakan: TERPENUHI. Produk di kaki slide 1-4, penutup ada "Chat kami di WhatsApp" dalam blok emas.
8. Slot "maskot (menyusul)": TERPENUHI. Hilang dari render. Konsekuensi: penutup kehilangan dunia brand sampai maskot ada.
9. Gerak: SEBAGIAN. Ada dan bermakna, tapi sederhana, cover belum paling kuat, belum ada video.
10. Caption sumber: tidak bisa diperiksa (belum ada caption); qc sumber [].

## Lembar pertanyaan wajib
- logo: true. Slide 1 kaki "autoaja · WhatsApp Broadcast + Reply Agent" (kecil), slide 5 "autoaja" 120 px. Wordmark teks pengganti.
- dunia_brand: false. Cover: gelembung chat tanpa maskot atau ikon khas brand; penutup: blok emas tanpa dunia produk/maskot. Catatan 4: kalau maskot belum ada, cukup gelembung balasan kecil di penutup.
- brand_tanpa_footer: false. Slide 1 tanpa kaki tidak mengatakan brand siapa.
- cover_grid: true. grid.png judul terbaca; janji menyusut.
- cover_stop_scroll: false. Cover masih judul tanya + gelembung, belum ada hook yang mengejutkan atau visual khas.
- cover_janji: false. "Geser, ini cara menghentikannya." tidak menyebut hasil; harga/konsultasi gratis penutup tidak dijanjikan.
- fakta_bersumber: false untuk standar penuh. Isi cocok fakta.md (setup gratis, 24/7, tanpa biaya per-chat, 1,25jt konfirmasi owner 2026-11-08, dikelola penuh), tapi tidak ada label/caption sumber di render.
- jangkar_tiap_slide: true. Slide 1,2,4 judul 120 px; slide 3 "24/7"; slide 5 harga (agak berebut wordmark).
- penutup_payoff_brand: true terbatas. Penutup membayar dengan harga + konsultasi gratis, tapi tidak dijanjikan cover.
- empat_tipe: true (lima tipe).
- suara_konsisten: true ("kamu", "kami", tidak ada gak/aja bercampur).
- motif_maks_dua: true. Gelembung slide 1-2 saja; blok emas slide 5; kotak slide 4 beda.
- bahasa_alami: true. "Chat pelanggan numpuk, kamu balas satu-satu?" wajar dibaca keras; "Chat dibalas satu-satu, sendirian." sedikit pasif tapi wajar.
- cek_bahasa_nol: false. Alat belum dijalankan pada final; tidak ada bukti nol.
- angka_banding_jelas: true. "24/7" dengan "Balasan otomatis, siang dan malam."; "Mulai 1,25jt/bln" terbaca harga per bulan; banding slide 4 dengan penanda SEBELUM/SESUDAH.
- teks_sesuai_naskah: false. Teks PNG cocok dengan teks_render qc.json, tapi naskah final lolos Satpam belum ada.
- sumber_satu_baris: false (tidak ada label sumber; tidak berlaku, dihitung kurang).
- post_brand: true. Terbaca post brand, bukan makalah.

## Klaim vs fakta.md dan feed
Semua klaim ada di fakta.md: setup gratis, aktif 24/7 (dinyatakan "siang dan malam"), tanpa biaya per-chat, dikelola penuh, konsultasi gratis tanpa kewajiban, "Mulai 1,25jt/bln". Tidak ada angka karangan. Perhatian: balasan AI di gelembung menyebut harga, itu contoh sah tapi harus ditandai contoh. Dibanding feed asli: navy + judul putih tebal + garis emas pendek + wordmark sesuai, tidak menyimpang jauh; ikon garis feed dan maskot tidak muncul.

## Masalah berat
- Slide 1: cover_janji samar dan tidak mengaitkan harga/konsultasi penutup; cover belum stop-scroll.
- cek-bahasa dan cek-naskah belum dijalankan; tidak ada caption sumber (qc sumber []).
- Brand tanpa footer false; dunia brand (maskot) tidak ada di cover dan penutup.

## Masalah ringan
- Slide 5: wordmark 120 px dan harga 120 px sama besar; ruang kosong tengah besar (y ~260-780).
- Slide 3: frame 0 dan 0,4 s hampir kosong; slide 4 teks "dikelola penuh tim kami" mengulang slide 2.
- Wordmark, font, hex pengganti (di luar kendali Desainer).

## Sisa perbaikan wajib untuk putaran 3
1. Cover: ganti janji jadi hasil konkret, mis. "Geser: balasan otomatis, harga mulai 1,25jt/bln." (36 px putih 85%, di bawah garis emas, tanpa klaim baru). Kaki cover wordmark naik ke 44 px agar brand terbaca tanpa footer. Tambah hook lebih tajam: satu gelembung emas kecil "balasan otomatis AI" muncul terakhir (1,5 s) di cover.
2. Penutup: wordmark turun ke 80 px, harga tetap 120 px sebagai fokus; isi ruang kosong tengah dengan satu gelembung balasan kecil "Chat kami di WhatsApp" atau tahan sampai maskot jadi. Bila maskot belum ada, pastikan komentar slot tidak menggeser tata letak.
3. Slide 4: ganti isi SESUDAH supaya tidak menyalin slide 2, mis. "Dibalas otomatis, siang dan malam." Slide 3 mulai dengan "24/7" muncul di 0 s (hindari frame kosong).
4. Tampilkan tanda kecil "contoh percakapan" 28-32 px redup di slide 1 dan 2 (bukan hanya komentar HTML). Mintakan persetujuan owner.
5. Jalankan python3 alat/cek-bahasa.py dan python3 alat/cek-naskah.py pada naskah final, simpan JSON-nya dan hash; catat caption sumber (autoaja.com dibaca 2026-11-08; harga konfirmasi owner 2026-11-08) di berkas caption.
6. Gerak: tahan cover jadi yang terkuat (gelembung berurutan + garis emas menarik dari kiri 0-0,4 s), lalu diam; uji sebagai video bila ada.
7. Orisinal: tambah satu elemen khas (mis. garis emas 140 px sebagai penanda urutan di slide 2-5, atau ikon garis gaya feed) agar tidak terasa template.

Lolos: TIDAK. Setelah revisi render, kritik ini tidak berlaku.
