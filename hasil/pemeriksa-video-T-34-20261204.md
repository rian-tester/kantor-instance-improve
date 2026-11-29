# Pemeriksa video T-34 (reels autoaja, tayang 4/12/2026), putaran 1

**Verdict: BELUM LOLOS** (perbaikan kecil di kode, plus 3 hal yang belum bisa kuperiksa). Tidak ada masalah fakta.

## Yang diperiksa
- hasil/video-T-34-20261204.mp4 (49,15 dtk, 1080x1920, 30 fps; angka loudness dari kuukur sendiri, tidak kuukur ulang)
- Frame: hasil/video-T-34-f60.png, f720.png, f930.png, f1400.png
- video/src/T34.tsx, video/naskah-T-34.json, hasil/video-T-34-catatan.md
- Naskah beku hasil/naskah-T-34-20261204-v2.md (+ .json, -vo.txt), hasil/satpam-T-34-20261204-putaran2.md, brand/standar-reels.md

## Batas pemeriksaan (jujur)
- Video TIDAK diputar. Audio belum didengar (pelafalan "CT" vs "Site", sinkron VO, kenyaringan nyata).
- Hanya 4 frame yang kulihat. Adegan 2, 3, 6 dan isi gerak antar frame belum terlihat, hanya dibaca dari kode.
- Ritme dan transisi: belum dinilai (tanpa gerak nyata). Yang ada hanya rencana di kode.

## Temuan per fokus
1. **Kabel putus-putus melintasi teks: sedang, bukan parah, tapi harus dirapikan.**
   - f930: garis emas (x 536-544) menembus "tiap", "penghitung", "7/8/2025" di 4 baris judul adegan 5.
   - f720: menembus "Rp25" di baris SIMULASI. f1400: menembus huruf "y" wordmark "autoaja.agency".
   - Teks masih terbaca, tapi terlihat seperti coretan. Sebabnya: kabel digambar di dalam dunia (T34.tsx baris 375, opacity 0.8), sedangkan judul (`Judul`) ada di atasnya di layar, dan ujung kabel segmen sebelumnya jatuh di y layar ±525, ke tengah area judul.
