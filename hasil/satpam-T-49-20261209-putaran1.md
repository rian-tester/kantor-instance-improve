# Satpam T-49: naskah reels late30 mekanik light gem (Thief), putaran 1

Tanggal cek: 2026-11-30. Pemeriksa: Satpam. Putaran 1 dari maks 3.
Penomoran: "kalimat N" = kalimat ke-N di teks VO (8 kalimat). "layar N" = adegan N di field layar (7 adegan). "brief adegan N" = adegan di brief (8 adegan, nomor berbeda).

## Verdict

**BELUM LOLOS.** Kembali ke Penulis dengan perintah tulis ulang dari awal. Kalimat yang kena lebih dari setengah: VO 6 dari 8 kalimat, layar 4 dari 7 adegan. Usulan di bagian Perbaikan adalah arah fakta untuk Penulis, bukan naskah pengganti.

Penyebab utama:
1. Janji hook "yang nentuin kamu ketahuan atau gak" (kalimat 1) tidak ada di sumber. Game Developer menyebut light gem menampilkan seberapa tersembunyi pemain, bukan menentukan deteksi.
2. Hook 12 kata (batas 8). Janjinya juga tidak dibayar penutup.
3. Kutipan Neurath hanya terbaca lewat Game Developer, tapi ditulis seolah langsung dari Neurath. Beberapa kalimat memakai terjemahan harfiah dan perintah ketus.
4. Gerbang naskah belum lengkap: tabel Kebutuhan aset tidak ada di naskah, tidak ada adegan gerak, dan naskah final JSON belum ada.

Yang sudah benar dan jangan diubah: mekanik "makin terang kalau kamu makin kelihatan" (sumber cocok), pendiri Looking Glass, tahun 1998, batas "detail belum dijelaskan" (jujur soal sumber), label "Ilustrasi buatan sendiri, bukan layar Thief", dan kalimat CTA standar owner.

## Berkas dan hash

- Naskah utama: /home/kantor/kantor/video/naskah-T-49.json. SHA256 b7341fb8e32ce957dee3549a2cac3ad9e5290adf15ba658254173f4b4e862aaa
- Teks VO: /home/kantor/kantor/video/naskah-T-49.txt. SHA256 fd3971501f58700660bc46395227d03294dae351e2a0e98818065242e14701d3. Isinya sama dengan field "naskah" (dibandingkan manual).
- Naskah final hasil/naskah-T-49-final.json: belum ada.
- Brief: /home/kantor/kantor/hasil/brief-T-49-late30-thief-light-gem-reels-20261209.md (memuat tabel Kebutuhan aset dan rencana 8 adegan).
- Bank pasangan brand (brand/pasangan-bahasa.md): tidak ada (dicek 2026-11-30). Folder aturan/ juga tidak ada. Yang dibaca: kitab-bahasa/pasangan.md (contoh netral).
- Aturan lain yang dibaca: brand/standar-reels.md, brand/late30-logo.md, brand/brief.md, brand/fakta.md, skill/anti-slop-indo.md, kitab-bahasa/ATURAN.md, sop/produksi-konten-mingguan.md, task/T-49 (status jalan).

## Sumber yang dibaca

**S1. Game Developer**, Chris Kerr (Contributor), 27 Feb 2018. URL: https://www.gamedeveloper.com/design/building-the-original-i-thief-s-i-revolutionary-stealth-system. Dibaca 2026-11-30 lewat WebFetch dua kali, kutipan kata per kata cocok di kedua pemanggilan. Catatan: WebFetch memakai model ringkas. Sebelum publish, owner bisa membuka artikel langsung untuk kutipan kata per kata.

