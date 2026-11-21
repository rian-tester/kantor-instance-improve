# Pemeriksa video T-28 (harga jual: markup vs margin, autoaja, tayang 26/11/2026), putaran 1

Verdict: LOLOS DENGAN CATATAN (teks layar, angka, label, penutup, tampilan still). Gerak aktual (ritme, frame beku) dan audio BELUM DINILAI, jadi belum lolos penuh. Payoff bergerak nyata tidak terpenuhi (hanya animasi buatan sendiri), lihat M2.

Diperiksa: hasil/video-T-28-20261126-lembar.jpg (12 panel), still hasil/video-T-28-{90,230,420,690,985,1200,1345,1360,1520,1650}.png, video/src/T28.tsx, video/naskah-T-28.json, hasil/naskah-T-28-20261126.json (beku, sha256 tidak saya hitung ulang), hasil/konsep-final-T-28-20261126.md, brand/standar-reels.md, format acuan hasil/pemeriksa-video-T-25-20261122.md.
Batas: MP4 tidak saya putar (tidak ada alat putar/render), audio tidak didengar. Metadata (57,05 dtk, 1080x1920, 30 fps, -14,1 LUFS, -2,3 dBTP) dari Sari, tidak saya ukur. Frame di luar daftar tidak saya lihat; yang dinilai dari kode ditandai.

## Cek yang diminta
| Cek | Hasil | Bukti |
|---|---|---|
| Teks layar vs naskah beku | OK, ada 2 hal belum terbukti | video/naskah-T-28.json "layar" cocok kata per kata dengan slide[].teks naskah beku (8 adegan). Tampil di still: adegan 1, 2, 3, 4, 6, 7, 8. Adegan 5: baris "Rp100.000 ÷ 0,7 = Rp142.857" dan "Hitungan turunan dari rumus margin (Majoo, 24/6/2026)" tidak terlihat di still 985 maupun lembar (lihat M3). Teks tambahan UI di luar naskah: "turun 7 poin", "kurang 5.200", "potongan 20%", "bersih", "untung kotor", "naik harga 30%", skala 0-40%, "MARKUP/MARGIN", "MODAL/NAIK 30%" di nota. Tidak ada klaim baru |
| Angka vs hitungan | OK | 30.000/130.000 = 23,08% (23%); markup 30.000/100.000 = 30% (still 690 benar; "20%" di panel lembar adegan 4 hanya hitungan naik); 100.000/0,7 = 142.857 (still 985); 130.000/0,8 = 162.500; 130.000 x 1,2 = 156.000, x 0,8 = 124.800, kurang 5.200 (still 1345). Angka kode dihitung dari konstanta (T28.tsx baris 44-47), bukan diketik |
| Label "contoh hitungan"/sumber | OK | "Contoh hitungan" di adegan 2, 3, 5, 6 (adegan 6 lengkap "bukan tarif marketplace"). Sumber Majoo+Pegadaian tampil (690), BigSeller tampil (1200, 1345, 1360). Hook adegan 1 tanpa label "contoh", tapi label muncul di adegan 2 (+5 dtk) dan caption posting. Adegan 7 memakai Rp100.000/Rp130.000 di nota tanpa label contoh (ringan) |
| Hook | OK (still) | Frame 90: satu kalimat utuh, "30%" dan "23%" emas, kalkulator + jari menekan, tanpa logo/intro. Janji dibayar adegan 3 (23%). Teks sudah ada sejak frame awal menurut lembar |
| Payoff bergerak nyata | TIDAK TERPENUHI sesuai standar | Adegan 1/5/7 memakai cadangan animasi Remotion (sesuai tabel Kebutuhan aset). Standar-reels poin 2: ilustrasi boleh melengkapi, TIDAK boleh jadi satu-satunya bukti. Tidak ada gerak/rekaman asli |
| Interaktif | OK (still + kode) | Kalkulator ditekan jari, bar turun 30% ke 23%, ketikan hitungan, dua lajur berhitung, pensil menulis di nota (1520). Terlihat dikerjakan, bukan slide |
| Zona aman | Catatan | Judul mulai y~180, caption y1590-1705 (215 px dari bawah), kanan 150 px: sama dengan T-25, belum diuji di HP. Kartu adegan 6 mepet tepi: x 8 sampai 1070 (still 1345/1360), teks "Rp124.800" berakhir x~1049 (M5) |
| Ukuran font | Catatan | Caption 34 px, judul 56-64, angka besar 92-250: terbaca di lembar 360 px. Sumber 30 px, skala bar 30 px, label sumber adegan 4/5/6 di lembar 360 px sekitar 10 px, sulit dibaca (M6) |
| Bawah kosong | OK | y1705-1920 kosong (zona UI Instagram). Kalkulator dipotong fade di y~1510 (adegan 1, 2, 5), disengaja sebagai jendela; adegan 7 dan 8 memakai ruang dengan baik |
| Frame beku | BELUM DINILAI, ada risiko | Dari batas adegan (B = 0,145,313,464,715,1029,1374,1555): adegan 4 berdurasi 251 frame (8,4 dtk) dan adegan 6 345 frame (11,5 dtk) dengan visual yang relatif sama di panel lembar. Perlu dilihat berurutan (M7) |
| Penutup | OK | Still 1650: "Follow atau repost postingan ini biar yang lain tau juga!" persis naskah, wordmark autoaja.agency, maskot. Caption layar sama dengan VO |
| Loudness | Dari Sari | -14,1 LUFS, -2,3 dBTP: wajar, tidak saya ukur |
| Audio | BELUM DINILAI | Tidak bisa memutar. Kecocokan suara dengan caption, jeda, dan pengucapan angka belum diperiksa |

