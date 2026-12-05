---
kode: T-59
judul: Produksi sosmed (late30, REELS tayang Jum 11/12): kesulitan tersembunyi (Resident Evil 4)
divisi: sosmed
pegang: sari
status: nunggu-kamu
update: 2026-12-04
---
## Tujuan
1 REELS 9:16 @late30_studio tayang Jum 11/12 19.00, jenis mekanik: game menyesuaikan tingkat sulit tanpa memberi tahu pemain (Resident Evil 4), plus ide yang bisa ditiru user. Ikut brand/standar-reels.md dan sop/produksi-konten-mingguan.md. Selesai = rencana posting masuk Konten.

## Udah
- 04/12 owner minta garap reels 11–20/12 (rencana hasil/rencana-reels-20261211-sampai-20261231.md). Dibuat bersama T-59..T-67; 3 pertama jalan, sisanya antre karena batas 5 task jalan.
- 04/12 riset sumber asli dimulai lewat agen Penggali.
- 04/12 riset selesai: hasil/riset-T-59-kesulitan-tersembunyi-re4-20261204.md. KELEMAHAN: sumber asli RE4 (buku panduan resmi Future Press, Nov 2005) tidak terbuka; skala 1–10 (Normal mulai 4, turun ke 2, naik ke 7) hanya dari Wikipedia yang mengutip buku itu; Engadget (3/6/2015) menulis Capcom tak pernah mengonfirmasi; wawancara Mikami tidak ketemu. Jadi klaim wajib berlabel "menurut buku panduan resmi 2005, lewat Wikipedia; Capcom tidak mengonfirmasi". Pembanding bersumber kuat: Crash Bandicoot (Jason Rubin, blog Andy Gavin, skor 5) dan Left 4 Dead AI Director (slide Valve, tapi Valve bilang itu mengatur tempo, bukan sulit; skor 4). Dilarang: remake 2023 sama sistemnya, drop amunisi (NeoGAF), angka speedrun.com/Fandom, kutipan GMTK (403). Footage kandidat: trailer RE4 Switch (Nintendo Portugal) https://www.youtube.com/watch?v=5q5Ube2elXs, durasi/menit belum dicek.

- 04/12 naskah v1 Satpam putaran 1 BELUM LOLOS; Penulis v2 (hasil/naskah-T-59-20261211-v2.md/.json/-v2-final.json/-vo.txt, VO 107 kata); Satpam putaran 2 LOLOS DENGAN CATATAN (hasil/satpam-T-59-20261211-putaran2.md). Syarat sebelum tayang: C1 tag akun resmi (Jason Rubin, Capcom/RE, Crash) harus dicek dan dicatat; C2 durasi VO diukur dari audio (batas 46 dtk, pangkasan cadangan "Musuh ikut berubah.").
- 04/12 malam owner kirim klip: trailer RE4 Nintendo Switch (Nintendo Portugal) 720p, 36,0 dtk, 1280x720, 15 cut (lampiran chat, belum disalin ke video/public). Lembar kontak masuk/video-study/t59-re4/sheet.jpg. Itu RE4 original 2005 (port Switch). Segmen bersih tanpa teks trailer: ±detik 4–7 (Leon close-up lalu Leon dan Ganado di desa dekat pondok); lainnya ada teks/logo overlay ("A complete port...", PEGI, logo Switch). Ikon Switch kecil di pojok kanan atas ikut tampil, di-crop atau dibiarkan berkredit. Detik pasti diverifikasi di frame sebelum komposisi. Pemakaian klip pihak ketiga disetujui owner dengan mengirimkannya (kredit kanal Nintendo Portugal di layar).

- 04/12 klip RE4 disalin ke video/public/T59/re4-trailer-switch.mp4.
- 04/12 suara Gemini 3.1 Flash TTS Kore ±US$0,04: mentah 57,2 dtk, dirapikan 43,4 dtk (di bawah batas 46; pangkasan cadangan tidak perlu), file konten/fal/2026-12-04/suara-1796384567484-f95f8497ce57-olah.mp3 + .kata.json. cek-suara 0,944 TIDAK lolos otomatis: bedanya ejaan transkrip (diam/diem, gak/nggak, tau/tahu) dan satu kata yang perlu didengar: naskah "menilai", terdengar/terbaca "nilai". AUDIO BELUM DIDENGAR siapa pun: dengarkan "menilai" dulu.
- 04/12 Sutradara menulis komposisi (video/src/T59.tsx, ReelsT59, props video/naskah-T-59.json, catatan hasil/sutradara-T-59-20261211.md); didaftarkan di video/src/index.tsx (1332 frame, 44,4 dtk). Penyimpangan Sutradara dari brief: klip RE4 dipakai detik 5,8–9,4 (detik 4–5,67 masih logo Switch), diperlambat 0,64x, crop menutup ikon Switch. Perbaikan kecil d={-8} di meter adegan 2. Still f40 dan f397 dicek: hook terbaca, kredit tampil, meter 2–7 jelas (hasil/still-T59-f40.png, -f397.png). Render penuh jalan di latar ke hasil/video-T-59-20261211.mp4. Belum: cek-hasil, still f1180/f140-170/f1215-1235, Pemeriksa video, rencana posting. Catatan Sutradara: font Liberation Sans/DejaVu Sans Mono (beda dari reels late30 lain); "->" di adegan 6 digambar sebagai kabel panah; teks layar tidak diubah.