- "One of the team members came up with the concept of a light gem that shows up at the bottom of the screen." Mendukung "permata kecil di bawah layar". Tidak ada kata "playtest".
- "It's just a user interface icon, but the light gem gets brighter or dimmer depending on how visibly hidden you are, and there's also an audio component." Mendukung mekanik (brief adegan 3, kalimat 3) dan komponen suara (kalimat 5). Artikel tidak merinci audio-nya.
- "The player is like 'why did the guard just detect me? I don't know. I don't know how hidden I am.'" Konteks pertanyaan di kalimat 2.
- "As a player, you got confused signals," explains Neurath. Konteksnya: "You didn't necessarily know what the guard was thinking, or how well you were hiding." Kutipan ini hanya terbaca lewat S1 (perantara).
- "Paul Neurath, the founder of Thief: The Dark Project developer Looking Glass Studios". Mendukung "pendiri Looking Glass".
- "...that charts the creation of the 1998 classic's revolutionary stealth system." Mendukung tahun 1998 (layar 7).
- Artikel menyebut "Ars Technica has posted a great video interview with Paul Neurath" dan "the full video over on Ars Technica's YouTube channel". Video itu belum dibuka (tidak ada URL dan tanggal).
- Tidak ada kalimat yang menyatakan light gem menentukan deteksi. Kata "caught" tidak ada.

**S2. Video Ars Technica.** Belum dibuka. Tidak dipakai sebagai sumber langsung.

**S3. Tahun Thief 1998.** Dari S1 ("1998 classic"). Tanggal persisnya tidak dipakai di naskah.

## Lembar cek

| No | Cek | Ya/tidak | Bukti (kalimat/layar, sumber) |
|---|---|---|---|
| 1 | Pola anti-slop (skill) | TIDAK | Kalimat 8 dan layar 7: ajakan template (pola 2). Kalimat 4 dan 5: terjemahan harfiah ("dapat sinyal", "komponen suara"). Layar 4: "detail tidak dijelaskan di sumber" (bahasa laporan). Kalimat 1: klaim tanpa sumber (pola 9). |
| 2 | Harga, promo, klaim ada di brand/fakta.md | Harga dan promo: YA (tidak ada). Klaim game: TIDAK | fakta.md (diupdate 2026-11-08) hanya memuat Auto Aja dan "Akun konten, gak jual produk". Tidak ada fakta game di sana. Klaim game dicek ke S1 (lihat P3). |
| 3 | Gaya sesuai brief, tidak ada larangan | TIDAK | Larangan brief (terbaik, inovasi, bajakan, SARA) tidak ada. Tapi "janji yang gak ada di fakta.md" dilanggar (kalimat 1). Kitab 6 dilanggar: "tampilkan" (kalimat 6) dan "uji" (kalimat 7) adalah perintah ketus. |
| 4 | Hook maks 8 kata, langsung ke inti | TIDAK | Kalimat 1 = 12 kata. Janji "yang nentuin kamu ketahuan" tidak sesuai S1. |
| 5 | Ajakan penutup spesifik ke konten ini | TIDAK | Kalimat 8 = kalimat standar owner (standar-reels poin 7). Tidak menyebut isi konten ini. |
| P1 | Hook dibayar penutup | TIDAK | Janji kalimat 1 tidak dibayar. Kalimat 6 sampai 8 hanya berisi saran dan CTA, tanpa hasil baru yang bersumber. |
| P2 | Minimal satu klaim dibaca dari URL | YA | S1 dibuka 2026-11-30. Penulis artikel (Chris Kerr), tanggal (27 Feb 2018), kutipan, dan konteks dicocokkan. |
| P3 | Setiap klaim cocok dengan sumber | TIDAK | Cocok: mekanik (brief adegan 3, kalimat 3), pendiri (kalimat 4), 1998 (layar 7), komponen suara (kalimat 5). Tidak cocok: "yang nentuin kamu ketahuan atau gak" (kalimat 1, layar 1). Perantara: kutipan Neurath (kalimat 4) hanya lewat S1, boleh dipakai dengan atribusi "menurut Game Developer" (perbaikan 3). |
| P4 | Tidak ada kutipan panjang | YA | Naskah memparafrasekan. Tidak ada kutipan lebih dari dua frasa. |
| P5 | Tidak ada "terbaik", "inovasi", "pertama", atau angka tak bersumber | YA | Skala "nol sampai seratus" (kalimat 6) dan "0 sampai 100" (layar 5) adalah saran yang diberi label. |
| P6 | Tidak ada logo, judul art, atau screenshot Thief; layar tidak menyalin UI game | YA | Teks layar polos. Label "Ilustrasi buatan sendiri, bukan layar Thief" ada di layar 1 sampai 3. |
| P7 | Bagian "Versi kamu" jelas saran | SEBAGIAN | Layar 5: YA ("Ini saran dari kami, bukan fakta dari sumber"). Audio (kalimat 6): TIDAK. Label "Versi kamu:" dibacakan seperti judul, dan tidak ada penanda saran di audio. |
| P8 | Register (aja/saja, gak/tidak, kamu/lu) | YA, dengan catatan | Konsisten: kamu, gak, udah, tau. Tidak ada aja/saja, lu, atau Anda. Campuran: "kelihatan" dan "tersembunyi" (kalimat 3), "terlihat" (kalimat 6). |
| P9 | Kalimat natural bahasa Indonesia santai | TIDAK | Kalimat 4, 5, 6, 7 (perbaikan 3 sampai 6). |
| P10 | Brand-safe | YA | Tidak ada bajakan, crack, atau tool ilegal. Tidak ada aset Thief. Kredit tampil. Rekaman Thief hanya boleh dengan izin owner. |
| P11 | Tabel Kebutuhan aset ada di naskah | TIDAK | Tabel hanya ada di brief. Naskah .txt dan .json tidak memilikinya (standar-reels, SOP). |
| P12 | Setiap angka menempel pada elemen visual | SEBAGIAN | Layar 5: "skala 0 sampai 100" hanya teks. Belum ada meteran atau skala visual. |
| P13 | cek-bahasa mode teks (VO) | YA (0 temuan) | Exit 0. Alat tidak menangkap kalimat 1 dan 4 sampai 8. Nol temuan bukan tanda lolos. |
| P14 | cek-bahasa mode --naskah | BELUM BISA | Exit 2: "brand, caption dan slide final wajib valid". hasil/naskah-T-49-final.json belum ada. |
| P15 | Tes baca keras | TIDAK | Kalimat 4, 5, 6, 7 membuat pendengar bertanya "maksudnya?" |
| P16 | Lebih dari setengah kalimat kena: tulis ulang dari awal | YA (kena) | VO 6 dari 8 kalimat kena. Layar 4 dari 7 adegan kena. |

