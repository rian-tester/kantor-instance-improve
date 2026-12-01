# Satpam T-49 v2: naskah reels late30 "light gem" Thief, putaran 1 (v2)

Tanggal cek: 2026-11-30. Pemeriksa: Satpam naskah. Yang dicek naskah v2, sebelum VO dan render dibuat. Visual tidak dinilai karena video belum dirender. v1 tidak dipakai. Putaran 1–3 v1 hanya dibaca sebagai pelajaran.

Penomoran: K1–K12 = kalimat VO di video/naskah-T-49-v2.txt. Kalau dipisah per titik, tanda tanya, dan tanda seru, jumlahnya 12, bukan 13. Angka 13 kemungkinan muncul karena titik dua di K4 atau K7 dihitung sebagai batas kalimat. L1–L8 = teks layar adegan 1–8 di JSON. S1 = artikel Game Developer.

## Verdict

**LOLOS DENGAN CATATAN.** Tidak ada temuan BERAT. Semua klaim di VO dan layar bisa ditelusuri ke S1, atau ditandai sebagai saran, ilustrasi, klip, atau kredit. Urutan masalah, solusi, lalu hasil sudah sama dengan artikel, dan masalah konteks kutipan di v1 sudah beres.

Syarat sebelum VO direkam:
- **P1 (SEDANG, hook):** "masalah stealth" lebih luas daripada yang dibilang artikel. Hook juga 11 kata, sekitar 3,5 dtk, jadi lewat batas 3 dtk di formula 29/11. Paling murah dibereskan sekarang, sebelum ada audio.
- **P2 (SEDANG, ukur):** setelah VO jadi, ukur waktu K1 dari audio. Kalau lebih dari 3,0 dtk, pangkas lagi.
- Sesudah ada revisi, cek-bahasa dijalankan ulang (aturan kitab). Satpam tidak perlu putaran baru, kecuali ada kalimat fakta yang isinya berubah.

Yang wajib dibuktikan Pemeriksa video (bukan tugas Satpam): klip A (13,0–17,5 dtk) di adegan 5 memang memperlihatkan ikon redup lalu terang saat pemain masuk cahaya. Kalau tidak kelihatan, baris layar L5 "Di klip ini: terang di cahaya, redup di bayangan." wajib dibuang.

## Berkas dan hash

| Berkas | SHA256 |
|---|---|
| /home/kantor/kantor/hasil/naskah-T-49-v2-final.json | 8b81d0e869f9fa3a0c79bd0ff59e975a004edd1aaa2909828377e5747714a442 |
| /home/kantor/kantor/video/naskah-T-49-v2.txt | 12d29927feef689c22811169ceaf4201457f42795219bd401067c4f8c645fb54 |
| /home/kantor/kantor/hasil/naskah-T-49-v2-20261209.md | 5a0967b6e0fa8873e6fca57f96c42b15367ca313f7b7e641a0704bcecb0da464 |

Aturan yang dibaca: brand/brief.md, brand/fakta.md (2026-11-08), brand/standar-reels.md, brand/selera-late30.md, brand/sistem-desain-late30.md bagian 13, kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, skill/anti-slop-indo.md, sop/produksi-konten-mingguan.md (termasuk "Aturan produksi" dan "Formula konten 29/11"). Berkas brand/pasangan-bahasa.md dan folder aturan/ **tidak ada** (dicek 2026-11-30).

## Cek bahasa (alat)

- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-49-v2-final.json` → `[]` (0 temuan).
- `python3 alat/cek-bahasa.py video/naskah-T-49-v2.txt` → "0 temuan. Nol temuan tetap perlu tes baca keras."
- Nol temuan bukan berarti lolos. Alat ini tidak memeriksa konteks kutipan, cakupan klaim, panjang hook, atau beda VO dengan layar. Bagian itu dicek manual di bawah.

## Sumber yang dibuka ulang

S1: Game Developer, Chris Kerr (Contributor), 27 Feb 2018, "Building the original Thief's revolutionary stealth system", https://www.gamedeveloper.com/design/building-the-original-i-thief-s-i-revolutionary-stealth-system. Dibuka Satpam 2026-11-30 lewat WebFetch tiga kali. WebFetch meringkas lewat model dan membatasi kutipan maksimal 125 karakter, jadi teks lengkap kata per kata tidak terbaca. Pembagian paragraf juga berbeda antar-pengambilan: pengambilan pertama memberi 9 paragraf, light gem di P7 dan "really helped" di P8; pengambilan kedua menaruh keduanya dalam satu paragraf, ditambah paragraf penutup "You can learn more...". Isi dan urutannya sama di semua pengambilan.

Tautan trailer (https://www.youtube.com/watch?v=uUNypn7Moqo) juga dicoba lewat WebFetch, tapi judul dan kanal tidak terambil (yang keluar cuma navigasi YouTube). Judul trailer dan nama kanal PC Gamer **belum diverifikasi Satpam**. Datanya hanya dari catatan Sari dan owner.

| Cek | Yang terbaca | Kesimpulan |
|---|---|---|
| (a) "setahun setengah ... belum beres" | "...even after a year-and-a-half of development the stealth system still wasn't working correctly." Ini narasi penulis (P2), bukan Neurath. Kalimat aslinya tidak tegas menyebut apa yang dikerjakan setahun setengah itu, gamenya atau sistem stealth-nya. | Benar sebagai narasi artikel. VO K2 tidak menyebut siapa yang berkata. Penanda sumbernya cuma di L2 ("Menurut artikel Game Developer"). Itu cukup karena di slide fakta satu label sumber sudah memadai. |
| (b) "confused signals / how well you were hiding" | "As a player, you got confused signals," explains Neurath. Lalu: "You didn't necessarily know what the guard was thinking, or how well you were hiding." Posisinya P3, dengan tag "explains". Letaknya **sebelum** "A solution was sorely needed" (P5) dan sebelum paragraf light gem. | v2 benar: K3 ada sebelum K4 dan memakai kata "dulu". |
| (c) "One of the team members came up with the concept of a light gem that shows up at the bottom of the screen." | Kalimat ini ada di dalam kutipan Neurath yang tidak punya tag. Kutipannya dibuka di P6 ("It was one of the things we didn't fully understand. We had to feed back to the player their stealth state in terms of visibility.") dan berlanjut di paragraf light gem. Anggota timnya tidak disebut namanya. | Yang bicara Neurath, disimpulkan dari konteks. "Salah satu anggota tim" (K4, L4) sesuai sumber. |
| (d) "brighter or dimmer" | "It's just a user interface icon, but the light gem gets brighter or dimmer depending on how visibly hidden you are," lalu berlanjut ke "...and there's also an audio component." | Artikel **tidak menyebut arah**, mana yang terang dan mana yang redup. K6 tidak menyebut arah, jadi benar. Arah hanya ada di L5 dengan label "Di klip ini". |
| (e) "That really helped..." | "...and you could just quickly look at it and intuitively figure out 'oh, I'm really well hidden now.'" Kalimat ini ada di kutipan yang tidak punya tag "says" atau "explains". | Lihat catatan atribusi di bawah tabel. |
| (f) "solusi" | "A solution was sorely needed, and the fix was surprisingly simple." Ini narasi penulis (P5). Kalimat sebelumnya bilang pemain kesulitan memahami kapan mereka tersembunyi ("struggling to understand when they were hidden"). | "Solusi" dan "sederhana" didukung, tapi **untuk masalah pemain yang gak tau dirinya kelihatan atau gak**, bukan untuk seluruh sistem stealth. Artikel tidak bilang light gem membereskan deteksi penjaga yang tidak konsisten (P4). Lihat P1. |
| Lain-lain | Neurath = "the founder of Thief: The Dark Project developer Looking Glass Studios". Ada frasa "1998 classic". Ada "audio component", tanpa rincian. | L3, L8, dan caption sesuai. |

**Atribusi "Kata Neurath" di K7 dan L6.** Kesimpulannya: masuk akal dan hampir pasti benar, tapi tidak dijamin oleh tag di halaman. Kutipan dibuka di P6 dan berlanjut ke paragraf light gem. Artikel ini merangkum wawancara dengan Neurath, dan cuma dia yang dikutip. Di tulisan berita, cara begini biasa dipakai untuk kutipan narasumber yang sama. Video Ars Technica-nya tidak dibuka. K4 ("salah satu anggota tim mengusulkan") juga bersandar pada kutipan tanpa tag yang sama, jadi kalau K7 diganti "Menurut artikelnya", K4 harus diperlakukan sama. Bobotnya RINGAN (P7). Ini bukan alasan memblokir.

## Penelusuran klaim per kalimat VO

| K | Kalimat VO | Sumber/tanda | Status |
|---|---|---|---|
| K1 | "Satu ikon kecil ini jadi solusi masalah stealth di game Thief." | S1 P5 (narasi "the fix") | Didukung sebagian. "Masalah stealth" lebih luas daripada sumber (P1). Panjang (P1, P2). |
| K2 | "Setelah setahun setengah dikerjain, sistem stealth-nya masih belum beres." | S1 P2 (narasi), label di L2 | Didukung. |
| K3 | "Kata Paul Neurath, pendiri studionya, dulu pemain gak selalu tau seberapa bagus mereka sembunyi." | S1 P3 ("explains Neurath"), S1 P1 (pendiri) | Didukung. Konteks dan urutan benar. |
| K4 | "Solusinya sederhana: salah satu anggota tim mengusulkan ikon permata di bawah layar." | S1 P5 ("surprisingly simple") + kutipan light gem ("One of the team members...bottom of the screen") | Didukung. Di VO, kata "Solusinya" menunjuk ke masalah K3, dan itu sama dengan sumber. |
| K5 | "Namanya light gem." | S1 | Didukung. |
| K6 | "Terang atau redupnya tergantung seberapa kelihatan kamu." | S1 ("brighter or dimmer depending on how visibly hidden you are") | Didukung, tanpa arah. Benar. |
| K7 | "Kata Neurath, ini sangat membantu: tinggal lirik, langsung tau udah sembunyi dengan baik." | S1 ("That really helped ... quickly look at it ... 'oh, I'm really well hidden now.'") | Isi didukung. Atribusinya disimpulkan dari konteks (P7). |
| K8 | "Bikin game stealth?" | Pertanyaan, bukan klaim | Aman. |
| K9 | "Coba tampilkan seberapa kelihatan pemainmu lewat satu ikon." | Saran late30, ditandai di K10 dan L7 | Aman. |
| K10 | "Ini saran kami, bukan fakta artikel." | Label kejujuran | Aman. Bunyinya kaku kalau diucapkan (P5). |
| K11 | "Simpan buat nanti." | Formula 29/11 | Aman. |
| K12 | "Follow atau repost postingan ini biar yang lain tau juga!" | Standar reels poin 7 | Aman, persis sama dengan standar. |

## Penelusuran teks layar (JSON)

| L | Teks | Sumber/tanda | Status |
|---|---|---|---|
| L1 | "SATU IKON KECIL INI JADI SOLUSI MASALAH STEALTH DI GAME THIEF" / "stealth = main sembunyi-sembunyi supaya gak ketahuan musuh" / "Cuplikan trailer Thief: The Dark Project Remastered, PC Gamer" | S1 P5. Glosarium (penjelasan istilah, bukan klaim). Kredit klip. | Judul ikut P1. Label klip jujur: menyebut Remastered dan tidak mengaku rekaman versi 1998. |
| L2 | "SETELAH SETAHUN SETENGAH DIKERJAIN, ..." / "Menurut artikel Game Developer, 27 Feb 2018." / "Ikon ditutup di sini cuma ilustrasi, bukan tampilan asli game." | S1 P2. Label ilustrasi. | Aman. |
| L3 | "PAUL NEURATH, PENDIRI LOOKING GLASS STUDIOS, STUDIO PEMBUAT THIEF" / "Dulu pemain gak selalu tau seberapa bagus mereka sembunyi." / "Terjemahan bebas dari wawancara Ars Technica." | S1 P1, P3 | Isi aman. Labelnya menyebut wawancara Ars Technica, padahal yang dibaca cuma kutipan versi Game Developer. Videonya tidak dibuka (P8, RINGAN). |
| L4 | "SOLUSINYA SEDERHANA: IKON PERMATA DI BAWAH LAYAR" / "Usulan salah satu anggota tim." | S1 | Aman. |
| L5 | "NAMANYA LIGHT GEM, TERANG ATAU REDUP TERGANTUNG SEBERAPA KELIHATAN KAMU" / "Di klip ini: terang di cahaya, redup di bayangan." | S1 + pengamatan klip A | Aman, asal klip A benar-benar memperlihatkannya (dicek Pemeriksa video). Arahnya tidak diakui sebagai isi artikel. |
| L6 | "KATA NEURATH, IKON INI SANGAT MEMBANTU" / "Oh, aku udah sembunyi dengan baik." / "Terjemahan bebas ucapan Paul Neurath." | S1 | Isi aman. Atribusi lihat P7. Tulisan layar "ikon ini" berbeda dengan VO "ini" (P4). |
| L7 | "VERSI KAMU: ..." / "Ini saran, bukan fakta artikel." / "Skala kelihatan 0 sampai 100." / "Simulasi late30, bukan rekaman Thief." | Saran berlabel | Aman. Angka 0–100 diberi label saran. Layar "Ini saran" berbeda dengan VO "Ini saran kami" (RINGAN). |
| L8 | "SIMPAN BUAT NANTI." / ajakan standar / lockup / sumber / kredit klip | Standar + kredit | Aman. "1998" dari "1998 classic". |

Tidak ada klaim tentang versi Remastered sendiri (pembuat, tanggal rilis, fitur). Yang ada cuma judul trailer dan kanal sebagai kredit, dan arah terang/redup selalu dengan label "di klip ini". Satu hal tersirat: ikon di klip Remastered dianggap sama dengan light gem. Dasarnya posisi (bawah tengah) dan perilakunya, jadi wajar. Md juga sudah jujur bahwa artikel tidak menjelaskan wujud ikonnya. RINGAN (P9).

## Tabel cek ya/tidak

| No | Cek | Ya/tidak | Bukti |
|---|---|---|---|
| 1 | Pola anti-slop | YA, dengan catatan | Tidak ada pembuka pasaran, klise, kiasan, "terbaik/pertama/inovasi", atau "hal ini". Pola 2 (ajakan template): K11 "Simpan buat nanti." dan K12. Dua-duanya ajakan wajib dari owner (formula 29/11, standar poin 7), jadi dicatat dan tidak dibuang. Bagian yang khusus untuk konten ini ada di K8–K9. Pola 6 (rumus masalah → solusi): urutan ini memang urutan artikel, jadi tidak dihitung pelanggaran. |
| 2a | Harga/promo dari fakta.md | YA | Tidak ada harga atau promo. fakta.md late30: "gak jual produk. Gak ada harga atau promo." |
| 2b | Klaim produk/brand dari fakta.md | YA | Tidak ada klaim produk atau brand late30. Fakta game bersumber S1 (lihat keputusan Sari i). |
| 3a | Gaya brief late30 (rapi, sedikit English ala Jaksel) | YA | Kata Inggris: stealth, light gem, follow, repost. Ada gloss untuk stealth (L1) dan light gem dijelaskan lewat "ikon permata" (K4). Tidak berlebihan. |
| 3b | Larangan brief | YA | Tidak ada klaim terbaik/nomor 1, bajakan, kasar, atau SARA. |
| 3c | Register kamu/gak/tau (owner 08/11) | YA | VO: "gak" (K3), "tau" (K3, K7, K12), "udah" (K7), "kamu" (K6), "pemainmu" (K9). Layar: "gak" (L1, L3), "tau" (L3, L8), "udah" (L6). Caption: "gak", "tau". Tidak ada nggak, tahu, aja/saja, lu, atau Anda. Satu hal: L6 memakai "aku" di kutipan terjemahan. Itu suara pemain dalam kutipan, bukan sapaan brand, jadi boleh. |
| 3d | Maksimal satu ungkapan gaul per kalimat | YA | K7 "tinggal lirik" adalah satu-satunya ungkapan. "tau/udah/gak" adalah pilihan ejaan brand, bukan ungkapan gaul. |
| 4 | Hook reels (standar poin 1 dan formula 29/11) | TIDAK PENUH | Kalimat utuh, tanpa intro, ada alatnya ("satu ikon kecil") dan nama gamenya: YA. Hasil konkret: SEBAGIAN, karena "solusi masalah stealth" masih abstrak dan hasil konkretnya ("tinggal lirik, langsung tau") baru keluar di K7. Durasi: 11 kata, sekitar 3,5 dtk, lewat 3 dtk (formula) dan jauh di atas 1 dtk (standar). P1, P2. |
| 5 | Janji hook dibayar | YA | Janji "solusi" dibayar K4 (ikon permata), K5–K6 (cara kerja, dengan klip A), dan K7 (hasil: tinggal lirik). Penutup K8–K9 memberi hasil baru (versi kamu), bukan mengulang isi. |
| 6 | Ajakan penutup spesifik | YA | K8–K9 khusus untuk konten ini. K11–K12 standar owner. |
| 7 | Setiap kalimat VO ditelusuri | YA | 12 dari 12 (lihat tabel). |
| 8 | Setiap teks layar ditelusuri | YA | 8 dari 8 (lihat tabel). |
| 9 | Sumber dibaca Satpam (URL, kutipan, konteks, tanggal) | YA, terbatas | S1 dibuka 3 kali tanggal 2026-11-30. Batasnya: kutipan maksimal 125 karakter, ringkasan dibuat model. Trailer YouTube: judul dan kanal belum terverifikasi. |
| 10 | Kutipan dalam konteks | YA | K3 sebelum solusi, pakai kata "dulu". K7 sesudah ikon. Sama dengan urutan S1. |
| 11 | VO = layar | YA, dengan selisih kecil | Isi sama. Selisih: K7 "ini" vs L6 "ikon ini"; K10 "saran kami" vs L7 "saran"; K11 "Simpan buat nanti." vs caption "Simpan dulu buat nanti." (P4). |
| 12 | Tipe dan jangkar tiap adegan, bukan paragraf | YA | Tiap layar punya satu judul jangkar, ditambah 1–3 baris label. Tidak ada paragraf. |
| 13 | Kebutuhan aset | YA | Tabel lengkap per adegan, dengan sumber, lisensi, siapa, status, dan cadangan. Simulasi adegan 7 belum dibuat. |
| 14 | Payoff bergerak nyata (standar poin 2) | YA (di atas kertas) | Klip trailer di adegan 1, 4, 5, 6. Ilustrasi hanya pelengkap. Visualnya belum bisa dinilai. |
| 15 | Kejujuran label klip | YA | L1 "Cuplikan trailer Thief: The Dark Project Remastered, PC Gamer", L8 kredit, caption "trailer ... Remastered". Tidak ada yang mengaku rekaman 1998. Catatan: L4 dan L6 di atas klip tidak punya label klip (P9). |
| 16 | Caption: sumber, batas, ejaan | YA, dengan catatan | Ada sumber lengkap, batas audio ("gak merincinya"), label saran 0–100, dan kredit klip. Batas arah terang/redup tidak disebut (P6). |
| 17 | Lebih dari setengah kalimat kena | TIDAK | VO yang kena: K1 (SEDANG), K2, K3, K7, K8, K10 (RINGAN), jadi 6 dari 12, tidak lebih dari setengah, dan hampir semuanya ringan. Ditambal, tidak perlu ditulis ulang. |
| 18 | Durasi | BELUM DIUKUR | 99 kata. Menurut SOP (110 kata ≈ 47–49 dtk), perkiraannya 42–44 dtk, di bawah batas 45/46. Ukur dari audio. |
| 19 | Uji hook ke orang asing | BELUM DIUJI | Penilaian Satpam: penonton tahu akan dapat cerita satu ikon di Thief, tapi belum tahu apa hasil konkretnya (P1). |

## Tes baca keras

Dibaca Satpam sendiri seolah-olah ke teman awam. Belum ada pendengar sungguhan.

| K | Kalimat | Yang bikin bertanya | Arah (bukan kalimat final) |
|---|---|---|---|
| K1 | "Satu ikon kecil ini jadi solusi masalah stealth di game Thief." | "Masalah stealth apa?" Kata "stealth" diucapkan tanpa penjelasan lisan (gloss cuma di layar L1). Kalimatnya kepanjangan untuk hook. | P1. |
| K2 | "Setelah setahun setengah dikerjain, sistem stealth-nya masih belum beres." | "Yang dikerjain apa? Gamenya?" Subjek "dikerjain" kabur. "Masih belum" agak berlebih. | Sebut yang dikerjakan (gamenya), atau biarkan. RINGAN. |
| K3 | "Kata Paul Neurath, pendiri studionya, dulu pemain gak selalu tau seberapa bagus mereka sembunyi." | Ada dua sisipan berkoma sebelum isi, jadi terdengar seperti membaca laporan. "Studionya" studio apa? (dijawab di layar L3). | Pertimbangkan membuang "pendiri studionya" dari VO karena sudah ada di L3, supaya isi kalimat cepat sampai. RINGAN. |
| K4 | "Solusinya sederhana: salah satu anggota tim mengusulkan ikon permata di bawah layar." | Lancar. "Mengusulkan" agak formal, masih rapi sesuai brief. | Boleh. |
| K5 | "Namanya light gem." | Lancar. "Light gem" sudah dijelaskan oleh "ikon permata". | Boleh. |
| K6 | "Terang atau redupnya tergantung seberapa kelihatan kamu." | "Kelihatan sama siapa?" Ditambah, subjeknya bergeser dari "pemain/mereka" (K3) ke "kamu", lalu "kamu" jadi pembuat game di K9. | Tambah objek "sama musuh/penjaga" kalau masih muat, tanpa menambah arah. RINGAN. |
| K7 | "Kata Neurath, ini sangat membantu: tinggal lirik, langsung tau udah sembunyi dengan baik." | "Ini apa?" "Ini" kurang jelas tanpa "ikon" (layar sudah memakai "ikon ini"). "Sangat" formal berdampingan dengan "udah" santai. | Samakan dengan L6 ("ikon ini"). P4. |
| K8 | "Bikin game stealth?" | Wajar diucapkan. | Boleh. |
| K9 | "Coba tampilkan seberapa kelihatan pemainmu lewat satu ikon." | Agak kaku ("tampilkan"), tapi masih jelas. | Boleh. |
| K10 | "Ini saran kami, bukan fakta artikel." | Terdengar seperti catatan kaki hukum. "Fakta artikel" bukan frasa yang biasa diucapkan orang. | P5. |
| K11–K12 | Ajakan | Standar owner. | Boleh. |

Tidak ada kalimat terjemahan harfiah yang berat seperti di v1. "Stealth-nya" (K2) wajar untuk gaya Jaksel ringan di brief.

## Keputusan Sari (bagian "Keputusan yang diambil Sari")

1. **O1 bukti gerak, pakai klip owner: SETUJU.** Ini memenuhi standar poin 2 dan SOP late30 mekanik ("footage asli").
2. **O2 hook, "keduanya dipenuhi": SETUJU SEBAGIAN.** Mengikuti formula 29/11 (3 dtk) sebagai aturan yang lebih baru itu masuk akal. Tapi klaim md bahwa standar "≤1 dtk" juga terpenuhi karena "kata pertama <0,5 dtk" tidak tepat, karena standar mengukur seluruh kalimat hook. Selain itu, 11 kata (sekitar 3,5 dtk) belum memenuhi 3 dtk. Lihat P1, P2, P10.
3. **O3 (i) fakta game tidak perlu masuk brand/fakta.md: SETUJU.** Alasannya:
   - fakta.md mengatur "harga, promo, & klaim" **brand** (judulnya "Fakta brand", isinya produk, harga, klaim web autoaja, kontak). Bagian late30 berbunyi "gak jual produk".
   - SOP Aturan produksi memisahkan dua hal: "Fakta wajib bersumber" (berlaku untuk semua fakta) dan "Tanpa harga/promo di luar brand/fakta.md" (hanya harga dan promo).
   - Larangan brief "janji yang gak ada di fakta.md" bicara soal janji ke pembeli, bukan sejarah game pihak ketiga.
   - Pagar agen Satpam juga menyebut "klaim produk tanpa fakta". Fakta game pihak ketiga cukup memenuhi syarat sumber terbaca, dan T-49 v2 sudah memenuhinya.
   - Ini **berbeda dengan Satpam v1 putaran 3 (O3 memblokir)**. Tafsiranku sekarang: putaran 3 terlalu luas membaca fakta.md. Karena dua Satpam berbeda pendapat, sebaiknya owner menguatkannya sekali sebagai aturan umum (lihat bagian Keputusan owner). Ini tidak memblokir T-49.
4. **O4 (ii) "Simpan buat nanti." sebelum ajakan standar: SETUJU.** Formula 29/11 menyuruh menambah ajakan simpan "di samping follow/repost", dan urutan simpan dulu baru follow terdengar wajar. Catatan: pola anti-slop 2 menandai ajakan simpan sebagai template. Ini diterima karena owner sedang mengujinya (dugaan, bandingkan angka simpan). Caption memakai "Simpan dulu buat nanti", beda dengan VO (P4).
5. **O5 (iii) tidak tag Paul Neurath: SETUJU.** Butir SOP "Tag akun resmi tokoh" berbunyi "tiap konten autoaja", dan deskripsi memorinya juga "konten autoaja". Tidak ada riset akun Neurath, dan handle tidak boleh dikarang. Kalau owner nanti mau memperluas tag ke late30, riset dulu.
6. **Ejaan "tau": SETUJU.** Sama dengan ajakan standar poin 7 dan pasangan "gak".
7. **Watermark PC Gaming Show dibiarkan: dicatat** sebagai keputusan owner 30/11, dengan kredit tampil di L1, L8, dan caption. Risiko hak cipta pada owner sudah tertulis di tabel aset.

## Perbaikan (arah, bukan kalimat final)

**P1 (SEDANG, K1, L1, caption kalimat 1; cek 4, tes baca keras).** Hook menjanjikan "solusi masalah stealth". Menurut S1 P5 (didahului "struggling to understand when they were hidden"), light gem memperbaiki masalah **pemain gak tau dirinya kelihatan atau gak**, bukan seluruh sistem stealth. Artikel tidak bilang deteksi penjaga yang tidak konsisten (P4) ikut beres. Ditambah K2 "sistem stealth-nya masih belum beres", hook bisa terdengar seperti ikon itu membereskan seluruh sistem. Hook ini juga 11 kata, sekitar 3,5 dtk, dan hasil konkretnya baru muncul di K7. Arah (pilih satu, maksimal 8 kata):
  - (a) Hook menyebut hasil konkretnya: ikon kecil ini bikin pemain Thief tau dirinya kelihatan atau gak.
  - (b) Hook menyebut masalah sempitnya: pemain Thief dulu gak tau udah sembunyi atau belum, lalu satu ikon kecil yang membereskan.
  Samakan L1 dan kalimat pertama caption. Fakta terkuat (K7 "tinggal lirik, langsung tau") jadi sudah dijanjikan sejak awal.

**P2 (SEDANG, audio; cek 4).** Setelah VO dibuat, ukur K1 dari transkrip berwaktu. Kalau lebih dari 3,0 dtk, pangkas sebelum render. Catat angkanya di task.

**P3 (RINGAN, K6; tes baca keras).** "Seberapa kelihatan kamu" kurang objek, dan kata ganti bergeser dari pemain/mereka (K3) ke kamu (K6) lalu ke pembuat game (K9). Tambahkan "sama musuh/penjaga" kalau muat, tanpa menambah arah terang/redup.

**P4 (RINGAN, K7/L6, K10/L7, K11/caption; cek 11).** Samakan kata: K7 "ini" jadi "ikon ini" (ikut L6). VO K10 dan L7 dipilih satu ("saran kami" atau "saran"). Caption "Simpan dulu buat nanti" disamakan dengan VO.

**P5 (RINGAN, K10; tes baca keras).** "Ini saran kami, bukan fakta artikel." terdengar seperti catatan hukum. Arahnya: ucapkan seperti orang bicara, misalnya bilang ini ide dari late30 dan artikelnya gak bahas ini. Labelnya tetap jujur, isinya tidak dibuang.

**P6 (RINGAN, caption; cek 16).** Tambahkan satu batas: artikel tidak menyebut arah terang/redup, dan yang terlihat di video diamati dari klip trailer Remastered. Kalimat kedua caption (sekitar 40 kata dengan banyak sisipan) sebaiknya dipecah supaya gampang dibaca.

**P7 (RINGAN, K7/L6, K4; atribusi).** "Kata Neurath" didukung konteks (kutipan tanpa tag di artikel wawancara Neurath) tapi tidak dijamin tag. Boleh dipertahankan. Kalau Sari mau ekstra aman, ganti ke "Menurut artikelnya", dan lakukan hal yang sama pada label L6 "Terjemahan bebas ucapan Paul Neurath". Pilih satu cara dan pakai konsisten untuk K4 dan K7.

**P8 (RINGAN, L3).** "Terjemahan bebas dari wawancara Ars Technica." Videonya tidak dibuka, yang dibaca cuma kutipan dari Game Developer. Arahnya: label menyebut kutipan itu dari Game Developer (dari wawancara Ars Technica), sama seperti kolom "sumber" L3.

**P9 (RINGAN, L4–L6; cek 15).** Adegan 4–6 menampilkan klip Remastered tanpa label klip di layar, cuma watermark. Supaya penonton yang masuk di tengah gak mengira itu tampilan 1998, pertimbangkan label kecil yang menetap ("Cuplikan trailer Remastered"). Kolom "sumber" L5 sudah ada, L4 dan L6 belum.

**P10 (RINGAN, md saja).** (a) Bagian "Keputusan" butir 2: ralat klaim "keduanya dipenuhi" (lihat Keputusan Sari 2). (b) Baris 10 md menulis v2 memberi atribusi "Menurut artikel Game Developer". Itu cuma di layar L2, tidak di VO K2. Tulis apa adanya. (c) "Payoff bergerak nyata: klip gameplay asli" sebaiknya ditulis "klip trailer Remastered" supaya tidak terbaca sebagai versi asli. (d) Jumlah kalimat VO 12, bukan 13 (kalau ada yang memakai angka 13).

## Hal yang perlu keputusan owner

Tidak ada yang memblokir T-49. Dua hal opsional, cukup ditanyakan sekali lewat Konten:
1. **Aturan fakta pihak ketiga (opsional, aturan umum):** owner menguatkan bahwa brand/fakta.md cuma untuk harga, promo, dan klaim brand, sedangkan fakta game dan tokoh cukup bersumber dengan atribusi. Ini menutup beda tafsir antara Satpam v1 putaran 3 dan putaran ini.
2. **Standar hook (opsional, aturan umum):** owner menyatakan formula 29/11 (hook sekitar 3 dtk) menggantikan "≤1 detik" di brand/standar-reels.md poin 1. Untuk T-49, manajer cukup mengikuti formula yang lebih baru.

## Catatan

- Satpam tidak menambah fakta, tidak mengubah harga, dan tidak menulis ulang naskah.
- Visual (klip A sampai E, watermark, gerak, label di frame) belum dinilai karena belum dirender. Itu tugas Pemeriksa video.
- Kalau Desainer atau Sutradara mengubah kalimat di JSON, hash di atas tidak berlaku lagi. Cek-bahasa dan baca keras harus diulang untuk versi baru sebelum render.
