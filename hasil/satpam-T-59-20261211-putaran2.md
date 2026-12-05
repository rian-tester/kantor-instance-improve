# Satpam T-59 (reels late30, tayang Jum 11/12/2026), putaran 2

Tanggal cek: 04/12/2026. Pemeriksa: Satpam naskah. Desain/video belum dinilai.
Pembanding: hasil/satpam-T-59-20261211-putaran1.md.

## Verdict: LOLOS DENGAN CATATAN

Tidak ada temuan berat. Naskah boleh dibekukan dan masuk produksi. Ada dua syarat sebelum tayang:
- Audio jadi ≤46 dtk (C2).
- Tag akun resmi sudah dicek sebelum dijadwalkan (C1). Syarat ini cuma menyentuh caption, render tidak terpengaruh.

## Berkas yang dinilai (SHA256)
- hasil/naskah-T-59-20261211-v2.md: 8404d7f74923792e3b8609792099265b07be5cdb865163d0684f75bd9a321cd8
- hasil/naskah-T-59-20261211-v2.json (render): 77b922fa38bbb52e278608cf50eb28a2becc4da1149622355f267e8e74d660cd
- hasil/naskah-T-59-20261211-v2-final.json (cek-bahasa): c68b332c01d2d09f39e10f895476637cb197b1e7563ac93796a709a17b5b032d
- hasil/naskah-T-59-20261211-v2-vo.txt: ecb1dbe95505c0089414e51d1d3df5a9100528551a74241baf9298145ff8c8db

Kalau salah satu hash berubah sebelum render, Satpam cek ulang. Berlaku juga kalau Desainer atau Sutradara mengubah satu kata saja.

## Hasil alat (dijalankan ulang Satpam)
| Perintah | Hasil |
|---|---|
| `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-59-20261211-v2-final.json` | `[]`, nol temuan. Putaran 1 gagal skema dan aturan 1. Sekarang beres. |
| `python3 alat/cek-bahasa.py hasil/naskah-T-59-20261211-v2-vo.txt` | 0 temuan |

## Sinkron tiga berkas (dicek baris per baris)
- `naskah` di v2.json sama persis dengan vo.txt. Ya.
- 8 `caption[].kalimat` di v2.json sama dengan VO per adegan di .md dan dengan elemen pertama `slide[].teks` di final.json. Ya.
- `layar[]` di v2.json sama dengan sisa `slide[].teks` di final.json (8 adegan, urutannya juga sama). Ya.
- Caption IG di final.json sama dengan versi A di .md. Tidak ada tag dan tidak ada placeholder. Ya.
- Catatan: baris status di .md masih bertuliskan "cek-bahasa BELUM dijalankan". Sekarang sudah dijalankan Sari dan Satpam. Isi naskah tidak terpengaruh, tapi perbarui barisnya kalau .md disentuh lagi.

## Verifikasi temuan putaran 1
| Temuan | Status | Bukti |
|---|---|---|
| B1 skema dan aturan 1 | Beres | Ada final.json terpisah, alat mengembalikan `[]`. Teks pendek sudah diperpanjang ("Pemain mati: nilai turun", "rank 2: damage 9", "Jangan tampilkan rank di layar.", "Resident Evil 4: Capcom."). |
| B2 label hook | Beres | Adegan 1 layar: "Menurut buku panduan resmi RE4 (2005), dikutip Wikipedia". |
| B3 celah resmi vs tidak dikonfirmasi | Beres | Adegan 4 VO: "Di luar buku itu, Capcom gak pernah mengonfirmasinya, kata Engadget." Label "Engadget, 3 Jun 2015". Ada catatan ringan C3. |
| S1 durasi | Beres di atas kertas | 107 kata, dihitung ulang Satpam: 12+10+18+10+16+19+12+10. Lihat C2. |
| S2 adegan 7 | Beres | "Angka itu mengatur sakitnya pukulan musuh. Bedanya tipis, biar pemain gak sadar." Tes baca keras di bawah. |
| S3 janji versi kamu | Beres | Adegan 1 layar: "+ cara bikin versimu di game sendiri". Dibayar di adegan 6-7. |
| S4 rank/grade/nilai | Beres | Adegan 1-3 cuma pakai "nilai" atau "grade". "rank" baru muncul di adegan 6 dengan definisi "rank = nilai tersembunyi untuk cara pemain main". |
| S5 tag | Belum. Sudah dipisah jadi syarat jadwal | Lihat C1. |
| R1-R5 | Beres | Adegan 5: "Pemain sering mati dikejar batu?" Adegan 6 sudah pakai "coba". Lembar sumber adegan 4 menyebut Brown. Kredit "Klip RE4 (adegan 1)". Layar adegan 2: "GAK DISEBUT DI DALAM GAME". |