## Perbaikan kalimat

Kalimat 2 (pertanyaan "Kenapa bisa ketahuan, padahal kira-kira udah sembunyi?") aman. Sumbernya ada ("I don't know how hidden I am"). Kalimat lain:

**1. Hook (kalimat 1; layar 1)**
- Kalimat asal: "Permata kecil di bawah layar ini yang nentuin kamu ketahuan atau gak."
- Masalah: (a) klaim "yang nentuin kamu ketahuan" tidak ada di S1 (cek 2, P3). S1 menyebut gem menjadi lebih terang atau redup "depending on how visibly hidden you are". (b) 12 kata, batas 8 (cek 4). (c) janji tidak dibayar penutup (P1). (d) Brief menulis hook "≤1 dtk", standar juga "≤1 dtk", sedangkan 12 kata kira-kira 5 dtk (perkiraan dari patokan SOP: 110 kata ≈ 47 sampai 49 dtk).
- Usulan: "Permata kecil ini nunjukin seberapa bagus kamu ngumpet." (8 kata). Sumber: "how visibly hidden you are" dan "how well you were hiding". Alternatif (7 kata): "Permata kecil ini nunjukin seberapa kelihatan kamu." Layar 1 ikut disamakan.

**2. Penutup tidak membayar janji (kalimat 6 sampai 8; layar 5 sampai 7)**
- Kalimat asal: "Lalu uji rasanya di game kamu sendiri." (kalimat 7). Sisa penutup berupa saran dan CTA.
- Masalah: penutup harus membayar janji hook dengan hasil baru yang bersumber (cek 4, P1, kitab 5 dan 8). Sekarang tidak ada hasil baru.
- Usulan (arah, Penulis yang menulis): sebelum saran, beri satu hasil baru dari S1. Contoh: "Dari artikelnya, pemain bisa lihat sekilas dan langsung tau kalau dirinya lagi ngumpet dengan bagus." (S1: "you could just quickly look at it and intuitively figure out 'oh, I'm really well hidden now.'") Sesudahnya baru saran (perbaikan 6) dan CTA (perbaikan 7).

