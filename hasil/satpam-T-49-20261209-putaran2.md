# Satpam T-49: naskah reels late30 mekanik light gem (Thief), putaran 2

Tanggal cek: 2026-11-30. Pemeriksa: Satpam. Putaran 2 dari maks 3. Putaran 1: BELUM LOLOS (hasil/satpam-T-49-20261209-putaran1.md).

Penomoran: "kal N" = kalimat ke-N di teks VO (10 kalimat, dihitung dari tanda baca). "adegan N" = adegan N di naskah md. "layar N" = layar N di video/naskah-T-49.json (7 layar, nomornya sama dengan adegan).

## Verdict

**BELUM LOLOS.** Kembali ke Penulis dengan perbaikan P1–P12. Kalimat yang kena: VO 3 dari 10, layar 3 dari 7. Karena kurang dari setengah, perbaikannya bertarget, bukan tulis ulang dari awal.

Yang sudah benar: hook 8 kata dan janjinya bisa dibayar dari S1; penutup (kal 6) membayar janji itu; atribusi ke Game Developer benar; Ars Technica sudah tidak dipakai.

Yang memblokir lolos:
1. Gerak adegan 5 ("permata menyala tanda aman") bertentangan dengan mekanik dan dengan kalimat sendiri (cek 13, P1).
2. Arah terang/redup (kal 3, layar 3) tidak tertulis di S1 (cek 8, P2).
3. Bukti gerak nyata belum ada. Ilustrasi sendiri jadi satu-satunya bukti (cek 14, keputusan O1).
4. Durasi hook bertentangan dengan standar-reels (keputusan O2).
5. Fakta game belum ada di brand/fakta.md (cek 2, keputusan O3).
6. Naskah final JSON dan caption belum ada (cek 20 dan 23, P12).
7. Terjemahan dan istilah tanpa penjelasan: kal 4, kal 7, layar 5 (cek 1, 3c, 11, 18).

## Berkas dan hash

| Berkas | Peran | SHA256 |
|---|---|---|
| /home/kantor/kantor/video/naskah-T-49.txt | teks VO (satu-satunya yang dibacakan) | 012c778f3f2ca8667ea16cf8335c3ac6624cc9034ea9037e3cc5c7043ab48cb2 |
| /home/kantor/kantor/video/naskah-T-49.json | teks layar (7 layar) | 4bea2ea3e82d761495f484c14728a4e545f545e0ee7db170cd3ca29f7d5d3872 |
| /home/kantor/kantor/hasil/naskah-T-49-20261209.md | naskah lengkap, gerak, tabel Kebutuhan aset | 508e740625ecfc970931ddd0d96b83c61dea69312db059ecddb115ec95d698ee |
| /home/kantor/kantor/hasil/naskah-T-49-final.json | naskah final (brand, caption, slide) | belum ada |

Hash berbeda dari putaran 1 (txt fd397150…, json b7341fb8…), jadi yang dicek adalah versi 2.

Acuan lain: brief /home/kantor/kantor/hasil/brief-T-49-late30-thief-light-gem-reels-20261209.md; task /home/kantor/kantor/task/T-49-late30-mark-of-the-ninja-reels-20261209.md (status jalan).

Bank pasangan brand: /home/kantor/kantor/brand/pasangan-bahasa.md tidak ada, dan folder aturan/ juga tidak ada (dicek 2026-11-30). Yang dibaca: kitab-bahasa/ATURAN.md dan kitab-bahasa/pasangan.md (contoh netral).

## Sumber yang dibaca