2. **Foto CT: lolos.** Hanya di adegan 1 (S7 tanpa foto, `ada(i)` memuat Foto hanya saat stasiun 0). Bingkai 560x730 untuk foto 570x743, objectFit cover, rasio sama (0,767), tanpa distorsi. Tidak ada rotate, hanya bob vertikal 6 px dan zoom 1,0 ke 1,06. Duotone/halftone terlihat bagus di f60. Kredit "Foto: Wantimpres RI, 2026, Wikimedia Commons" tampil (36 px, dari f12). Chip Rp2,5 menutup pojok kiri-bawah bingkai (bahu), bukan wajah, jadi aman.
3. **Label SIMULASI: lolos.** Terlihat di f720 (chip emas, plus catatan "bukan harga sekarang") dan f930 ("SIMULASI buku catatan" di bawah garis pemisah, terpisah dari label sumber). Garis pemisah tampil (syarat Satpam terpenuhi).
4. **Bukti gerak nyata: tidak terpenuhi literal.** Standar reels poin 2 minta gerak/hasil asli (GIF/video/rekaman layar) dan ilustrasi buatan sendiri tidak boleh jadi satu-satunya bukti. Di sini semua gerak (kalkulator, buku, uang, centang) buatan Remotion; yang asli hanya foto diam dan kutipan teks. Sari dan Satpam putaran 2 sudah memutuskan ini boleh (rekaman layar detikFinance dibuang), tapi itu penyimpangan dari standar tertulis. Perlu dicatat sebagai pengecualian oleh owner/Sari, bukan dianggap lolos diam-diam.
5. **Zona aman: hampir.** Caption bawah: bawah 215 px, kanan 150 px, lolos. Judul 72-940, kredit 100-900, panel penutup 72-940, lolos. Satu pelanggaran: petak dekor "Rp2,5" dan "✓" di penutup (`Meja x={820}`, lebar 150) berakhir di x 970, masuk 140 px kanan (terlihat di f1400, tepi kanan ±975). Dekoratif, tapi teks "Rp2,5" ada di dalamnya.
6. **Durasi 49,15 vs 45 dtk naskah.** VO 47,57 dtk + ekor 1,5 dtk. Naskah menulis "maksimal 45 dtk, kalau lewat pangkas dua kalimat simulasi adegan 4", dan Satpam memberi catatan sama. Naskah beku jadi tidak bisa dipangkas sembarangan. Perlu keputusan tertulis Sari/owner: terima 49 dtk (benchmark T-19 ±44 dtk), atau pangkas lalu periksa Satpam ulang. Bukan masalah berat sendirian.
7. **Hook f0 tanpa logo: lolos.** f60: teks 72 px tiga baris + subjudul + foto + Rp2,5, tidak ada logo. Judul baris 1 `p=1` sejak frame 0. 8 kata, jelas janjinya.
8. **Tahan lama (frame hampir diam).** 10% besar 3 dtk, hasil kalkulator 3,2 dtk, buku 3,3 dtk (requirement Satpam). Latar grid dan kabel terus bergerak, jadi bukan beku mutlak, tapi tidak ada gerak baru di foreground. Standar: hal baru tiap 1-2,5 dtk. Catatan, bukan blok.
9. **Pena buku (adegan 5): belum terbukti benar.** Kode (baris 223-224, 237) masih bug seperti diakui catatan Sutradara. Kuduga lebih parah dari "melayang": pena `rotate(38deg)` dengan badan 300 px mengarah kiri-bawah dari ujung, jadi bisa menutupi teks yang baru ditulis. Belum ada frame saat menulis (f830-880) yang bisa kulihat. f930 tidak menunjukkan pena (sudah keluar, `penOut`).
10. **Fakta: lolos.** Teks layar dan caption sama dengan naskah beku. Hitungan benar (2,5/25 = 10%, 100x25 = 2.500, x10% = 250; baris buku 250/200/300). "Pendiri CT Corp" sesuai putusan Satpam. Penutup persis. "tau" dipertahankan sesuai naskah.
11. **Hal lain.** Persetujuan owner untuk potret CT belum tercatat (syarat Satpam #1). Cek pelafalan "CT" (transkrip menulis "Site"). Loudness -15 LUFS / -3,39 dBTP wajar (benchmark ±-14), belum kuverifikasi.

## Skor (1-5)
| Aspek | Skor | Alasan |
|---|---|---|
| Cerita | 4 | Urutan jelas: hook, kutipan, 10%, simulasi, catatan, langkah, ajakan |
| Hook | 4 | f60 kuat, tanpa logo; janji sama dengan isi |
| Ritme | belum dinilai | Gerak tidak dilihat; jeda 3 dtk dirancang, belum terbukti |
| Transisi | belum dinilai | Pan 18 frame dirancang, belum dilihat |
| Kebaca HP | 3 | Kabel menembus teks di 3 frame, petak penutup di luar zona kanan, teks S5 34 px kecil |
| Payoff | 3 | Tanpa gerak/hasil asli, hanya buatan sendiri (standar poin 2) |
| Fakta | 4 | Cocok naskah beku dan sumber; SIMULASI berlabel |

## Perbaikan konkret (balik ke Sutradara)
1. **Kabel (wajib).** Di T34.tsx baris 375, ganti `opacity: 0.8` pada kabel jadi nilai dari jarak kamera ke stasiun. Hitung di komponen utama, misalnya `const d = ((cam.y - 400) % GAP + GAP) % GAP; const jauh = Math.min(d, GAP - d); const opKabel = interpolate(jauh, [20, 200], [0.10, 0.8], clamp);` lalu `opacity: opKabel`. Kabel terang hanya saat pan, redup saat tahan sehingga tidak mengotori judul. Alternatif: kabel berhenti sebelum zona judul (tinggi `GAP - 940` dikurangi sekitar 500 px di ujung atas segmen berikutnya).
2. **Pena.** Terapkan perbaikan di catatan (`py = 192 + Math.max(0, aktif) * 130` dan pena `left: px - 30 + penOut*500, top: py - 36 + penOut*100`), lalu render dan kirim f845, f870, f895. Pastikan badan pena tidak menutupi tulisan. Kalau menutupi, ubah `rotate(38deg)` jadi `rotate(-38deg)` dengan `transformOrigin` ujung, atau hapus pena.
3. **Zona aman penutup.** Baris 303-305: `Meja x={820}` jadi `x={790}` (dua petak kanan), supaya tepi kanan 940.
4. **Frame yang belum kulihat.** Render dan kirim f130 (foto + kredit, akhir S1), f250 (kutipan), f560 (10%), f1100 (centang), f1250 (6 kartu/langkah), f1329 (batas ke penutup, cek tepi stasiun tetangga tidak bocor).
5. **Pengecualian payoff dan durasi.** Sari catat tertulis di task: (a) standar reels poin 2 dikecualikan (tanpa gerak/rekaman asli, alasan: tanpa izin rekaman layar), (b) durasi 49 dtk diterima, atau naskah dipangkas dan Satpam ulang. Itu keputusan owner, bukan aku.
6. **Audio.** Dengarkan VO penuh: "CT" atau "Site", sinkron caption, tidak terpotong. Tes mute (teks sudah cukup?). Ukur ulang loudness bila ada perubahan.
7. **Persetujuan owner** untuk foto CT dicatat di "Keputusan kamu" task, atau pakai cadangan siluet/tipografi.

Lolos kalau 1-3 diperbaiki dan frame di 4 menunjukkan tidak ada masalah baru, 5 dan 7 tercatat, dan 6 sudah didengar oleh yang bisa memutar.