**3. Kutipan Neurath (kalimat 4; layar 4)**
- Kalimat asal: "Paul Neurath, pendiri Looking Glass, bilang pemain dapat sinyal yang membingungkan."
- Masalah: (a) kutipan hanya terbaca lewat S1. Video Ars Technica belum dibuka, jadi atribusi harus "menurut Game Developer" (cek sumber, batas kutipan perantara). (b) Tes baca keras: "sinyal apa, membingungkan soal apa?" Konteksnya ada di S1 tapi tidak ditulis. (c) "dapat sinyal" adalah terjemahan harfiah dari "got confused signals".
- Usulan: "Menurut Game Developer, Paul Neurath, pendiri Looking Glass Studios, bilang, sebagai pemain, kamu dapat sinyal yang membingungkan. Kamu gak selalu tau penjaga lagi mikir apa, atau seberapa bagus kamu ngumpet." (S1: "As a player, you got confused signals," dan "You didn't necessarily know what the guard was thinking, or how well you were hiding.") Layar 4 disamakan dengan kalimat ini.

**4. Komponen suara (kalimat 5; layar 4)**
- Kalimat asal: "Ikon ini juga punya komponen suara." Layar 4: "Ikon ini juga punya komponen suara, detail tidak dijelaskan di sumber".
- Masalah: "komponen suara" adalah istilah tanpa penjelasan dan terjemahan dari "audio component" (tes baca keras: "komponen suara apa?"). Layar 4 memakai bahasa laporan, dan "sumber" tidak jelas bagi penonton. Batasnya (artikel tidak merinci) harus tetap ada.
- Usulan: VO "Ikon ini juga ada bagian suaranya, tapi artikelnya belum merincinya." Layar 4: "Ikon ini juga ada bagian suaranya. Artikelnya belum merinci."

**5. Saran "Versi kamu" (kalimat 6; layar 5)**
- Kalimat asal: "Versi kamu: tampilkan satu ikon yang nunjukin seberapa terlihat pemainmu, dari nol sampai seratus." Layar 5: "Versi kamu untuk game stealth buatanmu" dan "Ini saran dari kami, bukan fakta dari sumber".
- Masalah: (a) label "Versi kamu:" dibacakan seperti judul. (b) "tampilkan" adalah perintah ketus (kitab 6). (c) audio tidak menandai saran, hanya layar yang menandai. (d) "game stealth" tanpa penjelasan (kitab 4). (e) layar memakai "sumber", audio memakai "artikel". Samakan. Isi sarannya sendiri benar dan tidak perlu dihapus.
- Usulan: "Kalau kamu lagi bikin game stealth, yang intinya ngumpet dari musuh, coba tampilkan satu ikon yang nunjukin seberapa kelihatan pemainmu, dari nol sampai seratus. Ini saran kami, bukan fakta dari artikel." Layar 5 disesuaikan dengan kalimat ini.

**6. Perintah ketus (kalimat 7; layar 6)**
- Kalimat asal: "Lalu uji rasanya di game kamu sendiri." Layar 6: "Lalu uji rasanya di game kamu sendiri".
- Masalah: perintah ketus (kitab 6). "uji rasanya" janggal (tes baca keras: "rasanya gimana?").
- Usulan: "Lalu coba cek di game kamu sendiri, pemain langsung ngerti gak seberapa kelihatan dia?" Layar 6: "Coba cek di game kamu sendiri."

