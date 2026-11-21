# Cek ulang Satpam T-08 (late30_studio, tayang 11/11): LOLOS (dengan 3 catatan non-blok)

Tanggal cek: 2026-11-10. Naskah tidak diubah.
Naskah: hasil/naskah-T-08-20261111-final.json, SHA256 ca7520a92da8e2a51911d56594d2c67ff954217808354d3f4ac46bde40f2f999
Pendamping: hasil/naskah-T-08-20261111-final.md
Acuan: brand/brief.md, hasil/satpam-T-08-20261111.md (temuan lama), anti-slop.

## Cek sumber (WebFetch dibuka sendiri, 2026-11-10)
Catatan batas: WebFetch mengembalikan ringkasan model kecil, bukan teks mentah. Kutipan dan pembicara di bawah cocok dengan daftar Penulis, tapi paragraf sekitar Game Informer berupa parafrase alat.

Sumber A. Game Developer, Leigh Alexander, 2 Agu 2012. https://www.gamedeveloper.com/design/reinventing-stealth-in-2d-with-i-mark-of-the-ninja-i-
- "a spreading blue ring that says exactly how far that noise will reach" (Anderson): ada, konteksnya tiap suara yang bisa didengar musuh muncul visual. Mendukung slide 2 (ya).
- "clarity was the point ... so people can get to that level of proactive play right away": ada. Mendukung slide 5 dan frasa "langsung main lebih proaktif" di slide 6 (ya).
- Sistem stealth "pretty invisible": ada. Mendukung "aturannya biasanya nyaris gak kelihatan" (ya).

Sumber B. Game Informer, Matt Miller (wawancara Nels Anderson, lead designer Klei), 15 Okt 2012. https://gameinformer.com/b/features/archive/2012/10/15/afterwords-mark-of-the-ninja
- "emerged out of people not being able to make sense of the game": ada, jawaban Anderson. Mendukung slide 3 (ya).
- "It was always the same effect though": ada, efek awal selalu sama walau game memodelkan jangkauan suara berbeda. Mendukung slide 4 sisi "Awalnya" (ya).
- "match the noise radii exactly": ada, tim menyamakan efek dengan jangkauan, pemain langsung paham. Mendukung slide 4 sisi "Akhirnya" dan slide 6 (ya).
- Kata "tester" sudah diganti "pemain" (sesuai "people"). Temuan lama beres.

Temuan lama dibandingkan: sumber terverifikasi, "takut/menakutkan" dibuang, "generik/persis" dibuang, "lingkaran" jadi "cincin" konsisten, "Awalnya/Akhirnya" kini kalimat lengkap, caption bebas catatan produksi, "clarity was the point" dijelaskan "alias kejelasan".

## Daftar cek
1. Pola anti-slop: bersih. python3 alat/cek-bahasa.py --json --naskah ...-final.json: keluaran [] (nol temuan).
2. brand/fakta.md: tidak ada klaim produk/harga/promo. Klaim publik lolos sumber.
3. Brief: rapi, sedikit English (stealth, clarity was the point, dijelaskan). Register kamu + gak konsisten, tidak ada aja/saja atau tidak yang bercampur. Tidak ada larangan kena.
4. Hook slide 1: "Game ninja ini menggambar suaramu, tapi awalnya salah" = 8 kata, pas batas, langsung ke inti. Ya.
5. Ajakan penutup: "Pernah ketahuan musuh tanpa tahu sebabnya? Game apa waktu itu?" spesifik ke topik. Ya.

## Pagar carousel
- Cover berhenti scroll dan janji jelas: ya. Janji "kenapa cincinnya baru berguna setelah diperbaiki" dibayar slide 4 dan 6.
- Tipe dan jangkar: cover, poin visual, fakta, banding (judul "sama terus, lalu dibetulkan" plus label Awalnya/Akhirnya), poin, penutup. Ya.
- Tes baca keras: slide 3 "Nels Anderson, lead designer-nya, bilang cincin ini lahir dari pemain yang gak bisa memahami game-nya" dan slide 5 "Di artikelnya tertulis clarity was the point, alias kejelasan" terdengar seperti orang bicara. Tidak ada kalimat janggal yang wajib diubah.

## Catatan non-blok (disarankan, tidak menahan tayang)
1. Slide 6 tidak punya label sumber padahal memuat klaim "langsung main lebih proaktif" (dasarnya "proactive play right away", Game Developer 2012). Saran: tambah label "Game Developer, 2 Agu 2012" atau lemahkan ke kalimat tanpa klaim.
2. Game Informer tidak menyebut kata "cincin" (kata alat: "efek"). Kata "cincin" datang dari Game Developer ("blue ring"). Slide 3 dan 4 menempelkan "cincin" ke sumber Game Informer. Masih benar (mekanik yang sama), tapi kalau mau paling ketat, pakai "efek suara" di slide 3 dan 4.
3. Slide 6 mengulang inti slide 4 ("ukurannya sama dengan jangkauan suara asli"); hal barunya hanya "jujur" dan ajakan komen. Sambungan ke brand cuma tersirat. Tidak gagal, tapi payoff bisa lebih tajam.
4. Judul slide 1 "awalnya salah": sumber bilang efek awal tidak mencerminkan jangkauan, bukan "salah". Cukup dekat, tapi tidak boleh makin kuat dari itu.

## Verdict
LOLOS. Teruskan ke manajer sosmed dengan catatan "lolos, catatan 1 sebaiknya dikerjakan Penulis/Desainer". Jika Desainer mengubah kalimat, periksa ulang versi barunya sebelum render.
