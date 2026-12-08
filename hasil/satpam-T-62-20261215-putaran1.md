# Satpam T-62 (late30, reels Nemesis System), putaran 1

Tanggal cek: 08/12/2026. Pemeriksa: Satpam.

**Verdict: BELUM LOLOS.** Perbaikannya kecil dan bisa ditambal, tidak perlu tulis ulang. Dari 12 kalimat VO, 3 kena (di bawah setengah). Semua fakta cocok dengan sumber aslinya (sudah kubuka sendiri, lihat bagian A). Yang belum beres: 3 kalimat VO (hook terlalu pasti, "lho" yang rancu saat dibacakan, daftar kata benda di adegan 6), logika visual adegan 5, adegan 7 kemasukan fakta baru, dan syarat standar reels poin 2 (bukti bergerak nyata) yang belum terpenuhi. Balik ke Penulis, lalu ke Satpam putaran 2 sebelum VO dibuat.

## Berkas yang dicek
| Berkas | SHA256 |
|---|---|
| hasil/naskah-T-62-20261215-draf.json | 4303d800b30a6a27fabd7c44e3be5195405b1194438c98d42f4d3ad2f4cd6c2d |
| hasil/naskah-T-62-20261215-draf.md | dea78ba2f6a2b67e69d22e515ff9673c676ac7d2b52eb3b28ff24b6daa5f1c3e |
| hasil/satpam-T-62-20261215-teks-publik.txt (salinan VO + layar + captionPosting untuk cek-bahasa) | 55452a47822da99ac42ecbeb97eaa0f0265b06b8ebb0110911fd9039d78e42b0 |

Isi teks JSON dan .md cocok satu sama lain (VO, layar, captionPosting sama persis).

## A. Cek sumber (aku buka sendiri pakai WebFetch, 08/12/2026)
| Klaim (adegan) | Sumber dibuka | Kutipan yang kutemukan | Hasil |
|---|---|---|---|
| Nama + gelar tiap musuh (3) | patents.google.com/patent/US10926179B2/en | "Each nemesis may be assigned their own unique name and title" | ya, cocok |
| Sifat kuat/lemah, takut bikin kabur (3) | paten yang sama | "Each trait defines one or more specific strengths or weaknesses that the nemesis has." / "Non-player character traits may include fear weaknesses that may be used by the game engine to cause the nemesis flee" | ya. Catatan: di paten, rasa takut adalah salah satu jenis kelemahan, bukan butir terpisah. Layar sudah benar ("Kelemahan bisa berupa rasa takut"), VO masih bisa diterima |
| Dialog berubah + 2 contoh (4) | paten yang sama | "NPC dialogue can be triggered by previous encounters with the player avatar." / "Thought I killed you once already! Better make sure this time!" (NPC yang pernah membunuh pemain) / "My retreat was just strategy before! This time I'll end you!" (NPC yang pernah kabur) | ya, cocok |
| Naik pangkat karena membunuh pemain (5) | paten yang sama | "a soldier may be promoted for accomplishing some great feat, such as killing the player avatar, killing a captain" | ya, cocok |
| Balik lagi setelah kalah, ada bekas luka (5) | paten yang sama | "A nemesis may recover from a defeat or even death to challenge the player later in the game" / "rendering a character with added battle scars, upgraded armor, or new accessories." | ya, cocok |
| Paten milik Warner Bros, terbit Feb 2021 (3, 7, 8) | paten yang sama | Pemegang awal dan sekarang: Warner Bros Entertainment Inc. Diberikan/terbit B2: 2021-02-23 | ya, cocok |
| Kata de Plater: kalah jadi alasan balas dendam (2) | gamedeveloper.com, Phill Cameron, 9 Apr 2015 | "a motivation for revenge against an enemy who took you down." De Plater disebut "director of design on Shadow of Mordor" | ya, cocok |
| De Plater = design director Monolith (2) | Postmortem, Game Developer, 20 Jan 2015 | Bio: design director di Monolith Productions. Byline-nya "Game Developer, Staff", bukan de Plater (riset menulisnya sebagai penulis). Postmortem tetap tulisan de Plater menurut bio, jadi aman | ya |
| Game "mengingat" tindakan pemain (1) | gamedeveloper.com, Kris Graft, 4 Feb 2015 | "Shadow of Mordor would "remember" your actions, and point them out to you in the narrative" / "presented player death as an opportunity to avenge oneself." (parafrase penulis artikel) | sebagian. Artikel bilang GAME yang mengingat, bukan "musuh yang membunuhmu bakal ingat". Detail "musuh ingat" datangnya dari paten ("may"). Lihat perbaikan 1 |
| Shadow of Mordor 2014 (1) | Postmortem | "shipped worldwide beginning Sept. 30, 2014" | ya (cukup tahun, sesuai riset) |
| Bob Roberts, design director Shadow of War; menang gampang = dendam gak muncul (7) | gamedeveloper.com, Bryant Francis, 18 Sep 2017 | "It's about revenge and antagonism, and if you're just steamrolling everybody it doesn't emerge." Kalimat ini ucapan Roberts ("Roberts explains"), jabatannya design director Shadow of War | ya, cocok |
| "Syaratnya, pemain harus bisa kalah" (7) | kesimpulan dari kutipan Roberts | bukan kutipan | boleh: kutipan Roberts tampil di slide yang sama, dan kesimpulannya langsung mengikuti dari kutipan itu |
| Caption: "ide sederhana soal penjahat pribadi" | Postmortem | "The Nemesis System started with a fairly simple idea of personal villains." | ya, cocok |