**7. Ajakan penutup (kalimat 8; layar 7)**
- Kalimat asal: "Follow atau repost postingan ini biar yang lain tau juga!" Layar 7: "FOLLOW ATAU REPOST POSTINGAN INI BIAR YANG LAIN TAU JUGA!"
- Masalah: cek 5 dan pola 2. Kalimat ini sama untuk semua reels dan tidak spesifik. Kalimat ini standar owner (standar-reels poin 7), jadi jangan dibuang. Cukup tambah satu kalimat spesifik sebelumnya. Catatan: formula SOP 29/11 juga minta ajakan "simpan buat nanti" ditambahkan. Itu tidak sama dengan standar. Owner atau manajer yang memutuskan.
- Usulan: "Pernah ngerasa ketahuan padahal udah ngumpet? Follow atau repost postingan ini biar yang lain tau juga!" (pertanyaan dari pengalaman sendiri, kitab 8). Layar 7 disamakan.

**8. Register (kalimat 2, 3, 6; layar 3, 5), ringan**
- Kalimat asal: "Ikon itu makin terang kalau kamu makin kelihatan, dan meredup kalau kamu tersembunyi." Juga kalimat 2 "udah sembunyi" dan kalimat 6 "seberapa terlihat".
- Masalah: campuran "kelihatan" (santai) dengan "tersembunyi" (baku). "sembunyi" dan "terlihat" juga dipakai bergantian. Tes baca keras: "tersembunyi" terdengar seperti tulisan.
- Usulan: "Ikon itu makin terang kalau kamu makin kelihatan, dan makin redup kalau kamu makin ngumpet." Kalimat 2 menjadi "padahal kira-kira udah ngumpet?". Kalimat 6 menjadi "seberapa kelihatan pemainmu". Pakai satu pilihan sampai selesai.

**9. Kredit sumber (layar 4 dan 7)**
- Kalimat asal: layar 4 "Sumber: Game Developer, 27 Feb 2018, Chris Kerr. Ars Technica, wawancara Neurath". Layar 7 "Sumber: Game Developer 2018, Ars Technica, Thief: The Dark Project (Looking Glass, 1998)".
- Masalah: Ars Technica tidak dibuka dan tidak punya URL atau tanggal. S1 hanya menyebut videonya ada, jadi Ars tidak boleh menjadi sumber kutipan. Tahun 1998 dari S1 boleh dipakai.
- Usulan: layar 4 "Sumber: Game Developer, 27 Feb 2018, Chris Kerr (kutipan Paul Neurath dari artikel ini)." Layar 7 "Sumber: Game Developer, 27 Feb 2018. Thief: The Dark Project, Looking Glass Studios, 1998."

**10. Nama game belum disebut di audio (ringan)**
- Kalimat asal: tidak ada kata "Thief" di VO. Nama game hanya muncul di label layar 1 sampai 3 dan kredit layar 7.
- Masalah: penonton yang mendengar tanpa melihat layar tidak tahu game apa yang dibahas.
- Usulan (opsional): kalimat 3 menjadi "Di Thief, ikon itu makin terang kalau kamu makin kelihatan, dan makin redup kalau kamu makin ngumpet." Sumber: judul game di S1.

## Gerbang naskah (bukan kalimat)

**G1. Tabel Kebutuhan aset.** Wajib ada di naskah (standar-reels, SOP 28/11). Sekarang hanya di brief. Penulis salin ke naskah (.md) dan ringkas di task T-49. Kolom: adegan, aset, sumber, lisensi/izin, siapa, status, cadangan.

