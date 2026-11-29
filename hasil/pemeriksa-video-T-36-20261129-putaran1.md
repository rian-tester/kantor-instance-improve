# Pemeriksa video T-36 (late30_studio, godogen), putaran 1

## Yang diperiksa dan batasnya
- Berkas: hasil/video-T-36-20261129.mp4 (45,4 dtk, 1080x1920, 30 fps, -13,99 LUFS; angka dari hasil/video-T-36-20261129-catatan.md, tidak kuukur ulang). MP4 TIDAK diputar: sesi ini tanpa shell.
- Bukti yang kubuka: lembar kontak masuk/video-study/t36-hasil/sheet.jpg (24 sel, bukan 18 seperti di catatan; waktu per sel kuperkirakan ±1,9 dtk), frame masuk/video-study/t36-hasil/f_001.jpg (frame pertama), video/src/T36.tsx, video/naskah-T-36.json, hasil/naskah-T-36-20261129-v2.md (naskah beku), hasil/video-T-36-20261129-catatan.md, hasil/pemeriksa-video-T-29-20261127-putaran2.md (format). f_002-f_018 tidak kubuka satu-satu. brand/sistem-desain-late30.md dan hasil/satpam-T-36-20261129-putaran2.md tidak kubaca ulang.
- TIDAK dinilai: audio (pelafalan "Godojen", sinkron suara, loudness sebenarnya), gerak antar-frame (loop klip, kehalusan pan, ekor beku klip ski), karena hanya still + kode.

## Skor (1-5)
| Aspek | Skor | Alasan |
|---|---|---|
| Hook frame pertama | 4 | f_001: judul "GAME 3D INI DIBUAT DARI DESKRIPSI TEKS" 76 px sudah ada di frame 0, label "Contoh dari demo godogen", klip trek balap + kredit. Persis naskah. Kurang 5: klip balap tampak dari atas, kesan "3D" lemah. |
| Payoff gerak nyata | 4 | Klip asli di adegan 1, 3 (Amsterdam + hutan), 4 (snowboard 9 dtk). Kekurangan: klip kecil (862x485 di layar 1080x1920) dan HUD SPD/TIME hampir tak terbaca (temuan 3). |
| Dikerjakan di layar | 4 | Terminal diketik per karakter, kutipan muncul per kata, tiga langkah tercentang, gembok. Cacat: perintah terbelah di tengah kata (temuan 1). |
| Satu dunia + transisi | 4 | Kamera menggeser sepanjang kabel, latar klip buram menyatukan adegan 2 dan 5-7. Sel 22 (transisi ke adegan 8) hampir kosong sesaat, wajar untuk pan. |
| Ritme | 4 (dari kode/sheet) | Tidak ada frame beku terdeteksi dari kode. Dua celah "tanpa hal baru >2,5 dtk": akhir adegan 6 dan 7 (temuan 4). |
| Keterbacaan HP | 4 | Kredit 28 px, caption 34 px sesuai kode; judul 62-104 px, kartu 38-60 px. Redup/kecil: "Tulisan di klip demo" 32 px redup, kredit tambahan adegan 8 redup, "Powered by Claude Code" di dalam klip ±20 px. |
| Zona aman | 4 | Semua kartu berhenti di x=940 (batas 140 px kanan, pas). Caption berakhir y≈1705 (batas bawah 200 px = 1720, tipis tapi di dalam). Wordmark adegan 8 berakhir ±y1500. |
| Ruang kosong gelap adegan 1 dan 4 | 3 | Adegan 4: setelah klip (berakhir y≈953) sampai kartu penulis (t=146, ±4,9 dtk) kosong, lalu kredit y1270, kosong lagi sampai caption ±y1600; total ±650 px gelap di sebagian besar adegan. Adegan 1: ±130 px antara kredit dan caption, ringan (temuan 2). |
| Kredit klip | 4 | Tampil di adegan 1-4 dan 8, 28 px, kunci "Klip:" kuning. |
| Fakta/teks = naskah beku | 5 (dari kode+sheet) | Teks layar S1-S8 cocok dengan hasil/naskah-T-36-20261129-v2.md; "usang" tidak ada; tidak ada klaim baru; "installed" tidak ditulis; label "Tulisan di klip demo" dan lencana "14 MARET 2026" ada; "terasa biasa, repo sudah banyak berubah" benar. |
| Sinkron adegan vs kalimat (dari caption) | 4 | Sel 2-5: perintah diketik saat caption "dengan satu baris ini"; sel 9-12: lencana tanggal lalu kartu "Menurut penulis repo" muncul saat caption berganti ke "Kata penulisnya"; langkah 1-3 tercentang berurutan; sel 20-21 gembok sesuai kalimat batas biaya. Sinkron dengan suara aktual belum terdengar. |
| Loudness / audio | belum dinilai | -13,99 LUFS menurut catatan Sutradara; tidak kuverifikasi dan tidak bisa mendengar. Catatan sendiri: audio belum didengar siapa pun. |