**S1. Game Developer**, Chris Kerr, 27 Feb 2018. URL: https://www.gamedeveloper.com/design/building-the-original-i-thief-s-i-revolutionary-stealth-system. Dibaca 2026-11-30 lewat WebFetch dua kali di putaran ini. Kutipan yang dicocokkan:
- P7 (persis): "One of the team members came up with the concept of a light gem that shows up at the bottom of the screen."
- P7 (sebagian, persis): "...the light gem gets brighter or dimmer depending on how visibly hidden you are", dan "there's also an audio component."
- P7 (utuh): "That really helped, and you could just quickly look at it and intuitively figure out 'oh, I'm really well hidden now.'"
- P3 (inti): "As a player, you got confused signals," explains Neurath.
- P3 (utuh): "You didn't necessarily know what the guard was thinking, or how well you were hiding."
- P1 (sebagian): "the 1998 classic's revolutionary stealth system".
- Byline: Chris Kerr. Tanggal: February 27, 2018.
- Pendiri Looking Glass Studios: dari putaran 1 (kutipan verbatim tercatat di sana), tidak diulang di putaran ini.

Kutipan dari dua WebFetch konsisten. Pemanggilan kedua secara eksplisit menyebut arah terang/redup tidak disebut di artikel. Pemanggilan pertama hanya memuat "depending on how visibly hidden you are" tanpa arahnya. Keterbatasan: WebFetch membatasi kutipan 125 karakter dan memakai model ringkas. Untuk kata per kata, owner bisa membuka artikel langsung.

Tidak dipakai: video Ars Technica (belum dibuka, tanggal belum dicek). Naskah v2 tidak menyebut Ars, jadi cek tanggal Ars tidak diperlukan selama atribusi tetap ke Game Developer.

## Cek bahasa dan tes baca keras

