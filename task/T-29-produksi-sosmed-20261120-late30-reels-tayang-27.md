---
kode: T-29
judul: Produksi sosmed (late30, REELS tayang Jum 27/11)
divisi: sosmed
pegang: sari
status: beres
update: 2026-11-21
---

## Tujuan
Produksi 1 REELS 9:16 @late30_studio untuk tayang Jum 27/11 19.00. Topik: tips repo baru (README asli) atau 1 mekanik game bila rasio 1:4 sudah terpenuhi. Remotion, video tanpa fal, suara fal boleh. Penutup ajakan follow/repost. Selesai = rencana posting masuk Konten.

## Udah
- 20/11 task dibuat (skema owner: late30 gantian reels dan carousel; 23 reels, 25 carousel, 27 reels).
- 20/11 owner putuskan T-29 = mekanik game, topik GTA VI, dan owner akan download video yang merepresentasikan mekaniknya (aset disediakan owner). Belum diriset: mekanik mana yang bersumber resmi (Rockstar Newswire/trailer), status rilis per 20/11, dan izin pakai cuplikan (hak cipta Rockstar/Take-Two, perlu persetujuan owner seperti T-19/T-26, kredit tampil, cadangan digambar sendiri kalau aset ditolak). Satu reels = satu mekanik, jangan klaim hal yang belum dikonfirmasi developer.
- 20/11 owner kasih bahan mekanik: "fix up your house" (safehouse) GTA VI. Sumber video: IGN, "GTA 6: Fix Your Safehouse FIRST! | How to Fix Up Your House", https://www.youtube.com/watch?v=3UiRmXUIE9k (judul dan kanal dari oEmbed YouTube). Berkas MP4 dari owner: /home/kantor/.claude/uploads/2bbb0bd3-97c8-5483-a643-43ba94ad6166/01315097-vidssave.com_GTA_6__Fix_Your_Safehouse_FIRST___How_to_Fix_Up_Your_House_720P.mp4 (1280x720, 30 fps, 155,6 dtk, 31 cut). Lembar kontak dilihat Sari (study_video.py, hasil di scratchpad): terlihat karakter memperbaiki rumah: bor dinding, amplas/tambal dinding, isi kulkas, perbaiki atap (label layar "Fixing the Roof"), perbaiki tangga kayu (label "Fixing the Wooden Steps"), cutscene, lalu outro merah IGN. Narasi belum bisa ditranskrip (faster_whisper belum terpasang), jadi aturan mekanik (efek perbaikan, biaya) belum bersumber. Owner bilang cuplikan juga banyak beredar di streamer; kredit tetap harus nyebut sumber asli yang dipakai. Owner akan kasih ide sudut; Sari menunggu.
- 20/11 transkrip narasi IGN jadi (bin/venv/bin/python alat/transkrip-lokal.py; alatnya sudah terpasang Builder, tidak perlu pip): masuk/transcripts/01315097-vidssave.com_GTA_6__Fix_Your_Safehouse_FIRST___How_to_Fix_Up_Your_House_720P.txt/.json. Klaim mekanik menurut narasi IGN (sumber tunggal, auto-transkrip, nama karakter dicek lagi sebelum dipakai): rumah pertama disewa dari seorang "Brian" dan kondisinya fixer-upper; memperbaiki rumah membuat Lucia senang dan hubungan naik (ikon hati di kanan layar); urutan: kamar (drywall di kaki ranjang dibor, cat dipilih pemain, dipasang sama Jason), atap (naik tangga, paku genteng longgar), pagar kayu (celah di pagar dekat gym), tangga kayu depan (ganti papan lapuk, langkah terakhir); minum bir dari kulkas lalu buang botol kosong ke tong sampah = buff 3% ke focus bar; WAJIB selesai sebelum jemput Lucia karena proyek yang belum rampung terkunci begitu pergi. Belum ada angka biaya. Belum diverifikasi ke sumber resmi Rockstar.
- 20/11 owner minta fokus bahas mekanik (urutan, tombol, analisis, inspirasi viewers). Dikerjakan: hasil/2026-11-20-analisis-mekanik-gta6-fix-house-T29.md (frame dilihat satu per satu, urutan 5 langkah + deadline, prompt tombol yang terbaca, analisis, dua usulan hook). Tabel "Kebutuhan aset" belum, tunggu owner pilih sudut.
- 20/11 owner pilih sudut B ("perbaiki rumah di GTA 6 ternyata trik desain game yang bisa kamu tiru"). Tabel Kebutuhan aset 8 adegan ditulis: hasil/kebutuhan-aset-T-29-20261127.md. Klip dari berkas IGN yang sudah ada (owner sediakan), animasi dibuat sendiri, cadangan = digambar sendiri. Naskah belum (Penulis), Satpam belum.
- 20/11 owner IZINKAN pakai klip IGN (alasan owner: video itu langsung dari kanal YouTube IGN; link dicek via oEmbed: judul "GTA 6: Fix Your Safehouse FIRST! | How to Fix Up Your House", kanal IGN, @IGN). Keputusan owner, risiko hak cipta Rockstar/IGN tetap, kredit "Klip: IGN (YouTube @IGN)" wajib tampil. Owner izinkan cp: MP4 disalin ke video/public/t29/ign-fix-house.mp4 (21.238.778 byte, sama dengan berkas asli).
- 21/11 rencana 20261127-late30-gta6-fix-house-reels disetujui owner di Konten, terjadwal Jum 27/11 19.00 (dicek repliz.mjs rencana). Task beres.