## Cek sumber (dibuka ulang Satpam lewat WebFetch, 04/12/2026)
| Sumber | Kutipan yang cocok | Mendukung? |
|---|---|---|
| Wikipedia "Dynamic game difficulty balancing" | "Difficulty Scale" "unknown to most players", hanya disebut di Official Strategy Guide. Skala 1-10. Mengatur "enemy behavior/attacks" dan "enemy damage/resistance". Normal: mulai Grade 4, turun ke 2, naik ke 7. | Ya, untuk adegan 1-3. Wikipedia tidak menyebut tujuan "supaya pemain tidak sadar", jadi naskah juga tidak boleh menyebutnya untuk RE4. Naskah sudah begitu. |
| Engadget, 3 Jun 2015 | Judul "'Resident Evil 4' secretly adjusted its difficulty for you". "would subtly tweak your experience". "they've never confirmed the feature's existence". | Ya, untuk adegan 4. Ada catatan: **Engadget tidak menyebut buku panduan sama sekali** (C3), dan tidak menyebut niat Capcom. |
| All Things Andy Gavin, part 6 | "if you died a lot when running from the boulder, we could just slow the boulder down a little each time". Juga: "They never realized it is because they were all playing a slightly different game". | Ya, untuk adegan 5. Kalimat "They never realized it" juga mendukung prinsip "pemain gak sadar" di adegan 7 (C5). |

## Periksa khusus (permintaan Sari)
1. **Label adegan 1 "dikutip Wikipedia"**: Ya, sudah ada dan identik dengan adegan 2-3. Secara teknis Wikipedia merangkum, bukan mengutip kata per kata. Untuk label sumber sekunder, istilah "dikutip" masih wajar. Tidak perlu diubah.
2. **VO adegan 4**: Akurat untuk bagian "Capcom gak pernah mengonfirmasinya". Frasa "di luar buku itu" adalah penyambung logika dari late30, bukan kata-kata Engadget (lihat C3). Klaimnya tetap benar karena buku panduan itu terbitan Future Press, bukan pernyataan Capcom, dan Engadget bilang Capcom tidak pernah mengonfirmasi. "gak pernah" berlaku per 2015. Tahunnya tampil di label dan caption, jadi cukup.
3. **Adegan 7, tes baca keras**: "Angka itu mengatur sakitnya pukulan musuh. Bedanya tipis, biar pemain gak sadar." Kalau dibacakan ke teman, terdengar seperti orang ngomong. "Angka itu" jelas merujuk ke angka tersembunyi di adegan 6. Kalimat ini **tidak menyiratkan niat Capcom**, karena posisinya di dalam blok "Versi kamu" (adegan 6-7) dengan label "Angka contoh late30, uji dulu di game kamu". "Biar" menjelaskan tujuan desain yang disarankan ke penonton, bukan klaim tentang RE4. "Bedanya tipis" cocok dengan angka di layar: 9 vs 11,5, ±10% dari 10. Prinsip "pemain gak sadar" didukung riset bagian 5 (ditandai usulan) dan kalimat Rubin "They never realized it". Lolos.
4. **Durasi**: lihat C2.
5. **Istilah**: konsisten. Lihat S4 di atas dan C4.
6. **Hook menjanjikan "versi kamu"**: Ya. Janjinya ada di layar adegan 1 ("+ cara bikin versimu di game sendiri") dan dibayar di adegan 6 (aturan naik/turun) dan adegan 7 (rumus dihitung dan prompt siap ketik). Janji ini cuma muncul di layar, tidak di VO, dan itu cukup karena Sutradara wajib membuatnya terbaca sebelum adegan 2. Hook layar "RE4 DIAM-DIAM MENILAI CARA KAMU MAIN" berisi 6 kata (≤8).
7. **Caption versi A tanpa tag**: final.json memakai versi A, tanpa tag dan tanpa placeholder. Isinya jujur soal batas sumber ("bukunya belum kami baca langsung", "menurut Engadget (2015)", "saran late30"). Soal aturan tag, lihat C1.

