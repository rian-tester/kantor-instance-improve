# Riset sumber T-62: Nemesis System (Shadow of Mordor / Shadow of War)

Untuk: reels @late30_studio tayang Sel 15/12/2026. Disusun penggali sumber, akses semua sumber 2026-12-08.
Status: bahan riset, bukan naskah. Sudut belum dipilih owner.

## Catatan penting soal sumber asli
- **Talk GDC 2018 Chris Hoge belum bisa ditonton/dibaca isinya.** Halaman GDC Vault (https://www.gdcvault.com/play/1025150/) terbuka, tapi cuma judul, pembicara, track, dan deskripsi singkat. Di halaman itu tidak ada video, slide, atau transkrip yang bisa diakses tanpa login (dan aku tidak login). Video YouTube-nya tidak bisa dibuka dari server.
- **Artikel PC Gamer tentang talk Hoge ("The guy who designed Shadow of War's orcs is super proud that they're such dicks") gagal dibaca.** Sudah dicoba tiga versi (www, /uk/, /au/); yang kebaca cuma menu situs. Isi soal "Revenge Loop" dan senjata yang dipatahkan orc cuma muncul di cuplikan hasil pencarian, jadi **belum terbukti**.
- Sumber asli terkuat yang benar-benar kebaca: **paten US 10,926,179 B2** (Google Patents, isi deskripsinya), **postmortem Michael de Plater** di Game Developer (2015), dan liputan talk de Plater di DICE 2015 (Game Developer).
- Cara baca: WebFetch, isi halaman diringkas model kecil lalu dikutip. Kutipan di bawah ini dikembalikan alat sebagai teks persis dari halaman. Sebelum dipakai di layar, tetap cocokkan sekali lagi dengan halaman aslinya.

Skor kekuatan sumber: 5 = dokumen asli dari pembuat/pemegang hak, isinya kebaca langsung; 4 = tulisan pembuat game atau liputan langsung atas ucapannya, kebaca; 3 = liputan media kebaca, tapi bukan kata-kata pembuatnya; 2 = cuma ringkasan/cuplikan; 1 = tidak kebaca.

## 1. Fakta bersumber

**F1. Sistem ini dibuat agar orc yang "dibikin prosedural" punya hubungan jangka panjang dengan pemain.** Skor 4.
- Sumber: GDC Vault, "Helping Players Hate (or Love) Their Nemesis", Chris Hoge, Monolith Productions, track Design, GDC 2018. https://www.gdcvault.com/play/1025150/
- Yang kebaca: hanya deskripsi sesi. Kutipan: "powerful long-term relationships between the player and procedurally created Orc characters." Deskripsi juga menyebut teknik bikin orc mudah diingat, bikin momen istimewa, dan menjaga hubungan pemain-orc.
- Yang tidak kebaca: isi talk-nya sendiri (video/slide).

**F2. Tujuan desain talk Hoge: orc yang pemain "senang dibenci" dan "benci untuk disukai".** Skor 3.
- Sumber: Game Developer, "Video: How the nemesis system in Shadow of War was designed", 21 Agustus 2018 (tanpa byline). https://www.gamedeveloper.com/design/video-how-the-nemesis-system-in-i-shadow-of-war-i-was-designed
- Kutipan (dari artikel, merangkum talk): "The design intention was to create orcs that the player loved to hate, and orcs players hated to love."
- Artikel ini menanam video talk dari kanal YouTube GDC: https://www.youtube.com/watch?v=p3ShGfJkLcU (URL kebaca dari artikel; videonya belum ditonton).

**F3. Inti sistem: game "mengingat" tindakan pemain dan menyodorkannya balik sebagai cerita; kematian pemain jadi alasan balas dendam.** Skor 4.
- Sumber: Game Developer, Kris Graft, "Designing Shadow of Mordor's Nemesis system", 4 Februari 2015 (liputan talk Michael de Plater di DICE 2015). https://www.gamedeveloper.com/design/designing-i-shadow-of-mordor-i-s-nemesis-system
- Kutipan: "Shadow of Mordor would "remember" your actions, and point them out to you in the narrative," dan "presented player death as an opportunity to avenge oneself."
- Kutipan de Plater: "One of our big references in designing this was sports," ... "Sports are designed as systems that generate stories every year."
- Catatan: kalimat "remember" itu parafrase penulis artikel, bukan kutipan langsung de Plater. Kutipan soal olahraga adalah ucapan de Plater.

**F4. Orc bisa naik pangkat karena membunuh pemain.** Skor 5.
- Sumber: paten US 10,926,179 B2, Google Patents. https://patents.google.com/patent/US10926179B2/en
- Kutipan: "a soldier may be promoted for accomplishing some great feat, such as killing the player avatar"
- Catatan: ini bahasa paten ("may"), menggambarkan metode, bukan jaminan persis kodenya di game. Untuk naskah aman: "di patennya dijelaskan, musuh bisa naik pangkat kalau berhasil membunuh pemain."

**F5. Musuh mengingat pertemuan dan dialognya berubah sesuai riwayat itu (contoh konkret pertemuan lalu pembalasan).** Skor 5.
- Sumber: paten yang sama. https://patents.google.com/patent/US10926179B2/en
- Kutipan: "the dialog of the non-player character will evolve as the character survives and accretes additional history" dan "NPC dialogue can be triggered by previous encounters with the player avatar."
- Contoh dialog yang tertulis di paten:
  - NPC yang dulu membunuh pemain: "Thought I killed you once already! Better make sure this time!"
  - NPC yang dulu kabur dari pemain: "My retreat was just strategy before! This time I'll end you!"
- Catatan: ini contoh di dokumen paten, bukan kalimat yang pasti diucapkan orc di game. Di naskah sebut "contoh di dokumen paten".

**F6. Nama, gelar, dan sifat kuat/lemah tiap musuh; ada kelemahan berupa rasa takut yang bikin musuh kabur.** Skor 5.
- Sumber: paten yang sama. https://patents.google.com/patent/US10926179B2/en
- Kutipan: "Nemeses characters may be randomly named non-player character enemies"; "Each nemesis may be assigned their own unique name and title"; "Each trait defines one or more specific strengths or weaknesses that the nemesis has."; "fear weaknesses that may be used by the game engine to cause the nemesis flee" (penulisan "flee" tanpa "to" sesuai teks yang dikembalikan alat).
- Bagian prosedural lain: perubahan parameter karakter bisa diambil dengan "looking up a data table of potential character parameter changes or executing a random number generator."

**F7. Musuh bisa selamat dari kekalahan bahkan "kematian", lalu kembali dengan bekas luka.** Skor 5 (paten) + 3 (liputan).
- Paten: "a nemesis may recover from a defeat or even death to challenge the player later in the game" dan "rendering a character with added battle scars, upgraded armor, or new accessories." https://patents.google.com/patent/US10926179B2/en
- Liputan GamesBeat, 9 Februari 2015 (diperbarui 18 Juni 2025, tanpa nama penulis): sistem "continually tracks players as they progress through the world"; bekas luka pertempuran "reflected on their faces and bodies". https://gamesbeat.com/shadow-of-mordors-nemesis-system-draws-from-burnout-football-and-an-architecture-book/

**F8. Kematian pemain sengaja dibuat memajukan waktu supaya pasukan orc prosedural bergeser.** Skor 4.
- Sumber: Game Developer, Phill Cameron, "Cheating Death: Accommodating player failure and recovery", 9 April 2015. https://www.gamedeveloper.com/design/cheating-death-accommodating-player-failure-and-recovery
- Kutipan artikel: "as it progresses time by three days and allows Mordor's procedurally generated orc armies to reshuffle and regroup."
- Kutipan de Plater: "a motivation for revenge against an enemy who took you down."
- Catatan: angka "tiga hari" dari tulisan Cameron, bukan dari de Plater. Kalau mau dipakai, sebut sumbernya.

**F9. Versi awal sistemnya jauh lebih rumit, lalu dipangkas.** Skor 4.
- Sumber: Michael de Plater (design director Monolith), "Postmortem: Monolith Productions' Middle-earth: Shadow of Mordor", Game Developer, 20 Januari 2015. https://www.gamedeveloper.com/audio/postmortem-monolith-productions-i-middle-earth-shadow-of-mordor-i-
- Kutipan: "The Nemesis System started with a fairly simple idea of personal villains"; "For example at one point we had multiple Uruk Factions with separate bars for Morale and Discipline,"; "At this point, their Hierarchy UI looked somewhat like a Christmas tree."
- Catatan: postmortem ini tidak menjelaskan rinci soal nama prosedural, naik pangkat, atau contoh balas dendam.

**F10. Di Shadow of War, sekutu bisa berkhianat lalu jadi nemesis resmi.** Skor 4.
- Sumber: Game Developer, Bryant Francis, "Upgrading the Nemesis system for Middle-earth: Shadow of War", 18 September 2017 (wawancara design director Bob Roberts di PAX West). https://www.gamedeveloper.com/design/upgrading-the-nemesis-system-for-i-middle-earth-shadow-of-war-i-
- Kutipan: "He says this change can get players riled up when one of their new allies betrays them and becomes the official nemesis." dan "It's about revenge and antagonism, and if you're just steamrolling everybody it doesn't emerge."

## 2. Status paten (terverifikasi)
- Nomor: US 10,926,179 B2. Judul: "Nemesis characters, nemesis forts, social vendettas and followers in computer games". Pemegang: Warner Bros. Entertainment Inc. Penemu yang tercantum termasuk Michael de Plater, Christopher Herman Hoge, dan Robert Kenyon Hull Roberts. Prioritas 26/03/2015, diajukan 25/03/2016, diberikan 23/02/2021. Sumber: https://patents.google.com/patent/US10926179B2/en (skor 5).
- Patent Arcade (23/02/2021): ditolak dan direvisi enam kali sebelum disetujui USPTO pada 23/10/2020; "valid until 2035". https://www.patentarcade.com/2021/02/warner-brothers-granted-patent-for-nemesis-system-from-middle-earth-video-games.html (skor 3, analisis blog hukum paten)
- Game Developer, Chris Kerr, 8/02/2021: paten berlaku mulai 23/02/2021; WB "will have the option to keep the patent until 2035"; belum jelas apa yang akan dilakukan WB kalau studio lain bikin sistem mirip. https://www.gamedeveloper.com/business/-i-shadow-of-war-i-publisher-warner-bros-has-patented-the-series-nemesis-system (skor 3)
- **Selisih yang perlu diingat:** Google Patents menulis "adjusted expiration" 11/08/2036 (dan menyebut statusnya "Active", tapi itu dugaan Google, bukan kesimpulan hukum). Media menulis 2035. Di naskah cukup bilang "dipatenkan Warner Bros tahun 2021". Jangan sebut tanggal kedaluwarsa dan jangan bilang "pemula dilarang meniru".
- Kalimat aman untuk naskah: "Sistem ini dipatenkan Warner Bros, paten AS nomor 10.926.179, terbit Februari 2021."

## 3. Belum terverifikasi, jangan dipakai di naskah
- Isi talk GDC 2018 Hoge selain deskripsi sesi (video/slide/transkrip belum dibuka).
- "Revenge Loop" sebagai istilah Hoge, dan cerita orc mematahkan senjata pemain, senjata bisa direbut lagi dengan membunuh orc itu dan levelnya naik, serta kutipan "rage quit". Semuanya hanya dari cuplikan pencarian artikel PC Gamer yang gagal dibaca.
- Kutipan PC Gamer "Shadow of Mordor's Nemesis system inspired by multiplayer, sports" (gagal dibaca). Untuk inspirasi olahraga, pakai F3 saja.
- Angka jumlah orc, jumlah sifat, atau persentase apa pun. Tidak ada di sumber yang kebaca.
- Tanggal rilis Shadow of Mordor. Sumber yang kebaca tidak konsisten soal ini dan aku tidak memverifikasinya. Cukup sebut "2014".
- Klaim bahwa paten "menghalangi" game lain atau ada gugatan. Tidak ditemukan.
- Kabar penutupan Monolith oleh WB. Cuma muncul di ringkasan pencarian (artikel restrukturisasi WB Games di Game Developer) dan artikelnya belum dibuka.
- Detail Shadow of War pada F10 tidak boleh ditulis sebagai fitur Shadow of Mordor 2014.

## 4. Versi mini untuk pemula (contoh sendiri, BUKAN cara Monolith)
Label di layar: "versi sederhana buatan kita, bukan kode asli game-nya".

```text
musuh = [
  { nama: "Grukh si Pembakar", pangkat: 1,
    sifat: { kuat: "api", lemah: "panah", takut: "jebakan" },
    ingatan: null }          // pertemuan terakhir
]

saat_pertarungan_selesai(m, hasil):
  m.ingatan = hasil          // "bunuh_pemain" | "kabur" | "kalah"
  if hasil == "bunuh_pemain": m.pangkat += 1
  if hasil == "kalah":        m.sifat.lemah = null    // "belajar", tambah bekas luka
                              m.bekas_luka = true

saat_ketemu_lagi(m):
  if m.ingatan == "bunuh_pemain": bilang("Kok kamu masih hidup?")
  if m.ingatan == "kabur":        bilang("Kemarin itu cuma strategi.")
  if m.ingatan == "kalah":        bilang("Lihat luka ini? Gara-gara kamu.")

nama_acak = pilih(depan) + " si " + pilih(julukan)   // bagian prosedural
```

Inti yang bisa dijelaskan: 1 daftar musuh, 3 sifat (kuat/lemah/takut), 1 slot ingatan, dan 1 kalimat sapaan yang dipilih dari ingatan itu.

## 5. Footage
- Talk GDC 2018 di kanal YouTube resmi GDC: https://www.youtube.com/watch?v=p3ShGfJkLcU. URL kebaca dari artikel Game Developer, videonya belum ditonton (server memblok YouTube).
- GDC Vault: https://www.gdcvault.com/play/1025150/ (tidak ada video yang bisa diakses tanpa login).
- Trailer resmi 2014, judulnya hanya dari ringkasan pencarian dan URL YouTube-nya belum ditemukan: "Shadow of Mordor Gameplay – Nemesis System Power Struggles" (E3 Juni 2014), "Forge Your Nemesis", dan gameplay sekitar 8 menit (Januari 2014). Kanal yang perlu dicari owner: kanal resmi WB Games / Middle-earth. Liputan pendukung: https://www.pcgamer.com/middle-earth-shadow-of-mordor-trailer-reveals-nemesis-system (belum dibuka).
- Shadow of War: PlayStation Blog, 8/03/2017, "A first look at Middle-earth: Shadow of War's deeper, richer Nemesis system". https://blog.playstation.com/archive/2017/03/08/a-first-look-at-middle-earth-shadow-of-wars-deeper-richer-nemesis-system (belum dibuka; biasanya ada video tertanam).
- Rekaman berlisensi terbuka: tidak ditemukan dan belum dicari lewat `node alat/ambil-gambar.mjs`. Gameplay game komersial hampir pasti tidak berlisensi terbuka. Sesuai aturan owner, klip pihak ketiga boleh dipakai dengan kredit kanal dan watermark dibiarkan.
- Gambar dari dokumen paten (figur) bisa jadi visual "bukti nyata". PDF: patentimages.storage.googleapis.com/45/aa/b5/7d07e883c25b26/US10926179.pdf (belum dibuka).

## 6. Usulan sudut (owner pilih satu)
a) "Musuh yang dendam sama kamu": contoh dialog dari paten (F5), naik pangkat (F4), lalu versi mini kodenya.
b) "Kematianmu bikin musuh naik pangkat": kematian sebagai bahan cerita (F3, F8), lalu versi mini.
c) "Mekanik yang dipatenkan": paten 2021 (bagian 2) + apa saja yang diingat sistem (F4 sampai F7). Paling berisiko nada hukumnya.