- 04/12 owner kirim akun untuk tag: instagram.com/capcomusa (Capcom USA). Dipakai sebagai satu-satunya tag di caption T-59 (versi B). Tag Jason Rubin dan Crash tidak ada dari owner, jadi tidak ditag. Centang biru dan status aktif belum bisa kucek (Instagram minta login), pilihan akun dari owner. Syarat Satpam C1: caption berganti, jalankan cek-bahasa ulang dan Satpam cek caption saja sebelum rencana posting.

- 04/12 render v1 selesai (hasil/video-T-59-20261211.mp4, 44,4 dtk, 1080x1920, 30 fps, -14,1 LUFS, -3,9 dBTP). Pemeriksa video putaran 1 LOLOS DENGAN CATATAN (hasil/pemeriksa-video-T-59-20261211-putaran1.md): skor hook 4, payoff 4, interaktif 5, dunia/ritme 4, keterbacaan 4, label 5, kredit 5, penutup 4, fakta 5, loudness 5. Temuan sedang S1 (detik 28–29,8 tengah adegan 6 kosong ±1,7 dtk) dan S2 (prompt utuh cuma tampil ±0,8 dtk sebelum zoom out) DIPERBAIKI di T59.tsx (node rank muncul d=10; ketikan prompt t 4–80). Render ulang v2 menunggu render T-61 selesai (VPS kecil). Syarat tayang A1: AUDIO BELUM DIDENGAR (kata "menilai" vs "nilai"; kalau TTS benar-benar mengucap "nilai", naskah beku/caption tak cocok: balik Penulis/Satpam).

## Hasil
- hasil/riset-T-59-kesulitan-tersembunyi-re4-20261204.md (riset, bukan hasil akhir)
- hasil/video-T-59-20261211.mp4 (v1, Pemeriksa video LOLOS DENGAN CATATAN; v2 menyusul setelah perbaikan S1/S2)

- 04/12 render v2 selesai (hasil/video-T-59-20261211-v2.mp4, 44,4 dtk, -14,1 LUFS, -3,9 dBTP); still f860 dicek: node "4" terlihat saat VO "Versi kamu" (S1 beres). Rencana posting sosmed/terbit/20261211-late30-re4-kesulitan-tersembunyi-reels.json (Jum 11/12 19.00), `repliz.mjs rencana`: Nunggu kamu setujuin, tanpa ✗. Caption berganti (tag @capcomusa, kredit "Crash Bandicoot: Naughty Dog"): Satpam cek caption LOLOS DENGAN CATATAN (hasil/satpam-T-59-20261211-caption-tag.md): "Naughty Dog" didukung blog Andy Gavin part 6; @capcomusa belum terverifikasi resmi/aktif (cek di aplikasi IG sebelum menyetujui; kalau bukan akun resmi, pakai caption versi A tanpa tag); opsional tambah "late30 gak berafiliasi dengan Capcom atau Naughty Dog" (perlu cek-bahasa ulang). Caption yang tayang = versi di file rencana, bukan yang di -v2-final.json (versi A).

## Keputusan kamu
1. Setujuin "Resident Evil 4 diam-diam menilai cara kamu main, menurut buku panduan resminya (reels)" di halaman Konten?
   Kenapa: pratinjau, caption, dan pilihan jam ada di sana. Audio belum didengar siapa pun: dengarkan kata "menilai" (terbaca "nilai" di transkrip); cek juga akun @capcomusa (centang, aktif).
   a) Udah, aku setujuin di Konten (rekomendasi: setelah audio dan akun dicek)
   b) Mau diubah dulu: tulis catatannya lewat tombol Minta revisi di Konten

## Berikutnya
- Riset (buka sumber asli) → naskah + tabel Kebutuhan aset → Satpam → VO → komposisi Remotion → render → Pemeriksa video → rencana posting. Footage asli: owner unduh (YouTube diblok server), diminta di chat.
