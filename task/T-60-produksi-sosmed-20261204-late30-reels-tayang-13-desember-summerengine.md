---
kode: T-60
judul: Produksi sosmed (late30, REELS tayang Min 13/12): repo SummerEngine/summer
divisi: sosmed
pegang: sari
status: beres
update: 2026-12-06
---
## Tujuan
1 REELS 9:16 @late30_studio tayang Min 13/12 19.00, jenis repo: SummerEngine/summer ("game engine untuk AI", MCP + CLI + plugin Claude). Isi dari README asli, jujur soal unduhan ±660 MB dan kredit berbayar. Ikut brand/standar-reels.md. Selesai = rencana posting masuk Konten.

## Udah
- 04/12 owner minta garap reels 11–20/12. Dasar: hasil/riset-T-44-repo-keempat-20261129.md (README terbaca 29/11, MIT terbaca penuh, tanpa demo).
- 04/12 riset ulang README dan demo dimulai lewat agen Penggali.
- 04/12 riset selesai: hasil/riset-T-60-summerengine-20261204.md (18 sumber, 17 dibuka). Node 22+ (package.json >=22); aplikasi ±660 MB, Windows 10 64-bit dan Mac Apple silicon (Linux tanpa aplikasi). Biaya: aplikasi gratis; Pro $20/bln dan seterusnya, kredit dipakai untuk bikin aset; Claude dibayar sendiri; klaim kredit sambutan $6 bertentangan antar halaman, jangan diklaim. LICENSE repo MIT, tetapi engine-nya proprietary (di atas Godot): jangan sebut "open source". Tidak ada video/GIF resmi (cuma logo). Rilis 4.9.2 tanggal "13 Nov" tanpa tahun, jangan ditulis. Hook usulan Penggali: satu kalimat ke Claude Code, engine menyusun game di editor.

- 04/12 riset tambahan hasil/riset-T-60-tambahan-summer-agent-20261204.md: Summer Agent memakai kuota AI berbayar (paket gratis terbatas); kredit $6 bertentangan antar halaman (tidak dipakai); prompt contoh docs ada di jalur templat Sun Temple, BUKAN proyek kosong; ruang disk ±2 GB (+3,7 GB Sun Temple), 660 MB = unduhan.
- 04/12 naskah v1 Satpam putaran 1 BELUM LOLOS; Penulis v2 (hasil/naskah-T-60-20261213-v2.md/.json/-v2-final.json/-vo.txt, VO 105 kata). Satpam putaran 2 BELUM LOLOS hanya soal teks harga ("mulai $20" dibantah docs, ada Basic $5); diganti jadi "Paket Pro $20/bulan, top-up mulai $5" di md, json, final.json; cek-bahasa ulang. Lembar: hasil/satpam-T-60-20261213-putaran1.md dan -putaran2.md.
- 04/12 owner jawab (chat): tunggu rekaman layar owner sampai Kam 10/12; render cadangan TIDAK disetujui sekarang. Kalau Kam 10/12 rekaman belum masuk, tanya owner lagi.
- 04/12 malam owner kirim 3 rekaman (lampiran chat, "dari Summer Engine web"): (1) 21,7 dtk 1280x796, game arena multiplayer di platform bulat yang mengecil (HUD, 6 karakter), tidak ada chat/prompt; (2) 49,0 dtk 1280x706, halaman game "Founderstar" (komedi startup) dimainkan di browser, tanpa chat/prompt; (3) 52,6 dtk 1280x708, halaman situs Summer Engine: demo app (chat "Add a wizard character that follows the player"), galeri "Play games made with Summer" (game mawar bergaya teks), lalu demo app lagi (prompt "Create a magical forest clearing with floating crystals" dan kristal 3D muncul). Dilihat hanya lewat lembar kontak (masuk/video-study/t60-rec1..3/sheet.jpg), teks kecil belum terbaca pasti. Penilaian: BUKAN rekaman aplikasi lewat templat Sun Temple dengan prompt docs; tidak membuktikan hook "ketik permintaan docs, game bisa di-Play"; klip 3 bagian demo app paling dekat dengan "ketik ke chat, scene berubah" tapi tampaknya cuplikan promosi situs (bukan rekaman tim late30). Label naskah v2 "Rekaman tim late30" tidak boleh dipakai untuk ini. Berkas asli masih di lampiran chat, belum disalin ke video/public.
- 04/12 owner jawab (chat): rekaman dari situs dipakai sebagai b-roll berlabel situs (bukan menunggu rekaman app, bukan ganti tema), pemakaian materi pihak ketiga disetujui. Konsekuensi: naskah v3 (hook tidak boleh mengklaim hasil prompt docs, kredit "rekaman layar dari situs summerengine.com, game milik pembuatnya"), Satpam ulang. Render cadangan animasi tidak jadi perlu. Berkas rekaman masih di lampiran chat: perlu disalin ke video/public/T60 (cp selalu minta izin owner, atau alat dari Builder).
- 04/12 malam Penulis v3 (hasil/naskah-T-60-20261213-v3.md/.json/-v3-final.json/-v3-vo.txt, VO 105 kata, hook "Di demo situs Summer Engine, satu kalimat diketik ke chat, kristal muncul di game."), klip: rec3 42,0–46,2 dan 46,6–50,6 (prompt diketik, kristal muncul), rec3 4,0–5,2, rec2 0,0–2,6, rec1 12,0–14,4 (galeri). Satpam putaran 3 LOLOS DENGAN CATATAN (hasil/satpam-T-60-20261213-putaran3.md). Perbaikan dikerjakan: "bertulisan" jadi "bertuliskan"; catatan Sutradara S1–S3 + R2 ditambah di .md. Keputusan Sari: crop Founderstar (rec2) maks x=840 dari 1280 agar nama pembuat tidak tampil (tidak ditag); judul game arena = Warlock, tidak disebut. cek-bahasa final.json [] setelah perbaikan. SHA256 beku: md b879920e…, json fbc8369a…, final 00dc3397…, vo 6c4564f8….
- 04/12 tiga rekaman disalin ke video/public/T60/ (rec1-warlock-arena, rec2-founderstar, rec3-situs-demo). Suara Gemini Kore ±US$0,035: mentah 48,5 dtk, dirapikan 41,8 dtk, cek-suara 0,968 lolos (beda ejaan: "claude" terbaca cloud, "slash" tak terbaca, tau/tahu). AUDIO BELUM DIDENGAR: dengarkan pelafalan "Claude" dan "slash". Sutradara menyusun komposisi (video/src/T60.tsx, ReelsT60).
- 04/12 komposisi T60.tsx (ReelsT60) didaftarkan; Sutradara membuang potongan rec3 4,0–5,2 (risiko baris logo perusahaan), adegan 5 cuma rec2 lalu rec1; tangkapan halaman repo/pricing/sun.png tidak ada (cadangan kartu teks). Render v1 selesai: hasil/video-T-60-20261213.mp4 (43,1 dtk, 1080x1920, 30 fps, -13,87 LUFS, -3,9 dBTP). Still f100/f464/f520/f375 dicek Sari: hook, payoff, kredit, crop Founderstar tanpa panel "MADE BY", transisi dip bersih. Pemeriksa video putaran 1 dipanggil. AUDIO BELUM DIDENGAR.
- (catatan lama, tidak berlaku lagi) SYARAT: render jalur cadangan (animasi berlabel "Ilustrasi, bukan rekaman Summer Engine") DITAHAN sampai owner setuju tertulis; catat di "Udah" dengan tanggal. Standar reels butir 2 (payoff bergerak nyata) belum terpenuhi tanpa rekaman owner (jalur templat Sun Temple, tenggat Kam 10/12). Rekaman masuk = Satpam ulang untuk label dan caption.
- 04/12 Pemeriksa video putaran 2 (v2): BELUM LOLOS tanpa masalah berat; B1 beres (payoff 4), sisa T2 (perintah npx tampil ±0,7–1 dtk) + C1 (bukti frame 476/482). Render v3 sudah ada: hasil/video-T-60-20261213-v3.mp4. Laporan: hasil/pemeriksa-video-T-60-20261213-putaran2.md.
- 05/12 detak: Pemeriksa video putaran 3 dipanggil untuk v3 (hasil/pemeriksa-video-T-60-20261213-putaran3.md). AUDIO MASIH BELUM DIDENGAR (Claude/cloud, slash).

