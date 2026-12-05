---
kode: T-51
judul: Video ulang T-44 game-creator dengan CTA komen "mau"/"bagi" → PDF (tayang 7/12)
divisi: sosmed
pegang: sari
status: parkir
update: 2026-12-04
---
## Tujuan
Buat versi baru reels T-44 (late30, game-creator) dengan CTA komen "mau"/"bagi" untuk PDF cara jalanin repo. Beres kalau versi baru disetujui di Konten dan terjadwal (slot Sen 7/12 19.00 kalau sempat).

## Udah
- 30/11 owner minta jadwal lama dibatalin dan video dibuat ulang. Jadwal 20261207-late30-game-creator-reels sudah dibatalin di Repliz (`repliz.mjs batal`, status batal). Video v3 lama tetap ada di hasil/video-T-44-20261207-v3.mp4.
- PDF-nya: hasil/pdf-T-44-game-creator-cara-jalanin-20261130.pdf (T-48, dari Builder, belum dilihat visual).

- 30/11 owner pilih penutup "CTA komen + follow" dan jadwal "tetap 7/12 kalau siap". Naskah v4 (hasil/naskah-T-44-20261207-v4.json + -vo.txt): cek-bahasa nol temuan, Satpam LOLOS (hasil/satpam-T-44-20261207-v4.md; saran opsional 1-3 tidak dipakai biar naskah beku). Suara Gemini 3.1 Flash TTS Kore ±US$0,035, mentah 48,0 dtk, dirapikan ±40,6 dtk, cek-suara 0,98 lolos (instruksi bocor nol). Kode: adegan 8 dan waktu adegan di video/src/T44.tsx, props video/naskah-T-44-v4.json. Render v4 jalan di latar ke hasil/video-T-44-20261207-v4.mp4. standar-reels.md butir 7 diberi pengecualian CTA.
- 01/12 detak: render v4 selesai (312 dtk). cek-hasil lolos: 41,5 dtk, 1080x1920, 30fps, audio ada, loudness -14,1 LUFS wajar.
- 01/12 detak: still frame penutup (hasil/video-T-51-penutup-1215.png) dicek: teks CTA 5 baris muat, tidak terpotong, kontras oke, logo & kredit repo terbaca.
- 01/12 detak: Pemeriksa video putaran 1 = BELUM LOLOS (hasil/kritik-T-51-pemeriksa-video-v4.json). Berat: VO & layar janji "masuk DM" padahal T-50 belum jalan (butir 7 standar reels); gerak video belum bisa diperiksa (agen gak bisa putar video). Sedang: sepertiga bawah still penutup kosong, ikon repost masih ada, nama repo terpecah "game-/creator", LICENSE repo belum terbaca, "komen mau atau bagi" ambigu kalau cuma didengar.
- 01/12 owner jawab: 1a (ganti penutup: komen "mau" dibalas manual, janji "masuk DM" dihapus dari VO & layar). Detak: naskah v5 ditulis (hasil/naskah-T-44-20261207-v5.json + -vo.txt): penutup jadi "Komen kata mau, nanti kami balas", tanpa DM, tanpa "atau bagi" (hilangkan ambigu dengar).
- 01/12 owner koreksi: Repliz bisa DM otomatis berisi tautan (Opening + tombol URL), panduan setel di hasil/panduan-repliz-dm-komen-pdf-20261201.md. Owner pilih penutup balik ke janji DM: v5 jadi "Komen kata mau, nanti masuk DM." (VO + layar "NANTI MASUK DM"), menggantikan "nanti kami balas". Tayang hanya setelah tautan PDF (T-50) jadi dan owner sudah setel automation; kalau 6/12 belum siap, kabari owner.
- 01/12 owner: balas komen dan DM harus automation (bukan manual). Panduan diperbarui: Reply to comments + DM the commenter + Answer DMs semuanya lewat automation Repliz, owner yang setel di dashboard.
- 01/12 detak: cek-bahasa VO v5 (hasil/naskah-T-44-20261207-v5-vo.txt) nol temuan.
- 01/12 Satpam v5 LOLOS (hasil/satpam-T-44-20261207-v5.md). Suara v5 Gemini 3.1 Flash TTS Kore ±US$0,035: mentah 50,0 dtk, dirapikan ±40 dtk, cek-suara 0,99 lolos. Kode T44.tsx: waktu adegan, penutup 5 baris "KOMEN KATA MAU / NANTI MASUK DM", ikon repost diganti ikon DM, kredit nama repo tidak terpecah lagi. Props video/naskah-T-44-v5.json. Render v5 jalan di latar ke hasil/video-T-44-20261207-v5.mp4.
- 01/12 detak: render v5 selesai (312 dtk), cek-hasil lolos: 41,0 dtk, 1080x1920, 30fps, audio ada, -14,4 LUFS wajar.
- 01/12 detak: still penutup v5 (hasil/video-T-51-penutup-v5-1215.png) dicek: CTA 5 baris muat, ikon DM ada, nama repo tidak terpecah, kontras oke. Sepertiga bawah masih agak kosong (catatan kecil, bukan berat).
- 01/12 detak: cek LICENSE: raw `.../main/LICENSE` 404 (file LICENSE tidak ada di branch main; cabang lain belum dicek). Klaim lisensi cuma dari README (MIT), jadi video & PDF jangan menyebut lisensi.
- Belum: Pemeriksa video putaran 2, cek LICENSE (README MIT, file LICENSE belum terbaca), isi PDF belum diperiksa, audio belum didengar, rencana posting (syarat: T-50 jadi + owner setel automation Repliz), tandai T-44 digantikan.

- 04/12 owner: pakai versi tanpa PDF (v3) dan jadwalkan di slot late30 kosong terdekat (T-56, Sen 7/12). T-51 diparkir. Lanjutnya: kalau T-50 (tautan PDF) jadi dan owner sudah setel automation DM di Repliz, versi v5 (hasil/video-T-44-20261207-v5.mp4) bisa dilanjutkan untuk slot lain: Pemeriksa video putaran 2, lalu rencana posting baru.

## Hasil
hasil/video-T-44-20261207-v4.mp4 (belum lolos pemeriksa, jangan dijadwalin dulu)

## Keputusan kamu
(kosong)

## Berikutnya
- Pemeriksa video putaran 2, rencana posting baru, T-44 ditandai digantikan. Owner balas komen "mau" manual (tanpa DM otomatis).
