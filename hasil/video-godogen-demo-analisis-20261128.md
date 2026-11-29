# Analisis video demo Godogen (T-34), 28/11/2026

Berkas dari owner (lewat vidssave): `/home/kantor/.claude/uploads/cc7af590-475d-5960-97c0-e46d45f43c19/8218ad84-vidssave.com_Godogen__From_a_Text_Prompt_to_a_Godot_4_Game_720P.mp4`
Judul: "Godogen: From a Text Prompt to a Godot 4 Game". Kanal: Alex Ermolov (YouTube @alex.ermolov). Link README: youtu.be/eUz19GROIpY.
Kredit usulan: **"Klip: Alex Ermolov (YouTube @alex.ermolov), htdt/godogen"**.
Hasil alat: masuk/video-study/godogen-demo/ (sheet.jpg, study.json, f_001..f_038.jpg).

## Fakta teknis (study_video.py)
1280x720 (landscape, harus di-crop/diatur untuk 9:16), 30 fps, 114,0 dtk, 14 titik cut (5,0; 32-34; 46-48; 78-80; 85,0; 93,3; 102,7; 110,0).
Transkrip whisper: hanya 1 kalimat tidak bermakna ("You"). **Tanpa narasi**, musik saja. Jadi suara VO harus dibuat sendiri (fal boleh).

## Isi (dari lembar kontak, waktu kira-kira per cut)
| Waktu | Isi | Dipakai untuk |
|---|---|---|
| 0-5 | Kartu teks: "Prompt in, Godot game out. No human in the loop. Godogen." | hook, kutip persis |
| 5-32 | Game 3D: lintasan balap oranye di atas medan kontur hijau, kamera terbang mengikuti jalur | payoff visual, gerak kuat |
| 34-46 | Adegan 3D: pohon besar, danau berkabut, perahu, daun beterbangan | bukti "grafis serius" |
| 48-78 | Game 2D sisi: rumah kanal ala Amsterdam, jalur sepeda merah, pesepeda, angsa, perahu, HUD DIST/SPEED | bukti game bisa dimainkan (ada HUD) |
| 80 | Kartu judul: "3D Alpine Snowboard Simulator" | judul game ke-3 |
| 80-110 | Snowboard 3D: lereng salju, pohon pinus, ramp, HUD SPD/TIME | payoff klimaks |
| 110-114 | Kartu penutup: "Powered by Claude Code. github.com/htdt/godogen" | kredit + CTA |

Palet gelap #0e0e0e untuk kartu teks, game warna hangat/hijau/salju. Cocok dengan dunia late30 (kartu gelap).

## Rancangan reels (±40 dtk, 9:16, ikut brand/standar-reels.md)
1. Hook (0-3): teks "Ketik 1 kalimat, jadi game 3D". Cuplikan trek balap 5-32 (potong 3 dtk).
2. (3-9) Ketikan terminal Remotion: `npx skills add htdt/godogen` (persis README) + "lalu jelaskan game yang kamu mau".
3. (9-16) Bukti gerak: cuplikan Amsterdam 2D (HUD jalan) dan hutan 3D.
4. (16-24) Cuplikan snowboard: "ini hasil, tanpa kerja manual".
5. (24-32) "Versi kamu": ide untuk user = kasih deskripsi game + batas biaya ("gratis", "lokal saja") ke agen.
6. (32-38) Jujur soal syarat: butuh Node.js, API key berbayar opsional, 3D lokal gratis butuh GPU NVIDIA.
7. Penutup: "Follow atau repost postingan ini biar yang lain tau juga!" + kredit klip tampil.
Tidak ada fal untuk video. Suara boleh fal (VO bahasa Indonesia).

## Aset
| Adegan | Aset | Sumber | Lisensi/izin | Siapa | Status | Cadangan |
|---|---|---|---|---|---|---|
| 1,3,4 | cuplikan trek balap, hutan, Amsterdam, snowboard | video demo Godogen (@alex.ermolov) | belum jelas; butuh izin owner untuk pakai pihak ketiga | owner sediakan | ADA (berkas upload 28/11) | rekaman layar proyek sendiri / Godot b-roll CC BY (Commons) |
| 2 | ketikan terminal | dibuat sendiri (Remotion) dari README | n/a | dibuat sendiri | siap | , |
| 5,6 | animasi teks/diagram | dibuat sendiri | n/a | dibuat sendiri | siap | , |

## Catatan / risiko
- Lisensi klip tidak tertulis; README godogen sendiri belum menyebut lisensi, jadi pakai klip = keputusan owner (seperti T-29, kredit tampil).
- Demo bertanggal 14 Mar 2026. README: "They were cool at the time; now they're boring, and the repo has changed dramatically since." (sekarang terasa biasa, repo sudah banyak berubah; bukan "usang"). Jangan klaim ini versi terbaru, tulis "contoh dari demo".
- Satu game di demo bahkan tidak dijelaskan prompt-nya; jangan mengarang prompt yang dipakai (prompt demo ada di repo: demo_prompts.md, belum dibaca).
- Bintang GitHub belum diketahui, jangan ditulis.
