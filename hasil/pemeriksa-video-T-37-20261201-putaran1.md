# Pemeriksa video T-37 (late30_studio, OpenGame), putaran 1

## Yang diperiksa dan batasnya
- Berkas: hasil/video-T-37-20261201.mp4 (43,8 dtk, 1080x1920, 30 fps, -13,93 LUFS; angka dari catatan Sutradara dan study.json, tidak kuukur ulang). MP4 TIDAK diputar (sesi tanpa shell).
- Bukti: masuk/video-study/t37-hasil/sheet.jpg (24 sel; waktu per sel kuperkirakan ±1,83 dtk, bukan 2,5 dtk), study.json, hasil/video-T-37-still-1.png, -215, -285, video/src/T37.tsx, video/naskah-T-37.json, hasil/naskah-T-37-20261201-v3.md, hasil/video-T-37-20261201-catatan.md. satpam putaran 3, sistem-desain-late30 dan f_*.jpg tidak kubuka satu-satu.
- TIDAK dinilai: audio (pelafalan, sinkron suara, loudness sebenarnya), gerak antar-frame, kehalusan pan dan loop klip.

## Skor (1-5)
| Aspek | Skor | Alasan |
|---|---|---|
| Hook frame pertama | 4 | Judul 70 px dan klip Marvel jalan di frame 0, label "Contoh dari demo OpenGame", disclaimer dan kredit. HUD kecil, panel kontrol kanan terpotong. |
| Payoff gerak nyata | 4 | Tiga klip asli, urutan Marvel, HP, K.O.F cocok VO. Porsi timpang: K.O.F ±0,7-1 dtk. |
| Dikerjakan di layar | 4 | Terminal diketik, lima centang, penghitung 0 ke 5, kolom isian, toggle --yolo, bintang naik ke 3,2. |
| Satu dunia + transisi | 4 | Kamera geser sepanjang kabel, latar klip buram. |
| Ritme | 4 | Tidak ada beku dari kode; celah adegan 5 (2,7 dtk) dan ekor adegan 4. |
| Keterbacaan HP | 4 | Kredit 28 px, caption 34 px; URL 30 px, nama demo tidak aktif redup, HUD klip tak terbaca. |
| Zona aman | 4 | Kanan 940, caption berakhir y1705 (batas 1720). |
| Ruang kosong gelap | 3 | Adegan 1 ringan (±160 px). "Versi kamu" ±430 px, adegan 5 ±700 px, adegan 6 ±800 px kosong. |
| Kredit + disclaimer | 3 | Ada di adegan 1, 7, 8. Tidak ada di adegan 2, 5, 6 yang berlatar klip buram. |
| Fakta/teks = naskah beku | 5 | Cocok naskah v3, bintang berakhir 3,2 ribu per 28 Nov 2026, "Hajimi" tidak ada, tak ada klaim baru. |
| Sinkron adegan vs caption | 4 | Cocok di sheet; suara belum terdengar. |
| Audio/loudness | belum dinilai | Tidak bisa mendengar. |

## Temuan (bernomor)
1. SEDANG, adegan 6 (±28-31,4 dtk). Setelah kartu toggle (selesai y700), kartu "awasi" baru muncul t=108 dan "folder baru" t=134; ±800 px kosong buram, lalu ikon folder hanya ±1,3 dtk. Usulan: majukan ke t≈60 dan t≈84 sesuai kata VO, atau tambah elemen di y780+.
2. SEDANG, adegan 4 "VERSI KAMU" (±14-17,5 dtk) dan adegan 5 (±21-24,5 dtk). Kartu "Contoh README" dan "Biaya ikut penyedia" baru t=150; sebelumnya ±430-700 px kosong, "Contoh README" terlihat hantu redup sebelum muncul. Usulan: majukan ke t≈95-100 dan cek o0 pada Rise.
3. SEDANG, adegan 2, 5, 6. Latar klip buram (Thor, K.O.F, HP) tanpa kredit dan disclaimer; naskah beku mensyaratkan di adegan yang memakai klip. Usulan: Disc (28 px) di y≈1300-1400 pada S2, S5, S6, sekaligus mengisi ruang kosong temuan 1-2.
4. RINGAN, adegan 7 (±37,1-39,5 dtk). Marvel ±3,3 dtk, HP ±1,7 dtk, K.O.F ±0,7-1 dtk sebelum adegan 8. Usulan: pergantian di t≈75 dan t≈125, atau perpanjang adegan 7; cek waktu "kuis tarung" di .kata.json.
5. RINGAN, adegan 1 dan 7. HUD "110/110 READY" ±12 px, panel kontrol kanan terpotong ("A/D: Mo"). Usulan: kurangi pan atau klip lebar 940; boleh dibiarkan.
6. RINGAN, adegan 3 dan 7. URL clone 30 px di baris kedua: utuh satu baris, tidak terbelah di tengah nama repo (diterima), tapi kecil. Nama demo tidak aktif redup 30 px; terangkan sedikit.
7. CATATAN. Audio belum didengar siapa pun ("open game", "API" dari ejaan ucap, cek-suara 0,90). Owner dengar sebelum tayang. Risiko IP pihak ketiga tetap di owner.

## Verdik: LOLOS DENGAN CATATAN (bersyarat), lolos: false
Tidak ada masalah berat, tapi dua aspek = 3 dan audio belum dinilai. Perbaiki temuan 1-3 (perubahan kecil di T37.tsx), render ulang, lalu putaran 2. Keputusan tayang tetap di owner.
