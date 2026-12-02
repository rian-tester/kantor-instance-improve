# Satpam T-55-20261218 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-55-20261218-late30-final.json
SHA256: ce686f49350d212a6a6f30d4a62663357bdad35a61d00eee41e74f713662663c
Lembar sumber: hasil/sumber-T-55-20261218-late30.md
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-54-penulis.md, hasil/brief-T-55-penggantian.md (menang kalau bentrok), kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, brand/selera-late30.md.

## Alat
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261218-late30-final.json` keluar `[]` (0 temuan).
- `python3 alat/cek-naskah.py hasil/naskah-T-55-20261218-late30-final.json` keluar exit 2: "Pakai: python3 alat/cek-naskah.py <final.json> <index.html> [qc.json]". Alat butuh index.html, dan carousel/karya/T-55-20261218-late30/ belum ada. Struktur dicek manual di bawah. cek-naskah wajib dijalankan ulang setelah Desainer bikin index.html.
- Nol temuan alat bukan izin lolos (ATURAN.md). Tes baca keras tetap di bawah.

## Putusan: BELUM LOLOS (gambar 1). Gambar 2, 3, 4 LOLOS DENGAN CATATAN.
Perbaikannya kecil (satu gambar, tiga kalimat). Putaran 2 cukup cek gambar 1 + catatan wajib gambar 3.

## Cek per gambar

| No | Cek | G1 FAKTA Perlin | G2 MITOS cerita | G3 CHECKLIST menu | G4 TIPS catat |
|---|---|---|---|---|---|
| 1 | Anti-slop / pola AI | Ya, bersih | Ya | Ya | Ya |
| 2 | Struktur (teks[0] wordmark, label terakhir, `sumber` = label) | Ya: "Sumber: Wikipedia, Unity Scripting API" sama persis | Ya: "Sumber: Wikipedia, Tetris" sama persis | Ya, `sumber` "" dan tanpa label | Ya, `sumber` "" dan tanpa label |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya, 6 kata: "Bukit di game dibentuk satu per satu?" | Ya, 7 kata | Ya, 7 kata: "Pemain baru buka game, menunya bikin bingung?" | Ya, 8 kata: "Abis main game orang, apa yang kamu ingat?" |
| 4 | Isi 1-2 kalimat, isi+penutup 20-30 kata | TIDAK: isi 3 kalimat ("Gak selalu." + 2), isi+penutup 37 kata | Hampir: 32 kata, isi 3 kalimat (2 di antaranya pendek) | Ya kira-kira: butir 20 + penutup 13 = 33 kata, wajar untuk checklist | Ya, 28 kata |
| 5 | Klaim didukung sumber yang dibuka ulang | TIDAK penuh: arah klaim dibalik (lihat W2) | Ya (S3) | Tanpa klaim fakta, ya | Tanpa klaim fakta, ya |
| 6 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti/algoritma | n/a | n/a | Ya | Ya |
| 7 | Harga/promo/klaim produk/"terbaik"/bajakan | Tidak ada | Tidak ada | Tidak ada | Tidak ada |
| 8 | Register kamu/gak/udah/aja | Ya ("Gak selalu", "gak?") | Ya ("Gak harus", "cuma") | Ya ("gak nempel", "aja", "menumu") | Ya ("Abis", "Pas main") |
| 9 | Tes baca keras | TIDAK: "Angkanya dipakai jadi tinggi tanah..." (lihat W3) | Ya | Satu ambigu (W4) | Ya |
| 10 | Penutup spesifik ke gambar | Ya: "Lain kali main, coba perhatiin bukitnya. Mirip gelombang, gak?" | Ya, tapi pelajarannya mirip 12/12 (C2) | Ya: tes keyboard/gamepad | Ya: "Malam ini, momen apa yang mau kamu catat?" |
| 11 | Tidak mengulang sudut hari lain | Catatan untuk 22/12 (C1) | Catatan (C2) | Mirip sebagian dengan 7/12 dan 14/12 (W5) | Ya |

Caption: 4 baris urut gambar, tiap baris 3 kalimat + 5 hashtag, diakhiri pertanyaan spesifik. Tanpa tanda pisah panjang. Kutip melengkung di judul mitos. Ya.

## Sumber (semua URL dibuka ulang Satpam dengan WebFetch, 1/12/2026)

S1 https://en.wikipedia.org/wiki/Perlin_noise : kebuka.
- "Perlin noise is a type of gradient noise developed by Ken Perlin in 1983." (cocok dengan caption 1: Ken Perlin, 1983)
- "It is also frequently used in video games to make procedurally generated terrain that looks natural."
- "Its application include procedurally generating terrain, ..."
- Kata "wave", "gradually", "height", "heightmap" TIDAK ada di halaman. "smooth" cuma muncul di "smoothstep". Jadi catatan Penulis benar: "naik-turun pelan kayak gelombang" dan "tinggi tanah" bukan dari Wikipedia.

S2 https://docs.unity.com/en-us/engine/current/script-reference/unityengine/mathf/perlinnoise : kebuka. Judul halaman "PerlinNoise(float, float) • Mathf • 6000.6 • Unity Editor".
- "The noise does not contain a completely random value at each point but rather consists of "waves" whose values gradually increase and decrease across the pattern." (dukung "naik-turun pelan kayak gelombang")
- "The noise can be used as the basis for texture effects but also for animation, generating terrain heightmaps and many other things." (dukung "dipakai jadi tinggi tanah" sebagai penyederhanaan heightmap)
- Kutipan Penulis cocok kata per kata.

S3 https://en.wikipedia.org/wiki/Tetris : kebuka (100.000 karakter pertama dari 222.642).
- "Tetris ... is a puzzle video game created by Alexey Pajitnov, a Soviet software engineer, in the mid-1980s."
- "In Tetris, falling pieces made up of four connected blocks, known as tetrominoes, must be arranged into a stack."
- "Once a horizontal line of the playfield is filled with blocks, the line disappears, granting points and clearing space."
- Tidak ada kalimat soal cerita/tokoh di bagian yang terbaca. Naskah memang tidak mengklaim "Tetris tanpa cerita", jadi aman.

### Label sumber gambar 1 vs isi
Dua kalimat isi gambar 1 memakai dua sumber berbeda: kalimat "sering dibikin otomatis pakai Perlin noise" dari S1 (Wikipedia), kalimat "naik-turun pelan kayak gelombang" dan "tinggi tanah" dari S2 (Unity). Label "Sumber: Wikipedia, Unity Scripting API" menyebut keduanya, jadi tidak salah. Tapi formatnya beda dengan label lain ("Wikipedia, <judul artikel>"): "Wikipedia" saja tanpa nama artikel. Lihat W6.

## Penilaian yang diminta Sari

1. Gambar 2 (MITOS Tetris) cukup aman? YA, cukup aman.
   - Klaim fakta cuma cara main: "Di Tetris, kamu cuma nyusun balok yang jatuh. Begitu satu baris penuh, baris itu hilang." Dua-duanya didukung S3.
   - "Gak harus" dan "game bagus" itu pendapat, ditulis sebagai bantahan mitos, bukan fakta bersumber. Tidak ada klaim "Tetris gak punya cerita" atau "Tetris game terbaik".
   - "cuma" sedikit menyederhanakan (ada juga putar balok, skor, kecepatan naik), tapi buat pemula itu bukan klaim menyesatkan. Diterima.
2. Gambar 1 kepanjangan? YA. Hitunganku 37 kata isi+penutup (bukan ~32), isi 3 kalimat. Patokan 20-30 kata, 1-2 kalimat. Wajib dipangkas (W1).
3. "naik-turun pelan kayak gelombang" dari Unity, bukan Wikipedia? YA, terbukti (lihat S1/S2 di atas). Label sekarang menyebut Unity, jadi tidak salah sumber, tapi kalimat slide harus tetap sejalan dengan dua sumber (W2) dan label sebaiknya disamakan formatnya (W6).
4. Kemiripan sudut:
   - G1 vs 22/12 DEFINISI "Apa itu procedural generation?": 18/12 menyentuh konsep "dibikin otomatis" (procedural) dan caption 1 pakai #ProceduralGeneration. Masih aman untuk 18/12 karena fokusnya Perlin noise dan bentuk gelombang. Risiko pindah ke 22/12 (C1).
   - G3 vs 7/12 CHECKLIST "Teman kamu bengong di 10 menit pertama?": sudutnya sama-sama "pemain baru bingung". 7/12 ada butir "Ada momen dia berhenti dan bingung?", 18/12 judulnya "...menunya bikin bingung?". Objeknya beda (playtest vs menu), tapi kata dan rasa judulnya kembar (W5).
   - G3 vs 14/12 CHECKLIST "Build pertama mau di-upload, udah dicek?": 14/12 punya butir "Ada cara keluar dari game", 18/12 punya "Tiap layar punya tombol kembali?" dan "Tombol keluar gak nempel sama tombol mulai?". Tumpang tindih sebagian di soal tombol keluar. Masih bisa diterima karena 18/12 soal letak tombol, bukan ada/tidaknya. Catatan, bukan wajib.
   - G2 vs 12/12 MITOS "“Gak bisa gambar, gak bisa bikin game”": 12/12 ditutup "fokus ke cara mainnya dulu", 18/12 ditutup "Game kamu juga bisa mulai dari satu aturan main." Pelajarannya sama: mulai dari gameplay (C2).

## Perbaikan WAJIB (sebelum desain)

W1. Gambar 1, panjang. Isi+penutup 37 kata, isi 3 kalimat. Pangkas jadi 20-30 kata, isi maks 2 kalimat. "Gak selalu." boleh tetap kalau kalimat lain dipotong; contoh yang bisa dibuang: "jadi bukitnya kelihatan alami" (udah ada di caption) atau "Lain kali main," di penutup.

W2. Gambar 1, arah klaim dibalik. Slide: "Terrain, alias permukaan tanah di game, sering dibikin otomatis pakai Perlin noise." Sumber S1: "[Perlin noise] is also frequently used in video games to make procedurally generated terrain". Sumber bilang Perlin noise sering dipakai buat terrain, BUKAN terrain di game sering dibikin pakai Perlin noise (itu kesannya kebanyakan terrain game pakai Perlin; tidak ada sumbernya). Caption 1 sudah benar arahnya ("sering dipakai di game buat bikin terrain otomatis"). Arah perbaikan: subjeknya Perlin noise, mis. "Gak selalu. Perlin noise sering dipakai game buat bikin terrain, alias permukaan tanah, secara otomatis."

W3. Gambar 1, tes baca keras. "Angkanya dipakai jadi tinggi tanah dan naik-turun pelan kayak gelombang, jadi bukitnya kelihatan alami." Pembaca awam bakal nanya "angka yang mana?": angka belum pernah disebut sebelumnya. Dua "jadi" dalam satu kalimat juga berat. Arah perbaikan (fakta tetap, dari S2): "Perlin noise ngasih angka yang naik-turun pelan kayak gelombang. Angka itu dipakai jadi tinggi tanah." Gabungkan dengan W1 biar tetap maks 2 kalimat isi.

W4. Gambar 3 penutup dan caption 3, ambigu. "Coba jalanin menumu pakai keyboard atau gamepad aja." dan caption "Menu game kamu udah bisa dijalanin pakai keyboard atau gamepad aja?". Maksudnya "tanpa mouse", tapi "aja" bisa kebaca "cukup/gampang". Arah perbaikan: "Coba jalanin menumu tanpa mouse, cuma pakai keyboard atau gamepad. Semua tombol masih bisa dipilih?" (caption disamakan).

W5. Gambar 3 judul, mirip 7/12. "Pemain baru buka game, menunya bikin bingung?" kembar rasa dengan 7/12 "Teman kamu bengong di 10 menit pertama?" + butir "Ada momen dia berhenti dan bingung?". Ganti judul ke kejadian khas menu (masih maks 8 kata), mis. soal pemain gak nemu tombol mulai atau salah pencet keluar. Jangan pakai kata "bingung"/"bengong" lagi.

W6. Gambar 1, label sumber. "Sumber: Wikipedia, Unity Scripting API" tidak menyebut artikel Wikipedia-nya, beda format dari label lain ("Sumber: Wikipedia, Tetris"). Usulan satu baris 44 karakter: "Sumber: Wikipedia & Unity Docs, Perlin noise". Field `sumber` wajib disamakan persis.

Setelah revisi: jalankan lagi cek-bahasa, catat SHA256 baru. Perubahan W1-W6 tidak boleh menambah fakta baru.

## Catatan (tidak menahan lolos)

C1. Untuk Penulis 22/12 (DEFINISI procedural generation): jangan pakai contoh terrain/bukit/Perlin noise, karena 18/12 sudah. Pilih contoh lain (mis. level/dungeon acak, penempatan item). Opsional untuk 18/12: ganti #ProceduralGeneration di caption 1 dengan #PerlinNoise biar 22/12 punya ruangnya sendiri.

C2. Gambar 2 penutup "Game kamu juga bisa mulai dari satu aturan main. Aturan apa yang mau kamu coba duluan?" pelajarannya sama dengan 12/12 ("fokus ke cara mainnya dulu"). Boleh dibiarkan, tapi lebih kuat kalau penutupnya nyambung ke Tetris langsung (contoh nyata satu aturan sederhana), bukan nasihat umum yang udah pernah muncul. Desainer wajib bikin komposisi mitos beda dari 2/12, 7/12, 10/12, 12/12, 15/12 (brief T-55).

C3. Gambar 3 butir "Tulisannya kebaca dari jarak main?" sedikit kabur ("jarak main" dari layar HP? TV?). Gak wajib, tapi "dari jarak kamu biasa main" lebih jelas.

C4. Gambar 4 aman dan beda dari 15/12. Untuk batch3 ke depan: tema "catat" muncul lagi di 25/12 dan 31/12, jadi sudut "catat momen pas main game orang" jangan dipakai ulang di sana.

C5. cek-naskah belum bisa dijalankan (butuh index.html). Wajib dijalankan setelah Desainer bikin carousel/karya/T-55-20261218-late30/index.html.
