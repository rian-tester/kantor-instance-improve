# Satpam T-62 (late30, reels Nemesis System), putaran 2

Tanggal cek: 08/12/2026. Pemeriksa: Satpam.

**Verdict: BELUM LOLOS.** Revisinya hampir beres. Perbaikan 1–5, 7, dan 8 dari putaran 1 sudah masuk, dan kredit GameSpot sudah benar. Yang menahan tinggal dua hal yang lahir dari revisi ini. Pertama, `cek-bahasa` exit 1: tiga baris "Klip: GameSpot (YouTube)" yang berdiri sendiri bikin alat menemukan 6 kalimat ≤3 kata. Sesuai aturan, exit 1 berarti gagal dan gak bisa diloloskan dengan alasan "cuma label". Kedua, ada satu timestamp cadangan yang salah (f_044 itu 86 dtk, bukan 88). Dua-duanya tambalan kecil, gak perlu tulis ulang. Karena belum lolos, `hasil/naskah-T-62-20261215-final.json` **belum kubuat**.

## Berkas yang dicek
| Berkas | SHA256 |
|---|---|
| hasil/naskah-T-62-20261215-v2.json | f042dd15cabd99bcc8b0bbfad40009834936de902bda56847c9f48a9a4d79e0c |
| hasil/naskah-T-62-20261215-v2.md | a94d0e5e67bbfcd2373a5906b32135e80db68e2599d79639f4349d4ff1c2b468 |
| hasil/satpam-T-62-20261215-teks-publik-putaran2.txt (salinan VO + semua baris layar non-kode + captionPosting, urutan sama dengan JSON) | 844a7d570c544a5668fd51338eebce92c0cea2a3c43db9bc065efc18547aaca2 |

VO, layar, dan captionPosting di .md sama persis dengan isi .json.

## A. Perbaikan putaran 1: masuk atau belum?
| No | Masuk? | Bukti v2 | Masalah baru? |
|---|---|---|---|
| 1 Hook "bisa" | ya | VO "Musuh yang membunuhmu bisa ingat kamu." Layar "…MUSUH YANG MEMBUNUHMU BISA INGAT KAMU". Caption berwaktu dan janji hook di .md juga ikut | tidak |
| 2 "lho" dibuang | ya | VO "Di contoh paten, musuh itu bilang: bukannya kamu udah kubunuh?" Layar "\"Bukannya kamu udah kubunuh? Kali ini harus beres!\"" dan "\"Dulu aku mundur cuma strategi! Kali ini kamu habis!\"" | kecil: "musuh itu" gak punya rujukan, lihat saran S1 |
| 3 Kalimat telegram adegan 6 | ya | "Versi kamu cukup satu daftar musuh, tiga sifat, dan satu slot ingatan. Abis bertarung, isi slot itu, lalu pilih sapaan sesuai isinya." | tidak |
| 4 Logika visual adegan 5 | ya | Bekas luka pindah ke kartu Mozg. Layar "Musuh yang kalah pun bisa balik lagi dengan bekas luka" | tidak |
| 5 Baris paten adegan 7 | ya | Layar adegan 7 tinggal 4 baris, tanpa paten atau nada hukum | tidak |
| 6 Bukti gerak nyata | ya (di rencana) | Klip owner tampil sebagai panel kecil di adegan 1, 4, dan 5. Dicek ulang saat render | **ya**: baris kredit klipnya berdiri sendiri, lihat W1 |
| 7 Label sumber satu baris | sebagian | Adegan 2, 3, 4, 5, 7 sudah digabung, "AS" dobel sudah hilang | **ya**: adegan 1 sekarang punya 2 baris label ("Klip: GameSpot (YouTube)" + "Game Developer, 4 Feb 2015 dan 9 Apr 2015"). Adegan 4 dan 5 juga dapat baris kredit klip terpisah. Lihat W1 |
| 8 Caption | ya | postmortem dijelaskan, "Paten ini terbit Februari 2021." ada, "late30 gak berafiliasi dengan Warner Bros atau Monolith." ada sebelum "Follow" | tidak |
| Saran durasi | ya | "Kata desainernya," (layar tetap menyebut Bob Roberts) | tidak |

## B. Cek khusus

