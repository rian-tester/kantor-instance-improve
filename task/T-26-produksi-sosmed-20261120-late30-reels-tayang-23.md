---
kode: T-26
judul: Produksi sosmed (late30, REELS tayang Sen 23/11): tips repo
divisi: sosmed
pegang: sari
status: beres
update: 2026-11-20
---

## Tujuan
Produksi 1 REELS 9:16 @late30_studio untuk tayang Sen 23/11 19.00. Format tips repo (repo GitHub populer buat orang umum, isi dari README asli), konsep seperti T-19 tapi beda repo dari video-to-game dan KAPLAY. Remotion, video tanpa fal, suara fal boleh. Penutup ajakan follow/repost. Selesai = rencana posting masuk Konten.

## Udah
- 20/11 task dibuat (skema owner: late30 reels tiap selang satu konten; 21/11 carousel KAPLAY, 23/11 reels).

- 20/11 draf naskah ditulis Penulis: repo ahujasid/blender-mcp (MIT, 35,1 ribu bintang per 20/11). cek-bahasa: titik koma sudah diperbaiki, sisa cuma label layar pendek (wajar). Satpam BELUM jalan.
- 20/11 owner: produksi dijalankan 1 per 1 oleh owner di chat terpisah. Sari tidak memproduksi, task ini diparkir.

- 20/11 owner lanjutin T-26 di chat ini (`jadi sari`) dan kasih video demo Ahujasid "Using a reference image" (MP4, 9,7 dtk, 1280x720, tanpa suara). Owner: izin pakai video OK; format & durasi diserahkan ke Sari. Video itu juga ditaut resmi di README repo (tabel Example Commands). Analisis: hasil/2026-11-20-analisis-demo-blender-mcp-T26.md.
- 20/11 README dibaca ulang (via agen): `claude mcp add blender uvx mcp-for-blender` dan `uvx mcp-for-blender install-addon` COCOK. Paket lama `blender-mcp` ganti nama jadi `mcp-for-blender`. Tab di add-on baru bernama "MCP for Blender". Video demo masih UI lama (Claude 3.7, panel "BlenderMCP"), jadi jangan klaim itu tampilan terbaru.
- 20/11 keputusan Sari (diserahkan owner): demo dipakai sebagai payoff adegan 6, bingkai 16:9 di tengah layar 9:16 dengan kamera pan chat lalu Blender, diputar 1x ±10 dtk, label "cuplikan demo dari pembuat repo" (jangan klaim kecepatannya, jangan klaim itu tampilan terbaru), kredit "Demo: Siddharth Ahuja". Prompt adegan 6 ikut video (kabin low poly + gambar referensi).

- 20/11 naskah v2 selesai (hasil/naskah-T-26-20261123-v2.*): cek-bahasa nol temuan, Satpam putaran 1 BELUM LOLOS (4 perbaikan, sudah dibereskan: klaim "Blender Lab" diganti "integrasi pihak ketiga, bukan buatan Blender", prompt layar persis dari video, VO adegan 7, sinkron JSON/md), Satpam putaran 2 LOLOS (hasil/satpam-T-26-20261123-v2-putaran2.md). Naskah beku: JSON sha256 f5f35aa0..., VO txt 0808564d....
- 20/11 suara: fal Gemini TTS (Kore) gagal HTTP 410 dua kali (03.24 dan 04.11 UTC, ambil ulang juga ditolak), tidak diulang lagi. Pindah ke ElevenLabs v3 (Rachel), 2 generate (US$0,07 x2) + 3 transkrip scribe (~US$0,019) = ±US$0,16. Generate pertama "Claude" terbaca "cloud", jadi dibuat berkas ucapan hasil/naskah-T-26-20261123-v2-vo-ucap.txt ("Klod"), kedua terbaca "claude" benar. Dirapikan alat/suara-olah.mjs (jeda dipotong): konten/fal/2026-11-20/suara-1795148421513-2d6f9730fa19-olah.mp3 = 44,41 dtk. cek-suara rasio 0,936 (selisih cuma "mcp" dibaca huruf per huruf dan "tahu"), belum didengar manusia.
- 20/11 komposisi Remotion `ReelsT26` (video/src/T26.tsx, props video/naskah-T-26.json), sistem Graph late30 sama dengan T-19. Payoff adegan 6 = cuplikan demo Ahuja, diputar 1x, kamera pan bingkai penuh, chat, Blender, bingkai penuh. Frame kunci dilihat sendiri (hasil/video-T-26-20261123-f*.png). Render penuh jalan di latar (catatan/render-latar/video-T-26-20261123.json).

