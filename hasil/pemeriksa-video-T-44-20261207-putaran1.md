# Pemeriksa video T-44 (late30, tayang 7/12/2026), putaran 1

Yang diperiksa: hasil/video-T-44-20261207.mp4 (ada di folder, tidak diputar), hasil/naskah-T-44-20261207.md, video/src/T44.tsx, video/src/T19.tsx (HALF, Node, SceneWrap), brand/standar-reels.md, daftar video/public/T44/ (castle, vampire, asteroid .mp4).

## Putusan: BELUM BISA LOLOS (gerak aktual belum dinilai)

Sesi ini tidak punya Bash, jadi aku tidak bisa mengekstrak frame atau lembar kontak, dan tidak bisa menonton MP4. Semua temuan di bawah berasal dari membaca kode komposisi dan naskah. Itu cuma rencana dan hitungan, bukan bukti hasil render. Aku tidak memberi skor 1-5 karena belum ada yang diamati. Aku juga tidak menilai suara atau aksen.

Tidak ada bukti yang cukup untuk LOLOS. Perlu putaran ulang dengan Bash (ffmpeg) atau manajer yang menyediakan frame.

## Belum terbukti (wajib dicek dari frame)
1. Frame beku dan cut keras. Dari kode, transisi adalah pan 14 frame (SceneWrap, HALF=7) dan tidak ada fade atau cut. Hasil renderan belum dilihat.
2. Kredit tampil di adegan 1, 2, 4, 5, 6, 7, 8 dan hilang di adegan 3. Kode (kreditVis, y 1392, hilang antara B[2]-7 dan B[3]) sesuai. Render belum dilihat.
3. Label "Ilustrasi: perintah dari README, bukan rekaman" ada di S3 (y 1100, 30 px). Render belum dilihat.
4. Menu klik-kanan di klip vampire. Kode memakai vampire mulai 11,5 dtk (trimBefore 345), sesuai catatan Sutradara. Pada thumbnail adegan 6 vampire mulai 14 dtk (from 420), juga di luar rentang 4-6 dan 8-10 dtk. Aman di kode, belum dilihat.
5. Toolbar rekaman di klip asteroid. Catatan Sutradara menyebut klip sudah di-crop bersih. Kode memakai objectFit cover dan tidak ada crop tambahan. Cek di frame, terutama thumbnail adegan 6 (290x180) dan latar blur adegan 8.
6. Teks terpotong, menimpa, atau di zona UI. Hitungan kasar dari kode: teks utama ada di y 200-1380 dan caption VO berhenti di y 1635, jadi tidak menimpa kredit (y 1392-1468). Titik progres di y 150 ada di zona atas 200 px, tapi itu dekorasi, bukan teks. Kartu "Node ..." di S7 diperkirakan 3 baris dan perintah npx di S3 membungkus 2 baris. Belum dilihat.
7. Bar Castle Health tidak tertutup. Castle ditampilkan lewat cover di kotak 930x608 (adegan 5). HUD tepi bisa terpotong. Belum dilihat.

## Masalah dari hitungan kode (perlu dikonfirmasi di frame)
1. SEDANG, payoff 2D asteroid sangat singkat (adegan 4, sekitar 15,5-19,2 dtk). Adegan 4 hanya ±109 frame, pan ke asteroid selesai di t=84 (lokal 91), dan adegan mulai keluar di lokal ±109. Asteroid terlihat penuh kira-kira 0,6 dtk, ditambah ±0,5 dtk saat geser. Vampire terlihat ±2 dtk. Naskah menjanjikan "pesawat menghindari asteroid, +1 muncul", dan itu berisiko tidak terbaca. Perbaikan: perpanjang jatah adegan 4 atau pindahkan pan lebih awal (mis. t 40-58), atau kurangi jatah vampire, lalu cek frame.
2. SEDANG, bingkai klip kecil dan ruang kosong. Di naskah klip "penuh 9:16". Di kode klip ada di Node 930 x ±558 (adegan 4), 930 x ±608 (adegan 5), 930 x 800 (hook). Itu sekitar 29-42% tinggi layar. Di adegan 4 dan 5 ada ±250-300 px kosong antara bawah klip (y ±1016-1066) dan kredit (y 1392). Di S7 area di bawah y ±1030 kosong. Payoff mudah terbaca kecil di HP. Perbaikan: perbesar tinggi bingkai klip sampai ±y 1300, atau crop lebih rapat ke area aksi. Cek frame hero ~10 dtk dan ~15 dtk.
3. RINGAN, adegan 7 "Lisensi: README menulis MIT" baru muncul di d=200 dari adegan sepanjang ±228 frame, jadi terlihat ±1 dtk sebelum pan ke adegan 8. Mungkin terlalu singkat dibaca. Majukan ke d ±170.
4. RINGAN, adegan 2 di naskah berjanji kabel antara node Agen coding dan game-creator, serta dua chip 2D/3D masuk. Di kode hanya ada tiga kartu definisi bertumpuk, chip 2D/3D berupa satu pil teks, dan kabel cuma garis kuning pendek. Teks banyak (tiga definisi) di 5,4 dtk. Cek apakah masih terasa "ada hal baru tiap 1-2,5 dtk".
5. RINGAN, thumbnail adegan 6 hanya 290x180 px. Klip bergerak kecil, bisa sulit dikenali di HP.
6. Catatan: voDurasi di json masih perkiraan (44) sedangkan audio jadi 40,2 dtk dan video 41,0 dtk. Ini sudah dicatat di kode. Pastikan komposisi terdaftar dengan durasi 40,2 dtk.

## Yang sesuai standar menurut kode (belum terbukti di render)
- Hook di frame pertama: judul "PLUGIN CLAUDE INI BIKIN GAME 2D DAN 3D" dan castle bergerak sejak frame 0.
- Terminal diketik per karakter dengan perintah persis dari README dan kursor.
- Payoff rekaman asli ada di adegan 1, 4, 5. Ada kerjaan di layar (ketik, centang, node punyamu menyala).
- Kejujuran "bukan buatan kami" di adegan 6, Node dan retrodiffusion ditandai, penutup memakai kalimat baku standar-reels.

## Langkah untuk putaran berikutnya
Jalankan ffmpeg di scratchpad: lembar kontak 360 px dan frame hero (~0,5; 5; 10; 15; 20; 25; 31; 36; 40 dtk). Fokus ke frame ~10 dtk (adegan 4: asteroid terlihat atau tidak), ~15-17 dtk (bingkai kecil), dan ~36 dtk (Lisensi), lalu tulis ulang skor per aspek (cerita, hook, ritme, transisi, kebaca HP, payoff, fakta).

Belum diperiksa: seluruh tampilan hasil render, suara.