## Masalah wajib
M1 (Sedang, wajib) Adegan 3, still 420: stempel "untung kotor" (top 830) menutup label skala "30%" dan teks "turun 7 poin" (top 730, tergeser) tembus samar di belakang stempel sebagai tulisan rusak ("tarang poin"). Terbaca glitch. Perbaikan: naikkan "turun {delta} poin" ke atas bar (di bawah "23%", y~930-1000) dan tampilkan sebelum stempel, atau hapus karena bukan teks naskah; geser stempel ke bawah (y>=900) atau ke samping agar skala tetap terbaca; ubah latar stempel jadi opak penuh bila tumpang tindih tetap ada.

M2 (Sedang, keputusan owner/Sari, bukan perbaikan Sutradara) Tidak ada gerak/hasil asli. Standar-reels poin 2 wajib minimal satu adegan dengan gerak nyata sebagai bukti hook, dan konsep final menyebut rekaman owner = payoff nyata. Kebutuhan aset mengizinkan cadangan, jadi ini bukan pelanggaran proses, tapi video ini tidak memenuhi tolok ukur T-19. Perbaikan konkret: (a) owner kirim 3 klip (tangan tekan kalkulator, ketik ÷ 0,7, tulis di nota) lalu jadikan jendela di adegan 1/5/7; atau (b) catat di task bahwa tayang tanpa payoff nyata atas persetujuan owner. Aku tidak menaikkan skor untuk ini.

M3 (Sedang, belum terbukti) Adegan 5: tidak terlihat di still 985 maupun panel lembar: banner emas "Rp100.000 ÷ 0,7 = Rp142.857" (kode baris 261, top 892) dan label "Hitungan turunan dari rumus margin (Majoo, 24/6/2026)" (baris 262, top 962, muncul t=262-276 yaitu frame ~977-991). Kemungkinan tertutup kalkulator atau di luar jendela y1510. Kalau tidak tampil, sumber adegan 5 hilang dari layar dan teks beku tidak utuh. Perbaikan: render still f1005-1025 (akhir adegan 5), pastikan dua baris itu terbaca penuh, bukan di bawah kalkulator dan tidak terpotong fade bawah jendela.

M4 (Ringan, perlu dicek) Still 1345 dan 1360 tidak konsisten: 1345 menampilkan lajur salah sudah final (124.800, "kurang 5.200" jelas), 1360 menampilkan angka masih berhitung (155.943, "kurang 5.200" redup). Frame yang lebih awal tidak mungkin lebih lengkap dari yang lebih akhir, jadi salah satu still dari render lama atau penamaan salah. Perbaikan: render ulang kedua still dari MP4 terbaru dan konfirmasi.

M5 (Ringan) Adegan 6, still 1345/1360: kartu kiri mulai x 8-20 dan kartu kanan berakhir x 1070 (10 px dari tepi), teks kartu kanan "setelah potongan cuma Rp124.800" mepet tepi. Rawan terpotong di sebagian HP. Perbaikan: kecilkan kartu (lebar maks 470) atau beri margin 40 px.

M6 (Ringan) Label sumber dan skala 30 px terlalu kecil di 360 px (adegan 4, 5, 6). Perbaikan: naikkan sumber ke 36-38 px dan beri kontras lebih terang (A.putih bukan redup).

M7 (Sedang, belum terbukti) Ritme/beku: adegan 4 (frame 464-715) dan adegan 6 (1029-1374) panjang dan visualnya sama setelah hitungan selesai. Setelah hitung selesai, dari kode tinggal pergantian caption dan denyut. Perbaikan: pastikan ada hal baru tiap 1-2,5 dtk (mis. sorotan penyebut 100.000 lalu 130.000 bergantian; di adegan 6 jalankan X coret lebih awal, tampilkan selisih 5.200 sebagai angka bergerak). Wajib dinilai berurutan di frame 640-715 dan 1250-1374.

## Saran
- Hook: tambahkan label kecil "contoh hitungan" di frame 0 supaya konsisten dengan aturan tiap angka berlabel.
- Adegan 7: tambah label "contoh" di nota atau ubah angka ke "(modal)"/"(harga)" kosong yang diisi penonton.
- Adegan 1: jari menutup tombol "3" dan "=" (still 90), ganti arah jari supaya tombol yang ditekan tetap terlihat.
- Adegan 5/7: setelah ada rekaman owner, jadikan jendela di dunia visual (konsep final).

## Langkah sebelum LOLOS penuh
1. Putar MP4: ritme, frame 640-715 dan 1250-1374 berurutan, frame 0, 1005-1025, dan 1555-1712 (penutup).
2. Dengarkan audio: kesesuaian dengan caption, pengucapan angka, "tau" vs "tahu".
3. Selesaikan M1, M3, M4 (perbaikan Sutradara), putaran 2 untuk memeriksa ulang.
4. M2 diputuskan owner (rekaman atau tayang tanpa payoff nyata); keputusan itu terpisah dari penilaianku.
