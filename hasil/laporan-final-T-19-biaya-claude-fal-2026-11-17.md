LAPORAN FINAL T-19: PEMAKAIAN & BIAYA CLAUDE + FAL (17/11/2026)
Dibuat oleh Laras (Accounting). T-19: reels late30_studio "tips repo video-to-game". Owner sudah menyetujui dan menjadwalkan tayang Kam 19/11 19.00 WIB (dashboard 17/11 15:51).

PENTING
- Biaya di bawah ESTIMASI, BUKAN tagihan. Yang berlaku angka di halaman billing Claude owner dan akun fal.
- Asumsi: semua agen Claude Sonnet 5.5 (keterangan owner; statistik tidak mencatat model per agen).
- Video TIDAK dibuat dengan fal (arah owner). fal hanya untuk suara dan transkrip.

1. RINGKASAN
- Karya: reels 9:16, 44,07 detik, 1080x1920, 30 fps, dirender Remotion lokal; suara AI (labelAI true).
- Agen Claude: 7 panggilan, 92 pesan AI, sekitar 145.000 token keluar.
- Estimasi biaya agen Claude: sekitar US$6,92 sampai sekitar US$9,52.
- fal: sekitar US$0,107.
- Total estimasi T-19: sekitar US$7,03 sampai US$9,63.
- Dibanding T-18: agen sekitar 18% lebih besar (satu panggilan general-purpose 61 pesan).

2. HARGA CLAUDE SONNET 5.5 (per juta token)
Sumber: https://platform.claude.com/docs/en/about-claude/pricing (dibaca 17/11/2026)
Input baru US$2; tulis cache US$2,50 (5 menit) / US$4 (1 jam); baca cache US$0,10; output US$10.

3. TOKEN & BIAYA AGEN T-19
Cara hitung: total agen hari ini (node statistik/ukur.mjs --hari 2026-11-17 --lihat) dikurangi angka T-18 yang final. Statistik per hari, bukan per task.
- Input baru: 204 token = US$0,0004
- Baca cache: sekitar 11,35 juta = US$1,14
- Tulis cache: sekitar 1,73 juta = US$4,33 (5 menit) / US$6,93 (1 jam)
- Output: sekitar 145.000 = US$1,45
- TOTAL Claude agen: sekitar US$6,92 sampai US$9,52
Angka token dibulatkan, biaya bisa meleset beberapa sen.

4. AGEN
| Agen | Dipanggil | Pesan AI | Token keluar |
| general-purpose | 1 | 61 | ±83.100 |
| Pemeriksa (Satpam) | 3 | 17 | ±28.300 |
| Penulis | 2 | 8 | ±17.400 |
| Pemeriksa video | 1 | 6 | ±16.200 |
Satu panggilan general-purpose = sekitar 57% token keluar agen T-19. Statistik tidak menunjukkan isi pekerjaannya, kemungkinan produksi video/Remotion; perlu dicek bila ingin pasti.

5. fal (ESTIMASI, dari catatan/fal-biaya.jsonl, 6 pemanggilan unik)
| Model | Jumlah | Estimasi |
| fal-ai/gemini-3.1-flash-tts (suara) | 3 | 3 x US$0,03 = US$0,09 |
| fal-ai/elevenlabs/speech-to-text/scribe-v2 (transkrip, cek suara) | 3 | US$0,0056 + US$0,006 + US$0,0056 = US$0,0172 |
| TOTAL | 6 | sekitar US$0,107 |
Dijumlah dari 6 baris, bukan lewat alat hitung. Batas harian fal US$2. Suara dipakai: konten/fal/2026-11-17/suara-1794884718723-5235ae86ffd7.mp3 (41,7 detik). Catatan Sari menulis sekitar US$0,07 karena baru dua suara; ada suara ke-3.

6. PROSES T-19 (urut)
1. Task dibuat 17/11. Arah owner: reels, bukan carousel; video jangan pakai fal, suara fal boleh.
2. Riset repo github.com/lovisdotio/video-to-game (hasil/2026-11-17-riset-repo-video-to-game-T19.md): ternyata skill untuk agen coding, bukan cd + npm install; butuh API key fal (berbiaya); 626 bintang, lisensi MIT, (c) 2026 Lovis Odin.
3. GIF galeri repo diunduh (curl, diizinkan owner) ke masuk/video-to-game/, dikonversi ke MP4 tanpa audio di video/public/t19/.
4. Naskah: Penulis v1, Satpam putaran 1 dan 2 belum lolos (bahasa VO, durasi, payoff, kredit lisensi), Penulis v2, Satpam putaran 3 lolos. Naskah beku di hasil/naskah-T-19-20261118-v2.json. Kata "fal" dibuang dari VO karena TTS salah lafal.
5. Suara: 3x fal Gemini TTS + 3x transkrip scribe-v2 untuk cek lafal; node alat/cek-suara.mjs lolos rasio 0,988.
6. Video Remotion (video/src/T19.tsx, komposisi ReelsT19): 44,07 dtk, loudness -14,28 LUFS, peak -2,16 dBTP, 3 revisi.
7. Pemeriksa video putaran 1 lolos dengan catatan (sudah dikerjakan: prompt adegan 6, koin adegan 5, isi bawah adegan 2, penutup). Putaran 2 belum.
8. Rencana posting sosmed/terbit/20261119-late30-video-to-game-reels.json dicek repliz.mjs rencana; owner menyetujui di halaman Konten, terjadwal Kam 19/11 19.00 WIB di @late30_studio.

7. ALAT KANTOR
Tanpa AI, tanpa biaya: node alat/fal-suara.mjs / fal.mjs (panggil fal, tercatat di fal-biaya.jsonl), node alat/cek-suara.mjs, python3 alat/cek-bahasa.py, python3 alat/cek-naskah.py, node alat/repliz.mjs rencana, Remotion lokal (render).
Alat Claude Code per hari (T-18 dan T-19 bercampur): Read 285, Bash 211, Edit 88, Write 61, Glob 22, Agent 17, Grep 13, WebFetch 12, AskUserQuestion 6, ToolSearch 5, WebSearch 3, Monitor 4.

8. API / LAYANAN EKSTERNAL
- Claude (Anthropic): Sonnet 5.5 lewat Claude credit.
- fal.ai: Gemini 3.1 Flash TTS (suara) dan ElevenLabs Scribe v2 (transkrip). Saldo fal terpisah dari Claude.
- GitHub: baca repo lovisdotio/video-to-game, unduh GIF (gratis, lisensi MIT, kredit wajib tampil).
- Repliz: cek rencana posting saja; penjadwalan oleh owner di dashboard.
- Remotion: render lokal, tanpa biaya API.

9. YANG BELUM / KETERBATASAN
- Biaya obrolan dengan owner dan detak tidak termasuk.
- Sebagian pemakaian mungkin masih kena jatah langganan, bukan credit; angka Claude = batas atas bila semua credit.
- Catatan task: audio (pelafalan, sinkron) belum didengar siapa pun saat dibuat; Pemeriksa video putaran 2 belum.
- File sementara PNG di hasil/ (video-T-19-20261118-*.png) boleh dibersihkan owner; tidak kuhapus.
- Belum dicatat ke buku kas (estimasi, bukan tagihan).