- 20/11 produksi penuh (jadi Sari): naskah Penulis, Satpam 3 putaran (putaran 3 LOLOS, naskah beku), suara ElevenLabs v3 (mentah 58,8 dtk, dirapikan jadi 46,9 dtk, cek-suara lolos, ±US$0,08 + transkrip), komposisi Remotion `ReelsT29` (video/src/T29.tsx, props video/naskah-T-29.json), klip IGN dipotong per adegan (titik potong dicek frame; klip adegan 2 diganti ke 13,2-17,7 karena 3,0-7,5 ternyata adegan bar). Pemeriksa video putaran 1 BELUM LOLOS (adegan 7 tidak sinkron audio, chip menu cat, label kecil), diperbaiki jadi v2, putaran 2 LOLOS DENGAN CATATAN (hasil/pemeriksa-video-T-29-20261127-putaran2.md). Setelah itu v3 = label kecil dinaikkan + label "contoh hadiah: pembacaan late30" di adegan 4 (48,1 dtk, 1080x1920, 30 fps, -14,18 LUFS, peak -3,88 dBTP, cek-hasil wajar). Yang terjadwal di Repliz = v2 (disetujui owner 21/11); v3 belum dijadwalkan.

## Hasil
- hasil/video-T-29-20261127-v3.mp4 (terbaru: v2 + label kecil lebih besar + label adegan 4; disetujui owner dan terjadwal 27/11 19.00)
- sosmed/terbit/20261127-late30-gta6-fix-house-reels-v3.json
- hasil/video-T-29-20261127-v2.mp4 (versi lama; dibatalkan owner di Repliz)
- sosmed/terbit/20261127-late30-gta6-fix-house-reels.json (rencana v2, versi lama)
- hasil/video-T-29-20261127-catatan.md
- hasil/naskah-T-29-20261127.md
- hasil/naskah-T-29-20261127.json
- hasil/naskah-T-29-20261127-vo.txt
- hasil/satpam-T-29-20261127-putaran3.md
- hasil/pemeriksa-video-T-29-20261127-putaran2.md
- hasil/kebutuhan-aset-T-29-20261127.md
- hasil/2026-11-20-analisis-mekanik-gta6-fix-house-T29.md
### Versi lama
- hasil/video-T-29-20261127.mp4 (v1, tidak dipakai)
- hasil/pemeriksa-video-T-29-20261127.md (putaran 1)

## Keputusan kamu

## Berikutnya
- (21/11, owner pilih lewat Builder) **Ganti ke v3.** Rencana baru sudah ditulis Builder atas permintaan owner: `sosmed/terbit/20261127-late30-gta6-fix-house-reels-v3.json` (media v3, tayang Jum 27/11 19.00, status "Nunggu kamu setujuin"). SELESAI 21/11: v2 batal (status kantor disamakan owner lewat terminal), v3 disetujui owner dan `terjadwal` Jum 27/11 19.00 (dicek `repliz.mjs rencana`). Sisa opsional: v3 belum diperiksa ulang Pemeriksa video.
- Task sudah beres (setuju di Konten = beres). Tinggal tayang 27/11. Kredit "Klip: IGN (YouTube @IGN)" tampil di tiap adegan berklip dan kartu penutup.
- Catatan lanjutan (opsional): owner dengar audio (lafal "ai-ji-en", "fixer-upper", "Lucia") dan tonton loop klip adegan 1-2 sebelum tayang; v3 lebih jelas labelnya, mau diganti = owner batalkan jadwal lama di Konten lalu Sari bikin rencana baru; risiko klaim hak cipta Rockstar/IGN tetap; durasi 48,1 dtk di atas target 44.
