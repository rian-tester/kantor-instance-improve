# Satpam T-62 (late30, reels Nemesis System), putaran 3 (terakhir)

Tanggal cek: 08/12/2026. Pemeriksa: Satpam.

**Verdict: LOLOS DENGAN CATATAN.** Semua perbaikan wajib (W1, W2) dan saran (S1, S2) dari putaran 2 sudah masuk. Gak ada masalah baru. `cek-bahasa` mode `--naskah`: `[]`, nol temuan. Catatan yang tersisa bukan soal naskah, tapi soal produksi: JSON render v3 belum ada, dan durasi serta pengucapan harus dicek dari audio jadi.

## Naskah beku
| Berkas | SHA256 |
|---|---|
| hasil/naskah-T-62-20261215-v3-final.json | 5a3f9081bee6b1dbe3349dd9dd88e89b2a49b9fa7a5e03c1560b884540b27c6c |
| hasil/naskah-T-62-20261215-v3.md | 0401c3e4cb171cf24e7df9ba952d8318d9f1fa9eb9f3b10b6f9c6c85bf6c2bce |

Kalau isi salah satu berkas ini berubah (termasuk perubahan kalimat dari Desainer), Satpam wajib cek ulang sebelum render atau penilaian.

## A. Tambalan dari putaran 2: masuk atau belum?
| No | Masuk? | Bukti v3 | Masalah baru? |
|---|---|---|---|
| W1 Kredit klip digabung jadi satu baris label | ya | JSON slide 1 `sumber`: "Klip: GameSpot (YouTube). Sumber: Game Developer, 4 Feb dan 9 Apr 2015". Slide 4: "Terjemahan bebas contoh di paten US 10,926,179 B2, bukan dialog game. Klip: GameSpot (YouTube)". Slide 5: "Menurut paten US 10,926,179 B2, belum tentu persis begitu di game. Klip: GameSpot (YouTube)". Baris "Klip: GameSpot (YouTube)" yang berdiri sendiri sudah gak ada di `teks` mana pun | tidak |
| W2 Cadangan adegan 5 = 86,0 dtk | ya | Tabel aset: "Klip 86,0 dtk: kartu "Blorg the Drunk, Succeeded" VS lawan "Killed" (frame f_044 = 86 dtk terverifikasi)". Daftar frame: "f_044 (86 dtk)". study.json baris 232–233: `"t": 86.0, "file": "f_044.jpg"`. Grep "88,0" dan "f_044 (88" di v3: 0 kemunculan | tidak |
| W2 Catatan f_045 | ya | "Di 88 dtk (f_045) kartunya sudah "Power Increased!", tapi itu karena Blorg membunuh orc lain, bukan pemain. Jadi f_045 jangan dipakai sebagai bukti, dan klip 86-88 dtk gak boleh ditaruh di bawah judul ... tanpa label." Daftar frame juga menandai f_045 "jangan dipakai sebagai bukti". study.json: f_045 = 88,0 | tidak |
| S1 VO adegan 4 | ya | VO slide 4: "Dialognya berubah sesuai pertemuan sebelumnya. Di contoh paten, musuh yang membunuhmu bilang: bukannya kamu udah kubunuh?" | tidak, lihat C |
| S2 Klip adegan 5 mulai 60,0 | ya | Tabel adegan 5: "klip 60,0-61,0 dtk". study.json: f_031 = 60,0. Batas 59,6 cuma disebut sebagai opsi yang perlu dicek Sari dulu | tidak |
| Catatan Desainer (subtitle klip, Power 17, label di bawah panel, adegan 4 bertumpuk) | ya | Bagian "Catatan untuk Desainer" v3 | tidak |

## B. Cek khusus
| Cek | Jawaban | Bukti |
|---|---|---|
| Kredit GameSpot di semua tempat | ya | JSON: `sumber` slide 1, 4, 5, 8 + caption ("Klip gameplay dari trailer E3 2014 Nemesis System, kanal GameSpot (YouTube)."). .md: tabel adegan, tabel aset, Kredit. Grep "IGN" di v3.md dan v3-final.json: 0 kemunculan. Kanal dan judul trailer sudah kucek lewat oEmbed YouTube di putaran 2 |
| Gak ada baris pendek baru | ya | Baris ≤3 kata di teks layar tinggal "Pertemuan terakhir: membunuhmu" (slide 1), "Saran late30_studio" (slide 6, sekaligus `sumber`), dan "late30_studio" (lockup slide 8). Ini sama dengan putaran 1. Alat: 0 temuan |
| Label sumber satu baris per slide | ya | Tiap slide punya tepat satu string `sumber` dan string itu ada di `teks`. Slide 1–8 dicek satu per satu |
| Tipe dan jangkar tiap slide | ya | Tiap adegan punya visual dan gerak sendiri (node, daftar musuh, balon di kartu Grukh/Mozg, editor kode, kartu syarat, lockup). Gak ada slide yang cuma paragraf |
| Register | ya | Grep "tidak/saja/aja/nggak/tahu/lu/anda/gw" di v3-final.json: 0. Pakai "kamu/-mu", "gak", "tau", "udah", "abis" secara konsisten |