Daftar "jangan dipakai" di riset: **tidak ada yang dilanggar.** Tidak ada Revenge Loop, rage quit, senjata dipatahkan, isi talk Hoge, angka jumlah orc atau sifat, tanggal rilis persis, tanggal kedaluwarsa paten, klaim gugatan atau larangan meniru, maupun kabar Monolith ditutup. F10 cuma dipakai sebagai kutipan desainer sekuel, tidak ditulis sebagai fitur Shadow of Mordor.

## B. Label contoh/paten/ilustrasi
- Adegan 1 "Ilustrasi late30, bukan rekaman game": jujur. Kalau footage masuk, ganti jadi kredit klip.
- Adegan 3 "Nama dan sifat di daftar ini contoh buatan late30, bukan isi game": jujur.
- Adegan 4 "Terjemahan bebas contoh dialog di dokumen paten, bukan kutipan dari game": jujur. **Catatan footage:** kalau potongan orc asli ditaruh di samping balon dialog, jangan disinkronkan seolah orc di klip yang mengucapkan kalimat paten itu.
- Adegan 5 "Menurut dokumen paten, belum tentu persis begitu di game": jujur.
- Adegan 6 "Versi sederhana buatan kita, bukan kode asli game-nya": jujur.
- Caption menjelaskan batas paten ("belum tentu persis sama dengan yang terjadi di game"): bagus.
- Ada masalah redaksi di label sumber: "Paten AS US 10,926,179 B2" (adegan 3, 4, 5) dobel, karena AS = US. Lihat perbaikan 7.

## C. Tabel Kebutuhan aset
Ya, ada, dengan 7 kolom sesuai standar. Tiap baris sudah punya siapa, status, dan cadangan. Catatan:
- Baris footage: URL trailer resmi belum ditemukan, dan status "belum ada". Sesuai standar, produksi tetap jalan pakai cadangan. Tapi **standar reels poin 2 belum terpenuhi** selama video cuma berisi ilustrasi. Satpam belum bisa meloloskan versi render final tanpa minimal satu gerak nyata dari sumber asli. Syarat minimum: rekaman layar halaman Google Patents (baris 2 tabel) atau klip gameplay dari owner.
- Saran tambahan baris: gambar figur dari PDF paten (riset bagian 5, patentimages...US10926179.pdf, belum dibuka), "Sari cari". Ini bukti visual dari sumber asli kalau rekaman layar gagal.
- Baris Google Patents: status hak cipta teks paten "belum dicek". Biarkan sebagai tugas Sari, jangan dianggap aman sebelum dicek.
- Ringkasan aset yang diminta ke owner belum ada di task T-62. Itu tugas Sari (minta di chat, sesuai memori owner).

