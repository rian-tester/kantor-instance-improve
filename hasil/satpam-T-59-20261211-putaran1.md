# Satpam T-59 (reels late30, tayang Jum 11/12/2026), putaran 1

Tanggal cek: 04/12/2026. Pemeriksa: Satpam naskah. Desain/video tidak dinilai.

## Verdict: BELUM LOLOS

Alasan utama:
1. `cek-bahasa --naskah` gagal. JSON asli ditolak (exit 2) karena skemanya beda. Salinan uji yang skemanya sudah benar keluar dengan exit 1 dan 1 temuan (aturan 1).
2. Ada celah logika di adegan 4, yaitu "buku panduan resmi" lalu "Capcom gak pernah mengonfirmasi".
3. Label sumber adegan 1 belum menyebut Wikipedia sebagai perantara.

Kalimat yang kena kurang dari separuh, jadi cukup ditambal Penulis. Tidak perlu tulis ulang.

## Berkas yang dicek (SHA256)
- hasil/naskah-T-59-20261211.md: e13a6773f997806e21d2e292dbbb884b4133bf7e38a2f01b8c90ba38dbad3e27
- hasil/naskah-T-59-20261211.json: 01024fc55d31bfc4e83aa4b301fa1a5fa05273330ac407174ea9eefd401f2e79
- hasil/naskah-T-59-20261211-vo.txt: 38e7e9fd7adae5ef9685808431b30b3c939fe177fac1680b448d81c72f364355
- Salinan uji skema alat (scratchpad Satpam, BUKAN final): /tmp/claude-1001/-home-kantor-kantor/dcf5c7c4-fb02-50d5-9bdb-ad857ae22774/scratchpad/naskah-T-59-20261211-final.json: b541f8042eb6b57bfea2820a4b2b9fd2f693cf2253d4fb02f0598aaabfee1e8d

Aturan yang dibaca: brand/brief.md, brand/fakta.md (late30 tanpa harga/promo; naskah memang tanpa harga), brand/standar-reels.md, brand/selera-late30.md, kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, .claude/skills/anti-slop-indo/SKILL.md. Berkas brand/pasangan-bahasa.md **tidak ada**.

## Hasil alat
| Perintah | Hasil |
|---|---|
| `python3 alat/cek-bahasa.py hasil/naskah-T-59-20261211-vo.txt` | 0 temuan, exit 0. Yang dicek cuma VO, tanpa teks layar dan caption. |
| `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-59-20261211.json` | exit 2: "brand, caption dan slide final wajib valid". |
| Perintah yang sama untuk salinan uji (skema `brand`/`caption` string/`slide[{teks,sumber}]`, berisi VO, teks layar, dan caption) | **exit 1, 1 temuan**: aturan 1, ada 9 kalimat yang panjangnya ≤3 kata: "MATI" / "MAIN BAGUS" / "BELUM DIKONFIRMASI CAPCOM" / "VERSI KAMU" / "rank 2: 9" (sisanya: "rank 4: 10", "damage = sakit pukulan", "Jangan tampilkan rank.", "RE4: Capcom."). |

