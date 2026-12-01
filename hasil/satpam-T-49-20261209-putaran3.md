# Satpam T-49: naskah reels late30 mekanik light gem (Thief), putaran 3 (terakhir)

Tanggal cek: 2026-11-30. Pemeriksa: Satpam. Putaran 3 dari maks 3. Putaran 1 dan 2: BELUM LOLOS (hasil/satpam-T-49-20261209-putaran1.md, hasil/satpam-T-49-20261209-putaran2.md).

Penomoran: K1–K10 = kalimat VO (sama dengan putaran 2; K2 = "Kenapa bisa ketahuan? Padahal kira-kira udah ngumpet.", transkrip kalimat 2–3). L1–L7 = layar adegan 1–7. S1 = artikel Game Developer.

## Verdict

**BELUM LOLOS.** Ini putaran terakhir Satpam. Tidak ada putaran berikutnya kecuali manajer atau owner meminta pemeriksaan baru setelah perbaikan.

Yang memblokir:
1. **O1, O2, O3 (keputusan owner).** Default di md melanggar aturan tertulis, jadi tidak bisa dianggap "dipakai dan dicatat". Detail di bagian Keputusan owner.
2. **Konteks kutipan Neurath (K4, K5, L4) tidak cocok dengan sumber.** Artikel menaruh "confused signals" sebagai masalah sistem stealth saat pengembangan, sebelum ikon light gem diperkenalkan. Ikon itulah yang "really helped". Naskah v3 menaruh kalimat itu setelah ikon, seolah itu sifat game sekarang.
3. **Teks layar render tidak sama dengan naskah final.** L3 dan L5 terpotong, L5 dan L7 memakai "tau" (VO memakai "tahu"), L4 dan L6 berbeda. Cek-bahasa hanya membaca JSON final, jadi nol temuannya tidak mencakup teks layar di T49.tsx. Mp4 hasil/video-T-49-20261209.mp4 (18:41) dibuat dari T49.tsx (18:38), jadi bukan versi final.
4. **Gerak.** Enam dari tujuh adegan diam lebih dari 1 dtk (standar poin 4, dihitung dari kode).
5. **Tes baca keras.** K4 terjemahan dan kaku, K6 "tahu sekilas" tanpa objek, K3 "Thief" tanpa penjelasan.

Yang sudah benar: hook 8 kata dan janjinya dibayar K6 di adegan 5. K6 didukung sumber ("That really helped … quickly look at it … I'm really well hidden now"). "Terang atau redup" tanpa arah, dan "bagian suara … belum dirinci", sesuai artikel. Atribusi siapa yang berkata (Paul Neurath, lewat Game Developer) benar. 1998, pendiri Looking Glass, dan 27 Feb 2018 sesuai artikel. Tidak ada playtest, Ars, "terbaik", aja/saja, lu/Anda di VO dan layar. Semua adegan ilustrasi berlabel. Kredit tampil. Durasi 41,78 dtk (≤45). Teks VO sama dengan transkrip.

Bisa lolos jika: O1–O3 diputuskan owner secara tertulis, K4–K6 dan layar disamakan dengan naskah final (P13–P18), dan render diulang tanpa diam lebih dari 1 dtk (P20).

## Berkas dan hash

