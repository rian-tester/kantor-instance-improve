# Cek Satpam T-39 (late30_studio reels Godot AI), putaran 2, 28/11/2026

Verdict: **LOLOS**. Naskah v2 beku (hash di bawah).

README hi-godot/godot-ai dibaca ulang 28/11 lewat WebFetch: kutipan GIF "Built in ~2 hours with Godot AI, without hand-written code or image generation" dan "A block-world game with a save system, built from a handful of prompts" cocok; uv "runs the Python server" (uv wajib, dipasang sekali); AssetLib atau GitHub release; Project Settings, Plugins; Configure di samping klien atau Configure all; MIT ("provided as is"); About 3,7k vs teks "3,200+ GitHub stars".

## (a) Perbaikan putaran 1
1. Hook: ya. VO, layar, caption 1, "Janji hook" .md: "Menurut README, HUD ini tanpa kode tulisan tangan." (8 kata). Sub-layar "tanpa image generation" tetap.
2. Klaim "tidak ada satu perintah instal": dibuang dari layar 4, caption, Fakta. Layar 4 kini "Pasangnya lewat Godot: AssetLib, Plugins, Configure"; caption "lalu pasang lewat Godot dan tekan Configure". Fakta mencatat klaim itu "tidak dipakai". Ya.
3. Layar 7: "Godot AI gratis menurut README (MIT). Agen AI: cek ketentuan layanannya sendiri". Ya. "Biaya agen AI ikut layananmu" hilang.
4. Kredit dsarno: hilang. Layar 6 dan kredit "Demo: save-system-godot-claude, lewat README hi-godot/godot-ai (MIT)"; tabel aset adegan 6 mencatat pemilik hi-godot, URL dsarno hanya dari clone README. Ya.
5. Saran uv: adegan 4 "Siapkan uv dulu." ya (langkah 0 di layar). Saran scene: layar 3 diperluas ("satu paket isi game di Godot, mis. satu level atau karakter") ya. Saran bintang: baris "3,200+ stars" vs 3,7k ada di Fakta. Ya.

## (b) Klaim baru tak bersumber
Tidak ada. Definisi uv layar 4 ("menjalankan server Python-nya") cocok README. "Langkah 0" = turunan urutan prasyarat README, bukan fakta baru. "klien = agen AI yang kamu pakai, mis. Claude Code, Codex, Cursor" cocok README. Tidak ada klaim sekali jadi, terbaik, harga. "jadi hasilmu bisa berbeda" di caption adalah pelunak, bukan klaim.

## (c) Bahasa dan durasi
- `wc -w` vo.txt = 104. `python3 alat/cek-bahasa.py hasil/naskah-T-39-20261203-v2-vo.txt` = 0 temuan.
- Opsi `--json --naskah` pada .json reels ini mengeluarkan "Input belum valid: brand, caption dan slide final wajib valid" (format carousel, bukan reels). Tidak relevan untuk reels. Perintah ulang dengan exit code tidak bisa dijalankan Satpam (alat/ dikunci pagar), jadi hasil cek bahasa memakai jalur vo.txt seperti yang diminta.
- Tes baca keras: terdengar seperti orang bicara, register konsisten (kamu, agenmu, tanpa campuran gaul). "Siapkan uv dulu." pendek dan jelas. Kalimat berat tersisa: adegan 7 "uv untuk menjalankan server Python-nya" (dijelaskan di layar), diterima.
- Kepadatan: 104 kata dalam target 41-44 dtk = ±2,4 kata/dtk, padat tapi sama dengan T-37. Ukur dari audio jadi; bila lewat 46 dtk, potong catatan GDScript/C# adegan 7 lalu adegan 3 (aturan Penulis sudah ada).

## (d) Utuh
Tabel Kebutuhan aset 8 adegan, catatan lisensi (dua repo demo tanpa LICENSE, dasar MIT godot-ai + keputusan owner), kredit tampil di adegan 1, 6, 8, dan penutup "Follow atau repost postingan ini biar yang lain tau juga!" utuh.

## (e) Konsistensi
JSON `naskah` = vo.txt (identik); caption 1-8 = kalimat adegan 1-8; layar 8 = caption 8 = adegan 8. Ya.

## Catatan kecil (tidak menggagalkan)
- .md baris 5 menulis hitungan "8+13+17+14+11+14+17+10"; urutan adegan 3 dan 4 tertukar (aktual 14 dan 17). Total 104 benar.
- Bukti gerak nyata tetap hanya adegan 1 dan 6 (±10 dtk GIF), lisensi demo tetap risiko tercatat.

## Hash naskah beku v2
- hasil/naskah-T-39-20261203-v2.md: 7ca7495e8e42cc0361e92ddbcf5b45589c7ab0448bf5ac35cb3d64133d934f17
- hasil/naskah-T-39-20261203-v2.json: 487756dd0d6f8e4aece038371cd818f852c482ccccd5badc91c19bcdb502226e
- hasil/naskah-T-39-20261203-v2-vo.txt: 5fdd3227de92aa18271b8418093bcf08ce21a59d3c35bf9231942325a47721b6
