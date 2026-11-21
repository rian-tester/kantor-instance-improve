# Kritik T-21-20261120 (autoaja.agency, sertifikat halal gratis SEHATI 2026), putaran 2 dari 3

Cakupan: diam (strip dibuka, MP4 belum ada). Semua 20 gambar dibuka (kontak, grid, slide 1-6, hp 1-6, strip 1-6). Hasil: BELUM LOLOS. JSON: hasil/kritik-T-21-20261120-putaran-2.json.

## Skor
| Aspek | P1 | P2 | Inti |
|---|---|---|---|
| hierarki | 4 | 4 | Satu fokus per slide; panel emas slide 6 agak berat. |
| kebaca_hp | 3 | 4 | Label sumber 36 px terbaca di hp-02..05. Wordmark 36 px kecil tapi terbaca. |
| ritme | 3 | 3 | Slide 4/5 sudah beda, tapi cover paling datar di grid; "15 poin" tak dijanjikan cover. |
| konsistensi | 3 | 4 | Token stabil, pelat logo sama di cover/penutup. 220/48 belum tercatat di sistem. |
| orisinal | 3 | 3 | Centang hilang, motif <=2 slide; tapi cover segel generik, ilustrasi slide 4/5 garis teks palsu. |
| brand | 3 | 4 | Logo asli di cover dan penutup, maskot di penutup. |
| gerak | 3 | 3 | Ada, teks diam, tapi cover bukan yang terkuat, sekali jalan, bukan MP4. |
| craft | 3 | 3 | QC 0, teks sama naskah; tapi rag subjudul cover belum diperbaiki, grid slide 2 meleset 16 px, panah slide 4 menempel, titik samar di pelat logo. |

Pertanyaan wajib: semua true (lihat JSON), dengan catatan rapuh di cover_stop_scroll dan motif_maks_dua. Skor 3 ditahan oleh kualitas yang kuniali sendiri, bukan oleh jawaban false.

## Sudah beres dari putaran 1
Label sumber 36 px satu baris; logo asli di pelat cover dan penutup; centang dibuang; slide 4/5 tidak kembar; celah kosong hilang; segel slide 2 satu grid 8 kolom.

## Masalah berat
1. Slide 1: cover lemah. Segel tampak 420 px (x 498-918), bukan 600 px yang diminta, tidak menyentuh margin kanan; kiri kosong; tanpa centang terbaca bunga/matahari, bukan sertifikat.

## Perbaikan per slide (untuk putaran 3)
- Slide 1: segel tampak 500 px (x 508-1008, y 215-715) dengan crop viewBox. Tambah lembar sertifikat navy2 420x300, bingkai putih 6 px, tiga garis, miring -6 derajat, kiri x 72-492 y 330-630; segel menimpa sudut kanan bawahnya sebagai cap. Tanpa teks baru, tanpa centang, tanpa logo halal. Subjudul: text-wrap:balance atau dua blok 'Kuotanya 1,35 juta.' / 'Geser untuk cek syaratnya.' (teks sama).
- Gerak cover: sertifikat meluncur dari kiri (0.5 dtk), segel mengecap (scale 1.4 ke 1, 0.5 dtk mulai 0.5), cincin titik berputar 360 derajat 1.2 dtk mulai 0.9 lalu berhenti, garis emas 1.5 dtk. Teks diam; strip 3 dan 5,5 dtk identik.
- Slide 2: crop viewBox segel, grid 8 kolom space-between x 72-1008, segel 84 px, jarak baris 28 px.
- Slide 4: panah kanan berujung x 750 (jarak 20 px ke dokumen). Dua garis abu di layar ponsel jadi dua bidang navy2 radius 14 (190x44) berisi titik emas 12 px.
- Slide 5: garis teks palsu diganti batang rounded 10 px, panjang seragam 180 px (redup 35% untuk kotak kosong, emas 60% untuk empat yang terisi).
- Slide 6: h1 margin-top 24 px; baris maskot margin-top 56 px (maskot tetap berakhir sekitar y 1180); bersihkan titik samar di bawah huruf pada pelat logo (y sekitar 176, ada juga di slide 1).
- Sari: catat 220/48 dan pelat logo 400x120 di brand/sistem-desain-autoaja.md.

## Soal penyimpangan Desainer
- Judul slide 5 mulai y 620 dan maskot slide 6 bawah sekitar y 1196: dua-duanya diterima. Slide 5 isi berakhir sekitar y 1100, celah ke label wajar; slide 6 tidak menabrak nomor 6/6.
- Wordmark teks opacity 0 di atas logo: tidak tampak di PNG, jadi render memperlihatkan "autoaja" bukan "autoaja.agency". Keputusan Satpam; aku tidak menahan skor karenanya.

## Catatan untuk Satpam (naskah beku, tidak diubah)
- Fakta terkuat penutup "15 poin" tidak dijanjikan cover. Usul: "Kuotanya 1,35 juta. Geser, cek syarat dari 15 kriterianya." Selama naskah beku, ritme tidak bisa melewati 3 dari sisi janji.

## Catatan jujur
- Sumber BPJPH asli tidak kubuka; mengandalkan hasil/satpam-T-21-20261120-putaran2.md. Alat cek-bahasa dan cek-naskah tidak kujalankan ulang (andalkan qc.json: 0 temuan).
- Aku baca index.html hanya lewat pencarian CSS (ukuran huruf, animasi, span .sr), tidak seluruhnya. Posisi piksel dari PNG hasil pandangan, bukan pengukuran alat.
- Gerak dinilai dari strip enam bingkai, bukan MP4.
- Cakupan diam: bukan setara standar Ale penuh. Putaran 3 terakhir; yang gagal tetap gagal.
