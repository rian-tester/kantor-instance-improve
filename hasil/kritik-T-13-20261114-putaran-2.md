# Kritik T-13-20261114 v2, putaran 2

Verdict: BELUM LOLOS (cakupan diam, bukan setara Ale penuh)

Dibuka: slide-01..06, hp-01..06, strip-01..06, kontak, grid. Data lengkap di kritik-T-13-20261114-putaran-2.json (hash dari qc.json v2).

## Skor (putaran 1 -> 2)
| Aspek | P1 | P2 | Alasan singkat |
|---|---|---|---|
| hierarki | 4 | 3 | Slide 6: judul putih 4 baris 96 px berebut dengan panel emas solid. Slide lain jelas. |
| kebaca_hp | 4 | 4 | Cover lolos grid, isi terbaca tanpa zoom. |
| ritme | 3 | 3 | Tipe lebih bervariasi, slide 4 tidak lagi kembar. Tapi penutup tidak membayar fakta yang tidak dijanjikan cover. |
| konsistensi | 4 | 4 | Margin, wordmark, emas/navy, suara stabil. |
| orisinal | 3 | 3 | Ikon kotak/perisai, wireframe, centang masih generik. Maskot dan bar 50% khas. |
| brand | 3 | 3 | Maskot di cover dan penutup, maskot besar. Penutup tanpa kartu logo, payoff false. |
| gerak | 3 | 3 | Gerak per slide kini bermakna (bar terisi, stepper, titik naik), teks diam. MP4 belum ada. |
| craft | 3 | 3 | qc nol, bintik hilang. Slide 6 sempit. Teks beku masih laporan (slide 3, 5). Cek-bahasa/Katadata belum diverifikasi. |

## Sudah membaik dari putaran 1
- Cover: 50% emas, maskot besar, bintik hilang. Cover_stop_scroll sekarang true.
- Slide 2: ruang kosong terisi bar 50%.
- Slide 4: stepper + form, tidak lagi kembar slide 3.
- Slide 6: maskot ~300 px, ada payoff visual (panel emas).

## Masalah
Berat:
1. Slide 6: judul 4 baris (y160-525) berebut dengan panel emas (y861-1190); antena maskot (y537) menempel judul, kaki maskot 16 px dari panel. Perbaikan: judul ~76 px, jarak 48 px ke maskot, panel jadi outline emas atau navy muda dengan teks putih, atau pecah slide (perlu v4).
2. Slide 6: fakta terkuat tidak dijanjikan cover; penutup tanpa kartu logo. Perbaikan: janji di cover via naskah v4, kartu logo ~240 px di penutup.
3. Slide 3 dan 5 (teks beku, bukan salah Desainer): 'pengguna berisiko tinggi' tak dijelaskan, 'Artikelnya gak menjelaskan maksudnya', kalimat koma-sambung. Perlu naskah v4 lewat Sari.
4. Gerak: MP4/loop belum ada, cover belum paling kuat geraknya.
5. Sumber: Katadata belum dibuka Kritikus, cek-bahasa tidak bisa dijalankan Kritikus. Sari wajib verifikasi dan catat.

Ringan: slide 3-5 pola mirip dengan ikon generik; slide 2 masih kosong y~1010-1230.

Pertanyaan wajib false: fakta_bersumber, penutup_payoff_brand, bahasa_alami, cek_bahasa_nol.
