# Satpam T-07 K1 angin, cek ulang (late30_studio) - 2026-11-08

KEPUTUSAN: LOLOS dengan catatan kecil (tidak menahan naskah).
File: hasil/naskah-T-07-angin-final.json
SHA256: d64be936e28c00fa3b8ae46ea2c42d3adc3510a97344b6bb8fe52aac7231353b
Naskah tidak ditulis ulang, tidak dibekukan, tidak diganti nama.

## Cek mesin
python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-07-angin-final.json -> [] (tidak diblok pagar). Temuan lama "4 kalimat <=3 kata" di slide 4 sudah hilang.

## Sumber (dibuka ulang via WebFetch, 2026-11-08)
1. Slide 4, Game Informer. URL terbaca: https://www.gameinformer.com/2021/05/20/more-than-just-dots-on-a-map . Judul halaman "More Than Just Dots On A Map: The Challenges Behind Open-World Game Creation", penulis (ejaan halaman) Kimberley Wallace, tanggal di halaman 20 Mei 2021. TAHUN YANG BENAR: 2021 (tanggal terbit di halaman sendiri; "2022" di rujukan Wikipedia kemungkinan tanggal akses/arsip). Label "Game Informer, Jason Connell, 2021" benar.
   - Kutipan: "What we ended up finding [was] a lot of people just stare at the compass or icons," Connell says. Disusul: angin "points you in a direction, but instead of looking up at the top of the screen" ... "You are more immersed". COCOK dengan "banyak orang cuma menatap kompas atau ikon". Konteks: Sucker Punch awalnya punya kompas minimal, lalu angin.
   - Tujuan "How can we keep you in the game world as much as possible?" ada di paragraf berikutnya soal peta minimalis, BUKAN langsung soal angin. Slide 4 "Angin dipakai supaya kamu tetap di dunia game" masih didukung paragraf angin (lebih tenggelam, tidak menatap atas layar), jadi lolos. Catatan kecil: kalau mau pas, "Angin bikin kamu tetap melihat dunia game" lebih dekat ke paragraf angin.
   - Keraguan Wikipedia (subjek tim vs pemain) terselesaikan: Connell sendiri bilang "a lot of people", dan itu cukup menggantikan klaim Wikipedia. Naskah tidak lagi bersandar pada Wikipedia.
2. Slide 2 dan 3, PlayStation Blog (https://blog.playstation.com/?p=345372), 12 Jan 2021 (halaman juga menampilkan 1 Mei 2026, kemungkinan pembaruan). COCOK: "We didn't originally intend for our global wind system to become a navigation mode"; "the Art Director for Ghost, Jason Connell, came to one of our lead engineers"; "make the particles be the direction indicator for quests". Nama Connell, Vainio, "seorang engineer" benar. Catatan: halaman menulis Vainio "head of visual effects" (sebelumnya terbaca Lead VFX Artist); "artis efek visual" di slide 2 aman, bukan salah.
3. Slide 6, PlayStation Blog: "to aim directly at the objective and leave the pathfinding to players". "Angin menunjuk lurus ke tujuan, dan jalannya kamu cari sendiri" COCOK. "Jadi angin memberi arah, bukan rute" adalah parafrase wajar dari "aim at objective, leave pathfinding"; tidak terlalu kuat, karena kalimat sebelumnya sudah memuat dasarnya. Catatan: "jalannya kamu cari sendiri" tetap dalam batas sumber.
4. Slide 7, COGconnected (https://cogconnected.com/preview/ghost-of-yotei-interview/), 24 Jul 2025. COCOK: Fox: "I love the guiding wind feature, because it tells you where to go, but it really empowers you to frankly not follow the wind." Disusul "We took that in Yotei, and tried to go even farther." Jadi "Timnya melanjutkan itu di Yōtei" benar. Konteks: dibahas sebagai fitur Tsushima, lalu Yōtei "took that" tanpa rincian angin Yōtei; naskah tidak mengklaim rincian, dan caption mengakuinya. Lolos.

## Daftar cek
1. Anti-slop: tidak ada pola yang kena. Kalimat telegram dan label banding lama sudah digabung ("Ikon dan kompas: mata ke layar" / "Angin: mata ke dunia").
2. Fakta.md: tidak ada harga/promo/klaim produk, tidak berlaku. Klaim publik bersumber, lihat atas.
3. Brief: tidak ada larangan kena.
4. Hook S1: "Kenapa angin di game ini nunjukin arah?" 7 kata, langsung. LOLOS.
5. Ajakan penutup: "Game apa yang pernah menuntun kamu lewat petunjuk halus?" spesifik. LOLOS.

## Pagar carousel
- Cover dan penutup: sub-hook S1 "...pembuatnya bilang kamu boleh gak mengikutinya" dibayar S7 (Fox: "kebebasan untuk gak mengikutinya"). Janji dan payoff berpasangan, hasil konkret, bukan instruksi polos. Penutup tidak memuat fakta baru yang tidak dijanjikan; fakta terkuat (Fox) dijanjikan di cover. LOLOS.
- Ritme: S2 asal-usul, S3 pertanyaan, S4 banding, S5 diagram, S6 Vainio (arah bukan rute), S7 Fox. Satu poin per slide terjaga. S6 dan S7 berdekatan secara tema (boleh tak mengikuti), tapi sumber dan sudut beda, dan itu membuat S7 terasa naik, bukan ulang. Baik.
- Tipe dan jangkar: tiap slide punya jangkar (judul) dan tipe berbeda; S4 banding punya judul "Ke mana mata pemain melihat?" plus dua label sisi bertanda titik dua. Catatan untuk Desainer: pasang vs/panah antar sisi agar jelas.
- Slide angka: tidak ada angka.
- Satu label sumber per slide fakta: ya.
- Caption memuat batas bukti, tidak bersandar pada Wikipedia: ya.

## Register dan tes baca keras
"kamu" dan "gak" konsisten (S1 "gak", S2 "gak", S7 "gak"); tidak ada "tidak", "lu", "anda", "-mu". Dibaca keras S1-S7: terdengar seperti orang bicara, tidak ada kalimat telegram. Satu-satunya agak formal: "Jadi angin memberi arah, bukan rute" dan "Ke mana mata pemain melihat?" (boleh). "nunjukin" (S1 hook, gaul) berdampingan dengan "menunjuk" di S6; sudah jadi pilihan hook, tidak mengganggu.
Panjang isi (judul + isi, perkiraan): S2 ~25, S3 ~31, S4 ~31, S5 ~25, S6 ~24, S7 ~33. Semua 20-35 kata.

## Catatan kecil (tidak menahan lolos; opsional untuk Penulis/Sari)
1. Caption bagian "Batas bukti" sudah basi: "kutipan Connell soal kompas dan ikon hanya terbaca sepotong, tahun terbit Game Informer berbeda antara alamat dan daftar rujukan". Kini artikel terbaca langsung dan tanggal terbit 20 Mei 2021. Usulan: ganti jadi "kutipan Connell soal angin dan kompas dari artikel Game Informer 20 Mei 2021; Fox membahas angin Tsushima lalu bilang timnya melanjutkannya di Yōtei tanpa rincian". Ini kejujuran caption, jadi sebaiknya dirapikan sebelum posting, tapi tidak mengubah slide.
2. Slide 4 isi, usulan opsional: "Angin bikin kamu tetap melihat dunia game" (lihat butir sumber 1).
3. Bila Sari mengubah kalimat apa pun, cek ulang bahasa dan SHA256 baru.