## Temuan (bernomor)
1. SEDANG, adegan 2 (sel 4-5, t=100-172 kode S2). Perintah terminal 56 px terbelah di tengah nama repo: "npx skills add h" / "tdt/godogen". Baris yang jadi inti payoff terbaca "h tdt". Usulan: kecilkan font ke ±44 px supaya muat satu baris (868 px, 28 karakter), atau pecah setelah "add " sehingga "htdt/godogen" utuh di baris 2.
2. SEDANG, adegan 4 (sel 9-12) dan sedikit adegan 1. Klip snowboard hanya 862x485 di layar 1080x1920, lalu ±650 px gelap tanpa isi (jelas sebelum kartu penulis muncul di t=146). Usulan: naikkan klip jadi lebih tinggi (mis. crop 4:5 atau lebar penuh 940 px, tinggi ±700) supaya HUD dan lereng terbaca, geser kartu penulis ke t≈100 atau taruh tepat di bawah klip. Adegan 1 boleh dibiarkan.
3. RINGAN, adegan 4 dan 3. HUD SPD/TIME pada klip ski dan HUD Amsterdam sangat kecil di sheet; bukti "ini game 3D" hanya dari gerak. Teratasi bila klip diperbesar (temuan 2).
4. RINGAN, adegan 6 dan 7. Adegan 6: kartu ke-3 muncul t=130, chip layanan sampai t=172, sesudahnya tanpa hal baru sampai adegan berganti. Adegan 7: elemen terakhir t=96, lalu hanya gembok berdenyut ±2 dtk. Usulan: geser kemunculan kartu/chip lebih awal, atau tambah satu gerak (mis. kunci terbuka setelah "jawab", kartu 3 berkedip) di ekor.
5. RINGAN, adegan 3 (sel 6). Kartu kutipan kosong ±2,6 dtk (kata mulai t=78) dengan hanya label "Tulisan di klip demo". Usulan: mulai ketikan kata lebih awal (mulai ≈ t=45).
6. RINGAN, adegan 8. Klip penutup dipotong jadi strip hitam hampir statis, tulisan "Powered by Claude Code" di dalam klip ±20 px tak terbaca; keterangannya ada di kredit tambahan berwarna redup. Usulan: kredit tambahan krem (bukan redup). Wordmark dan ikon denyut sudah memberi gerak, tidak memblokir.
7. CATATAN, sebelum tayang. Audio belum terdengar siapa pun; "Godojen" bisa terdengar "codogen" (catatan Sutradara). Owner dengar dulu. Risiko hak cipta klip tetap pada izin owner 28/11 (lisensi klip tidak tertulis); kredit sudah tampil.

## Verdik: LOLOS DENGAN CATATAN (bersyarat)
Semua aspek yang terbukti >= 4 kecuali "ruang kosong gelap" = 3 (temuan 2), tanpa masalah BERAT. Secara aturan formal belum bisa dicentang lolos penuh karena audio belum dinilai dan ada satu aspek 3. Perbaiki temuan 1 dan 2 (dua-duanya perubahan kecil di T36.tsx), render ulang, lalu putaran 2 untuk skor ulang. Keputusan tayang tetap di owner.