| Berkas | Peran | Keterangan |
|---|---|---|
| /home/kantor/kantor/hasil/naskah-T-49-final.json | Naskah final (yang dibacakan) | SHA256 fe2d2f411f6204db76a196d7cbd67557ffce98bcb59363b18d304f56b4d98ccb. Diubah 18:39:52. |
| /home/kantor/kantor/konten/fal/2026-11-30/suara-1796038503995-3f51dc31b718.mp3.kata.json | Transkrip audio | Sama dengan naskah final (dibandingkan manual). 41,78 dtk. ±96 kata. |
| /home/kantor/kantor/hasil/naskah-T-49-20261209.md | Naskah lengkap, gerak, Kebutuhan aset, keputusan owner | Dibaca penuh. Tidak di-hash. |
| /home/kantor/kantor/video/src/T49.tsx | Teks layar dan adegan render | Diubah 18:38:58. Teks S1–S7 dicocokkan. |
| /home/kantor/kantor/hasil/video-T-49-20261209.mp4 | Render | 18:41:28, 5,0 MB, dari T49.tsx 18:38. Render mulai 18:39:31, jadi naskah final (18:39:52) berubah setelah render dimulai. Bukan final. |
| /home/kantor/kantor/video/naskah-T-49.txt dan .json | Versi v2 | Masih "gak", "tau", layar lama. Tandai usang. Jangan dipakai sebagai sumber teks. |
| brand/brief.md, brand/fakta.md (2026-11-08), brand/standar-reels.md, brand/late30-logo.md | Aturan brand | Dibaca. |
| kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, skill/anti-slop-indo.md, sop/produksi-konten-mingguan.md | Kitab, pola, SOP | Dibaca. |
| brand/pasangan-bahasa.md | Bank pasangan pembeli | TIDAK ADA (dicek 2026-11-30). |
| aturan/ | Folder aturan pasangan brand | TIDAK ADA (dicek 2026-11-30). |

## Sumber yang dibuka ulang

S1: Game Developer, Chris Kerr (Contributor), 27 Feb 2018. https://www.gamedeveloper.com/design/building-the-original-i-thief-s-i-revolutionary-stealth-system. Dibuka 2026-11-30 lewat WebFetch dua kali (verifikasi dan konteks). WebFetch memakai model ringkas dan membatasi kutipan 125 karakter, jadi kata per kata sebaiknya dicek owner di artikel langsung sebelum tayang.

| Yang dicek | Hasil |
|---|---|
| "the light gem gets brighter or dimmer depending on how visibly hidden you are, and there's also an audio component." | Ada. Artikel tidak menyebut arah terang/redup (WebFetch a). Audio tidak dirinci (WebFetch b). |
| "That really helped, and you could just quickly look at it and intuitively figure out 'oh, I'm really well hidden now.'" | Ada. "It" = light gem (WebFetch a2). Dasar K6. |
| "As a player, you got confused signals," explains Neurath. | Ada. Kalimat sebelumnya: "even after a year-and-a-half of development the stealth system still wasn't working correctly." Kalimat sesudahnya: "You didn't necessarily know what the guard was thinking, or how well you were hiding." |
| Urutan | Kalimat "confused signals" muncul sebelum kalimat light gem pertama (WebFetch c). Artikel juga menulis "A solution was sorely needed, and the fix was surprisingly simple." sebelum light gem (WebFetch kedua). |
| Paul Neurath, founder Looking Glass Studios; "1998 classic" | Ada. |
| Byline dan tanggal | Chris Kerr, February 27, 2018. |
| "playtest" | Tidak ada. |
| Ars Technica | Hanya disebut sebagai video yang tidak dibuka. Tidak dipakai. |

## Cek bahasa dan hash