- 20/11 render selesai (466 dtk), cek-hasil lolos. Rencana posting ditulis, repliz rencana: Nunggu kamu setujuin tanpa ✗. Belum: Pemeriksa video, audio didengar owner.
- 20/11 owner jawab 1a (dashboard 11:40): reels blender-mcp disetujui & terjadwal Sen 23/11 19.00 WIB. Task beres (aturan setuju di Konten = beres). Sisa jadi catatan lanjutan di "Berikutnya".

- 20/11 owner setujui v1 di Konten (04.40 UTC, terjadwal Sen 23/11 19.00, task beres). Pemeriksa video putaran 1 (v1) BELUM LOLOS, perbaikan M1-M4 dikerjakan jadi v2 (hasil/video-T-26-20261123-v2.mp4, cek-hasil lolos, -13,86 LUFS), putaran 2 LOLOS DENGAN CATATAN (skor 4 semua yang dinilai; transisi dan audio belum dinilai). Yang terjadwal di Repliz tetap v1 (sha 2b99684c...). Mengganti ke v2 = owner batalkan jadwal lama di Konten, Sari bikin rencana baru. Sempat salah ubah media rencana terjadwal ke v2, sudah dikembalikan ke isi yang disetujui.
- 20/11 owner jawab 1a (dashboard 13:16): v3 (kredit @ahujasid95) disetujui & terjadwal Sen 23/11 19.00 WIB. Task beres.
- 20/11 owner putuskan soal izin demo Ahuja (M13) cukup dengan teks kredit nama akun YouTube. Sumber: oEmbed YouTube video FDRb03XPiRo ("Blender MCP Demo: Using a reference image"), akun `ahujasid`, @ahujasid95; link dari README dan dikonfirmasi owner. Kredit di T26.tsx dan video/naskah-T-26.json diganti jadi "Demo: YouTube @ahujasid95" (label adegan 6 dan kartu kredit penutup). Render v3 jalan di latar (hasil/video-T-26-20261123-v3.mp4, mulai 06.02 UTC). Rencana posting Repliz TIDAK diubah (masih v1 terjadwal); caption sempat kuubah lalu kukembalikan. Ganti ke v3 = owner batalkan jadwal lama di Konten, Sari bikin rencana baru (caption: "Cuplikan demo: YouTube @ahujasid95").

## Hasil
- hasil/video-T-26-20261123-v3.mp4 (v3 = v2 + kredit akun YouTube; 46,83 dtk, 1080x1920, 30 fps, -13,86 LUFS, peak -3,9 dBTP, cek-hasil wajar; frame kredit adegan 6 dan penutup kulihat)
- sosmed/terbit/20261123-late30-blender-mcp-reels-v3.json (rencana baru, Sen 23/11 19.00, Nunggu kamu setujuin; yang lama Dibatalin owner)
- hasil/video-T-26-20261123-v2.mp4 (v2 setelah perbaikan Pemeriksa video, belum dijadwalkan)
- hasil/pemeriksa-video-T-26-20261123-putaran2.md
- hasil/pemeriksa-video-T-26-20261123.md (putaran 1, v1)
- hasil/video-T-26-20261123.mp4 (46,83 dtk, 1080x1920, 30 fps, tanpa frame beku, -13,86 LUFS, peak -3,9 dBTP; cut keras 5 titik di 24,6-26,5 dtk berasal dari potongan di dalam video demo Ahuja)
- sosmed/terbit/20261123-late30-blender-mcp-reels.json (rencana posting, Sen 23/11 19.00, Nunggu kamu setujuin)
- hasil/naskah-T-26-20261123-v2.md (naskah beku, berlaku)
- hasil/naskah-T-26-20261123-v2.json
- hasil/naskah-T-26-20261123-v2-vo.txt
- hasil/satpam-T-26-20261123-v2-putaran2.md
- hasil/2026-11-20-analisis-demo-blender-mcp-T26.md
- hasil/2026-11-20-riset-repo-T26.md
### Versi lama
- hasil/naskah-T-26-20261123.md (v1 draf, tidak dipakai)
- hasil/naskah-T-26-20261123.json
- hasil/naskah-T-26-20261123-vo.txt

## Keputusan kamu

## Berikutnya
- Catatan lanjutan (opsional, task sudah beres): Pemeriksa video belum dijalankan; audio ("Klod", "em-si-pi") didengar owner sebelum tayang.
- Cadangan repo untuk slot lain: Hunyuan3D-2, ComfyUI, Godot (lisensi belum dicek).
