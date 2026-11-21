# Satpam T-07 K1 angin (late30_studio) - 2026-11-08

KEPUTUSAN: TIDAK LOLOS. Balik ke Penulis (revisi tambal, bukan tulis ulang: yang kena 3 dari 7 slide + cek mesin). Tidak ada SHA256 karena tidak lolos.

File diperiksa: hasil/naskah-T-07-angin-final.json
Cek bahasa mesin (python3 alat/cek-bahasa.py --json --naskah ...): exit 1, 1 temuan, aturan 1 "4 kalimat <=3 kata", kalimat: "Ikon dan kompas / Mata ke layar / Angin / Mata ke dunia" (slide 4). Gagal menurut pagar. Wajib dijalankan ulang setelah revisi.

## Sumber (dibuka ulang via WebFetch, 2026-11-08)
- A1 PlayStation Blog, Matt Vainio (Lead VFX Artist), 12 Jan 2021 (halaman juga menampilkan 1 Mei 2026). Terbaca.
  - Slide 2 COCOK: "We didn't originally intend for our global wind system to become a navigation mode until the Art Director for Ghost, Jason Connell, came to one of our lead engineers ... and me to ask if we could make the particles be the direction indicator for quests."
  - Slide 3 COCOK, dan NAMA ADA: art director = Jason Connell. Catatan Penulis "nama tidak muncul di halaman yang terbaca" keliru; kalimat yang sama memuatnya.
  - Slide 5 COCOK: "pampas fluffs and grass in fields", daun di hutan, abu di area terbakar.
  - Slide 6 bagian lurus COCOK: "to aim directly at the objective and leave the pathfinding to players".
- A5 COGconnected, Rhett Waselenchuk, 24 Jul 2025. Terbaca. Slide 6 COCOK: "I love the guiding wind feature, because it tells you where to go, but it really empowers you to frankly not follow the wind." Wawancara dengan Nate Fox dan Jason Connell. Catatan: kutipan itu dari artikel dengan konteks "so much from Ghost of Tsushima that we started down the path of"; kalau Fox membahas fitur Tsushima dan Yōtei sekaligus, "Di Yōtei, Nate Fox bilang angin ini ..." tidak terbukti membatasi ke Yōtei. Saya tidak bisa memastikan dari potongan yang terbaca.
- A3 Wikipedia Ghost of Tsushima (sekunder). Terbaca separuh (100.000 dari 205.541 karakter), bagian yang relevan terbaca.
  - Teks: "The team initially added icons and a compass to the game to aid the player's navigation, but they realized they spent an excessive amount of time looking at them and ignored the in-game world itself. The team then decided to use wind to guide players to their objectives, forcing the player to observe the world." Catatan kaki [1] (usginterview) dan [63] (open_world_design).
  - "they" merujuk "the team". Teks TIDAK menyebut apakah yang terlalu lama menatap itu pemain atau tim saat uji. Itu tafsir.

## Masalah (gagal)
1. Cek 2 (sumber), SLIDE 4: "Menurut Wikipedia, pemain terlalu lama menatap ikon dan kompas, lalu mengabaikan dunia gamenya." Sumber tidak bilang pemain; subjeknya "they" = tim. Judul slide "Ikon dan kompas bikin mata menempel di layar" dan label "Mata ke layar" ikut menyimpulkan itu. Atribusi "Menurut Wikipedia" tidak cukup menutup, karena atribusi tidak menyelamatkan klaim yang isinya berbeda dari sumber.
   Usulan: tulis setara sumber ("Tim awalnya memasang ikon dan kompas, lalu sadar mereka terlalu lama menatapnya dan lupa melihat dunianya"). Judul dan label banding menyesuaikan. Sebaiknya buka catatan kaki [1]/[63] di bagian References Wikipedia (USgamer interview dan sumber desain open world) dan pakai itu sebagai sumber utama; Penulis sebut tidak ketemu primer, tapi catatan kaki membuktikan ada jejaknya. Kalau primer tidak terbaca, tetap "Menurut Wikipedia" + kalimat setara teks, caption sudah memuat batas.
