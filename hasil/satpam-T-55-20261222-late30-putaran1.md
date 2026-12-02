# Satpam T-55, 22/12/2026 (hari 21), late30_studio, putaran 1

Diperiksa Satpam, 01/12/2026. Aturan: hasil/brief-T-54-satpam.md + hasil/brief-T-54-penulis.md, diganti hasil/brief-T-55-penggantian.md (yang menang).

## Putusan: BELUM LOLOS

Sumber ketiga URL terbukti mendukung klaim. Ada 5 perbaikan wajib, semuanya kecil: G1 "bos" ambigu dan caption mengulang 19/12, G2 kerangka definisi dan label sumber, G3 penutup mengulang 7/12 dan caption salah definisi, G4 "studio lain" dan "lead game designer". Kalimat pengganti di bawah sudah diuji cek-bahasa: 0 temuan.

## Berkas
| Hal | Nilai |
|---|---|
| Naskah diperiksa | hasil/naskah-T-55-20261222-late30-final.json |
| SHA256 | f8be469506e47ded4f2325a6a29f617456556bdde1e4544263c1d5ac1fd5d7c3 |
| Salinan putaran 1 | hasil/naskah-T-55-20261222-late30-final-putaran1.json (SHA256 sama, dicek) |
| Lembar sumber | hasil/sumber-T-55-20261222-late30.md |
| cek-bahasa | `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261222-late30-final.json` → `[]`, exit 0, 0 temuan |
| cek-naskah | belum bisa (index.html belum ada); struktur dicek manual di bawah |
| Uji pengganti | versi naskah dengan semua kalimat pengganti di bawah → cek-bahasa `[]` (putaran pertama uji kena 1 temuan aturan 7 "yang mana" di caption 1; sudah diganti) |

## Tabel cek
| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | teks[0] wordmark, judul, isi, penutup, label terakhir | Ya | G1–G4 teks[0] "late30_studio"; label G2 dan G4 elemen terakhir |
| 2b | field `sumber` sama persis dengan label / kosong | Ya | G2 "Sumber: Wikipedia, Procedural generation" = elemen 5; G4 "Sumber: Wikipedia, Thomas Was Alone" = elemen 4; G1, G3 kosong dan tanpa label |
| 2c | caption 4 baris urut, maks 3 kalimat, 3–5 hashtag, akhir pertanyaan | Ya | 3 `\n`; kalimat 3/3/3/2; hashtag 5/5/4/5 |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 7 kata, G2 6, G3 7, G4 5; semuanya pertanyaan/kutipan mitos |
| 3b | Panjang isi + penutup sekitar 20–30 kata | Sebagian | G1 31, G2 33 (kelebihan), G3 30, G4 29 |
| 3c | Penutup spesifik | Ya, tapi G3 mengulang 7/12 | lihat W3 |
| 4 | Sumber dibuka ulang dan mendukung | Ya | lihat bagian Sumber |
| 4b | Label mencakup halaman yang mendukung klaim utama slide | Tidak (G2) | lihat W2 |
| 5 | Gambar tanpa sumber bebas angka/klaim pasti | Ya | G1 dan G3 cuma saran/pertanyaan, tanpa angka |
| 6 | Tanpa harga/promo/terbaik/bajakan | Ya | tidak ada |
| 6b | Register kamu/gak/udah, tanpa campur | Ya | "gak" G2, G3 caption; tidak ada tidak/saja/sudah/Anda/lu. "sempat" (G4) wajar di lisan |
| 7 | Tes baca keras | Tidak | kalimat janggal di W1, W3, W4 |
| 8 | Pertanyaan = satu kalimat tanya utuh | Ya | G1 elemen 3 satu kalimat tanya |
| 9 | Tidak mengulang sudut/kerangka hari lain | Tidak | caption G1 = 19/12, G2 = kerangka "Itu X:" 17/12 dan "namanya X" 21/12, penutup G3 ≈ 7/12 |
| 10 | Istilah asing dijelaskan | Sebagian | playtest dan dungeon dijelaskan; "bos" ambigu (G1), "lead game designer" (caption 4) |
| 11 | Kutip melengkung, tanpa tanda pisah panjang | Ya | G4 “ ”; tidak ada — |

## Sumber (dibuka ulang Satpam dengan WebFetch, 01/12/2026)
| Kode | URL | Hasil | Kutipan yang ketemu |
|---|---|---|---|
| S1 | https://en.wikipedia.org/wiki/Procedural_generation | Terbuka, cocok | "In computing, procedural generation is a method of creating data algorithmically as opposed to manually," / "typically through a combination of human-generated content and algorithms coupled with computer-generated randomness" / "Such early games include Beneath Apple Manor (1978) and the genre's namesake, Rogue (1980)." / "heavily utilized procedural generation to randomly produce dungeons" |
| S2 | https://en.wikipedia.org/wiki/Rogue_(video_game) | Terbuka, cocok | "the dungeon levels, monster encounters, and treasures are procedurally generated for each playthrough" / "the dungeon layout and the placement of objects within are randomly generated" / "no game is the same as any previous one" / "was originally developed around 1980" |
| S3 | https://en.wikipedia.org/wiki/Thomas_Was_Alone | Terbuka, cocok | "he became lead game designer at Bossa Studios in London" / "development of Thomas Was Alone was done on Bithell's off-hours with Bossa's blessing" / "Bithell started to work on a more complete version of Thomas Was Alone in early 2011" / "The initial concept of the game was created during a personal 24-hour game jam" / "while Bithell was working at Blitz Games in October 2010" |