## D. Hook, payoff, interaktif, penutup
| Cek | Jawaban | Bukti |
|---|---|---|
| Hook 1 kalimat utuh, langsung ke inti, tanpa logo/intro | ya | "Musuh yang membunuhmu bakal ingat kamu." (6 kata) |
| Hook ≤1 dtk | tidak (±1,8 dtk) | Penyimpangan ini sudah diketahui dan sama dengan preseden T-49: judul utuh tampil di frame 0. Diterima |
| Orang asing berhenti scroll? Tau dapet apa? | ya | Rasa penasaran kuat, dan janjinya jelas: musuh yang ingat kamu |
| Janji hook dibayar | ya | Adegan 4 (slot ingatan terisi lalu dialog berubah) dan adegan 5 (pangkat naik) |
| Payoff bergerak NYATA (poin 2) | **tidak (sekarang)** | Semua visual masih ilustrasi Remotion. Lihat C |
| Interaktif / dikerjakan di layar (poin 3) | ya | Adegan 3 daftar terisi satu-satu, adegan 4 balon diketik, adegan 5 angka pangkat 1 ke 2, adegan 6 kode diketik per karakter sementara kartu ikut berubah |
| Versi kamu + syarat jujur (kerangka SOP late30 mekanik) | ya | Adegan 6 dan adegan 7 |
| Penutup persis standar poin 7 | ya | "Follow atau repost postingan ini biar yang lain tau juga!" Tambahan "simpan" dari formula 29/11 diserahkan ke keputusan Sari, bukan syarat lolos |
| Logika visual | **tidak di adegan 5** | Lihat perbaikan 4 |

## E. Bahasa
**Alat:** `python3 alat/cek-bahasa.py --json hasil/satpam-T-62-20261215-teks-publik.txt` menghasilkan `[]` (0 temuan, exit 0). Salinan berisi VO, semua baris layar non-kode, dan captionPosting. Empat baris pseudo-kode adegan 6 dan wordmark tidak ikut dicek. Nol temuan tetap belum cukup untuk lolos. Hasil tes baca keras di bawah. **Alat wajib dijalankan lagi setelah revisi**, dan pada `-final.json` dengan `--naskah`.

**Register:** konsisten. Pakai "kamu/-mu", "gak", "tau", "udah", "abis". Tidak ada "tidak/nggak/tahu/lu/Anda" di teks publik. Campuran English (design director, Follow, repost) masih secukupnya, sesuai brief late30.

**Tes baca keras VO** (kubayangkan dibacakan ke teman awam):
1. "Contoh di paten: lho, bukannya kamu udah kubunuh?" **Janggal.** Kalau diucapkan TTS, titik dua hilang dan yang terdengar "Contoh di paten lho, ...". "Lho" jadi seperti partikel milik narator, bukan ucapan orc, jadi pendengar bingung siapa yang bicara.
2. "Versi kamu: satu daftar musuh, tiga sifat, satu slot ingatan." **Kalimat telegram** (ATURAN 1: daftar kata benda yang dipadatkan jadi kalimat). Diucapkan, ini terdengar seperti judul slide yang dibaca keras.
3. "Abis bertarung, isi slotnya, lalu pilih sapaan dari situ." Masih bisa dipahami, tapi "dari situ" kabur.
4. "Di paten Warner Bros, ..." Cek pengucapan "Bros" di audio TTS jadi. Yang benar dibaca "Brothers" atau "Bros" seperti nama merek, bukan "bros" (perhiasan). Kalau salah, tulis "Warner Brothers" hanya di teks VO untuk TTS. Layar tetap "WARNER BROS".
5. Kalimat lain terdengar wajar: hook, adegan 2, adegan 3, adegan 5, adegan 7, penutup.