- 06/12 Sari: study_video v3 per detik (masuk/video-study/t60-out-v3/, 43 frame, 2 potongan) dicek lewat lembar kontak: hook (kalimat diketik, kristal muncul), perintah npx dan plugin tampil utuh, tanpa "Add a wizard", label situs dan kredit tampil, panel "MADE BY" Founderstar tidak tampil. Still tunggal frame 330/366/482 belum diekstrak (tidak ada alat). Rencana posting sosmed/terbit/20261213-late30-summerengine-reels.json ditulis (Min 13/12 19.00), dicek repliz rencana: Nunggu kamu setujuin, tanpa ✗. AUDIO BELUM DIDENGAR.

## Hasil
- hasil/video-T-60-20261213-v3.mp4 (render terbaru, Pemeriksa video putaran 3 LOLOS BERSYARAT)
- hasil/video-T-60-20261213-v2.mp4 (versi lama)
- hasil/naskah-T-60-20261213-v3.md (naskah beku, Satpam putaran 3 lolos dengan catatan)
- hasil/riset-T-60-summerengine-20261204.md (riset, bukan hasil akhir)

- 06/12 owner setujui rencana lewat Konten (Terjadwal Min 13/12 19.00 @late30_studio, dicek repliz rencana, token media jalan). Task beres. Audio belum didengar siapa pun.

## Keputusan kamu
(kosong)

## Berikutnya
- 05/12 Pemeriksa video putaran 3: LOLOS BERSYARAT, tanpa masalah berat, semua aspek visual 4 (T2 beres, C1 hampir pasti aman). Bukti belum lengkap (v3 belum disampel per detik). Laporan: hasil/pemeriksa-video-T-60-20261213-putaran3.md.
- Syarat sebelum rencana posting: (1) `python3 alat/study_video.py hasil/video-T-60-20261213-v3.mp4 -o masuk/video-study/t60-out-v3 --every 1 --colors 8`, cocokkan dengan v2; (2) still frame 330, 366, 482 (perintah utuh; kristal dan "Done." tanpa "Add a wizard"); (3) VO didengar, terutama "Claude" dan "slash summer start". Kalau lolos semua: tulis rencana posting ke Konten (Min 13/12 19.00), set nunggu-kamu.