## Cek sumber (dibuka sendiri lewat WebFetch, 04/12/2026)
| Sumber | Kutipan yang cocok | Mendukung? |
|---|---|---|
| Wikipedia "Dynamic game difficulty balancing" (catatan kaki 21: RE4 Official Strategy Guide, Future Press, 4 Nov 2005) | "unknown to most players, as the only mention of it was in the Official Strategy Guide"; "grades the player's performance on a number scale from 1 to 10"; "adjusts both enemy behavior/attacks used and enemy damage/resistance"; "on Normal difficulty, one starts at Grade 4, can move down to Grade 2 if doing poorly, or up to Grade 7 if doing well." | Ya, untuk adegan 1-3. Sumbernya sekunder dan bukunya tidak dibuka. Labelnya wajib tetap ada. |
| Engadget, Nick Summers, 3 Jun 2015 | Judul: "'Resident Evil 4' secretly adjusted its difficulty for you"; "would subtly tweak your experience"; "**As Brown notes**, to Capcom's credit they've never confirmed the feature's existence" | Ya, untuk adegan 4, dengan dua catatan: Engadget meneruskan kalimat Mark Brown (GMTK), dan klaimnya berlaku per 2015. |
| All Things Andy Gavin, "Making Crash Bandicoot – part 6", 7 Feb 2011, bagian "Jason says" | "if you died a lot when running from the boulder, we could just slow the boulder down a little each time"; "We called all this DDA" | Ya, untuk adegan 5. Bagian peti buah jadi checkpoint ("a fruit crate would suddenly become a continue point") juga sesuai sumber, tapi tidak dipakai di naskah. Itu bukan masalah. |

## Jawaban per pertanyaan Sari
1. **Apakah hook jujur, dan apakah "diam-diam" menyiratkan hal yang tak terbukti?** Ya, hook jujur dengan dua catatan. "Diam-diam" didukung judul Engadget ("secretly adjusted") dan Wikipedia ("unknown to most players"). Artinya sistem ini tidak tampil ke pemain, bukan Capcom menyembunyikan sesuatu dengan sengaja. Jadi kata itu aman. Yang kurang: label layar adegan 1 cuma "Menurut buku panduan resmi RE4 (2005)", padahal buku itu belum dibaca. Lihat temuan B2. Celah logika "resmi tapi tidak dikonfirmasi Capcom" ada di temuan B3.
2. **Crash sesuai sumber?** Ya. Klaim batu melambat cocok kalimat Rubin. Peti buah tidak dipakai. Lihat temuan R1 (subjek kalimat).
3. **Rumus 2/4/7 dan meter jelas berlabel saran late30?** Hitungannya benar: 10x(0,8+2x0,05)=9, 10x1,0=10, 10x1,15=11,5. Teks layar adegan 6-7 berlabel "Saran late30, bukan dari RE4" dan "Angka contoh late30". Meter adegan 3 berlabel "Ilustrasi, langkah meter bukan dari sumber". Label di layar sudah cukup. VO tidak menyebut kata saran atau contoh. Lihat temuan S3.
4. **Hal terlarang**: tidak ada remake 2023, drop amunisi, angka speedrun/Fandom, Requiem, L4D, atau Mikami. Kutipan GMTK juga tidak ada. Catatannya: kalimat Engadget di adegan 4 sebenarnya kalimat Brown yang dikutip Engadget (temuan R3). Kalimat itu tidak menyalin isi video GMTK, jadi masih boleh dengan atribusi Engadget.
5. **Footage**: klip Nintendo Portugal hanya di adegan 1 (±4 dtk), kredit kanal tampil, watermark dibiarkan (sesuai selera-late30 30/11), dan ada cadangan animasi berlabel "Ilustrasi, bukan rekaman RE4". Lolos. Ada satu kalimat kredit yang rancu (temuan R4).
6. **Bahasa dan durasi**: lihat temuan B1, S1, S2, S4, R1, dan R2.
7. **Tabel aset, caption, dan tag**: tabel aset lengkap (7 kolom × 8 adegan, cadangan terisi). Caption jujur dan menyebut batas sumber. Tag akun belum dicek (temuan S5).

## Temuan

### Berat (wajib beres sebelum lolos)