## F. Tag, akun, kredit
- Caption tanpa @handle: benar, tidak ada handle karangan. Aturan tag akun resmi tokoh berlaku untuk autoaja. De Plater dan Roberts cukup disebut nama dan jabatan. Kalau Sari mau tag akun game atau penerbit, riset dulu handle resminya, jangan ditebak.
- Kredit sumber tampil di tiap slide fakta dan di caption: ya.
- Kalimat "late30 gak berafiliasi dengan Warner Bros atau Monolith" baru ada di bagian Kredit .md, belum ada di captionPosting. Saran: masukkan (perbaikan 8).
- Kalau footage owner dipakai: kredit judul video + kanal tampil di layar dan caption, dan watermark dibiarkan (aturan owner). Setelah itu balik ke Satpam.

## Daftar perbaikan (Penulis yang merevisi, Satpam tidak menulis ulang)

**Wajib:**

1. **Hook terlalu pasti (adegan 1, VO + layar).** Sumber game cuma bilang game "mengingat" tindakan. Detail musuh yang ingat datang dari paten ("may"), dan caption sendiri menulis "bisa".
   - Sebelum VO: "Musuh yang membunuhmu bakal ingat kamu."
   - Sesudah VO: "Musuh yang membunuhmu bisa ingat kamu."
   - Sebelum layar: "DI SHADOW OF MORDOR (2014), MUSUH YANG MEMBUNUHMU BAKAL INGAT KAMU"
   - Sesudah layar: "DI SHADOW OF MORDOR (2014), MUSUH YANG MEMBUNUHMU BISA INGAT KAMU"
   - Ubah juga baris "Janji hook" di .md.

2. **"lho" yang rancu (adegan 4, VO + layar)**
   - Sebelum VO: "Contoh di paten: lho, bukannya kamu udah kubunuh?"
   - Sesudah VO: "Di contoh paten, musuh itu bilang: bukannya kamu udah kubunuh?"
   - Sebelum layar: "\"Lho, bukannya kamu udah kubunuh? Kali ini harus beres!\""
   - Sesudah layar: "\"Bukannya kamu udah kubunuh? Kali ini harus beres!\"" (supaya VO dan layar sama, ini keluhan owner di T-49)
   - Sebelum layar: "\"Kemarin aku mundur cuma strategi! Kali ini kamu habis!\""
   - Sesudah layar: "\"Dulu aku mundur cuma strategi! Kali ini kamu habis!\"" (sumbernya "before", bukan "kemarin". Jangan menambah keterangan waktu)

3. **Kalimat telegram (adegan 6, VO)**
   - Sebelum: "Versi kamu: satu daftar musuh, tiga sifat, satu slot ingatan. Abis bertarung, isi slotnya, lalu pilih sapaan dari situ."
   - Sesudah: "Versi kamu cukup satu daftar musuh, tiga sifat, dan satu slot ingatan. Abis bertarung, isi slot itu, lalu pilih sapaan sesuai isinya."
   - Judul layar boleh tetap "VERSI KAMU: SATU DAFTAR MUSUH, TIGA SIFAT, SATU SLOT INGATAN", karena judul boleh pendek.

4. **Logika visual adegan 5.** Bekas luka digambar di wajah Grukh, padahal Grukh musuh yang MENANG (membunuhmu). Di paten, bekas luka muncul setelah musuh kalah. Selain itu "dia" di baris layar merujuk ke musuh yang membunuhmu.
   - Visual sesudah: pangkat Grukh 1 ke 2. Bekas luka tergambar di kartu musuh yang pernah kalah atau kabur (mis. Mozg), bukan di Grukh.
   - Sebelum layar: "Kalah pun, dia bisa balik lagi dengan bekas luka"
   - Sesudah layar: "Musuh yang kalah pun bisa balik lagi dengan bekas luka"

