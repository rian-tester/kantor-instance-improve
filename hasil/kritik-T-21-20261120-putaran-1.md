# Kritik T-21-20261120 (autoaja.agency, sertifikat halal gratis SEHATI 2026), putaran 1 dari 3

Cakupan: diam (strip dibuka, MP4 belum ada). Semua 20 gambar dibuka. Hasil: BELUM LOLOS. JSON: hasil/kritik-T-21-20261120-putaran-1.json.

## Skor
| Aspek | Skor | Inti |
|---|---|---|
| hierarki | 4 | Satu fokus per slide; panel Follow emas slide 6 agak bersaing dengan judul. |
| kebaca_hp | 3 | Label sumber 28 px (minimal sistem 36), nyaris tak terbaca di hp-02..05. |
| ritme | 3 | Slide 4 dan 5 kembar; cover kosong di kiri; celah 160 sampai 185 px di slide 4, 5, 6. |
| konsistensi | 3 | 28 px, ukuran 220/48 tak tercatat, ilustrasi slide 4 mepet label. |
| orisinal | 3 | Centang di lima slide (1 sampai 5); ilustrasi garis abu = teks palsu. |
| brand | 3 | Cover tanpa logo asli dan tanpa dunia brand (hanya wordmark teks). |
| gerak | 3 | Ada dan teks diam, tapi cover bukan yang terkuat dan sekali jalan. |
| craft | 3 | Label 28 px, rag subjudul cover, celah kosong. QC 0 dan teks sama naskah. |

Pertanyaan false: dunia_brand, brand_tanpa_footer, motif_maks_dua, sumber_satu_baris.

## Masalah berat
1. Slide 2 sampai 5: label sumber 28 px (`.src`).
2. Slide 1: cover tanpa dunia brand (logo asli tidak dipakai).
3. Centang di lima slide (aturan motif maksimal dua).

## Perbaikan per slide (satu putaran cukup)
- Semua slide: `.src` jadi 36 px, line-height 48 px, satu baris (teks sekitar 520 px muat). Hapus `data-kecil`. Isi tiap slide berakhir paling lambat y 1170.
- Slide 1: logo asli `masuk/autoaja-aset/horizontal-trans-crop-logo.png` (navy) di pelat putih radius 28 px, 400x120 px, left 72 top 72, logo 336 px di dalam. Bukan app-icon atau maskot. Segel 600 px, rata kanan (x 408 sampai 1008, y 170 sampai 770); judul turun 40 px (margin-bottom subjudul 96 jadi 56). Subjudul max-width 936 px dan text-wrap:balance. Tanpa logo halal atau bulan sabit.
- Slide 2: segel 104 px, gap 12 px, 8 kolom = 936 px (x 72 sampai 1008). Tanpa teks baru.
- Slide 3: kotak emas solid 84x84 radius 22 (tanpa centang), titik navy 20 px di tengah, muncul scale 0.4 ke 1 berurutan 0.5/0.9/1.3/1.7 dtk.
- Slide 4: ilustrasi naik, atas y 737 (72 px di bawah paragraf), tinggi 430 (bawah y 1167), ponsel 290x420, dokumen 240x360, panah 56 px. Hapus centang di lensa dan dokumen: lensa polos, dokumen diisi stempel emas bulat polos 88 px.
- Slide 5: balik susunan. Daftar periksa 15 butir di atas (y 170 sampai 590, kotak 64 px, jarak baris 84 px, empat butir emas solid tanpa centang), judul 96 px mulai y 660, garis (margin 24 px), paragraf 48 px sampai maksimal y 1170.
- Slide 6: logo asli di pelat sama seperti cover. Hapus `.spasi`, baris maskot margin-top 72 px (atas y 787), maskot 360 px (bawah y 1147).
- Gerak cover: segel scale 0.4 ke 1.12 ke 1 (0.6 dtk), centang tergambar 0.7 sampai 1.4 dtk, garis emas tumbuh 0 ke 140 px (0.5 dtk mulai 1.3). Teks diam. Strip 3 dan 5.5 dtk identik.
- Sari: catat ukuran 220/48 di sistem desain atau selaraskan ke 56; font dan emas belum dikonfirmasi owner.

## Catatan kata (naskah beku, tidak diubah; untuk Satpam)
- Cover menjanjikan "kuota 1,35 juta" dan "syaratnya", tetapi fakta penutup "15 poin" tidak dijanjikan cover. Usul: "Kuotanya 1,35 juta. Geser, cek syarat dari 15 kriterianya."
- Slide 3 baris 4 "Bahan sudah dipastikan halal, produksi sederhana" sedikit formal; tidak menahan skor.

Catatan jujur: sumber asli tidak kubuka, kuandalkan hasil/satpam-T-21-20261120-putaran2.md; alat cek-bahasa tidak kujalankan ulang. Tidak ada logo halal atau BPJPH asli di render (segel generik).