**B1. cek-bahasa gagal (skema dan aturan 1).** Lokasi: hasil/naskah-T-59-20261211.json dan teks layar adegan 3, 4, 6, 7, serta caption.
- Skema: alat minta `brand` (string), `caption` (string, isinya caption IG), dan `slide` (list `{teks: [...], sumber: "..."}`). JSON T-59, dan juga T-44-v5, memakai skema Remotion: `caption` berupa list timing, ditambah `layar` dan `naskah`. Kunci `caption` bentrok, jadi jangan ubah JSON Remotion. **Perbaikan:** buat berkas terpisah `hasil/naskah-T-59-20261211-final.json` dengan skema alat, seperti hasil/naskah-T-61-20261214.json:
  - `"brand": "late30_studio"`
  - `"caption"`: caption IG plus hashtag dalam satu string.
  - `"slide"`: 8 objek. `teks` berisi kalimat VO adegan itu dan semua teks layar. `sumber` berisi label sumber persis seperti di layar (alat melewati teks yang sama persis dengan `sumber`).
  Contoh yang sudah diuji ada di jalur scratchpad di atas.
- Temuan aturan 1 (telegram, ≥3 kalimat ≤3 kata). Ganti teks layar berikut:
  - "MATI" → "Pemain mati: turun"
  - "MAIN BAGUS" → "Pemain main bagus: naik"
  - Cap "BELUM DIKONFIRMASI CAPCOM" mengulang judul adegan 4. Buang, atau ganti "BELUM DIKONFIRMASI OLEH CAPCOM".
  - "VERSI KAMU" → "VERSI KAMU UNTUK GAME SENDIRI"
  - "rank 2: 9" → "rank 2: damage 9"
  - "rank 4: 10" → "rank 4: damage 10"
  - "rank 7: 11,5" → "rank 7: damage 11,5" (supaya seragam)
  - "damage = sakit pukulan" → "damage = sakit pukulan musuh"
  - Prompt "Jangan tampilkan rank." → "Jangan tampilkan rank di layar."
  - Caption "RE4: Capcom." → "Resident Evil 4: Capcom."
  
  Setelah itu jalankan lagi `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-59-20261211-final.json` sampai exit 0.

**B2. Label hook belum menyebut perantara.** Lokasi: adegan 1, label layar "Menurut buku panduan resmi RE4 (2005)". Buku itu tidak dibuka siapa pun. Angkanya cuma terbaca lewat Wikipedia, dan adegan 2-3 sudah menulis "dikutip Wikipedia". **Perbaikan:** samakan label adegan 1 jadi "Menurut buku panduan resmi RE4 (2005), dikutip Wikipedia". VO hook tidak perlu diubah.

**B3. Celah logika "resmi" vs "Capcom gak pernah mengonfirmasi".** Lokasi: adegan 4, VO "Tapi menurut Engadget, Capcom gak pernah mengonfirmasinya." Penonton awam akan bertanya: "Lho, buku panduannya resmi, kok Capcom gak konfirmasi?" Selain itu, "gak pernah" berlaku mutlak, padahal sumbernya tahun 2015. **Perbaikan VO:** "Di luar buku itu, Capcom gak pernah mengonfirmasinya, kata Engadget." (9 kata, +2). Pola ini sesuai riset bagian 3 poin 3. **Teks layar:** "DI LUAR BUKU ITU, CAPCOM GAK PERNAH MENGONFIRMASI". Label tetap "Engadget, 3 Jun 2015".

### Sedang

**S1. Durasi mepet (111 kata, perkiraan 45,5 dtk).** TTS Indonesia sering lebih lambat dari 2,4 kata/dtk, jadi audionya bisa lewat 46 dtk. Cadangan Sutradara membuang "Ubahnya sedikit, biar pemain gak sadar." Itu justru kalimat yang menyambung janji "diam-diam" ke versi kamu, jadi jangan dibuang. **Pangkasan yang disarankan:**
- Adegan 8: buang VO "Simpan buat game kamu." (−4). Kalimatnya tetap tampil di layar.
- Adegan 2: "Nilainya satu sampai sepuluh, gak muncul di menu." → "Nilainya satu sampai sepuluh." (−4). "GAK ADA DI MENU" tetap tampil di layar, dan hook sudah bilang "diam-diam".

Ditambah perbaikan B3 (+2), R1 (+1), dan S2 (+1), totalnya kira-kira 107 kata, sekitar 44 dtk.