- `python3 alat/cek-bahasa.py video/naskah-T-49.txt` → "0 temuan. Nol temuan tetap perlu tes baca keras." (exit 0). Alat tidak menangkap "dapat sinyal", "game stealth", "sudah/udah", "dengan bagus", dan teks layar. Nol temuan bukan tanda lolos.
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-49-final.json` → exit 2: "Input belum valid: [Errno 2] No such file or directory: 'hasil/naskah-T-49-final.json'". BELUM BISA. Naskah final belum ada.
- Tes baca keras: dibaca Satpam sendiri, bukan dengan pendengar awam dan belum TTS. Kalimat yang bikin "maksudnya?": kal 4 ("sinyal apa?") dan kal 7 (game stealth belum dijelaskan; "seberapa kelihatan pemain" janggal tanpa kata ganti). Janggal ringan: kal 6 dan layar 5. Kalimat lain terdengar seperti orang bicara.
- Durasi: 95 kata (dihitung Satpam). Perkiraan ±41 dtk dengan patokan SOP (110 kata ≈ 47–49 dtk, sop/produksi-konten-mingguan.md). Belum diukur TTS.

## Tabel cek

| No | Cek | Ya/tidak | Bukti (kalimat/adegan, sumber) |
|---|---|---|---|
| 1 | Pola anti-slop (skill/anti-slop-indo.md) | TIDAK | Pola 3 (terjemahan): kal 4 "pemain dapat sinyal yang membingungkan" (S1 P3: "got confused signals"); layar 4 sama. Campur ejaan (kitab 3, pola 5): layar 5 "sekilas sudah bisa tau" vs "udah" di kal 2 dan 9. Pola 2 (ajakan template): kal 10 dan layar 7 "Follow atau repost postingan ini biar yang lain tau juga!". Kena, tapi standar-reels poin 7 (owner 20/11) mewajibkannya, jadi tidak dibuang. Kal 9 membuatnya spesifik. Pola lain tidak ditemukan (dicek lewat alat dan manual: "hal ini", "dimana", "menariknya", "faktanya", "wkwk", "terbaik", klaim tanpa sumber). |
| 2 | Harga, promo, klaim ada di brand/fakta.md | TIDAK untuk klaim game; YA untuk harga dan promo | Harga dan promo: tidak ada di naskah (fakta.md: "(gak ada promo)", late30 "gak jual produk"). Klaim game: fakta.md tidak memuatnya. Klaim game hanya bersumber dari S1, yang dipakai atas penugasan dan task T-49 (30/11: "Sumber utama Game Developer 27 Feb 2018, sudah dibaca langsung"). Lihat O3. |
| 3a | Gaya sesuai brief late30 | YA | Santai dan rapi. English hanya "stealth", "follow", "repost". Tidak berlebihan. |
| 3b | Larangan brief | YA | Tidak ada "terbaik", "nomor 1", "inovasi", "pertama", "playtest", bajakan, SARA. Janji di luar fakta.md: lihat cek 2. |
| 3c | Kitab bahasa (ATURAN 1–9) | TIDAK | Aturan 4 (istilah dijelaskan): kal 7 "game stealth" tanpa penjelasan. Aturan 7 (terjemahan): kal 4 "pemain dapat sinyal yang membingungkan". Aturan 1 (kalimat lengkap): layar 5 "Dari artikelnya: sekilas sudah bisa tau lagi ngumpet dengan bagus" berbentuk telegram. |
| 4 | Hook kal 1 maksimal 8 kata, langsung ke inti | YA | "Permata kecil ini nunjukin seberapa bagus kamu ngumpet." = 8 kata. Langsung ke inti. Catatan durasi: ±3,5 dtk, tidak memenuhi standar ≤1 dtk (O2). |
| 5 | Janji hook dibayar penutup dengan hasil dari sumber (pagar) | YA | Janji kal 1 dibayar kal 6: "Dari artikelnya, kamu bisa tau sekilas kalau lagi ngumpet dengan bagus." Sumber S1 P7: "you could just quickly look at it and intuitively figure out 'oh, I'm really well hidden now.'" Ini hasil baru, bukan pengulangan. Kal 7–8 saran, kal 9–10 ajakan. Kal 2 (pertanyaan) dijawab sebagian di kal 3–5, dan itu bukan janji utama. |
| 6 | Ajakan penutup spesifik ke konten ini | YA | Kal 9 "Pernah ngerasa ketahuan padahal udah ngumpet?" menanyakan pengalaman yang sama dengan isi konten (kitab 8). Kal 10 adalah CTA standar owner. Layar 7 sama. |
| 7 | Saran ditandai jelas | YA | Saran di kal 7. Label di kal 8: "Ini saran, bukan fakta." (bukan kal 7 seperti yang disebut permintaan). Layar 6: "SARAN, BUKAN FAKTA". Skala 0–100 juga berlabel saran (layar 6). |
| 8 | Tiap klaim di VO dan layar ditelusuri ke S1 | TIDAK (1 klaim) | Cocok: kal 1 dan layar 1 (ketergantungan "how visibly hidden you are"); kal 4 dan layar 4 (atribusi "Menurut Game Developer", "As a player, you got confused signals" dari Neurath); kal 5 (P3); kal 6 (P7, payoff); layar 4 "bagian suara" (P7 "audio component"); layar 7 "1998" (P1) dan Thief: The Dark Project. TIDAK cocok: kal 3 dan layar 3 "makin terang kalau kamu makin kelihatan, dan makin redup kalau kamu makin ngumpet". S1 hanya menyebut ikon berubah "depending on how visibly hidden you are" tanpa arahnya (WebFetch kedua: "arah tidak disebut eksplisit"). Arah ini ada di catatan task 30/11 ("makin terang makin kelihatan"), tapi itu catatan owner, bukan sumber publik. Ini kesimpulan wajar, bukan kutipan. Lihat P2. |
| 9 | Atribusi Neurath benar; tidak ada kutipan panjang | YA | Kal 4: "Menurut Game Developer, Paul Neurath bilang ..." (parafrase, tanpa tanda kutip). Layar 4: "Sumber: Game Developer, 27 Feb 2018, Chris Kerr". Tidak ada kutipan lebih dari satu frasa. Catatan: layar 4 menulis "(kutipan dari artikel ini)" untuk terjemahan (P4). |
| 10 | Register: aja/saja, gak/tidak, kamu/lu, udah/sudah, tau/tahu, kelihatan/terlihat | TIDAK | VO konsisten: kamu, gak, udah, tau, kelihatan, ngumpet. Tidak ditemukan aja/saja, lu, atau Anda. Campuran yang dikutip: "sudah" di layar 5 (JSON) dan md adegan 5 ("sekilas sudah bisa tau") serta md Kebutuhan aset ("sudah cukup") vs "udah" di kal 2 dan 9. "terlihat" di md adegan 3 ("sesuai jarak terlihat") vs "kelihatan" di kal 3 dan 7. "tidak" dan "tahu" di md (Kebutuhan aset: "tidak dipakai tanpa izin owner"; catatan: "tidak melihat layar tetap tahu") vs "gak" dan "tau". |
| 11 | Kalimat natural bahasa Indonesia (tes baca keras) | TIDAK | Kal 4 "pemain dapat sinyal yang membingungkan" (sinyal apa?). Kal 7 "Kalau kamu bikin game stealth, coba satu ikon yang nunjukin seberapa kelihatan pemain" (game stealth belum dijelaskan; "seberapa kelihatan pemain" janggal). Ringan: kal 6 "ngumpet dengan bagus", layar 5 bentuk telegram. Perbaikan: P3, P5, P6, P7. |
| 12 | Brand-safe: tanpa logo, art, atau screenshot Thief; kredit; label gambar sendiri | YA untuk aset Thief; TIDAK untuk label di layar 4 dan 5 | Tidak ada logo, art, atau screenshot Thief. Tidak ada bajakan, crack, atau tool ilegal. Kredit tampil di layar 4 dan 7. Label "Ilustrasi buatan sendiri, bukan layar Thief" ada di layar 1, 2, 3, dan 6. Layar 4 (permata bergerak) dan layar 5 (sosok pemain diam di bayangan) juga memuat gambar sendiri tanpa label. Lihat P4 dan P7. Rekaman Thief belum ada dan hanya boleh dengan izin owner (O1). md menulis "game milik owner", belum dikonfirmasi owner. |
| 13 | Tabel Kebutuhan aset dan gerak per adegan ada dan konsisten dengan layar | TIDAK | Ada: tabel 7 kolom sesuai standar-reels, dan gerak per adegan. Tidak lengkap: adegan 2 (sosok penjaga menoleh) dan adegan 4 (permata kecil di pojok bergerak pelan) tidak punya baris aset. Tidak konsisten: adegan 5 "permata menyala tanda aman" bertentangan dengan kal 3 dan layar 3 (terang = kelihatan) dan dengan kal 6 ("ngumpet dengan bagus"). "Tanda aman" tidak ada di sumber. Adegan 3 "sesuai jarak terlihat" tidak sesuai mekanik (keterlihatan, bukan jarak). Perbaikan: P1, P8, P9. |
| 14 | Bukti gerak nyata (standar-reels poin 2) | TIDAK (gerbang) | Tidak ada rekaman gameplay. Ilustrasi sendiri jadi satu-satunya bukti: md Kebutuhan aset "Cadangan: — bukti utama gerak ada di sini" dan "animasi sendiri (sudah cukup)". Standar poin 2: "Ilustrasi yang digambar sendiri boleh melengkapi, TIDAK boleh jadi satu-satunya bukti." Ide aset mekanik game membolehkan gambar bergerak kalau tidak ada rekaman, dan itu bertentangan dengan poin 2. Keputusan ada di owner (O1). Md menulis keputusan ini "tidak menghalangi produksi", tapi untuk lolos ia menghalangi. |
| 15 | Tipe dan jangkar tiap layar (paragraf saja gagal) | YA | 7 layar, masing-masing punya teks pendek dan visual atau tipe kartu: judul (1, 2), teks dan ikon (3), kartu sumber (4), teks dan sosok (5), SARAN dan meteran (6), lockup dan ajakan (7). Tidak ada paragraf. |
| 16 | Angka menempel pada elemen visual | YA dengan syarat | "Skala 0 sampai 100" (layar 6) menempel pada meteran gambar sendiri (md adegan 6: "Angka menempel di meteran"). Syarat: meteran menampilkan label 0 dan 100 yang kelihatan. Angka ini berlabel SARAN. |
| 17 | Tanpa "terbaik", "inovasi", "pertama", angka tak bersumber | YA | Tidak ditemukan. Angka lain: 1998 dan 27 Feb 2018 (S1). Angka 0–100 berlabel saran. |
| 18 | Istilah dijelaskan saat pertama muncul (kitab 4) | TIDAK | "game stealth" (kal 7). Istilah lain ("sinyal", "bagian suara") cukup jelas. "light gem" tidak dipakai. |
| 19 | cek-bahasa VO | YA (0 temuan), tapi bukan tanda lolos | Exit 0, 0 temuan. Lihat bagian cek bahasa. |
| 20 | cek-bahasa mode naskah final | BELUM BISA | Exit 2, hasil/naskah-T-49-final.json belum ada. Gerbang G3 belum terpenuhi. |
| 21 | Lebih dari setengah kalimat kena (tulis ulang dari awal) | TIDAK (tidak terpicu) | VO kena 3 dari 10 kalimat (4, 7, 10; kal 6 ringan). Layar kena 3 dari 7 (4, 5, 7). Perbaikan bertarget. |
| 22 | Sumber dibaca: URL, kutipan, konteks, tanggal akses dicatat (pagar) | Satpam: YA. Naskah: TIDAK | Satpam membaca S1 dengan WebFetch 2026-11-30, dua kali. Naskah md belum mencatat URL, tanggal akses, dan konteks kutipan. P10. |
| 23 | Caption dan lembar sumber | TIDAK | Caption belum ada. Lembar sumber belum ada. P12. |
| 24 | Hook diuji orang asing (berhenti scroll, tahu dapat apa) | BELUM DIUJI | Belum ada pendengar awam. Penilaian Satpam: kal 1 berupa janji (bukan instruksi polos), dan janji itu dibayar kal 6. Tes dengan orang asing tetap perlu sebelum publish. |

## Perbaikan untuk Penulis (P1–P12)

Penulis yang menulis ulang. Satpam tidak mengubah naskah. Contoh di bawah adalah arah, bukan kalimat final.

P1. Adegan 5 (md): hapus "permata menyala tanda aman". Dasarnya: kal 3 dan layar 3 (terang = kelihatan), dan kal 6 ("ngumpet dengan bagus"). Arah: saat pemain di bayangan, permata tetap redup; pandangan sekilas ke permata tidak menyalakannya. Jangan pakai "tanda aman" (tidak ada di S1). [cek 13, 8]

P2. Kal 3 dan layar 3 (arah terang/redup): samakan dengan kata S1 supaya klaimnya bisa ditelusuri. Contoh arah: kal 3 "Di Thief, ikon ini berubah terang atau redup sesuai seberapa kelihatan kamu ngumpet." Layar 3: "Ikon berubah terang atau redup sesuai seberapa kelihatan kamu ngumpet." Gerak adegan 3, 5, dan 6 boleh tetap menampilkan perubahan, dan md mencatatnya sebagai ilustrasi mekanik. Alternatif: cari sumber yang menyebut arahnya, lalu Satpam buka ulang. [cek 8; pagar: lemahkan kalimat utama]

P3. Kal 4 "pemain dapat sinyal yang membingungkan": terjemahan harfiah dari "as a player, you got confused signals" (S1 P3). Arah: tulis bahwa sinyal yang diterima pemain itu membingungkan. Atribusi "Menurut Game Developer, Paul Neurath bilang ..." tetap. Jangan tambah "sering" atau kata lain yang tidak ada di S1. [cek 1 pola 3, cek 11]

P4. Layar 4: samakan dengan P3. Label "(kutipan dari artikel ini)" jadi "(terjemahan dari artikel ini)", karena teksnya terjemahan bebas. Tambah label "Ilustrasi buatan sendiri, bukan layar Thief" karena layar ini memuat permata gambar sendiri. "Artikel belum merinci" boleh diganti kalimat yang lebih santai, mis. "Artikelnya belum ngejelasin detailnya." [cek 1, 9, 12]

P5. Kal 6 "dengan bagus": hampir terjemahan harfiah dari "well hidden" (S1 P7). Disarankan, bukan wajib. Arah: "udah ngumpet dengan baik" atau kalimat lain, asal pesannya tetap bisa tau sekilas dan tidak menambah fakta. [cek 1, 11]

P6. Kal 7 "game stealth": jelaskan sekali dengan kata sehari-hari, mis. "game yang intinya ngumpet dari musuh". Kal 7 dan layar 6: "seberapa kelihatan pemain" jadi "seberapa kelihatan pemainmu" (kamu/mu konsisten). [cek 3c, 11, 18]

P7. Layar 5: "Dari artikelnya: sekilas sudah bisa tau lagi ngumpet dengan bagus" jadi kalimat lengkap dan pakai "udah", samakan dengan kal 6 setelah P5. Tambah label "Ilustrasi buatan sendiri, bukan layar Thief" karena layar memuat sosok pemain dan permata gambar sendiri. Gerak adegan 5 ikut P1. [cek 3c, 10, 12]

P8. md Kebutuhan aset: tambah baris untuk adegan 2 (sosok penjaga menoleh, gambar sendiri) dan adegan 4 (permata kecil di pojok bergerak pelan, gambar sendiri). Isi kolom aset, sumber, lisensi, siapa, status, dan cadangan. [cek 13]

P9. md adegan 3: "sesuai jarak terlihat" jadi "sesuai seberapa kelihatan pemain" (mekanik soal keterlihatan, bukan jarak). Ragam di md disamakan dengan VO (gak, tau, kelihatan, udah). [cek 10, 13]

P10. md dan lembar sumber mencatat: URL https://www.gamedeveloper.com/design/building-the-original-i-thief-s-i-revolutionary-stealth-system, penulis Chris Kerr, terbit 27 Feb 2018, tanggal akses 2026-11-30, serta kutipan atau parafrase yang dipakai beserta konteksnya (P3 dan P7 artikel). [pagar: URL, kutipan, konteks, tanggal akses]

P11. md: tambah kolom waktu per adegan (perkiraan, ditandai). Ini dibutuhkan untuk standar poin 4 (hal baru tiap 1–2,5 dtk) dan batas durasi brief (≤45 dtk). Ukur TTS saat VO sudah ada. [cek 8; standar poin 4]

P12. Buat hasil/naskah-T-49-final.json (brand, caption, slide dengan teks dan sumber) untuk mode --naskah. Caption memuat sumber dan batasnya (artikel belum merinci bagian suara), sesuai aturan lembar sumber. Setelah P1–P11 dan keputusan O1–O3, jalankan lagi cek-bahasa (teks VO dan --naskah), lalu tes baca keras. Catat hash baru. Satpam putaran 3 membaca ulang kalimat yang berubah. [cek 20, 23]

## Keputusan owner

Pertanyaan ini tidak bisa dijawab Penulis atau Satpam.

O1 (memblokir): bukti gerak nyata, standar-reels poin 2.
- (a) Minta rekaman gameplay Thief dari owner, 5–8 dtk ikon berubah, dengan izin atau milik owner. Rekomendasi Satpam.
- (b) Izinkan tertulis bahwa reels ini memakai ilustrasi bergerak sebagai satu-satunya bukti. Ini penyimpangan dari standar poin 2 dan harus dicatat di md.

O2 (memblokir): durasi hook. Standar-reels (owner 20/11): ≤1 dtk. Formula SOP (owner 29/11): "hook 3 detik". Brief: ≤1 dtk, tapi adegan 1 tertulis 0–3 dtk. Kal 1 (8 kata) sekitar 3,5 dtk.
- (a) Hook 3 detik, kal 1 tetap. Rekomendasi Satpam, sesuai formula 29/11.
- (b) Hook ≤1 dtk. Hook ditulis ulang oleh Penulis.

O3 (memblokir): sumber fakta game. S1 dipakai atas penugasan dan task T-49 (30/11). Brief melarang janji yang tidak ada di brand/fakta.md.
- (a) Tambah bagian fakta game ke brand/fakta.md dengan URL dan tanggal akses. Rekomendasi Satpam.
- (b) Tetap pakai S1 tanpa menambah fakta.md. Itu berarti larangan brief dilonggarkan untuk reels ini. Sumber kedua untuk light gem (diminta brief) tetap belum ada.

O4 (tidak memblokir): ajakan penutup. Standar-reels poin 7 (follow/repost, owner 20/11) dipakai sekarang. Formula SOP 29/11 minta tambah "simpan buat nanti" (dugaan, belum diuji).
- (a) Tetap standar. Rekomendasi Satpam.
- (b) Tambah "simpan buat nanti".

O5 (tidak memblokir): tag akun tokoh. SOP (owner 28/11) menulis aturan ini untuk "konten autoaja". Memori owner 28/11 menulis "tiap konten yang membahas orang terkenal". Naskah menyebut Paul Neurath.
- (a) Tidak di-tag; aturan khusus autoaja. Rekomendasi Satpam, sesuai SOP.
- (b) Berlaku juga untuk late30. Riset akun resmi Paul Neurath dulu (ada dan resmi). Jangan mengarang handle.

## Catatan (tidak memblokir)

- Putaran 1 ke 2, yang sudah benar: hook 8 kata (dari 12), janji ada di S1, penutup membayar janji (kal 6), Ars Technica dihapus dari naskah, atribusi "Menurut Game Developer" dipakai, "komponen suara" diganti "bagian suara" di layar, "coba" menggantikan perintah ketus, dan label saran ada.
- Penomoran kalimat: VO sekarang 10 kalimat. Putaran 1 menghitung 8 kalimat untuk versi lama.
- Permintaan menyebut "kalimat 7 'Ini saran, bukan fakta'". Di teks ini, kalimat itu ada di kal 8.
- Layar 4 menyebut "Ikon juga punya bagian suara", sedangkan VO tidak. Itu sah, karena layar memuat batas sumber.
- Tes baca keras belum dilakukan dengan pendengar awam atau TTS. Ini perlu sebelum final.
- Task T-49 meminta cek tanggal Ars dan kalimat persis Neurath sebelum naskah final. Naskah v2 hanya atribusi ke Game Developer, jadi itu tidak wajib selama atribusi tetap. Ini catatan untuk manajer.
- md menulis "Keputusan owner ... tidak menghalangi produksi". Untuk lolos, O1–O3 menghalangi. Naskah belum boleh diteruskan sebagai final ke Sutradara sebelum lolos.
- Nama file task masih memakai "mark-of-the-ninja" (catatan putaran 1, belum diganti).

## Langkah berikut

1. Penulis kerjakan P1–P9 sekarang. P10–P12 menunggu keputusan owner bila perlu.
2. Owner jawab O1–O3 (memblokir). O4–O5 boleh menyusul.
3. Penulis buat hasil/naskah-T-49-final.json. Satpam jalankan cek-bahasa (teks VO dan --naskah) dan tes baca keras, lalu putaran 3 (maks).
