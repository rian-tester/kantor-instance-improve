---
kode: T-49
judul: Reels late30 Rab 9/12 - mekanik light gem Thief
divisi: sosmed
pegang: sari
status: beres
update: 2026-12-01
---
## Tujuan
Reels late30 (mekanik game) tayang Rab 9/12 19.00 WIB, rencana posting masuk halaman Konten, dianggap selesai saat owner setujui di Konten (Terjadwal/Tayang).
(Nama berkas task masih "mark-of-the-ninja" dari topik awal yang dicoret; isinya sekarang light gem Thief.)

## Udah
- 30/11 owner minta konten 9/12. Akun dipilih owner: late30. Mark of the Ninja dicoret (sudah carousel 11/11). Owner pilih mekanik Thief: light gem. Carousel tidak dipakai lagi, reels saja.
- 30/11 (sesi detak, model kecil Haiku) dibuat v1: naskah, VO, komposisi T49.tsx, render. Owner menilai jelek banget. Pemeriksaan: slide teks datar, ilustrasi saja tanpa rekaman asli, konteks kutipan Neurath keliru, ejaan campur. v1 TIDAK dipakai, berkasnya dibiarkan (lihat "Versi lama").
- 30/11 `jadi sari` (model kuat): v2 ditulis ulang dari nol. Sumber artikel Game Developer dibaca ulang langsung (agen web-fetch, sonnet), peta paragraf di hasil/naskah-T-49-v2-20261209.md. Temuan penting: ide permata datang dari "salah satu anggota tim" (bukan Neurath), kalimat "setahun setengah belum beres" narasi penulis (bukan Neurath), "confused signals" masalah SEBELUM ikon.
- 30/11 owner menawarkan mencari footage di YouTube dan mengirim trailer "Thief: The Dark Project Remastered gameplay trailer - PC Gaming Show 2026" (kanal PC Gamer, 93 dtk, 720p, https://www.youtube.com/watch?v=uUNypn7Moqo). Owner: watermark PC Gaming Show dibiarkan tampil, dikredit. Klip dibedah frame demi frame: ikon di bawah tengah layar jelas berubah dari hijau redup ke kuning-putih terang; satu adegan menyambung (13-17 dtk) memperlihatkan perubahannya. Catatan jujur: ini trailer Remastered 2026, bukan rekaman 1998, dan label di layar bilang begitu.
- 30/11 Satpam v2 (agen pemeriksa, model opus) putaran 1: LOLOS DENGAN CATATAN, tanpa temuan berat (hasil/satpam-T-49-v2-20261209-putaran1.md). Perbaikan dipakai (hook dipersempit sesuai artikel dan dipendekkan, VO dan layar disamakan, caption memuat batas, label klip menetap); Satpam tidak dijalankan ulang karena catatannya bilang tidak perlu putaran baru.
- 30/11 VO Gemini 3.1 Flash TTS (Kore): rekaman kedua dipakai, 37,41 dtk, hook 2,68 dtk (rekaman pertama hook 3,48 dtk jadi cadangan). Biaya ±US$0,09 total (dua rekaman + empat transkrip). cek-suara 0,913 tidak lolos otomatis hanya karena ejaan transkrip ("tahu"/"tak"/"icon" untuk "ikon"); AUDIO BELUM DIDENGAR siapa pun.
- 30/11 komposisi baru video/src/T49v2.tsx (ReelsT49v2), teks layar dirender langsung dari hasil/naskah-T-49-v2-final.json. Klip dipotong ke video/public/T49/. Render v2 → Pemeriksa video (agen terpisah, opus) putaran 1: BELUM LOLOS, tanpa masalah berat (Kebaca HP 3: label dan kredit 21-26 px, aturan late30 minimal 28 px; hasil/pemeriksa-video-T-49-20261209-v2-putaran1.md). Diperbaiki di v4 (label ≥28 px, label kejujuran 30-32 px, zoom adegan 4, gerak di akhir adegan 7 dan penutup, label adegan 3 dan kutipan adegan 6).
- 30/11 Pemeriksa video putaran 2 pada hasil/video-T-49-20261209-v4.mp4: LOLOS, semua aspek skor 4, tanpa masalah berat (hasil/pemeriksa-video-T-49-20261209-v4-putaran2.md). cek-hasil: 38,44 dtk, 1080x1920, 30 fps, tanpa frame beku, -14,54 LUFS, peak -4,74 dBTP. Payoff adegan 5 terbukti (permata redup lalu terang, penanda berganti bersamaan). Catatan ringan yang TIDAK dikerjakan: B1 penanda adegan 5 menutup pintu gelap di kiri jendela, B2 kredit penutup 4 baris ±20 px dari kotak caption, B3 zoom adegan 4 masih ±50% gelap.
- 30/11 rencana posting ditulis: sosmed/terbit/20261209-late30-thief-light-gem-reels.json (Rab 9/12 19.00 WIB, @late30_studio, labelAI true). `node alat/repliz.mjs rencana`: Nunggu kamu setujuin, tanpa tanda ✗.
- 30/11 pratinjau privat (video 360 px, frame tiap adegan, status): https://claude.ai/artifact/Fwk3UEXZTbAx23Bbn5Mdpv
- 30/11 titipan ke Builder soal model detak (kotak-masuk/builder/2026-11-30-dari-sari-model-detak-haiku.md). Memori dan brand/selera-late30.md dicatat (jangan model kecil untuk konten, watermark klip boleh tampil asal dikredit).

- 01/12 owner jawab: 1a, disetujui di Konten & terjadwal Rab 9/12 19.00 WIB (dicek lewat repliz.mjs rencana: Terjadwal). Task beres.

## Hasil
- hasil/video-T-49-20261209-v4.mp4
- hasil/naskah-T-49-v2-20261209.md
- hasil/naskah-T-49-v2-final.json
- hasil/satpam-T-49-v2-20261209-putaran1.md
- hasil/pemeriksa-video-T-49-20261209-v4-putaran2.md
- sosmed/terbit/20261209-late30-thief-light-gem-reels.json

### Versi lama
- hasil/video-T-49-20261209-v2.mp4 (draft v2, Pemeriksa putaran 1 belum lolos karena huruf label kecil; pemeriksaan di hasil/pemeriksa-video-T-49-20261209-v2-putaran1.md)
- hasil/video-T-49-20261209.mp4 (v1, buatan model kecil, tidak dipakai)
- hasil/naskah-T-49-20261209.md dan hasil/naskah-T-49-final.json (naskah v1, tidak dipakai)
- hasil/brief-T-49-late30-thief-light-gem-reels-20261209.md (brief reels, masih jadi dasar)
- hasil/brief-T-49-late30-thief-light-gem-carousel-20261209.md (carousel, tidak dipakai)

## Keputusan kamu
(kosong)

## Berikutnya
- Setelah tayang: baca sosmed/performa/terbaru.md (jangan ngarang angka), catat views/simpan/share di tabel hasil/analisis-formula-konten-20261129.md (2-3 hari setelah tayang).
- Kalau owner minta revisi: versi baru di hasil/…-v5, opsional kerjakan B1-B3 di atas.
- Builder: cek model detak (titipan di kotak-masuk/builder).