## Sumber yang benar-benar dibuka (akses 2026-12-08)
- https://www.gdcvault.com/play/1025150/
- https://www.gamedeveloper.com/design/video-how-the-nemesis-system-in-i-shadow-of-war-i-was-designed
- https://80.lv/articles/gdc-helping-players-hate-or-love-their-nemesis (hanya ringkasan 2 kalimat, tidak dipakai)
- https://www.gamedeveloper.com/design/designing-i-shadow-of-mordor-i-s-nemesis-system
- https://www.gamedeveloper.com/audio/postmortem-monolith-productions-i-middle-earth-shadow-of-mordor-i-
- https://www.gamedeveloper.com/design/cheating-death-accommodating-player-failure-and-recovery
- https://www.gamedeveloper.com/design/upgrading-the-nemesis-system-for-i-middle-earth-shadow-of-war-i-
- https://gamesbeat.com/shadow-of-mordors-nemesis-system-draws-from-burnout-football-and-an-architecture-book/
- https://www.gameinformer.com/b/news/archive/2015/01/20/shadow-of-mordor-s-nemesis-system-was-once-a-bit-more-complicated.aspx (sekunder dari postmortem)
- https://patents.google.com/patent/US10926179B2/en
- https://www.patentarcade.com/2021/02/warner-brothers-granted-patent-for-nemesis-system-from-middle-earth-video-games.html
- https://www.gamedeveloper.com/business/-i-shadow-of-war-i-publisher-warner-bros-has-patented-the-series-nemesis-system
- Gagal dibaca: pcgamer.com (3 versi artikel Hoge, artikel "inspired by multiplayer, sports"), gamespot.com (403).