**S2. Kalimat janggal di adegan 7.** Tes baca keras: "Angka itu mengatur sakit pukulan musuh." Frasa "sakit pukulan" kurang wajar diucapkan. "Ubahnya sedikit" juga janggal tata bahasanya dan nadanya perintah (aturan 6). **Perbaikan:** "Angka itu mengatur sakitnya pukulan musuh. Cukup ubah sedikit, biar pemain gak sadar." (13 kata, +1).

**S3. Janji cover belum menjanjikan versi kamu.** Lokasi: adegan 1 dan penutup (aturan 5: fakta atau hasil terkuat di penutup harus sudah dijanjikan cover). Hook cuma menjanjikan "RE4 menilai cara kamu main". Hasil yang bisa dibawa pulang, yaitu rumus dan prompt di adegan 6-7, belum dijanjikan sejak awal. Akibatnya orang yang bukan pemain RE4 belum tahu dia dapat apa kalau nonton sampai habis. **Perbaikan tanpa menambah VO:** tambah satu baris kecil di teks layar adegan 1: "+ cara bikin versimu di game sendiri". Ini sekaligus menegaskan bahwa adegan 6-7 adalah saran late30, bukan klaim RE4.

**S4. Istilah "rank" untuk sistem RE4.** Lokasi: adegan 1 ("RANK ?") dan adegan 2 ("rank = nilai tersembunyi..."). Sumber yang dipakai menyebutnya "Grade" atau "Difficulty Scale". Istilah "rank" berasal dari Fandom/speedrun, yang dilarang dipakai. Meter RE4 yang berlabel "RANK" bisa terbaca seolah itu nama resmi. **Perbaikan:** di bagian RE4 (adegan 1-3) pakai "NILAI ?" atau "GRADE ?". Kata "rank" baru dipakai mulai adegan 6 sebagai nama variabel late30, dan dijelaskan di situ: "rank = nilai tersembunyi untuk cara pemain main".

**S5. Tag akun resmi belum dicek.** Lokasi: caption. Aturan owner mewajibkan konten soal orang terkenal memberi tag akun resmi. Naskah menyebut Jason Rubin, Capcom/Resident Evil, Naughty Dog/Crash, dan Engadget. **Perbaikan:** Penggali cek akun Instagram resmi masing-masing (ada dan resmi) sebelum dijadwalkan. Kalau tidak ketemu, tulis "tidak ada akun resmi" di task. Jangan tebak handle.

### Ringan

**R1. Kalimat tanpa subjek di adegan 5.** "Sering mati dikejar batu, batunya diperlambat sedikit tiap kali." Kalau dibacakan, pendengar bisa bertanya "siapa yang mati?" (aturan 1). **Perbaikan:** "Pemain sering mati dikejar batu? Batunya diperlambat sedikit tiap kali." (+1 kata). Teks layar "Jason Rubin: sering mati..." terbaca seperti kutipan, padahal isinya parafrase. Ganti jadi "Kata Jason Rubin: kalau pemain sering mati dikejar batu, batunya diperlambat sedikit tiap kali".

**R2. VO adegan 6 berupa perintah ketus.** "Versi kamu: bikin satu angka tersembunyi" (aturan 6: nada mengajak). **Perbaikan:** "Versi kamu: coba bikin satu angka tersembunyi, mulai di empat." (+1 kata. Kalau durasi mepet, pangkasan S1 sudah menutupnya).

**R3. Atribusi Engadget di lembar sumber.** Kalimat "never confirmed" di Engadget diawali "As Brown notes". **Perbaikan:** di tabel Daftar klaim adegan 4, tulis "Engadget (Nick Summers, 3 Jun 2015), meneruskan catatan Mark Brown/GMTK". Caption boleh tetap "menurut Engadget".

