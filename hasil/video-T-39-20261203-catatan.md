# Catatan Sutradara T-39 (late30_studio, hi-godot/godot-ai), tayang Kam 3/12/2026

Status: render selesai (516 dtk). Hasil: hasil/video-T-39-20261203.mp4, 43,5 dtk, 1080x1920, 30 fps, audio ada, loudness -14,06 LUFS (true peak -3,87), loudnessWajar true (cek-hasil.mjs). Lembar kontak: masuk/video-study/t39-hasil/sheet.jpg (dibuka, 17 sel per 2,5 dtk): urutan adegan, centang, prompt diketik, Save Slots, penutup tampak sesuai rencana.
Catatan dari lembar kontak: kotak chip adegan 3 kosong ±1,5 dtk sebelum chip pertama (sinkron kata "membuat scene"); adegan 5 dan 6 masih menyisakan ±250-300 px gelap di atas caption; kartu klien MCP adegan 7 terlihat sedang meluncur masuk di salah satu sel (transisi normal).

## Konsep
Pola T-37 (dunia "Graph", kamera geser tiap adegan, SceneWrap T19). Komposisi `ReelsT39` / `VideoT39` di video/src/T39.tsx, props video/naskah-T-39.json (vo + kata.json Gemini Kore, voDurasi 42.3, voVolume 1.1, layar dari naskah v2). Durasi = voDurasi*30+36 = 1305 frame (43,5 dtk). Tanpa fal untuk video.
Batas adegan (frame, awal kalimat - 6): 0, 104, 262, 434, 637, 811, 974, 1171.
1 hook HUD (GIF di kartu 868 px) | 2 bintang 3,7 ribu + kabel Agen AI ke Editor Godot | 3 angka 46 tools, 120+ operasi, 9 chip sinkron kata | 4 empat langkah (0 uv, 1 AssetLib, 2 Plugins, 3 Configure) tercentang sesuai kata VO | 5 prompt diketik per karakter (Camera3D MainCamera) + dua contoh lain | 6 GIF blockarena penuh + label Save Slots menyala saat dialog | 7 syarat tiga kartu tercentang + catatan GDScript/C# + gratis | 8 penutup follow/repost + wordmark.

## GIF, potongan, kredit
- video/public/t39/hud-pp.mp4: huddemo.gif 0-3,3 dtk (800x498, upscale lanczos 1600x996) lalu diputar mundur (ping-pong, 6,6 dtk). Sambungan loop asli (HP 59 ke 63, kredit 9.633 ke 7.029) tidak dipakai. Dipakai di adegan 1 (kartu), latar buram 2-4 dan 8, kartu kecil adegan 8.
- video/public/t39/blok-pp.mp4: blockarena.gif penuh 4,8 dtk (640x356, upscale 1280x712) lalu mundur (9,67 dtk). Dialog Save Slots di 1,4-2,2 dtk video (frame 49-75 adegan, label "Save Slots" menyala di situ). Dipakai adegan 6 (kartu) dan latar buram adegan 7.
- Kredit tampil di adegan 1, 2, 3, 4, 6, 7, 8 (semua adegan berlatar/berisi klip; adegan 5 tanpa klip). Adegan 1 dan 6 memakai baris "Demo:" persis dari layar JSON; adegan 2, 3, 4, 8: "Demo: hi-godot/godot-ai (MIT). GIF latar: hi-godot/cyberpunk-hud-demo"; adegan 7: "... GIF latar: save-system-godot-claude" (sesuai bagian Kredit naskah v2).
- Teks layar dari JSON v2. Disclaimer "nama dan karakter" tidak dipakai (naskah v2 tidak memuatnya, tidak ada karakter berhak cipta).

## Frame yang dibuka (still)
20, 164, 392, 584, 777, 866, 1124, 1261 (hasil/video-T-39-still-1..8.png, 5b). Perbaikan dari still: baris README/HUD adegan 1 bertabrakan dengan kredit (dirapikan), teks hantu sebelum waktunya (o0=0), kartu bintang dan chip terpotong (diperbesar), langkah 3 melebar (diperkecil), adegan 5 ruang kosong (jendela diperbesar, contoh lain dimajukan), label Save Slots digeser ke waktu dialog.

## Batasan / risiko
- Audio belum didengar siapa pun (ejaan ucap "UV", "Asset Lib", "Main Camera" dari transkrip Scribe, bukan teks naskah); owner dengar sebelum tayang.
- Caption di layar memakai teks naskah v2 ("tau", "MainCamera", "uv"), waktu dari kata audio.
- Risiko lisensi: repo demo cyberpunk-hud-demo dan save-system-godot-claude tidak punya LICENSE (dicek 28/11). Dasar pemakaian = lisensi repo godot-ai (MIT; GIF dipakai di README-nya) + keputusan owner; kredit tampil. Tidak ada klaim demo berlisensi/disetujui pemilik.
- GIF resolusi rendah, diperbesar halus (kartu 868 px); teks kecil di dalam HUD tidak terbaca (hanya dekorasi).
- Ruang gelap sisa: adegan 5 dan 6 masih ±250-300 px antara elemen terakhir dan caption.

## Versi v2 (29/11, perbaikan setelah Pemeriksa video putaran 1)
- hasil/video-T-39-20261203-v2.mp4: 43,5 dtk, 1080x1920, 30 fps, -14,06 LUFS, peak -3,87 dBTP, loudnessWajar true (cek-hasil, kuukur sendiri). Pemeriksa video putaran 1: LOLOS DENGAN CATATAN (hasil/pemeriksa-video-T-39-20261203-putaran1.md).
- Perbaikan di video/src/T39.tsx: catatan GDScript/C# dan "Godot AI gratis menurut README (MIT). Agen AI: cek ketentuan layanannya sendiri" dimajukan ke t70 dan t100 (adegan 7); centang Klien MCP dimajukan; kotak chip adegan 3 fade-in bersama chip pertama (t94), jarak chip ±8 frame, tinggi kotak dan posisi teks "scene =" disesuaikan; ketikan prompt adegan 5 dimulai lebih awal (t80) dan "Contoh lain dari README" dinaikkan ke krem 32 px; GIF blockarena adegan 6 dicrop lebih rendah (dialog Save Slots tidak terpotong) dan teks digeser; kredit pakai tanda hubung tak terputus supaya nama repo tidak terbelah.
- Lembar kontak v2 dilihat sendiri (masuk/video-study/t39-hasil-v2/sheet.jpg), still hasil/video-T-39-still-v2-*.png dan -v3-412.png: tidak ada tabrakan teks, kredit tampil di semua adegan berklip. Sisa catatan ringan: masih ada ruang kosong gelap di bagian bawah adegan 5 dan 6 (±200-300 px), HUD kecil di GIF tidak terbaca (GIF beresolusi rendah).
- v2 belum diperiksa ulang Pemeriksa video terpisah.
- Suara: Gemini 3.1 Flash TTS (Kore, bahasa Indonesia), mentah 51,7 dtk dirapikan jadi 42,3 dtk (konten/fal/2026-11-28/suara-1795876650847-fe341f8f80ce-olah.mp3), cek-suara rasio 0,96 (lolos). Aksen belum didengar siapa pun.
- Rencana posting memakai v2: sosmed/terbit/20261203-late30-godot-ai-reels.json.
