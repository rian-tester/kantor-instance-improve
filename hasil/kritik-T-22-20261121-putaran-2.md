# Kritik T-22 (late30, tayang 21/11), putaran 2

Render dinilai: hasil/carousel-T-22-20261121-v2/ (20 gambar dibuka: slide-01..06, hp-01..06, strip-01..06, kontak, grid; qc.json dan bagian HTML slide 2-5 dibaca). Naskah beku: hasil/naskah-T-22-20261121-v3.json. Cakupan: penuh. **Lolos: tidak.**

## Skor

| Aspek | Putaran 1 | Putaran 2 | Alasan singkat |
|---|---|---|---|
| hierarki | 4 | 3 | Slide 2: judul 3 baris (y150-462) tertimpa paragraf (top 410). Jangkar_tiap_slide false |
| kebaca_hp | 3 | 2 | hp-02 teks numpuk. Sub slide 3-5 sudah 40 px Bold dan terbaca |
| ritme | 3 | 3 | Slide 3/4/5 kini tiga komposisi berbeda (terlaksana), tetapi penutup tidak dijanjikan cover (naskah beku) |
| konsistensi | 4 | 4 | Token, margin, suara stabil; catatan kecil label slide 6 rata kanan |
| orisinal | 3 | 4 | Motif jendela+pin tinggal slide 1 dan 5 (terlaksana); rak balok, bilah, kabel spesifik |
| brand | 3 | 3 | Lockup + wordmark di cover dan penutup, tetapi penutup_payoff_brand false |
| gerak | 3 | 4 | Cover punya gerak masuk, centang slide 3 menunggu bilah penuh, slide 5 bertahap; strip bukan MP4 |
| craft | 3 | 2 | QC 1 temuan (slide 2 numpuk), URL slide 4 menempel garis pil, sprite slide 4 hilang, bahasa_alami false |

## Perbaikan putaran 1: terlaksana atau tidak

Terlaksana: slide 3/4/5 dipecah jadi tiga komposisi; motif jendela+pin tinggal slide 1 dan 5; rumah abu slide 4 dibuang; kalimat penjelas naik ke sekitar 40 px Bold; avatar slide 6 dibuang; pin slide 5 tidak terpotong; centang slide 3 muncul setelah bilah penuh; cover punya gerak masuk; slide 5 bertahap.
Belum / baru muncul: penutup tidak dijanjikan cover (butuh naskah v4); dua Follow dan kalimat 'README menyebut...' (naskah); slide 2 tertimpa (baru, akibat judul 3 baris); URL slide 4 tidak di tengah pil (baru); sprite slide 4 hilang (baru).

## Masalah dan perbaikan untuk Desainer v3 (terakhir)

1. **Slide 2, berat.** h1 top 150 selesai sekitar y462, paragraf top 410. Pindahkan paragraf ke top 500. Svg rak top 750, height 400, viewBox '0 0 936 400', rect latar height 400. QC harus 0 temuan; cek hp-02.
2. **Slide 4, berat.** 'http://localhost:5173' menempel tepi atas pil (pil y166-274). Set line-height 70px, top 185 (pusat pil y220), left 96, lebar 900.
3. **Slide 4, sprite hilang.** `<use href="#sprite" x="330" y="428" transform="translate(-16 -16) scale(1.6) translate(10 10)"/>` jatuh sekitar y685 di svg setinggi 640 (di luar klip). Ganti ke `transform="translate(300 438) scale(1.6)"` supaya kaki menyentuh y540; sesuaikan bila simbol #sprite tidak berasal dari 0,0. Platform kecil di kiri bila setengah kiri masih kosong.
4. Slide 3 (kecil): bilah naik dari y950 ke y900, centang ikut naik.
5. Slide 2 (kecil): bintang di pil kosong pada 0-0,8 dtk; tampilkan sejak awal atau animasikan seluruh pil.
6. MP4 nanti: frame 5,5 dtk harus sama dengan frame awal setelah masuk, teks tidak bergerak.

## Batas yang tidak bisa dibereskan Desainer

Cover tidak menjanjikan KAPLAYGROUND/90 contoh, padahal itu fakta terkuat penutup; slide 6 juga punya dua ajakan Follow dan kalimat 'README menyebut ada lebih dari 90 contoh.' yang terbaca seperti laporan. Selama naskah v3 beku, penutup_payoff_brand dan bahasa_alami tetap false, sehingga ritme, brand, craft maksimal 3 dan lolos tidak mungkin pada putaran 3. Satu-satunya jalan lolos penuh: Sari menulis naskah v4, lewat Satpam, lalu Desainer merender ulang.

## Lembar cek

Satu tidak: jangkar_tiap_slide (slide 2), penutup_payoff_brand (slide 6), bahasa_alami (slide 6). Lainnya ya; cek_bahasa_nol dan fakta_bersumber berdasarkan laporan Satpam dan riset, tidak kujalankan ulang. Detail lengkap dan hash render di hasil/kritik-T-22-20261121-putaran-2.json.