2. Cek 2, SLIDE 4: "Dengan angin, pemain justru diajak mengamati dunia." Sumber "forcing the player to observe". "Diajak" mengubah makna ke arah lebih lunak. Keputusan saya: boleh dilunakkan hanya jika tetap setara ("supaya pemain mengamati dunia"); "justru diajak" menambah nada yang tidak ada di sumber. Dilemahkan dan diatribusikan, jangan dibuang.
3. Cek mesin / cek 4, SLIDE 4: empat label banding terpisah ("Ikon dan kompas / Mata ke layar / Angin / Mata ke dunia") kena aturan 1 alat. Usulan: gabung jadi satu label per sisi, mis. "Ikon dan kompas: mata ke layar" dan "Angin: mata ke dunia" (satu elemen visual per sisi, dengan vs/panah). Slide banding wajib ada judul yang menjelaskan apa yang dibandingkan; judul sekarang ada.
4. Cek 2, SLIDE 7: "Idenya lahir dari satu pertanyaan art director, dan angin dipilih karena mata pemain tetap di dunia, bukan di ikon."
   - "lahir dari satu pertanyaan" menyatukan dua cerita sumber berbeda: A1 (Connell bertanya soal partikel) dan Wikipedia (ikon dites lalu ditinggalkan). Dua sumber itu tidak saling menyatakan urutan sebab-akibatnya. "Karena mata pemain tetap di dunia" juga turunan dari klaim slide 4 yang bermasalah (butir 1) dan sebab-akibatnya terlalu kuat. Keputusan saya: terlalu kuat. Lemahkan jadi "Menurut Wikipedia, angin dipilih supaya pemain mengamati dunia", atau pakai versi Penulis sendiri "angin menjaga mata pemain tetap di dunia" asal diberi atribusi.
   - Slide 7 tidak punya label sumber; kalau tetap memuat klaim sumber, beri satu label.
   - Payoff: janji cover ("kenapa angin nunjukin arah" dan "dari mana idenya muncul") dibayar slide 2-4, jadi slide 7 pada dasarnya mengulang. Aturan pagar meminta penutup memberi hasil baru dan nyambung ke brand tanpa mengulang. Tanpa fakta baru, hasil barunya bisa berupa sudut pandang pembuat game (mis. fakta Fox slide 6 sebagai penutup: angin memberi kebebasan untuk tidak mengikutinya). Itu fakta terkuat naskah, tapi tidak dijanjikan di cover (lihat butir 5).
5. Cek 4 pagar carousel, SLIDE 1 ke 7: cover menjanjikan "dari mana idenya muncul". "idenya" tidak jelas (ide apa? belum disebut). "Geser, kamu akan tahu ..." memang berbentuk instruksi + janji; manfaatnya samar. Hook "Kenapa angin di game ini nunjukin arah?" 7 kata, langsung, bikin berhenti scroll buat gamer: LOLOS. Usulan sub-hook: sebut hasil konkret ("Awalnya angin itu bukan fitur navigasi. Siapa yang mengubahnya?") tanpa fakta baru.

## Keputusan keraguan Penulis
- Slide 3 art director tanpa nama: nama Jason Connell ADA di A1 (kalimat yang sama dengan kutipan slide 3). Boleh dan sebaiknya ditulis ("Art Director Jason Connell bertanya ...").
- Slide 6 dua label sumber: terlalu panjang di HP. Usulan satu baris pendek: "PlayStation Blog 2021; COGconnected 2025". Tidak menghalangi.
- Istilah: "bulu pampas (rumput berbulu halus)" dan "partikel (butiran kecil yang melayang di udara)" cukup jelas; penjelasan dalam kurung diterima sebagai penjelasan Penulis, bukan klaim sumber.
- Slide 6 "memberi kamu kebebasan untuk, terus terang, gak mengikutinya": tes baca keras, janggal ("untuk, terus terang, gak ..."). Usulan: pecah jadi dua kalimat atau pindahkan "terus terang" ke depan.

## Cek per daftar
1. Anti-slop: tidak ada pola 1-5, 7-8. Pola 6 (rumus): slide 4 label telegram (butir 3). Slide 7 ajakan "Game apa yang pernah menuntunmu lewat petunjuk halus?" spesifik ke konten: LOLOS.
2. Fakta.md: tidak ada harga/promo/klaim produk. Tidak berlaku. Sumber publik: lihat atas.
3. Brief: late30_studio, "rapi, sedikit English". Tidak ada larangan kena (tidak ada "terbaik/revolusioner", tidak menjelekkan game atau developer, tidak bajakan).
4. Hook <=8 kata: ya (7 kata). Langsung ke inti: ya.
5. Ajakan penutup spesifik: ya.
6. Register: "kamu" dan "gak" konsisten; tidak ada "tidak" atau "lu/anda". Satu catatan kecil: slide 7 "menuntunmu" memakai -mu, sementara slide lain "kamu"; tidak mengganggu, tapi seragamkan ("menuntun kamu") bila Penulis merevisi. Gaul tidak berlebih.
7. Caption: memuat batas bukti (ikon dan kompas hanya dari Wikipedia), tanpa klaim inovasi/terbaik. Setelah slide 4 direvisi, sesuaikan "bukan dibaca langsung dari developer" dengan hasil penelusuran catatan kaki.
8. Panjang (kata isi, termasuk judul): S2 ~27, S3 ~30, S4 ~39 (di atas 35, kelebihan dari label banding; kurangi saat label digabung), S5 ~25, S6 ~33, S7 ~34. Hanya S4 di luar batas.

## Tes baca keras
- "Geser, kamu akan tahu dari mana idenya muncul." - "idenya" apa? bikin bertanya.
- "Di lapangan angin membawa bulu pampas ..." - lancar.
- "memberi kamu kebebasan untuk, terus terang, gak mengikutinya." - janggal, terjemahan harfiah dari "frankly".
- "angin dipilih karena mata pemain tetap di dunia, bukan di ikon." - terdengar pasti padahal inferensi.

## Yang perlu Penulis lakukan
Revisi S4 (sumber + label), S7 (sebab-akibat + label + payoff), S1 sub-hook, S3 nama, S6 kalimat Fox + label. Jalankan ulang cek-bahasa sampai exit 0, lalu kirim lagi ke Satpam. Saya tidak menulis ulang naskah, dan tidak menghapus atau mengirim apa pun.