5. **Adegan 7 kemasukan fakta baru dan nada hukum.** Baris "Mekanik ini dipatenkan Warner Bros: paten AS 10,926,179, terbit Februari 2021. Ini info, bukan nasihat hukum" tidak ada di VO, isinya di luar topik syarat, dan membuat layar jadi 6 baris dalam ±6 dtk. Riset sudah memperingatkan nada hukum.
   - Sesudah: hapus baris itu dari layar adegan 7. Pindahkan faktanya ke caption (lihat perbaikan 8). "Bukan nasihat hukum" tidak perlu kalau paten cuma disebut sebagai fakta.

6. **Bukti gerak nyata (standar poin 2).** Satpam tidak meloloskan render final kalau isinya ilustrasi saja. Minimal satu dari ini harus ada: klip gameplay dari owner, rekaman layar Google Patents yang disorot ke contoh dialog, atau figur PDF paten. Produksi VO dan Remotion boleh jalan dulu pakai cadangan.

**Disarankan kuat (ATURAN: label sumber cukup satu baris):**

7. Gabung baris meta per slide supaya terbaca di HP:
   - Adegan 2: "Terjemahan bebas dari kutipan di artikel Game Developer" + "Game Developer (Phill Cameron), 9 Apr 2015" jadi "Terjemahan bebas, Game Developer (Phill Cameron), 9 Apr 2015"
   - Adegan 3: "Paten AS US 10,926,179 B2, Google Patents" jadi "Paten US 10,926,179 B2, Google Patents" (hapus "AS" yang dobel. Sama di adegan 4 dan 5)
   - Adegan 4: "Terjemahan bebas contoh dialog di dokumen paten, bukan kutipan dari game" + baris sumber jadi "Terjemahan bebas contoh di paten US 10,926,179 B2, bukan dialog game"
   - Adegan 5: "Menurut dokumen paten, belum tentu persis begitu di game" + baris sumber jadi "Menurut paten US 10,926,179 B2, belum tentu persis begitu di game"
   - Adegan 7: "Terjemahan bebas dari kutipan di artikel Game Developer" + "Game Developer (Bryant Francis), 18 Sep 2017" jadi "Terjemahan bebas, Game Developer (Bryant Francis), 18 Sep 2017"

8. Caption posting:
   - Sebelum: "Menurut postmortem Michael de Plater, sistem ini berawal dari ide sederhana soal penjahat pribadi."
   - Sesudah: "Menurut postmortem (catatan evaluasi setelah game rilis) Michael de Plater, sistem ini berawal dari ide sederhana soal penjahat pribadi." (ATURAN 4: istilah dijelaskan)
   - Tambah setelah kalimat paten: "Paten ini terbit Februari 2021." (pindahan dari adegan 7, sumber Google Patents, tanggal 2021-02-23 sudah kucek)
   - Tambah sebelum "Follow": "late30 gak berafiliasi dengan Warner Bros atau Monolith."

**Catatan, bukan syarat:**
- Durasi: perbaikan 1–3 menambah ±5 kata (sekitar 103 kata), jadi perkiraannya ±42–44 dtk dan mepet batas 45 dtk. Ukur dari audio jadi. Kalau lewat 45 dtk, bagian paling aman untuk dipangkas: "Kata desainer sekuelnya," di adegan 7 jadi "Kata desainernya," (layar tetap menyebut Bob Roberts dan Shadow of War).
- Adegan 6: `sapaan[...]` belum didefinisikan di kode. Komentar `//` sudah menjelaskan maksudnya, jadi masih boleh.
- Penutup: kalau Sari mau ikut formula 29/11 (tambah "simpan"), keputusan itu di Sari, lalu kembali ke Satpam.

## Langkah berikutnya
Penulis merevisi perbaikan 1–5 dan 7–8, lalu menyiapkan `hasil/naskah-T-62-20261215-final.json` (skema `brand`, `caption`, `slide`). Satpam putaran 2 menjalankan `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-62-20261215-final.json`, mengulang tes baca keras, dan mencatat SHA256 baru. Perbaikan 6 dicek ulang saat render, sebelum masuk ke Pemeriksa video.
