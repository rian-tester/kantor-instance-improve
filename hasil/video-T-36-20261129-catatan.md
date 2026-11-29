# Catatan karya T-36 (late30, reels godogen), 28/11/2026

## Hasil
- hasil/video-T-36-20261129.mp4: 45,4 dtk, 1080x1920, 30 fps, audio ada, -13,99 LUFS, peak -3,9 dBTP, loudnessWajar true (video/cek-hasil.mjs, kuukur sendiri).
- Komposisi `ReelsT36` (video/src/T36.tsx, props video/naskah-T-36.json); memakai sistem Graph late30 (sama dengan T-19 dan T-29).
- Lembar kontak hasil render: masuk/video-study/t36-hasil/sheet.jpg (kulihat sendiri).

## Naskah dan suara
- Naskah beku Satpam putaran 2 LOLOS: hasil/naskah-T-36-20261129-v2.md/.json/-vo.txt (hash di hasil/satpam-T-36-20261129-putaran2.md). Teks ucap TTS: hasil/naskah-T-36-20261129-v2-vo-ucap.txt (ejaan "Godojen", "tiga dé", "Node jei es", "ge pe u Envidia").
- Suara: ElevenLabs v3 (Rachel) lewat fal, ±US$0,08 + 2 transkrip Scribe (±US$0,014). Mentah 56,3 dtk, dirapikan alat/suara-olah.mjs (23 potongan jeda, tempo 1,14) jadi 44,2 dtk. Video tanpa fal. Suara digenerate AI.
- cek-suara: rasio 0,91 (< 0,95), seluruh selisih = beda ejaan ucap vs hasil transkripsi (dé terbaca "d", jei es terbaca "js", ge pe u terbaca "ji pi yu", tau terbaca "tahu"). Satu catatan: "Godojen" terdengar "codogen" di transkrip. Audio belum didengar siapa pun, owner dengarkan sebelum tayang.

## Aset dan kredit
- Klip demo "Godogen: From a Text Prompt to a Godot 4 Game", Alex Ermolov (YouTube @alex.ermolov), htdt/godogen. Dipakai atas izin owner 28/11/2026, risiko hak cipta tetap, lisensi klip tidak tertulis. Kredit tampil di adegan 1-4 dan 8.
- Potongan (dari video/src/T36.tsx): balap 12-15,6 dtk; ams 56-59; hutan 38-40,7; ski 93,4-102,4 (tidak melintasi cut 93,3 dan 102,7); latar buram bg-balap 18-25,5, bg-danau 34,6-45,6, bg-ams 62-70; tutup 110-114 (kartu "Powered by Claude Code"). Klip dimute. Berkas hasil potong di video/public/t36/ (dibuat ffmpeg, bukan cp).
- Teks "No human in the loop" adalah tulisan di klip demo (dikutip, label "Tulisan di klip demo"). Demo bertanggal 14 Maret 2026, label lencana tanggal tampil di adegan 4; README: "sekarang terasa biasa, repo sudah banyak berubah".

## Frame yang dibuka
Lembar kontak 18 frame tiap 2,5 dtk: hook, terminal diketik per karakter (npx skills add htdt/godogen), Amsterdam + hutan + kutipan klip, snowboard + lencana tanggal, tiga langkah tercentang, syarat, gembok, penutup. Teks terbaca di semua frame yang kulihat.

## Batasan yang belum diuji
- Audio belum didengar siapa pun (termasuk pelafalan Godogen).
- Klip tampil di kartu ±80% lebar layar, di adegan 1 dan 4 ada ruang kosong gelap antara kartu klip dan caption; belum dinilai Pemeriksa video.
- Ukuran teks kredit 28 px dan caption 34 px, belum dinilai Pemeriksa video.
- Pemeriksa video terpisah belum dijalankan saat catatan ini ditulis (lihat berkas pemeriksa-video-T-36 bila sudah ada).