Catatan sumber:
- Kutipan Penulis cocok dengan yang Satpam ambil sendiri. "aturan dan angka acak" = penyederhanaan wajar dari "algorithmically" + "computer-generated randomness".
- "tiap kali main" cuma ada tegas di S2 ("for each playthrough"). S1 cuma bilang dungeon diacak dan Rogue (1980). Karena itu label G2 harus menyebut Rogue (W2).
- "Rogue (1980)": S1 menulis 1980, S2 "around 1980". Aman.
- G4: "desainer game di studio lain" benar secara fakta (Bossa Studios), tapi kabur (W4). Konsep awal dari game jam di Blitz Games tidak dipakai di slide, sudah benar (game jam terpakai 12/12).

## Cek kemiripan (tabel 2–16/12, naskah late30 17–21/12 dan 23/12, tema 24–31/12)
- Pola "X, kok Y?": tidak ada di 22/12. Aman.
- Penutup "sebut judul": tidak ada. "Mulai kecil": tidak ada. Aman.
- Mitos "Harus X buat bikin game": G4 masih sekeluarga "syarat bikin game" (10/12 PC mahal, 12/12 gak bisa gambar, 18/12 cerita rumit, 20/12 lulusan IT). Judul diganti Penulis dari tema "Gak ada waktu, gak bisa bikin game" jadi "Kerja seharian, mana sempat bikin game". Gantinya justru benar: bentuk tema sama persis dengan 12/12 "Gak bisa gambar, gak bisa bikin game". Sudutnya baru (waktu, ada contoh orang nyata). Diterima, tapi Desainer wajib bikin komposisi mitos yang beda dari 18/12 dan 20/12.
- Bentuk definisi: 17/12 "Itu sprite sheet: …", 21/12 "Biasanya iya, namanya skybox: …", 22/12 "Yang nyusun itu procedural generation: …". Ini kerangka yang sama untuk ketiga kalinya (judul fenomena → "itu/namanya X:" + definisi). Masuk W2.
- 18/12 G1 Perlin noise ("terrain … secara otomatis"): satu keluarga dengan procedural generation. Sudut 22/12 beda (denah diacak tiap main, bukan bentuk tanah), jadi diterima. Desainer jangan pakai bukit atau gelombang. Pakai denah dungeon grid yang berubah.
- Playtest teman: 7/12 checklist "Ada momen dia berhenti dan bingung?" + "Kamu cukup diam dan catat."; 10/12 "Masukan temanmu cuma “seru kok”?". G3 22/12 "jangan bantu dia" + "Detik ke berapa dia pertama kali berhenti?" hampir sama dengan 7/12. "jangan bantu" memang bagian tema dari Sari, jadi boleh tetap. Penutupnya harus pindah ke hal baru, yaitu rekaman (W3).
- Caption G1 "Pilihan itu juga bisa jadi bahan mikir buat game yang lagi kamu bikin." = 19/12 caption 4 "… itu bisa jadi bahan mikir buat game yang lagi kamu bikin." (W1).
- Hari berikutnya (23/12 G1) juga soal teman dan "bos" ("Teman buka game, langsung muncul di depan bos?"). Itu urusan lembar 23/12. Dicatat saja.
- Tema mendatang: 24/12 TIPS "Catat bug yang kamu temukan saat main sendiri" dekat dengan G3 (catat/rekam). 31/12 MITOS "Mulai bikin game nunggu tahun baru" sekeluarga waktu dengan G4. Penulis tanggal itu jangan pakai sudut rekam layar atau Bithell/di luar jam kerja.

## Tes baca keras (kalimat yang bikin orang nanya "maksudnya?")
1. G1 elemen 2: "ada juga yang malah ngulang satu bos sampai tumbang." Judulnya "Lagi capek", jadi "bos" bisa kebaca atasan di kantor. Lucu, tapi ambigu.
2. G2 elemen 2: "Yang nyusun itu procedural generation: …" Cara kerja dibikin seperti orang, dan ini kerangka definisi ketiga.
3. G3 penutup: "Detik ke berapa dia pertama kali berhenti?" "Berhenti" bisa dibaca berhenti main. Kalimat ini juga ulangan 7/12.
4. Caption 3: "Catatan pas playtest, alias teman main buat nguji game kamu, …" Playtest didefinisikan sebagai "teman", padahal playtest itu kegiatannya.
5. G4 elemen 2: "waktu dia masih jadi desainer game di studio lain." Studio lain dari apa? Pembaca gak punya pembanding.
6. Caption 4: "Waktu jadi lead game designer di Bossa Studios" Jabatan dalam bahasa Inggris dan tidak dijelaskan.