### B1. Kredit klip harus GameSpot (bukan IGN)
- grep "IGN" di v2.md, v2.json, dan riset: **0 kemunculan** sebagai kredit. (Satu-satunya "IGN" di task T-62 baris 18 adalah koreksi owner: klip GTA T-66 = IGN.)
- "GameSpot" muncul di: layar adegan 1, 4, 5, 8; tiga `klip[].kredit`; captionPosting; bagian Kredit .md; tabel aset. **Semua benar.**
- Kucek sendiri lewat WebFetch oEmbed YouTube (08/12/2026), `youtube.com/oembed?url=…QNUib1YcgyY`: `"title": "Middle-earth: Shadow of Mordor Nemesis System - E3 2014 Trailer"`, `"author_name": "GameSpot"`. Kanal GameSpot **terverifikasi**. Klaim caption "trailer E3 2014 Nemesis System" juga **terverifikasi** dari judul ini, jadi catatan Penulis "judul persis belum kubaca" sudah terjawab.
- Belum terverifikasi (bukan teks publik): kartu judul "Nemesis System, Power Struggles" yang disebut di tabel aset. Kartu ini gak ada di frame studi (jarak 2 dtk) dan gak dipakai di layar, jadi aman.

### B2. Timestamp klip vs frame nyata (masuk/video-study/t62-nemesis/, study.json: f_001 = 0 dtk, jarak 2 dtk; potongan 4,84 / 35,03 / 43,94 / 70,14 dtk)
| Adegan | Naskah | Frame yang kulihat | Hasil |
|---|---|---|---|
| 1 | 56,0–58,0 dtk, Skoth Ugly Face menyapa pemain | f_029 (56,0) dan f_030 (58,0): Skoth Ugly Face, subtitle "Is this some kind of joke? I killed you already!" | **ya**, cocok. Masih di satu shot (43,94–70,14) |
| 4 | 32,0–34,0 dtk, orc "Retreating" | f_017 (32,0) dan f_018 (34,0): label "Retreating", subtitle "I'm not staying around for this! Another day!" Potongan berikutnya di 35,03 | **ya**, cocok |
| 5 | 59,6–61,0 dtk, kartu Skoth "Killed You, Elite Warchief, Power 17" | f_031 (60,0): "Skoth Ugly Face / Killed You / ELITE WARCHIEF / Power 17". f_030 (58,0) masih dialog. f_032 (62,0) layar gelap berisi barisan orc | **ya** untuk 60,0. Batas 59,6 belum terlihat (antara 58 dan 60 ada transisi tanpa potongan keras). Lihat S2 |
| Cadangan 5 | "Klip 88,0 dtk … Blorg the Drunk, Succeeded VS Killed (frame 88 terverifikasi)" dan "f_044 (88 dtk)" | study.json: **f_044 = 86,0 dtk**. f_044 berisi "Blorg the Drunk / Succeeded" VS "Killed" (lawan dicoret merah). **f_045 (88,0)** berisi "Blorg the Drunk / Power Increased! / Elite Warchief / Power 16" | **tidak**, timestamp salah. Lihat W2 |
| Cadangan 5 lain | 12,0 dtk kartu identitas Skoth | f_007 (12,0): "Skoth Ugly Face, ELITE WARCHIEF, Power 17", IDENTITY PAGE 1 | ya |
| Catatan | f_011–f_012 (20–22 dtk), Azdûsh the Coward | f_012 (22,0) jelas "Azdûsh the Coward, Elite Captain, Power 7". f_011 (20,0) nama kabur, kartunya sama | ya |

### B3. Dialog klip gak dipakai sebagai bukti klaim paten
- Adegan 1: sumber ditulis "F3, F8 (klaim dari Game Developer, bukan dari dialog klip)". Ya.
- Adegan 4: balon menempel ke kartu Grukh/Mozg, gak pernah ke orc di klip. Panel klip hilang sebelum balon 2 diketik. Label "Terjemahan bebas contoh di paten …, bukan dialog game". Ya.
- Adegan 5: "Klip cuma bukti visual musuh yang membunuh pemain di game, gak dipakai sebagai bukti naik pangkat". Ya.
- Batas klaim .md: "Klip GameSpot = bukti gerak nyata, bukan sumber fakta. Gak ada klaim yang bergantung ke isi dialog klip." Ya.
- **Lolos**, dengan dua catatan untuk Desainer:
  - Adegan 1: subtitle klip "I killed you already!" kebaca bareng hook. Ini rekaman game asli, jadi gak menyesatkan. Tapi di adegan 4 label bilang "bukan dialog game". Jangan sampai Desainer menyorot atau menerjemahkan subtitle klip itu jadi teks late30.
  - Adegan 5: jangan animasikan atau sorot angka "Power 17" di klip seolah itu angka yang naik. Kenaikan pangkat cukup di kartu Grukh.
  - Kalau cadangan 88 dtk ("Power Increased!") nanti dipakai: Blorg naik power karena membunuh orc lain (lawannya dicoret di f_044), bukan karena membunuh pemain. Jadi klip itu gak boleh ditaruh di bawah judul "MUSUH YANG BERHASIL MEMBUNUHMU BISA NAIK PANGKAT" tanpa label.

