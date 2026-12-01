# Brief Penulis T-54: naskah gambar tunggal eksperimen jam posting

Dari Sari, 01/12/2026. Berlaku untuk semua naskah T-54 (3–16/12), dua akun.

## Apa yang ditulis
Tiap hari tiap akun = 4 gambar MANDIRI (bukan carousel; tiap gambar diposting sendiri di jam berbeda: pagi, siang, sore, malam).
Tidak ada nomor slide, tidak ada "geser". Tiap gambar harus bisa dimengerti sendirian.

Tema per tanggal:
- 3–8/12: hasil/eksperimen-jam-posting-tema-batch1-20261201.md
- 9–16/12: hasil/eksperimen-jam-posting-batch2-20261201.md (bagian Tema)
Urutan gambar 1–4 = pagi, siang, sore, malam. Jenis tema (TIPS, FAKTA, dst.) tetap; judul kerja boleh ditajamkan.

## Contoh yang sudah lolos (pelajari bentuknya, jangan salin kata)
- hasil/naskah-T-52-20261202-late30-final.json
- hasil/naskah-T-52-20261202-autoaja-final.json
- hasil/sumber-T-52-20261202.md (lembar sumber)
- Catatan Satpam: hasil/satpam-T-52-20261202-putaran1.md sampai putaran4.md
- Catatan Kritikus soal naskah: hasil/kritik-T-52-20261202-autoaja-putaran-2.md

## Berkas yang kamu tulis (per tanggal, per akun)
1. `hasil/naskah-T-54-<YYYYMMDD>-<akun>-final.json` (akun = `late30` atau `autoaja`), SATU BARIS JSON seperti contoh:
   - `brand`: "late30_studio" atau "autoaja.agency"
   - `caption`: 4 caption digabung dengan `\n`, urut gambar 1–4. Tiap caption maks 3 kalimat + 3–5 hashtag, diakhiri pertanyaan/ajakan spesifik.
   - `slide`: 4 objek urut. Tiap objek: `tipe` (definisi/tips/fakta/analogi/kesalahan/checklist/mitos/pertanyaan), `teks` (array semua teks publik urut baca), `sumber`.
   - `teks[0]` selalu wordmark: "late30_studio" atau "autoaja.agency". `teks[1]` judul. Lalu isi, lalu penutup. Label sumber (kalau ada) jadi elemen TERAKHIR.
   - `sumber` harus SAMA PERSIS dengan elemen label sumber di `teks` (mis. "Sumber: Wikipedia, Polygon mesh"), atau string kosong kalau gambar itu tanpa klaim fakta. Alat cek-naskah menolak kalau beda satu huruf.
2. `hasil/sumber-T-54-<YYYYMMDD>-<akun>.md`: tabel kode, gambar, URL, tanggal akses, kutipan asli pendek yang mendukung, batas sumber.

## Aturan isi (dari pelajaran hari 1)
- Judul maks 8 kata dan berbentuk masalah/pertanyaan/kejadian yang bikin berhenti scroll. Instruksi polos ("Rename objek sejak awal") DITOLAK Kritikus. Contoh yang lolos: "Cube.027 itu apa, ya?", "Foto produk kekuningan? Coba cahaya jendela".
- Isi 1–2 kalimat, total isi + penutup sekitar 20–30 kata. Penutup spesifik ke gambar itu (langkah nyata atau pertanyaan), bukan "follow ya".
- MINIMAL SATU gambar per hari per akun memuat fakta/definisi BERSUMBER: URL harus benar-benar kamu buka dengan WebFetch hari ini, kutipan pendukung dicatat di lembar sumber. Sumber gagal dibuka = jangan dipakai, ganti sumber atau lemahkan klaim. Sumber yang biasanya terbuka: Wikipedia, dokumentasi resmi (docs.unity3d.com, dev.epicgames.com, docs.blender.org, docs.godotengine.org), help.instagram.com / Meta Business Help, bi.go.id, oss.go.id. Label sumber satu baris pendek, maks sekitar 45 karakter (mis. "Sumber: Unity Manual, Level of Detail").
- Gambar tanpa sumber hanya boleh berisi saran/pendapat/pertanyaan, TANPA angka, statistik, klaim sebab-akibat pasti, atau klaim algoritma ("algoritma suka…", "reach naik…").
- Tanpa harga, promo, klaim produk Auto Aja, klaim "terbaik/nomor 1", game bajakan/crack. Program pemerintah hanya dengan sumber resmi yang dibaca.
- RALAT Sari 01/12 (menggantikan aturan pilihan sebelumnya): alat cek-bahasa menolak elemen `teks` 3 kata ke bawah yang tidak diakhiri "?" (dibaca kalimat telegram). Jadi:
  - Pilihan di gambar PERTANYAAN ditulis sebagai SATU elemen berupa kalimat tanya utuh ("Pagi, siang, sore, atau malam?"), bukan elemen terpisah per pilihan. Desainer menampilkannya sebagai satu baris kalimat, bukan tombol.
  - Butir CHECKLIST: tiap butir satu elemen, berupa kalimat/pertanyaan pendek yang utuh (minimal 4 kata atau diakhiri "?"), mis. "Kamu jualan apa?".
  - Jangan menambah "?" ke kata lepas cuma buat mengakali alat.
- Istilah asing dijelaskan saat pertama muncul. Tanpa tanda pisah panjang (—). Kutip pakai kutip melengkung “ ”.
- Jangan mengulang topik/gambar hari 1 (2/12) atau tanggal lain di rentangmu.

## Suara
- Baca kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, .claude/skills/anti-slop-indo/SKILL.md, brand/brief.md.
- late30: baca brand/selera-late30.md dan bagian suara/Pelajaran di brand/sistem-desain-late30.md. Register: kamu, gak, udah; sedikit English ala Jaksel, jangan berlebihan.
- autoaja: baca brand/selera-autoaja.md dan bagian suara/Pelajaran di brand/sistem-desain-autoaja.md. Register: kamu, gak, udah; sopan, membumi, bahasa UMKM sehari-hari.
- Kalimat pendek seperti orang ngomong. Alat cek-bahasa menandai kalimat terlalu pendek beruntun, kata baku-kaku, dan pola AI; tulis wajar.

## Serah terima
Kamu tidak punya Bash; Satpam yang menjalankan cek-bahasa. Balas ke Sari: daftar berkas yang ditulis, gambar mana yang bersumber, URL yang gagal dibuka, dan hal yang kamu ragukan. Jangan mengaku lolos.
