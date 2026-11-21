# Pemeriksa video T-26: reels blender-mcp (late30_studio, tayang Sen 23/11/2026), putaran 2

Verdik: **BELUM LOLOS** (putaran 2 dari 3) untuk berkas yang diminta, `hasil/video-T-26-20261123.mp4`.

Alasan utama: berkas itu adalah render lama (466 dtk, cek-hasil 20/11) yang sama dengan putaran 1. Perbaikan M1-M4, M6, M7, M10, M11 sudah masuk ke kode `video/src/T26.tsx` dan terlihat di dua frame baru (`hasil/video-T-26-20261123-v2-f470.png`, `-v2-f930.png`), tapi render v2 (`hasil/video-T-26-20261123-v2.mp4`) belum ada: log `catatan/render-latar/video-T-26-20261123-v2.log` baru sampai "Rendered 4/1405", status "jalan", persen 0. Jadi MP4 yang sudah disetujui owner (11:40) dan yang dijadwalkan tayang masih memuat cacat putaran 1.

## Yang diperiksa dan yang TIDAK bisa kunilai
- Dibaca: brand/standar-reels.md, naskah beku v2 (.json dan -vo.txt), task T-26, hasil pemeriksa putaran 1 (berkas ini versi sebelumnya dan kritik-T-26-pemeriksa-video-putaran-1.json), video/src/T26.tsx (baris yang berubah), catatan render-latar v2.
- Frame dilihat: v2-f470 (adegan 4) dan v2-f930 (adegan 6). Frame putaran 1 (f30...f1330) mengacu ke render lama, sudah dinilai di putaran 1.
- **Tidak ada alat putar/ffmpeg di sesi ini**: MP4 tidak kubuka, tidak ada frame yang kuambil sendiri dari MP4. Angka teknis (46,83 dtk, 1080x1920, 30 fps, tanpa beku, -13,86 LUFS, -3,9 dBTP, 5 cut di 24,6-26,5 dtk) dari laporan cek-hasil di task, tidak kuukur. Kesamaan MP4 lama dengan frame PNG lama tidak terbukti, dan MP4 lama jelas beda dari frame v2.
- **Audio tidak kudengar** (lafal "Claude" dibaca "Klod" lewat berkas ucapan, "em-si-pi", jeda). Loudness hanya dari laporan.
- **Gerak, transisi, pan, 5 cut tidak kunilai** (hanya frame diam). Lembar kontak 360 px tidak ada.
- Kredit "Demo: Siddharth Ahuja": terlihat di v2-f930 (36 px krem, di bawah bingkai, ditambah "demo lama yang sudah dipotong"); di MP4 lama tampil 30 px abu (putaran 1).

## Cek per permintaan
| Butir | Status | Bukti |
|---|---|---|
| Gambar (frame) | Frame v2 bersih dan rapi; MP4 lama tidak dibandingkan | v2-f470, v2-f930 |
| Gerak | Tidak dinilai | tak ada alat putar |
| Suara/loudness | Tidak dinilai sendiri; -13,86 LUFS dan -3,9 dBTP dari laporan, sesuai target ±-14 | task T-26 |
| Teks terbaca / zona aman | v2: bingkai demo 868 px (kanan 940, aman), chip "revisi lewat chat" berakhir x≈917, caption tetap y 1580-1705 (keputusan lama sama T-19, M5 belum diputuskan). MP4 lama: jendela 936 px dan kredit 30 px, masih bermasalah | v2-f930; putaran 1 bagian 2 |
| Kredit Ahuja | Ada di adegan 6 dan kartu kredit adegan 8 (MIT, (c) 2025). Terbukti di frame untuk adegan 6 | v2-f930 |
| Klaim fakta vs naskah | Cocok: dua perintah persis README, 35,1 ribu bintang (20/11/2026), tanpa API key untuk inti, Meshy berbayar, integrasi pihak ketiga. Tak ada klaim kecepatan. Penutup persis. Syarat (Blender 3.0+, Python 3.10+, uv) kini tampil di adegan 4 (v2-f470), sesuai README | naskah v2 JSON, v2-f470 |