### B4. Nama "Blorg the Drunk"
- Frame f_044 dan f_045: tertulis **"Blorg the Drunk"**. Naskah v2 menulis "Blorg the Drunk" di tabel aset dan daftar frame. Kata "Blog" cuma muncul di catatan "bukan 'Blog'". **Benar.** Nama ini gak ada di teks publik.

## C. Sumber
Fakta dan sumbernya sama dengan putaran 1 (semua sudah kubuka sendiri, lihat putaran 1 bagian A). Gak ada klaim fakta baru di v2 selain:
- "Paten ini terbit Februari 2021" di caption: Google Patents, tanggal B2 2021-02-23, sudah kucek di putaran 1. Ya.
- "Klip gameplay dari trailer E3 2014 Nemesis System, kanal GameSpot (YouTube)": oEmbed 08/12/2026, lihat B1. Ya.
Daftar "jangan dipakai" di riset tetap gak dilanggar.

## D. Bahasa

### D1. Alat
Perintah: `python3 alat/cek-bahasa.py --json hasil/satpam-T-62-20261215-teks-publik-putaran2.txt`
Hasil: **exit 1, 1 temuan**
```
aturan 1, "6 kalimat ≤3 kata":
Pertemuan terakhir: membunuhmu / Klip: GameSpot (YouTube) / Klip: GameSpot (YouTube) / Klip: GameSpot (YouTube) / Saran late30_studio
```
Penyebabnya baris kredit klip baru, satu baris berdiri sendiri di adegan 1, 4, dan 5. Di putaran 1 cuma ada 2 baris pendek, masih di bawah ambang 3, jadi temuannya 0. Di `-final.json` mode `--naskah`, baris yang sama dengan `sumber` slide dikecualikan. Kalau kredit klip digabung ke label sumber (W1), baris pendek tinggal 2 ("Pertemuan terakhir: membunuhmu", "Saran late30_studio") dan alat seharusnya lolos. Ini harus dibuktikan dengan menjalankan alat lagi.

### D2. Hitungan kata VO
6 + 13 + 15 + 15 + 7 + 22 + 15 + 10 = **103 kata** (kuhitung sendiri, cocok dengan Penulis). Perkiraan ±42–43 dtk, masih di bawah 45 dtk. Ukur dari audio jadi.

### D3. Tes baca keras VO (kubayangkan dibacakan ke teman awam)
1. "Musuh yang membunuhmu bisa ingat kamu." Wajar, langsung bikin penasaran.
2. "Ini namanya Nemesis System. Kata pembuatnya, kalah dari musuh jadi alasan balas dendam." Wajar.
3. "Di paten Warner Bros, tiap musuh bisa punya nama, gelar, kekuatan, kelemahan, sampai rasa takut." Wajar. Cek "Bros" di audio, lihat C2.
4. "Dialognya berubah sesuai pertemuan sebelumnya. Di contoh paten, musuh itu bilang: bukannya kamu udah kubunuh?" **Sedikit janggal.** "Musuh itu" gak punya rujukan, karena sebelumnya yang disebut cuma "tiap musuh". Pendengar bisa bertanya "musuh yang mana?" Lihat S1.
5. "Musuh yang berhasil membunuhmu bisa naik pangkat." Wajar.
6. "Versi kamu cukup satu daftar musuh, tiga sifat, dan satu slot ingatan. Abis bertarung, isi slot itu, lalu pilih sapaan sesuai isinya." Wajar, gak telegram lagi.
7. "Syaratnya, pemain harus bisa kalah. Kata desainernya, kalau pemain menang gampang terus, dendamnya gak muncul." Wajar.
8. Penutup standar persis. Wajar.

### D4. Register
Konsisten pakai "kamu/-mu", "gak", "tau", "udah", "abis". Gak ada "tidak/nggak/tahu/lu/Anda/saja/aja" di teks publik. Campuran English (Follow, repost, design director) masih sesuai brief late30. Catatan: `brand/pasangan-bahasa.md` (bank pasangan milik brand) gak ada di repo. Yang kubaca cuma `kitab-bahasa/ATURAN.md` dan `kitab-bahasa/pasangan.md`.

