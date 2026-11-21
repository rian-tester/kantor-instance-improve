# Pemeriksa video T-25 (KUR 2026, autoaja), putaran 1

Verdict: LOLOS DENGAN CATATAN (visual dan fakta). Gerak aktual dan audio BELUM DINILAI, jadi belum bisa dibilang lolos penuh.

Diperiksa: hasil/video-T-25-20261122-v2.mp4 (hanya lewat metadata dari Sari; MP4 tidak saya putar), still hasil/video-T-25-150.png, -830.png, -1190.png (v1, label terpotong), -v2-1190.png, -v2-1025.png, -v2-1450.png; kode video/src/T25.tsx; video/naskah-T-25.json; naskah beku hasil/naskah-T-25-20261122-kur-v2.json (sha256 eedb7d50..., tidak saya hitung ulang); satpam-...-kur-putaran2.md; brand/standar-reels.md.
Batas: tidak bisa memutar audio, tidak bisa merender strip frame. Frame 0, 250 (label sumber), 1000-1045, 1434-1467 tidak saya lihat; yang dinilai dari kode ditandai.

## Cek yang diminta
| Cek | Hasil | Bukti |
|---|---|---|
| Kalkulator dari rumus | OK | T25.tsx: CICILAN anuitas i=3%/12 n=12, JADWAL per bulan, TOTAL_EFEKTIF = jumlah bunga jadwal, TOTAL_FLAT = P x 3% x 1. Tidak ada angka total diketik. Hitung ulang saya: cicilan sekitar Rp846.9xx, bunga total sekitar Rp163.3xx, tampil "Rp163 ribu". Batang pokok Efektif menyusut (still 830), Flat tetap (still 1025) |
| "sekitar Rp163 ribu" + Rp300 ribu dengan label | OK | 830: "sekitar" + "Rp163 ribu" ada di kartu Efektif. v2-1190/1025: Rp300 ribu selalu bersama label "pembanding cara hitung, bukan biaya KUR" di kartu yang sama (label muncul dari f881, angka mulai f889) |
| "bukan biaya KUR" utuh | OK | Judul adegan 6 utuh 5 baris (berhenti sekitar y 490, di atas jendela dunia y 585); label kartu 2 baris utuh di v2 (1190 dan 1025). Di v1 label memang terpotong (bukti 1190 lama), v2 sudah memperbaiki |
| Teks layar identik naskah beku | OK | video/naskah-T-25.json "layar" cocok kata per kata dengan slide[].teks naskah beku (8 adegan, termasuk penutup). Judul tampil dari props. Judul adegan 6 dipecah jadi dua paragraf di titik, isi tidak berubah |
| Kata tambahan UI (di luar naskah) | Catatan | KALKULATOR, EFEKTIF, FLAT, SISA POKOK, POKOK AWAL, BUNGA TIAP BULAN, sekitar, flat mentah, SIMULASI + "bukan angka bank" (cap), KUTIPAN PASAL 30, ikon bank/toko, dan kutipan pasal "Suku Bunga/Marjin KUR super mikro dikenakan sebesar 3% (tiga persen) efektif per tahun" (cocok dengan yang dikutip Satpam dari DDTC, bukan dari naskah). Tidak ada klaim baru, semua bersifat label atau kutipan sumber. Tidak ada yang bertentangan dengan fakta |
| Label sumber "salinan DDTC, dibaca 20/11/2026" | OK menurut kode, belum terlihat | Ada di layar[1][1], di top 470 adegan 2, sekali. Tidak ada still adegan 2, jadi tumpang tindih dengan judul 3 baris (berakhir sekitar y 410) belum dibuktikan |
| Hook di frame 0 | OK menurut kode + 150 | Adegan 1 tanpa animasi masuk (rise p:1 untuk i=0), judul penuh sejak f0. Still 150: kalimat utuh, 3% dan "dua kali lipat" emas, angka diketik. Janji hook dibayar adegan 6 dengan label jujur |
| Penutup persis | OK menurut kode | Panel emas dari layar[7][1] "Follow atau repost postingan ini biar yang lain tau juga!". Tidak ada still adegan 8 |
| Ritme (hal baru tiap 1-2,5 dtk) | BELUM DINILAI sebagai gerak | Dari kode: kamera hampir selalu bergerak, grid bergeser tiap frame, batang/ketikan bergantian. Tidak terbukti dari video |
| Frame beku f1000-1045 | Risiko rendah (kode) | Hitungan angka Flat selesai f1003, tapi kamera mulai bergerak f1010 menuju zoom keluar (sampai f1070), grid dan kabel bergerak tiap frame. Jeda murni sekitar 7 frame |
| Frame beku f1434-1467 | Risiko sedang (kode) | Ketikan gelembung selesai f1434, sorotan f1438, lalu hanya ekor ease kamera (hampir diam di akhir inout), denyut "?" dan grid. Sekitar 30 frame (1 dtk) tanpa hal baru yang jelas, tepat di batas standar (>1 dtk beku). Belum terbukti beku |
| Caption bawah vs kartu di f1025 | Tidak tumpang tindih teks | Label Flat selesai y sekitar 1557, caption mulai y 1590. Ujung bawah kartu hilang dalam fade jendela (mask 1570-1610), jadi kartu terlihat "terbuka" tepat di atas caption. Kosmetik, tidak ada teks tertabrak |
| Zona aman HP | Catatan | Tidak ada aturan zona aman di brand/. Judul mulai y 180, caption selesai y 1705 (215 px dari bawah). Pedoman umum Reels (atas sekitar 250, bawah sekitar 340) bisa menutup baris pertama judul dan caption VO oleh UI Instagram. Belum diuji di HP. Teks terkecil 30 px (label), terbaca |
| Loudness | Dari Sari, tidak saya ukur | -14,96 LUFS, -3,37 dBTP, wajar |
| Audio | BELUM DINILAI | Tidak bisa memutar. Kesesuaian suara dengan caption (ejaan "tau", kata.json) dan kejelasan suara belum diperiksa |

## Masalah
1. (Sedang) Kemungkinan ekor diam f1434-1467, hook penutup tidak dikejar gerak. Perbaikan: beri satu gerak/pop di f1438-1467 (mis. gelembung mendorong ke atas, ikon bank/toko berdenyut, atau kabel emas menyala ke kalkulator) atau mulai zoom keluar adegan 8 sekitar 12 frame lebih awal. Pembuat yang memutuskan.
2. (Sedang, belum terbukti) Judul 3 baris adegan 2 dan label sumber top 470: lihat still f250.
3. (Ringan) Cap SIMULASI "bukan angka bank" di f1450 terpotong separuh oleh fade bawah jendela, terbaca sebagai glitch. Perbaikan: sembunyikan cap sejak adegan 7 (stampOp pakai pr hingga B[6]) atau geser cap.
4. (Ringan) Area kosong y 450-820 di f1450 antara judul dan gelembung; boleh dibiarkan.
5. (Ringan) Zona aman: pertimbangkan judul turun ke y sekitar 220-250 dan caption naik, atau konfirmasi owner/Sari dengan uji tampil di HP.
6. (Info) Durasi 54 dtk di atas patokan T-19 (44 dtk), sudah dicatat Satpam.

## Langkah sebelum LOLOS penuh
- Render lembar kontak 360 px (7 batas adegan) dan still f0, f250, f1010, f1450, f1560; lihat f1000-1045 dan f1434-1467 berurutan.
- Dengarkan MP4 (kesesuaian suara dan caption, "tau" vs "tahu").
- Syarat 2 Satpam (domain resmi) tetap menahan persetujuan owner, bukan penilaian saya.