## C. Klaim vs riset dan sumber asli
Cuma VO adegan 4 yang berubah (S1). Kucocokkan ke riset dan ke paten langsung:
- Riset baris 37–41, F5: "NPC yang dulu membunuh pemain: "Thought I killed you once already! Better make sure this time!""
- WebFetch Google Patents US10926179B2 (08/12/2026): "An NPC that had previously killed the player avatar may say: "Thought I killed you once already! Better make sure this time!"" dan "An NPC that had fled from the player avatar may say: "My retreat was just strategy before! This time I'll end you!"". **Ya**, "musuh yang membunuhmu bilang" sesuai dengan konteks paten. Label "terjemahan bebas contoh di paten" tetap ada.
- F4 (naik pangkat), dibaca ulang dari halaman yang sama: "a soldier may be promoted for accomplishing some great feat, such as killing the player avatar." **Ya**, cocok dengan adegan 5 dan label "belum tentu persis begitu di game".
- Klaim lain gak berubah dari v2 (sudah kubuka sendiri di putaran 1 bagian A dan putaran 2 bagian C). Daftar "jangan dipakai" di riset (Revenge Loop, rage quit, senjata dipatahkan) gak muncul di v3.

## D. Bahasa
### D1. Alat
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-62-20261215-v3-final.json` → `[]` (nol temuan, kujalankan sendiri 08/12/2026).
- `python3 alat/cek-naskah.py hasil/naskah-T-62-20261215-v3-final.json` → exit 2, "Pakai: python3 alat/cek-naskah.py <final.json> <index.html> [qc.json]". Alat ini butuh hasil render, jadi **belum berlaku**. Jalankan setelah render.

### D2. Hitungan kata VO (kuhitung sendiri)
6 + 13 + 15 + 16 + 7 + 22 + 15 + 10 = **104 kata**. Sama dengan hitungan Penulis. Perkiraan ±42–43 dtk, di bawah batas 45 dtk. Pastikan dari audio jadi.

### D3. Tes baca keras VO
1. "Musuh yang membunuhmu bisa ingat kamu." Wajar.
2. "Ini namanya Nemesis System. Kata pembuatnya, kalah dari musuh jadi alasan balas dendam." Wajar.
3. "Di paten Warner Bros, tiap musuh bisa punya nama, gelar, kekuatan, kelemahan, sampai rasa takut." Wajar, tapi "Bros" perlu dicek di audio (C2).
4. "Dialognya berubah sesuai pertemuan sebelumnya. Di contoh paten, musuh yang membunuhmu bilang: bukannya kamu udah kubunuh?" Sekarang jelas siapa yang bicara. "Membunuhmu" lalu "kubunuh" berulang, tapi enak dibaca dan malah jadi penekanan. Wajar.
5. "Musuh yang berhasil membunuhmu bisa naik pangkat." Wajar.
6. "Versi kamu cukup satu daftar musuh, tiga sifat, dan satu slot ingatan. Abis bertarung, isi slot itu, lalu pilih sapaan sesuai isinya." Wajar.
7. "Syaratnya, pemain harus bisa kalah. Kata desainernya, kalau pemain menang gampang terus, dendamnya gak muncul." Wajar.
8. "Follow atau repost postingan ini biar yang lain tau juga!" Persis ajakan standar.

Gak ada kalimat yang kedengaran kayak terjemahan atau laporan.

## E. Hook, payoff, penutup
| Cek | Jawaban | Bukti |
|---|---|---|
| Hook ≤8 kata, langsung ke inti | ya | 6 kata, "Musuh yang membunuhmu bisa ingat kamu." |
| Janji cover dibayar | ya | adegan 4 (dialog berubah, "bukannya kamu udah kubunuh?") + adegan 5 (naik pangkat) |
| Penutup persis standar | ya | slide 8 |
| Satu label sumber per slide fakta | ya | lihat B |

## Catatan (bukan syarat naskah, tapi wajib sebelum tayang)
- C1. **JSON render v3 belum ada.** `hasil/naskah-T-62-20261215-v2.json` masih berisi VO adegan 4, layar adegan 1/4/5, dan klip adegan 5 versi lama. Render gak boleh pakai v2. JSON render baru harus sama persis dengan v3-final.json (VO, `teks`, `sumber`) dan klip adegan 5 60,0–61,0. Kalau isinya berbeda, Satpam harus cek ulang.
- C2. Cek pengucapan "Warner Bros" di audio TTS. Kalau kedengarannya "bros", teks TTS pakai "Warner Brothers", tapi layar tetap.
- C3. Ukur durasi dari audio jadi (≤45 dtk).
- C4. Setelah render, jalankan `python3 alat/cek-naskah.py hasil/naskah-T-62-20261215-v3-final.json <index.html> [qc.json]`. Cek juga panel klip benar-benar tampil di adegan 1/4/5, subtitle klip gak disorot, dan "Power 17" gak dianimasikan.
- C5. Putaran 2 menyebut nama `hasil/naskah-T-62-20261215-final.json`. Penulis pakai `-v3-final.json`. Yang beku adalah berkas `-v3-final.json` dengan SHA di atas, dan gak dibuat salinan lain.