## E. Hook, payoff, penutup (ulang singkat)
| Cek | Jawaban | Bukti |
|---|---|---|
| Hook VO ≤8 kata, langsung ke inti | ya | 6 kata |
| Janji cover dibayar | ya | adegan 4 (dialog berubah sesuai ingatan) + adegan 5 (naik pangkat) |
| Bukti gerak nyata (standar poin 2) | ya di rencana | klip GameSpot di adegan 1, 4, 5. Cek lagi di render |
| Penutup persis standar poin 7 | ya | "Follow atau repost postingan ini biar yang lain tau juga!" |
| Satu label sumber per slide fakta | **tidak** | adegan 1, 4, 5 (W1) |

## Perbaikan (Penulis yang merevisi, Satpam gak menulis ulang)

**Wajib:**

W1. **Gabung kredit klip ke label sumber, jadi satu baris per slide** (aturan label satu baris + temuan alat aturan 1). Ubah di `layar` JSON dan tabel .md:
- Adegan 1. Sebelum: "Klip: GameSpot (YouTube)" + "Game Developer, 4 Feb 2015 dan 9 Apr 2015". Sesudah satu baris: "Klip: GameSpot (YouTube). Sumber: Game Developer, 4 Feb dan 9 Apr 2015"
- Adegan 4. Sebelum: "Klip: GameSpot (YouTube)" + "Terjemahan bebas contoh di paten US 10,926,179 B2, bukan dialog game". Sesudah: "Terjemahan bebas contoh di paten US 10,926,179 B2, bukan dialog game. Klip: GameSpot (YouTube)"
- Adegan 5. Sebelum: "Klip: GameSpot (YouTube)" + "Menurut paten US 10,926,179 B2, belum tentu persis begitu di game". Sesudah: "Menurut paten US 10,926,179 B2, belum tentu persis begitu di game. Klip: GameSpot (YouTube)"
- Desainer boleh menaruh baris ini di bawah panel klip, asal tetap satu baris yang terbaca di HP.
- `klip[].kredit` di JSON boleh tetap (itu metadata produksi, bukan teks layar).

W2. **Timestamp cadangan adegan 5 salah.**
- Tabel aset baris adegan 5. Sebelum: "Klip 88,0 dtk: kartu "Blorg the Drunk, Succeeded" VS lawan "Killed" (frame 88 terverifikasi)". Sesudah: "Klip 86,0 dtk: kartu "Blorg the Drunk, Succeeded" VS lawan "Killed" (frame f_044 = 86 dtk terverifikasi). Di 88 dtk (f_045) kartunya sudah "Power Increased!", tapi itu karena Blorg membunuh orc lain, bukan pemain"
- Daftar frame. Sebelum: "f_044 (88 dtk)". Sesudah: "f_044 (86 dtk)".

**Disarankan:**

S1. Adegan 4 VO + caption berwaktu, supaya jelas siapa yang bicara (sesuai contoh paten: NPC yang pernah membunuh pemain):
- Sebelum: "Di contoh paten, musuh itu bilang: bukannya kamu udah kubunuh?"
- Sesudah: "Di contoh paten, musuh yang membunuhmu bilang: bukannya kamu udah kubunuh?" (+1 kata, total 104)

S2. Adegan 5 `klip.mulai`: pakai 60,0 (frame terverifikasi) sampai 61,0. Kalau mau mulai 59,6, Sari cek dulu di video lokal bahwa 59,6 sudah kartu "Killed You", bukan transisi dari dialog.

**Catatan, bukan syarat:**
- C1. Render nanti dicek ulang: panel klip benar-benar tampil (poin 2), subtitle klip gak disorot jadi teks late30, angka "Power 17" gak dianimasikan.
- C2. Cek pengucapan "Warner Bros" di audio TTS (catatan putaran 1 masih berlaku).
- C3. Adegan 4 punya 6–7 baris layar dalam ±5,8 dtk. Setelah W1 jadi 6. Desainer pastikan balon dan label gak bertumpuk.

## Langkah berikutnya
Penulis merevisi W1–W2 (dan S1–S2 kalau setuju) ke v3, lalu menyiapkan `hasil/naskah-T-62-20261215-final.json` dengan skema `brand`/`caption`/`slide` (contoh: `hasil/naskah-T-60-20261213-v3-final.json`). Taruh label gabungan W1 sebagai `sumber` tiap slide, dan masukkan juga label itu ke `teks`. Satpam putaran 3 lalu menjalankan `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-62-20261215-final.json`, mengulang tes baca keras, dan mencatat SHA256 final.