## Temuan

### Berat
Tidak ada.

### Catatan (sedang, syarat sebelum tayang)

**C1. Tag akun resmi (lanjutan S5).** Aturan owner: konten soal orang terkenal wajib menandai akun resminya. Caption menyebut Jason Rubin, dan juga Capcom/Resident Evil serta Crash Bandicoot. Versi A tanpa tag boleh dirender karena tag tidak ada di video. **Tapi versi A tidak boleh dijadwalkan sebelum Penggali mencatat hasil cek akun di task T-59**: ada resmi (lalu pakai versi B yang sudah terisi), atau "tidak ada akun resmi". Kalau caption diganti ke versi B, perbarui `caption` di final.json, jalankan ulang cek-bahasa, lalu Satpam cek caption saja. Jangan tebak handle.

**C2. Durasi 107 kata: aman bersyarat, belum terbukti.** Hitungan Satpam cocok dengan Penulis: 107 kata, ±44,6 dtk di 2,4 kata/dtk. Pemetaan waktu di JSON berakhir di 45,0 dtk, jadi sisa ke batas keras 46 dtk cuma ±1 dtk. `voDurasi: 45.0` masih perkiraan, ganti dengan durasi audio asli. **Ukur dari audio TTS jadi.** Kalau lebih dari 46 dtk, pakai pangkasan cadangan yang sudah disetujui Satpam ini:
- Adegan 3: "Musuh ikut berubah, dari serangan sampai ketahanannya." → "Musuh ikut berubah." (−4 kata, ±1,7 dtk). Rinciannya tetap ada di layar ("Yang berubah: serangan musuh, sakit pukulannya, ketahanannya").
Jangan pangkas "menurut buku panduan resminya" (atribusi), "kata Engadget", atau "Bedanya tipis, biar pemain gak sadar." Kalau cadangan ini dipakai, ubah di ketiga berkas (v2.json `naskah` dan `caption[2]`, final.json `slide[2].teks[0]`, vo.txt), jalankan ulang cek-bahasa, dan catat SHA256 baru. Satpam cukup cek sinkronnya, tanpa putaran penuh.

### Ringan (boleh tetap, tidak menghalangi)

**C3. "kata Engadget" di akhir kalimat adegan 4 ikut menempel ke "Di luar buku itu".** Engadget tidak menyebut buku panduan. Klaimnya tetap benar, dan kalimat ini berasal dari usulan Satpam putaran 1. VO tidak perlu diubah. **Perbaikan di lembar sumber saja:** di tabel Daftar klaim adegan 4, tambahkan "Frasa 'di luar buku itu' penyambung late30 (buku = Future Press via Wikipedia). Engadget sendiri tidak menyebut buku panduan."

