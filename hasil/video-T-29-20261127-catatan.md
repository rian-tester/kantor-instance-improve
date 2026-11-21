# Catatan karya T-29: reels late30 "4 trik desain dari perbaiki rumah GTA VI" (tayang Jum 27/11)

## Hasil
- hasil/video-T-29-20261127.mp4: 49,3 dtk, 1080x1920, 30 fps, audio ada, -14,18 LUFS, peak -3,88 dBTP, loudnessWajar true (video/cek-hasil.mjs). VO 46,86 dtk + ekor ±2,4 dtk.
- Komposisi: video/src/T29.tsx (id `ReelsT29`), props video/naskah-T-29.json (caption berwaktu dari transkrip audio), terdaftar di video/src/index.tsx.
- Naskah beku (Satpam putaran 3 LOLOS): hasil/naskah-T-29-20261127.md/.json/-vo.txt. Teks ucapan TTS: hasil/naskah-T-29-20261127-vo-ucap.txt (IGN dieja "ai-ji-en").

## Konsep
Sistem desain "Graph" late30 (sama dengan T-19/T-26): tiap adegan satu node, pindah adegan = kamera menggeser, titik navigasi 8 adegan di atas. Penutup krem naik dari bawah. Satu kata kunci kuning per adegan.

## Aset dan izin
- Klip IGN (YouTube @IGN, "GTA 6: Fix Your Safehouse FIRST! | How to Fix Up Your House"), berkas video/public/t29/ign-fix-house.mp4, tanpa suara asli. Izin pakai dari owner 20/11 (risiko hak cipta Rockstar/IGN tetap). Kredit "Klip: IGN" tampil di tiap adegan berklip dan kartu kredit penutup bersama "Game: GTA VI, Rockstar Games".
- Titik potong (dicek frame oleh Sari): adegan 1 bor "SCREW" 52,8-55,4; adegan 2 rumah dengan teks game 13,2-17,7 (3,0-7,5 di tabel aset lama ternyata adegan bar, diganti); adegan 3 paku pagar "NAIL" 102-106; adegan 4 tangga 66,2-68,3 dan paku genteng 70-73,1; adegan 5 menu cat 56,5-59,2. Total klip ±19 dtk, diputar berulang kalau adegan lebih panjang dari klipnya.
- Animasi buatan sendiri: papan retak, satu tombol, utuh (adegan 3 dan 7), checklist hadiah (4), kotak warna dan kamar mini (5), gembok dan hitung mundur berlabel "ilustrasi" (6).
- Suara: ElevenLabs v3 (Rachel) lewat fal, biaya ±US$0,08 (generate) + 2 transkrip Scribe. Mentah 58,8 dtk, dirapikan alat/suara-olah.mjs jadi 46,9 dtk (27 jeda dipotong). cek-suara lolos. Video tanpa fal.
- Suara digenerate AI, jadi labelAI true.

## Fakta
Sumber tunggal IGN (transkrip lokal + frame), belum dikonfirmasi Rockstar. Semua klaim game berlabel "menurut IGN" di VO dan layar. Empat trik = pembacaan late30 (dinyatakan di VO adegan 2 dan label layar adegan 1). Tidak ada angka biaya, buff 3 persen, nama tombol platform, atau tanggal rilis.

## Frame yang dibuka Sari
f040 (hook), f257/f340 (adegan 2), f470/f488 (adegan 3), f680 (adegan 4), f850 (adegan 5), f1040 (adegan 6), f1260 (adegan 7), f1400 (penutup). Perbaikan kecil setelah lihat: judul dikecilkan supaya tidak melewati zona aman kanan, tombol adegan 3 tidak terpotong, label "ilustrasi" adegan 6 dipindah, kartu Lucia adegan 2 diturunkan. Render akhir sudah memakai perbaikan itu.

## Batasan yang belum diuji
- Audio belum didengar manusia (lafal "ai-ji-en", "fixer-upper", "Lucia").
- Durasi 49,3 dtk di atas target 38-44 dtk (setara T-26: 46,8 dtk).
- Isi klip adalah rekaman pihak ketiga; bisa kena klaim hak cipta.