**R4. Kredit rancu.** Lokasi: bagian Kredit, "Klip RE4: Nintendo Portugal (YouTube), tampil di adegan 1 dan 8." Klipnya cuma tampil di adegan 1, sedangkan adegan 8 cuma memuat teks kredit. **Perbaikan:** "Klip RE4 (adegan 1): Nintendo Portugal (YouTube). Kredit tampil di adegan 1 dan 8."

**R5. "gak muncul di menu"** (adegan 2, layar). Sumber hanya bilang sistem ini "unknown to most players" dan hanya disebut di buku panduan. Frasa "gak ada di menu" adalah kesimpulan yang masuk akal, tapi bukan kutipan. Boleh dipakai karena labelnya "dikutip Wikipedia". Kalau mau lebih rapat ke sumber: "GAK DISEBUT DI DALAM GAME".

**R6. Catatan standar reels poin 2.** Penulis sudah jujur menulis bahwa klip RE4 adalah bukti visual game-nya, bukan bukti mekaniknya. Ini bukan kesalahan naskah. Kalau klip owner tidak datang, Sari wajib mengabari owner, seperti yang sudah tertulis di naskah. Sesuai memori kantor, minta materinya langsung di chat.

## Tes baca keras (dibacakan ke teman awam)
- Hook: terdengar wajar. Kata "menilai" agak baku, tapi masih cocok dengan register late30 yang "rapi".
- Adegan 3 "Mainnya jelek, bisa turun ke dua. Mainnya bagus, naik sampai tujuh." Wajar, paralelnya memang dua arah.
- Kalimat janggal: adegan 5 "Sering mati dikejar batu..." (R1), adegan 7 "mengatur sakit pukulan musuh" dan "Ubahnya sedikit" (S2), adegan 4 yang memancing pertanyaan "kok resmi tapi gak dikonfirmasi?" (B3).
- Register: "kamu", "gak", dan "tau" konsisten di VO dan caption. Tidak ada "lu", "tidak", atau "tahu" yang tercampur. Klise AI (pembuka pasaran, "hal ini", titik koma, kalimat mutiara) tidak ditemukan. Penutup "Follow atau repost..." adalah CTA wajib dari standar reels, jadi bukan klise tempelan.
- Istilah: "rank" (adegan 2) dan "damage" (adegan 7) dijelaskan sekali di layar. "Normal" adalah tingkat kesulitan yang dikenal gamer, jadi tidak wajib dijelaskan.

## Ringkasan cek (ya/tidak + bukti)
| Cek | Hasil | Bukti |
|---|---|---|
| 1. Pola anti-slop | Tidak ada klise. Ada 3 kalimat janggal | R1, R2, S2 |
| 2. Klaim bersumber dan terbaca | Ya, ketiga sumber dibuka. Label adegan 1 dan logika adegan 4 perlu dibetulkan | B2, B3 |
| 3. Gaya brand | Ya (kamu/gak/tau) | Tes baca keras |
| 4. Hook ≤8 kata di layar, langsung ke inti | Ya, "RE4 DIAM-DIAM MENILAI CARA KAMU MAIN" (6 kata). Janji versi kamu belum ada | S3 |
| 5. Ajakan penutup | Sesuai standar reels | Adegan 8 |
| Hal terlarang | Tidak ada | Jawaban poin 4 |
| Footage dan kredit | Ya, ada cadangan | Tabel aset adegan 1. R4 |
| Tabel Kebutuhan aset | Lengkap | Naskah bagian Kebutuhan aset |
| cek-bahasa --naskah | **Gagal** (exit 2 untuk JSON asli, exit 1 untuk salinan uji) | B1 |
| Durasi ≤46 dtk | Mepet. Ada pangkasan ke ±107 kata | S1 |

Balik ke Penulis untuk revisi B1-B3 dan S1-S5 (R boleh sekalian). Putaran 2: cek ulang SHA256 berkas baru dan jalankan lagi cek-bahasa pada `-final.json`.