**C4. Istilah "tanpa luka" vs "tanpa kena damage".** Adegan 6 (VO dan layar) memakai "Lolos ruangan tanpa luka". Prompt adegan 7 memakai "Lolos ruangan tanpa kena damage". Untuk prompt ke agen AI, "kena damage" lebih jelas, dan "damage" sudah dijelaskan di layar yang sama. Boleh dibiarkan. Kalau ingin seragam, ubah layar adegan 6 jadi "Lolos ruangan tanpa kena damage -> rank + 1", tapi itu mengubah berkas dan memicu cek sinkron ulang. Satpam menyarankan dibiarkan.

**C5. Sumber prinsip "pemain gak sadar".** Tambahkan ke lembar sumber adegan 6-7: Andy Gavin part 6, "They never realized it is because they were all playing a slightly different game". Sekarang dukungannya cuma "riset bagian 5 (usulan)".

**C6. "versimu" (layar adegan 1) vs "versi kamu" (layar adegan 6 dan 8, caption).** Registernya sama (-mu bentuk ringkas kamu), jadi tidak termasuk campuran. Tidak perlu diubah.

## Tes baca keras (dibacakan ke teman awam)
- Adegan 1-3: wajar. "Mainnya jelek... Mainnya bagus..." paralel karena isinya memang dua arah.
- Adegan 4: "Di luar buku itu, Capcom gak pernah mengonfirmasinya, kata Engadget." Wajar, dan pertanyaan "kok resmi tapi gak dikonfirmasi?" sudah terjawab.
- Adegan 5: "Pemain sering mati dikejar batu? Batunya diperlambat sedikit tiap kali." Subjeknya jelas, ritmenya enak.
- Adegan 6: "Versi kamu: coba satu angka tersembunyi, mulai di empat." Nadanya mengajak, tidak ketus.
- Adegan 7: lihat poin 3. Wajar.
- Tidak ada kalimat terjemahan, gaya laporan, titik koma, atau pembuka pasaran. Istilah grade (2), rank (6), dan damage (7) dijelaskan sekali di layar. "Normal" sudah dikenal gamer.
- Register: VO dan caption memakai "kamu", "gak", "tau", "biar". Tidak ada "tidak", "tahu", "saja", "lu", atau "Anda". Kalimat perintah baku di prompt ("Tambahkan...", "Jangan tampilkan...") adalah teks untuk agen AI, jadi wajar.

## Ringkasan cek (ya/tidak + bukti)
| Cek | Hasil | Bukti |
|---|---|---|
| 1. Pola anti-slop | Ya, bersih | Tes baca keras, cek-bahasa nol |
| 2. Klaim bersumber dan terbaca | Ya, 3 sumber dibuka ulang 04/12/2026 | Tabel cek sumber. C3 dan C5 untuk lembar sumber |
| 3. Gaya brand late30 | Ya | Register di atas. Tidak ada bajakan atau klaim "terbaik" |
| 4. Hook ≤8 kata, langsung ke inti, janji versi kamu | Ya, 6 kata, ditambah baris janji | Adegan 1 layar |
| 5. Ajakan penutup | Ya, sesuai standar reels poin 7 | Adegan 8 |
| Penutup melunasi janji | Ya, rumus dan prompt di adegan 6-7, penutup tidak menambah fakta | Adegan 6-8 |
| Standar reels: payoff gerak nyata | Bersyarat, klip RE4 dari owner (R6 putaran 1) | Tabel aset adegan 1 |
| Tabel Kebutuhan aset | Lengkap | .md |
| cek-bahasa --naskah | Lolos, `[]` | Dijalankan Satpam |
| Sinkron render, final, dan vo | Ya | Bagian Sinkron |
| Durasi ≤46 dtk | Di atas kertas ya (±44,6). Wajib ukur audio | C2 |
| Tag akun resmi | Belum dicek. Syarat jadwal | C1 |

Lanjut ke Sari dengan catatan "lolos dengan catatan" (C1 dan C2 wajib, C3-C6 opsional).