- Perintah: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-49-final.json`
- Hasil: `[]` (0 temuan), tanpa pesan error, exit 0.
- Batas: alat hanya membaca JSON final. Tidak membaca teks yang di-hardcode di T49.tsx. Tidak menangkap konteks kutipan, terjemahan, "Thief" tanpa penjelasan, atau ejaan di layar. Nol temuan bukan tanda lolos.
- SHA256 naskah final: fe2d2f411f6204db76a196d7cbd67557ffce98bcb59363b18d304f56b4d98ccb

## Tabel cek ya/tidak

| No | Cek | Ya/tidak | Bukti (kalimat/layar, sumber) |
|---|---|---|---|
| 1 | Pola anti-slop (skill) | TIDAK | Pola 3 (terjemahan): K4 "sinyal yang diterima pemain itu membingungkan" dan L4 kartu yang sama. Pola 2 (ajakan template): K10 "Follow atau repost postingan ini biar yang lain tahu juga." Dicatat sebagai standar owner (standar-reels poin 7), tidak dibuang. K9 membuatnya spesifik. Pola 7: hanya tanda seru di L7 (bagian standar CTA). Pola lain (pembuka pasaran, klise, kiasan bikinan, klaim tanpa sumber) tidak ditemukan. |
| 2a | Harga dan promo ada di brand/fakta.md | YA | Tidak ada harga atau promo di naskah. fakta.md: "(gak ada promo)". |
| 2b | Klaim game ada di brand/fakta.md | TIDAK | fakta.md (2026-11-08) tidak memuat fakta game. Klaim game hanya bersumber dari S1. Lihat O3. |
| 3a | Gaya sesuai brief late30 (rapi, sedikit English) | YA | English hanya "follow", "repost", "Thief". Tidak berlebihan. |
| 3b | Larangan brief | YA, kecuali janji di luar fakta.md (O3) | Tidak ada "terbaik", "nomor 1", "inovasi", "pertama", "playtest", bajakan, crack, SARA. |
| 3c | Kitab bahasa 1–9 | TIDAK | Aturan 7 (terjemahan): K4, L4. Aturan 1 (kalimat utuh): L3 "…sesuai seberapa kelihatan kamu" dan L5 "Dari artikelnya, kamu bisa tau sekilas" terpotong. Aturan 2 (maksud langsung): K4 kehilangan konteks. Aturan 4 (istilah): K3 "Thief" tanpa penjelasan (ringan). Aturan 3: lihat cek 15. |
| 4a | Hook maksimal 8 kata | YA | K1 = 8 kata: "Permata kecil ini nunjukin seberapa bagus kamu ngumpet." L1 sama. |
| 4b | Hook langsung ke inti | YA | Janji langsung di kalimat pertama. |
| 4c | Hook ≤1 dtk (standar poin 1, brief) dan formula 29/11 (3 dtk) | TIDAK | K1 0,30–3,48 dtk. Adegan 1 0–3,8 dtk. Md menulis "sesuai formula 3 detik", padahal 3,5 dtk. Lihat O2. |
| 4d | Janji hook dibayar penutup adegan 5 | YA | Janji K1 "seberapa bagus kamu ngumpet" dibayar K6 (adegan 5, 22,6–26,1 dtk): "Dari artikelnya, kamu bisa tahu sekilas kalau udah ngumpet dengan baik." Dasar S1 (lihat sumber). Hasil baru, bukan pengulangan. Subjek "ikon" belum disebut (P15). |
| 5 | Ajakan penutup spesifik ke konten ini | YA | K9 "Pernah ngerasa ketahuan padahal udah ngumpet?" menanyakan pengalaman yang sama dengan isi konten. K10 adalah CTA standar (dicatat). |
| 6 | Setiap klaim VO K1–K10 ditelusuri ke sumber atau ditandai saran/ilustrasi | TIDAK | Ditelusuri: K1, K3, K6. Pertanyaan tanpa klaim: K2, K9. Saran dengan label (K8): K7. CTA: K10. Gagal: K4 dan K5 (konteks). |
| 7 | Setiap klaim teks layar ditelusuri atau ditandai ilustrasi | TIDAK | L1, L2, L6 (saran berlabel), L7 (kredit) aman. L3: teks di dalam ilustrasi "terang: kelihatan" dan "bayangan: ngumpet" memuat arah yang tidak ada di S1 (P14). L4: kartu dengan konteks yang sama seperti K4 (gagal). L5: klaim benar, tapi terpotong. |
| 8 | Atribusi Neurath benar; parafrase; tanpa kutipan panjang | Atribusi YA; parafrase YA; konteks TIDAK | "Menurut game developer, Paul Neurath bilang …" benar siapa yang berkata. Tanpa tanda kutip. Konteks hilang (K4, L4, dan lembar sumber di md). |
| 9 | Sumber dibaca dengan URL, kutipan, konteks, tanggal akses | Satpam YA; naskah TIDAK | Satpam: S1 dibuka 2026-11-30 (dua WebFetch). Md: URL, byline, tanggal terbit, tanggal akses ada di "Sumber fakta". Konteks kutipan Neurath belum dicatat (P19). |
| 10 | Teks layar render sama dengan naskah final | TIDAK | 5 dari 7 layar berbeda. Lihat tabel "Teks layar vs naskah final". |
| 11 | Caption posting dengan sumber dan batas | TIDAK (belum ada) | Field "caption" di naskah final berisi transkrip VO, bukan caption posting. Sumber dan batas hanya ada di L4 dan L7. Wajib sebelum rencana posting. Tidak memblokir teks VO. |
| 12 | Tipe dan jangkar tiap layar (bukan paragraf) | YA | L1, L2 judul. L3, L5 kalimat + ilustrasi. L4 kartu sumber. L6 meteran. L7 lockup + ajakan. |
| 13 | Kebutuhan aset ada di naskah | YA | Tabel ada di md (4 baris untuk adegan 1–7). Cadangan adegan 1, 2, 3, 5, 6 tertulis "—" (lihat O1). |
| 14 | Bukti gerak nyata (standar poin 2) | TIDAK | Tidak ada rekaman. Ilustrasi jadi satu-satunya bukti. Md menulis ilustrasi sebagai "gerak nyata" (kolom aset adegan 1, 2, 3, 5, 6). "Gerak nyata" adalah istilah standar untuk rekaman asli. Lihat O1 dan P19. |
| 15 | Register dan ejaan | TIDAK | (a) tahu/tau: K5 "Kamu nggak selalu tahu", K6 "bisa tahu sekilas", K10 "biar yang lain tahu juga" vs L5 "kamu bisa tau sekilas" dan L7 "YANG LAIN TAU JUGA!". (b) nggak/gak: caption (transkrip) memakai "nggak" di K5, naskah final dan md juga "nggak", jadi tidak ada selisih di v3. Selisih ada di md header "Cadangan kalau gak ada" dan di video/naskah-T-49.* (v2, "gak"). (c) udah, ngumpet, kelihatan, kamu: konsisten di VO dan layar. (d) Md internal campur "sudah dipakai" dengan "udah", dan "terlihat" serta "tersembunyi" di catatan sumber. (e) aja/saja, lu, Anda: tidak ada. |
| 16 | Tes baca keras | TIDAK | Lihat tabel tes baca keras di bawah. |
| 17 | Lebih dari setengah kalimat kena (tulis ulang dari awal) | VO: TIDAK TERPICU. Layar: TERPICU | VO: kena berat 2 dari 10 (K4, K5). Kena total 5 dari 10 (ditambah K3, K6, K10), tidak lebih dari setengah, jadi perbaikan bertarget (P13–P17). Layar: kena berat 4 dari 7 (L3, L4, L5, L7), lebih dari setengah, jadi layar ditulis ulang dari naskah final, bukan ditambal di T49.tsx (P18). |
| 18 | Durasi ≤45 dtk | YA | 41,78 dtk. |
| 19 | Hook diuji orang asing | BELUM DIUJI | Tidak ada pendengar awam. Penilaian Satpam: janji jelas dan bukan instruksi, tapi 3,5 dtk terlalu panjang untuk hook (O2). |
| 20 | Hash dan hasil cek bahasa dicatat | YA | Lihat bagian Cek bahasa dan hash. |
| 21 | Naskah final sama dengan transkrip | YA | Dibandingkan manual: teks sama, termasuk "nggak", "tahu", dan "udah". |

## Tes baca keras

Dibaca Satpam sendiri, belum oleh pendengar awam. Audio tidak didengar, kecocokan dicek ke transkrip.

| Kalimat | Masalah | Arah perbaikan (contoh, bukan kalimat final) |
|---|---|---|
| K4: "Menurut game developer, Paul Neurath bilang sinyal yang diterima pemain itu membingungkan." | Terjemahan dan kaku. Pendengar bertanya "sinyal apa? yang diterima pemain itu?" "game developer" terdengar seperti pengembang game umum, bukan nama situs. Konteks "dulu" hilang. | "Menurut artikel Game Developer, Paul Neurath bilang dulu sistemnya masih bikin pemain dapat sinyal yang membingungkan." (S1: "the stealth system still wasn't working correctly"; "As a player, you got confused signals") |
| K5: "Kamu nggak selalu tahu penjaga lagi mikir apa." | Kalimatnya lancar, tapi tanpa "dulu" terdengar seperti sifat game sekarang. Sumber juga menyebut "seberapa bagus kamu ngumpet". | Gabung dengan K4: "…kamu nggak selalu tahu penjaga lagi mikir apa, atau seberapa bagus kamu ngumpet." (S1: "You didn't necessarily know what the guard was thinking, or how well you were hiding.") |
| K3: "Di Thief, ikon ini berubah terang atau redup sesuai seberapa kelihatan kamu ngumpet." | "Thief" tanpa penjelasan. Pendengar tidak tahu itu game apa. | "Di game Thief, ikon ini berubah …" |
| K6: "Dari artikelnya, kamu bisa tahu sekilas kalau udah ngumpet dengan baik." | "tahu sekilas": sekilas lihat apa? Objek hilang. | "Dari artikelnya, kamu bisa lihat ikonnya sekilas, dan tahu kalau udah ngumpet dengan baik." (S1: "you could just quickly look at it") |
| K2: "Padahal kira-kira udah ngumpet." | Elips tanpa subjek. Wajar dalam ucapan. | Boleh dibiarkan. |
| K7: "Kalau kamu bikin game yang intinya ngumpet dari musuh, coba satu ikon yang nunjukin seberapa kelihatan pemainmu." | Panjang (±20 kata), tapi tidak janggal. | Boleh. |
| L4 kartu: "Sinyal yang diterima pemain itu membingungkan (terjemahan dari artikel ini)" | Sama dengan K4. Label bisa lebih jelas. | "(terjemahan bebas, bukan kutipan langsung)". Isi disamakan dengan K4 baru. |

Ringkasan: kalimat yang membuat pendengar bertanya "maksudnya?": K4, K6, K3.

## Teks layar vs naskah final

| Layar | Naskah final (slide di JSON, md) | Render (video/src/T49.tsx) | Status |
|---|---|---|---|
| L1 | "Permata kecil ini nunjukin seberapa bagus kamu ngumpet" + "Ilustrasi buatan sendiri, bukan layar Thief" | Sama (3 baris kapital) + label sama | SAMA |
| L2 | "KENAPA BISA KETAHUAN?" + label ilustrasi | Sama + label | SAMA |
| L3 | "Ikon berubah terang atau redup sesuai seberapa kelihatan kamu ngumpet" + "Ilustrasi mekanik, bukan cara kerja asli game" | "Di Thief, ikon ini berubah terang atau redup sesuai seberapa kelihatan kamu" (kata "ngumpet" hilang, kalimat terpotong). Dua label (MEKANIK dan ILUS). Teks di ilustrasi "terang: kelihatan" dan "bayangan: ngumpet" tidak ada di JSON. | BEDA, terpotong |
| L4 | Judul "Paul Neurath, pendiri Looking Glass Studios"; kartu "Sinyal … (terjemahan dari artikel ini)"; "Ikon juga punya bagian suara. Artikelnya belum ngejelasin detailnya."; "Sumber: Game Developer, 27 Feb 2018, Chris Kerr" | Tambah judul "Menurut Game Developer,". Ada label ILUS yang tidak ada di JSON. | BEDA kecil + konteks (P13, P16) |
| L5 | "Dari artikelnya, kamu bisa tahu sekilas kalau udah ngumpet dengan baik" + label MEKANIK | "Dari artikelnya, kamu bisa tau sekilas" (terpotong, "tau") | BEDA, terpotong |
| L6 | "SARAN, BUKAN FAKTA" + "Satu ikon: seberapa kelihatan pemain, skala 0 sampai 100" + label ILUS | Sama, kecuali ", skala 0 sampai 100" tidak ada (meteran hanya menampilkan 0 dan 100). Tambahan fragmen "Kalau kamu bikin game yang intinya ngumpet dari musuh" tidak ada di JSON. | BEDA ringan |
| L7 | "Akun late30_studio" + "FOLLOW ATAU REPOST POSTINGAN INI BIAR YANG LAIN TAHU JUGA!" + sumber | "TAU" (bukan TAHU). Headline tambahan "Pernah ngerasa ketahuan padahal udah ngumpet?" tidak ada di JSON. | BEDA |

## Gerak adegan (cek 4)

| Adegan (dtk) | Gerak yang dilihat | Diam (perkiraan) | Label | Catatan |
|---|---|---|---|---|
| 1 (0–3,8) | Gem menyala pelan sampai ±2,0 dtk | ±1,6 dtk | ILUS | Teks selesai ±0,6 dtk. |
| 2 (3,8–7,6) | Penjaga menoleh sampai ±1,5 dtk | ±2,1 dtk | ILUS | |
| 3 (7,6–13,5) | Pemain berjalan sampai ±2,7 dtk | ±2,8 dtk | MEKANIK + ILUS | |
| 4 (13,5–22,4) | Kartu teks; semua animasi selesai ±1,4 dtk; gelombang statis | ±7,2 dtk | ILUS | Hampir slide, melanggar standar poin 3 ("bukan slide yang berganti"). |
| 5 (22,4–26,6) | Lingkaran memancar sampai ±2,3 dtk | ±1,6 dtk | MEKANIK | |
| 6 (26,6–35,6) | Meteran terisi sampai ±3,0 dtk | ±5,8 dtk | ILUS | |
| 7 (35,6–41,8) | Kilatan berulang (siklus 3 dtk) | tidak diam | lockup | Lolos. |

Catatan: perkiraan dari kode T49.tsx (30 fps) dan SceneWrap di T19.tsx. Geser 0,47 dtk di awal dan akhir tiap adegan tidak dihitung sebagai gerak. Standar poin 4: hal baru tiap 1–2,5 dtk, tanpa frame beku lebih dari 1 dtk. Adegan 1–6 melanggar.

Label ilustrasi: semua adegan ilustrasi punya label dan tidak ada klaim rekaman game. Satu masalah: label L3 "Ilustrasi mekanik, bukan cara kerja asli game" menyangkal mekanik yang disebut sumber sebagai nyata (lihat P14).

## Keputusan owner (O1–O5 di md)

| No | Keputusan | Default di md | Memblokir? | Alasan | Pilihan untuk owner |
|---|---|---|---|---|---|
| O1 | Bukti gerak (standar poin 2) | Ilustrasi bergerak sebagai satu-satunya bukti; cadangan "animasi sendiri" | YA | Standar poin 2 (wajib): ilustrasi "TIDAK boleh jadi satu-satunya bukti". SOP 28/11 (late30 mekanik): "footage asli". Default melanggar keduanya. | a) Rekaman gameplay Thief 5–8 dtk dengan izin atau milik owner (rekomendasi). Minta lewat chat (memori "Minta materi di chat"). b) Pengecualian tertulis owner: reels ini boleh memakai ilustrasi bergerak saja, dicatat di md dan task. |
| O2 | Durasi hook | ±3,5 dtk, "sesuai formula 3 detik" | YA | Standar poin 1 (wajib): ≤1 dtk. Formula 29/11: 3 dtk. Default 3,5 dtk melewati keduanya. Md salah menyebut sesuai formula. | a) Hook ≤1 dtk: K1 ditulis ulang, VO direkam ulang. b) Hook ≤3 dtk (formula 29/11): K1 dipangkas ±0,5 dtk, VO direkam ulang. Owner juga perlu menyatakan mana yang berlaku, standar 20/11 (≤1 dtk) atau formula 29/11 (3 dtk). |
| O3 | Fakta game di brand/fakta.md | Pakai artikel Game Developer dengan atribusi, "sama seperti reels T-40" | YA | Brief: "Gak boleh janji yang gak ada di brand/fakta.md." fakta.md: "Yang gak ada di sini = gak ada." Preseden T-40 (klaim md, tidak saya periksa) tidak mengubah aturan. | a) Tambah bagian "Fakta game" ke brand/fakta.md: URL, byline, tanggal 27 Feb 2018, tanggal akses 2026-11-30, dan batas (artikel tidak menyebut arah terang/redup dan tidak merinci audio). Rekomendasi. b) Owner membebaskan reels ini dari aturan fakta.md secara tertulis, sumber tetap S1. |
| O4 | Ajakan penutup | Ajakan standar (poin 7) | TIDAK | Sesuai standar. "Simpan buat nanti" (formula 29/11) belum diuji. | Dicatat. Owner boleh tambah di Konten. |
| O5 | Tag akun tokoh (Paul Neurath) | Tidak di-tag | TIDAK (dicatat) | SOP 28/11 membatasi ke autoaja. Memori tag-akun-resmi-tokoh.md punya dua cakupan: deskripsinya "konten autoaja", isinya "tiap konten yang membahas orang terkenal". Default sesuai SOP, tapi cakupannya belum jelas. | Owner tentukan cakupan. Kalau berlaku untuk late30, riset akun resmi Paul Neurath dulu (ada dan resmi). Jangan mengarang handle. |

Catatan keputusan:
- Default O4 dan O5 tidak melanggar aturan tertulis, jadi boleh dipakai dan dicatat untuk review owner di Konten.
- Default O1–O3 melanggar aturan tertulis, jadi tidak boleh dianggap "dipakai dan dicatat". Owner harus memilih secara tertulis.
- Pilihan kecil (tidak memblokir): ejaan CTA. Standar poin 7 menulis "tau" dan "!". VO sudah terekam dengan "tahu" dan ".". Default: "tahu" di VO dan layar. Kalau owner pilih "tau", kalimat terakhir VO direkam ulang.

## Perbaikan untuk Penulis dan Desainer (arah, bukan kalimat final)

Satpam tidak menulis ulang naskah. Contoh di bawah hanya arah.

P13 (K4, K5, L4; cek 6, 8; tes baca keras). Tambahkan konteks sumber. Artikel: sistem stealth masih belum bekerja benar setelah satu setengah tahun pengembangan, lalu Neurath bilang pemain mendapat sinyal membingungkan. Light gem diperkenalkan setelahnya dan "really helped". Naskah harus menjelaskan bahwa kebingungan itu soal sistem dulu, bukan sifat ikon sekarang. Pakai penanda "dulu", dan di K6 tulis bahwa ikon ini yang membantu (S1: "That really helped"). Atau pindahkan K4–K5 sebelum K3. Pilih salah satu. Samakan dengan L4 dan lembar sumber.

P14 (K3, L3; cek 7, 14). (a) "Di Thief" → "Di game Thief". (b) Di dalam ilustrasi L3, ganti "terang: kelihatan" dan "bayangan: ngumpet" dengan "area terang" dan "area bayangan" (arah tidak ada di S1). (c) Ganti label "Ilustrasi mekanik, bukan cara kerja asli game" dengan "Ilustrasi mekanik buatan sendiri, bukan rekaman game". (d) Samakan jumlah label L3 antara JSON dan render.

P15 (K6, L5; cek 4d, 15). "Dari artikelnya, kamu bisa lihat ikonnya sekilas, dan tahu kalau udah ngumpet dengan baik." (S1: "you could just quickly look at it"). L5 harus sama penuh dengan K6, tidak boleh terpotong.

P16 (K4, L4; cek 8; tes baca keras). "Menurut game developer" → "Menurut artikel Game Developer", supaya tidak terdengar seperti pengembang game umum. Judul L4 boleh tetap "Menurut Game Developer, Paul Neurath, pendiri Looking Glass Studios" asal sama dengan VO.

P17 (L4; optional). Label kartu "(terjemahan dari artikel ini)" → "(terjemahan bebas, bukan kutipan langsung)". "Artikelnya belum ngejelasin detailnya" → "Artikelnya tidak merinci detailnya", karena "belum" bisa dibaca sebagai akan dijelaskan.

P18 (L3, L5, L6, L7; cek 10, 15, 17). Sinkronkan layar dengan naskah final yang sudah diperbaiki (P13–P17). L3 tanpa potongan dan sama dengan slide JSON. L5 sama dengan K6 baru. L6 tambahkan ", skala 0 sampai 100" ke layar, atau hapus dari JSON dan tulis ulang. Fragmen "Kalau kamu bikin game yang intinya ngumpet dari musuh" dimasukkan ke JSON atau dihapus dari render. L7 "TAU" → "TAHU" (sesuai VO), kecuali owner memilih "tau" (lihat ejaan CTA). Headline "Pernah ngerasa…" dimasukkan ke JSON atau dihapus dari render. Layar ditulis ulang dari teks final, bukan ditambal di T49.tsx.

P19 (md dan JSON; cek 9, 11, 14, 15). (a) Di kolom aset, ganti "gerak nyata" menjadi "gerak ilustrasi". (b) Ralat "sesuai formula SOP 29/11 ('hook 3 detik')": 3,5 dtk bukan 3 detik. (c) Lembar sumber: tambah konteks kutipan Neurath (P13) dan batas artikel (audio tidak dirinci, arah tidak disebut). (d) Satu ejaan di md: "gak ada" dan "tidak" serta "sudah" dan "udah", pilih satu (kitab 3). (e) Field "caption" di naskah final: pisahkan transkrip dari caption posting. Caption posting memuat sumber lengkap dan batas, wajib sebelum rencana posting. (f) video/naskah-T-49.txt dan .json: tandai usang. Jangan dihapus tanpa izin owner.

P20 (Sutradara; cek gerak, standar poin 4). Tambah gerak di adegan 1–6 supaya tidak diam lebih dari 1 dtk. Contoh arah: gelombang suara di adegan 4 bergerak terus; meteran di adegan 6 berdenyut setelah terisi; penjaga atau pemain di adegan 2 dan 3 bergeser kecil setelah animasi utama selesai; gem di adegan 1 berkedip pelan. Render ulang setelah P13–P19. Mp4 yang ada tidak boleh dipakai sebagai versi final.

## Hal yang masih perlu owner

1. **O1 (memblokir):** rekaman Thief dengan izin, atau pengecualian tertulis. Minta lewat chat.
2. **O2 (memblokir):** hook ≤1 dtk atau ≤3 dtk, dan standar mana yang berlaku.
3. **O3 (memblokir):** fakta game masuk brand/fakta.md, atau pembebasan tertulis.
4. **O5 (dicatat):** cakupan tag tokoh. Riset akun Paul Neurath kalau berlaku untuk late30.
5. **Ejaan CTA (dicatat):** "tahu" (default, sesuai VO) atau "tau" (sesuai standar poin 7).
6. **Caption posting dengan sumber dan batas:** wajib sebelum rencana posting. Bukan keputusan, hanya kewajiban.
7. **Uji hook orang asing (opsional sebelum publish):** belum dilakukan.

## Langkah berikut

1. Owner jawab O1–O3 secara tertulis. Keputusan O5 dan ejaan CTA dicatat.
2. Penulis kerjakan P13–P19. Jalankan lagi `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-49-final.json`, lalu tes baca keras ulang. Catat SHA256 baru.
3. Sutradara dan Desainer kerjakan P14, P18, P20. Render ulang. Mp4 hasil/video-T-49-20261209.mp4 (18:41) tidak dipakai.
4. Setelah render: cek-hasil dan Pemeriksa video (di luar Satpam).
5. Satpam tidak punya putaran berikutnya. Pemeriksaan ulang setelah perbaikan hanya kalau manajer atau owner memintanya sebagai pemeriksaan baru.

## Catatan lain

- Tidak ada fakta baru yang ditambahkan Satpam. Tidak ada harga atau klaim yang diubah.
- Nama file task T-49 masih memakai "mark-of-the-ninja" (catatan lama, untuk manajer).
- Klaim "sama seperti reels T-40" di md tidak diperiksa sendiri.
