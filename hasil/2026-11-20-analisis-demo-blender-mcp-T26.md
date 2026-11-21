# Analisis demo "Blender MCP Demo: Using a reference image" (bahan T-26)

Berkas dari owner: `/home/kantor/.claude/uploads/3ff778d1-47d7-5311-9166-b804ba763207/cb3dc534-vidssave.com_Blender_MCP_Demo__Using_a_reference_image_720P.mp4` (hasil unduh pihak ketiga, bukan dari kantor).
Teknis: 1280x720 landscape (bukan 9:16), 60 fps, 9,7 detik, ada track audio (isi belum didengar). Diperiksa lewat ffprobe + 1 frame/detik (10 frame).

## Isi (dari frame)
1. 0-1 dtk: layar Claude "Good afternoon, ahujasid", prompt diketik "Can you create a low poly cab..." (cabin), ada gambar referensi (kabin low poly oranye di diorama) terlampir. Model tertulis Claude 3.7 Sonnet.
2. 2-4 dtk: layar terbelah. Kiri chat Claude, kanan Blender 4.3.2 dengan panel "Blender MCP" (Port 9876, "Running on port 9876"). Claude menjalankan tool BlenderMCP: get_scene_info, create_object, execute_blender_code. Kabin dasar mulai muncul di viewport.
3. 5-7 dtk: Claude lanjut (lighting, penyesuaian). Prompt lanjutan ketik: "The trees look a bit strange... stack narrow triangles... grass too blocky... lighting better..." Kabin dengan atap, cerobong, tanah sudah jadi.
4. 8-10 dtk: ringkasan Claude, daftar perbaikan (Trees, Grass). Viewport menampilkan pohon, awan, kamera, lampu; outliner penuh objek.

Catatan: durasi 9,7 dtk tapi isinya satu sesi panjang, jadi hampir pasti video dipercepat/dipotong. Jangan klaim "selesai dalam 10 detik".

## Yang bisa dipakai buat T-26
- Alur yang terbukti: kirim gambar referensi + prompt, Claude manggil tool Blender, hasil muncul, lalu minta revisi lewat chat. Bisa jadi payoff adegan 6 (tapi: dunia ini UI chat Claude + Blender, bukan dunia Graph late30).
- Fakta layar yang boleh dipakai: port 9876, nama tool get_scene_info / create_object / execute_blender_code. Belum dicek ke README repo.
- Demo memakai gambar referensi, beda dari draf (prompt dungeon + naga). Naskah perlu disesuaikan atau pakai prompt cabin.

## Syarat sebelum jadi cuplikan reels
- Video milik Siddharth Ahuja (pemilik repo). Belum ada izin/lisensi tertulis untuk video ini; lisensi MIT repo tidak otomatis mencakup video demo. Perlu izin dia atau owner putuskan sebagai kutipan dengan kredit.
- Landscape 720p, harus di-crop/diletakkan di bingkai 9:16, teks layar kecil (kurang terbaca di HP).
- Audio belum didengar.
- Kalau tidak ada izin: cadangan rekaman layar owner sendiri atau scene digambar sendiri.