**G2. Bukti gerak.** Naskah tidak menulis gerak di adegan mana pun. Brief punya gerak di brief adegan 3 dan 6, tapi brief adegan 6 ("Satu ikon kecil menggantikan tebak-tebakan. Animasi: penjaga menoleh, permata menyala") tidak ada di naskah. Brief menyebut ilustrasi sendiri "bukti utama gerak", padahal standar poin 2 melarang ilustrasi sendiri jadi satu-satunya bukti. Ide aset mekanik membolehkan visual digambar sendiri dengan gerak kalau rekaman tidak ada, tapi tidak boleh ikon statis. Rekaman Thief belum diminta owner. Keputusan owner: minta rekaman dengan izin, atau pakai ilustrasi bergerak sebagai fallback yang dicatat. Apa pun pilihannya, naskah harus menulis gerak per adegan.

**G3. Naskah final.** Buat hasil/naskah-T-49-final.json dengan brand, caption, dan slide (teks serta sumber) supaya mode --naskah bisa jalan. Caption belum ada di naskah sekarang.

**G4. Fakta game belum ada di brand/fakta.md.** Cek 2 belum bisa ditelusuri ke sana. Keputusan owner atau manajer: menambah bagian fakta game (dengan URL dan tanggal akses), atau menerima S1 sebagai daftar fakta yang boleh dipakai. Satpam tidak menambah fakta.

**G5. Sumber kedua dan tanggal Ars.** Sumber kedua untuk light gem belum ada (brief: "masih harus dicek"). Tanggal wawancara Ars Technica belum dicek, padahal task T-49 meminta itu sebelum naskah final. Pilihan: pakai atribusi GD saja (perbaikan 3 dan 9), atau Penulis beri URL Ars dan Satpam membukanya ulang.

**G6. Durasi hook.** Brief menulis "Hook (≤1 dtk, 1 kalimat)" tapi adegan 1 tertulis "0–3 dtk". SOP menulis "hook 3 detik", dan standar menulis "≤1 dtk". Angka-angka ini perlu diselaraskan owner. Untuk sekarang, Penulis cukup membuat hook ≤8 kata (perbaikan 1).

**G7. Angka visual.** Layar 5: skala "0 sampai 100" hanya teks. Sutradara perlu meteran visual supaya angka menempel pada sesuatu yang kelihatan.

## Cek bahasa dan tes baca keras

- Mode teks, video/naskah-T-49.txt: 0 temuan, exit 0. Alat tidak menangkap hook, perintah ketus, atau terjemahan, jadi nol temuan bukan tanda lolos.
- Mode --naskah, video/naskah-T-49.json: exit 2 ("brand, caption dan slide final wajib valid"). Belum bisa dijalankan.
- Layar tidak dijalankan lewat alat. Dicek manual.
- Tes baca keras (manual, sekitar 80 kata): kalimat 4, 5, 6, 7 membuat pendengar bertanya "maksudnya?" (perbaikan 3 sampai 6). Kalimat 1 terdengar seperti orang bicara, tapi janjinya salah.
- Durasi: sekitar 80 kata, perkiraan 35 dtk dari patokan SOP (110 kata ≈ 47 sampai 49 dtk). Belum diukur TTS.

## Catatan lain

- Nama file task/T-49-late30-mark-of-the-ninja-reels-20261209.md masih memakai nama topik lama (Mark of the Ninja). Isinya sudah Thief. Manajer yang mengganti nama.
- Aturan tag akun tokoh (SOP 28/11) khusus autoaja, jadi bukan cek untuk naskah ini. Paul Neurath tidak di-tag di naskah ini.

## Langkah berikut

1. Penulis menulis ulang dari awal. Tabel Kebutuhan aset dan gerak per adegan masuk ke naskah.
2. Owner memutuskan tiga hal: fallback gerak (G2), status fakta game di fakta.md (G4), dan ajakan "simpan" (perbaikan 7).
3. Setelah revisi, jalankan python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-49-final.json dan cek teks biasa. Lalu Satpam putaran 2 (maks 3). Kalimat baru dicek lagi ke S1.
4. Naskah belum boleh diteruskan ke Desainer atau Sutradara sebelum lolos.