## Perbaikan WAJIB (kalimat pengganti siap pakai, sudah lolos cek-bahasa)

W1. G1 "bos" ambigu (aturan 4 + tes baca keras) dan caption 1 mengulang 19/12 (cek 9).
- Slide G1 elemen 2, ganti
  "Ada yang pengin nyiram kebun virtual pelan-pelan, ada juga yang malah ngulang satu bos sampai tumbang."
  jadi
  "Ada yang pengin nyiram kebun virtual pelan-pelan, ada juga yang malah ngulang lawan bos game yang sama sampai tumbang."
- Caption 1, ganti seluruh teks sebelum hashtag jadi
  "Ada hari yang cocoknya buat game santai, ada juga hari yang bikin kamu pengin ngelawan bos game yang susah sampai menang. Game kamu nanti mau nemenin pemain yang lagi capek atau yang lagi pengin ditantang?"
  (kalimat "Pilihan itu juga bisa jadi bahan mikir buat game yang lagi kamu bikin." dihapus)

W2. G2 kerangka "Itu X:" untuk ketiga kalinya (cek 9), isi + penutup 33 kata, dan label belum menyebut halaman yang mendukung "tiap kali main" (cek 4b).
- Ganti elemen 2 dan 3 G2 jadi dua elemen ini (contoh dulu, nama belakangan):
  "Di Rogue (1980), denah level-nya diacak ulang tiap kali main."
  "Caranya pakai procedural generation: isi game dibikin otomatis dari aturan dan angka acak."
  (judul dan penutup tetap; isi + penutup jadi 31 kata)
- Label dan field `sumber` (harus sama persis):
  "Sumber: Wikipedia, Procedural generation, Rogue" (47 karakter). Kalau Desainer bilang gak muat satu baris 28 px, pakai usulan Penulis: "Sumber: Wikipedia, Rogue & Procedural gen." (41 karakter).
- Caption 2 tidak perlu diubah.

W3. G3 penutup hampir sama dengan 7/12 dan "berhenti" ambigu. Caption 3 salah mendefinisikan playtest.
- Penutup slide G3, ganti
  "Detik ke berapa dia pertama kali berhenti?"
  jadi
  "Pas rekamannya diputar ulang, ada momen yang tadi gak kamu sadari?"
- Caption 3, ganti seluruh teks sebelum hashtag jadi
  "Pas playtest, alias minta teman main buat nguji game kamu, catatan bisa ketinggalan detail kecil. Rekaman layar bisa diputar ulang, jadi momen dia muter-muter atau ragu bisa kamu lihat lagi. Pas rekamannya diputar ulang, ada momen yang tadi gak kamu sadari?"

W4. G4 "studio lain" kabur dan "lead game designer" di caption gak dijelaskan (aturan 4 + tes baca keras).
- Slide G4 elemen 2, ganti
  "Mike Bithell ngerjain game Thomas Was Alone di luar jam kerja, waktu dia masih jadi desainer game di studio lain."
  jadi
  "Mike Bithell ngerjain game Thomas Was Alone di luar jam kerja, waktu dia masih kerja jadi desainer game di Bossa Studios."
- Caption 4, ganti kalimat pertama
  "Waktu jadi lead game designer di Bossa Studios, Mike Bithell ngerjain Thomas Was Alone di luar jam kerja, dan kantornya ngizinin."
  jadi
  "Waktu masih jadi desainer game utama di Bossa Studios, Mike Bithell ngerjain Thomas Was Alone di luar jam kerja, dan kantornya ngizinin."

W5. Setelah revisi, jalankan ulang `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261222-late30-final.json` dan cek-naskah setelah index.html ada. Satpam memeriksa SHA256 versi baru di putaran 2.

## Catatan (tidak wajib)
- Tag tokoh: aturan owner 28/11 (memori kantor) menyebut tokoh terkenal ditag akun resminya. Di SOP aturan ini tertulis untuk autoaja. Instagram @mikebithell gak bisa diverifikasi (WebFetch kena halaman login). Jangan tag dulu. Kalau mau tag, Sari riset akun resminya dan tanya owner. Jangan ngarang handle.
- Mitos G4 hanya punya satu contoh orang, dan kerja utamanya memang di industri game serta diizinkan kantornya. Slide tidak mengklaim semua orang pasti sempat, jadi jujur. Jangan ditambah "siapa aja bisa".
- Desainer: G1 dan G3 tanpa sumber, jadi jangan dikasih label. Ilustrasi G2 jangan bukit/gelombang (18/12). Mitos G4 komposisinya harus beda dari mitos 18/12 dan 20/12.