## Status perbaikan putaran 1
| # | Status | Bukti |
|---|---|---|
| M1 ketikan adegan 4 mepet | Diperbaiki di kode (n1 t 8-34, n2 t 40-66); v2-f470 menunjukkan kedua perintah lengkap | kode baris 134-135, v2-f470 |
| M2 revisi tak tampak | Terlihat diperbaiki: v2-f930 menampilkan chat "I'll improve the scene step by step..." dan chip "revisi lewat chat" saat VO | v2-f930 |
| M3 adegan 7 meleset | Diperbaiki di kode (kartu t=130, stempel t=150). Hasil visual belum kulihat (tak ada frame v2 adegan 7) | kode baris 235-236 |
| M4 kredit kecil | Diperbaiki di v2-f930 (36 px); adegan 2 sudah 36 px di kode. Kartu KREDIT adegan 8 belum kulihat | kode baris 94, 229 |
| M5 caption zona IG bawah | TIDAK berubah, perlu keputusan owner | v2-f470 (caption y 1580-1705) |
| M6 syarat | Ada | v2-f470 |
| M7 lebar demo | Ada (868 px) | v2-f930 |
| M8 adegan 5 kosong / frame tahap 2 | Belum ada frame baru | |
| M9 label "ilustrasi" adegan 1 | Tidak terbukti | |
| M10 "dipotong" | Ada | v2-f930 |
| M11 stempel | Digeser (right 26), efek belum kulihat | kode baris 257 |
| M12 naskah vs hasil adegan 8 | Belum ada bukti sinkron | |
| M13 izin demo hanya lisan | Keputusan owner, tak berubah | |

Catatan v2-f930: label merah di atas bingkai dan dua titik kuning ada di bingkai demo; tak ada teks saling timpa. Teks chat demo tetap kecil (~15 px) dan tak terbaca di HP, wajar, tapi jangan jadikan bukti utama.

## Skor (putaran 2, hanya yang bisa dibuktikan)
| Aspek | Skor | Alasan |
|---|---|---|
| Cerita/payoff | 4 | Sama dengan putaran 1; revisi kini tampak di v2 |
| Hook | 4 | Tidak berubah; label ilustrasi belum terbukti |
| Ritme | belum dinilai untuk MP4 baru | Render v2 belum ada; MP4 lama: 3 (adegan 7 statis 4,5 dtk) |
| Transisi | belum dinilai | Tak ada putar |
| Kebaca HP | belum dinilai untuk v2 penuh | v2-f470/f930 membaik; MP4 lama: 3 |
| Fakta | 4 | Cocok naskah beku dan README |
| Sinkron VO-adegan | belum dinilai untuk MP4 baru | MP4 lama: 3 |
| Audio | belum dinilai | Tidak bisa kudengar |

## Yang harus dikerjakan sebelum putaran 3
1. Selesaikan render v2, lalu jalankan cek-hasil (durasi, beku, loudness) pada `hasil/video-T-26-20261123-v2.mp4`. Mungkin tayang pakai berkas v2, bukan berkas lama; sinkronkan `sosmed/terbit/20261123-late30-blender-mcp-reels.json` ke berkas yang diperiksa.
2. Kirim frame v2 baru: adegan 5 (±600, 640), adegan 7 (±1040, 1120, 1190), adegan 8, adegan 1, dan lembar kontak 360 px.
3. Putuskan M5 (caption burn-in tetap atau dinaikkan) dan M13 (izin demo, ideal minta izin Ahuja lewat GitHub).
4. Dengarkan audio ("Klod", "em-si-pi") dan tonton gerak, oleh owner/Sari; catat ke task. Hal ini tidak bisa kunilai.
5. Owner sudah menyetujui render lama (11:40): beri tahu bahwa yang disetujui bukan versi yang sudah diperbaiki, dan minta persetujuan ulang untuk v2.

Tidak ada skor yang kunaikkan sendiri. Keputusan tayang dan izin demo tetap di owner. Berkas JSON putaran 2: hasil/kritik-T-26-pemeriksa-video-putaran-2.json.
