# Satpam T-55-20261217 late30, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Cek revisi W1-W5 dari hasil/satpam-T-55-20261217-late30-putaran1.md, plus cek ulang penuh 4 gambar.
Naskah: hasil/naskah-T-55-20261217-late30-final.json
SHA256 baru: 86405a340d8335bca3b068cf0b0467cbc18370db73555323668caed90a42da7f
Salinan putaran 1: hasil/naskah-T-55-20261217-late30-final-putaran1.json, SHA256 6328cb691a22fc9dec107846c2c75000d55649c74303402dc1295f060841a23b, SAMA dengan hash yang dicatat di putaran 1. Salinannya asli, pembandingnya sah.
Lembar sumber: hasil/sumber-T-55-20261217-late30.md (sudah diperbarui: S6 dibuang, label G3 diganti, riwayat dicatat).
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-55-penggantian.md (yang menang kalau bentrok), kitab-bahasa, brand/selera-late30.md (sama seperti putaran 1).

## Alat
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261217-late30-final.json`: keluaran `[]`, **0 temuan**. Temuan putaran 1 ("yang mana teksturnya?", aturan 7) sudah hilang.
- `cek-naskah.py` belum bisa jalan karena carousel/karya/T-55-20261217-late30/index.html belum ada. Struktur aku cek manual di bawah, dan cek-naskah wajib dijalankan setelah Desainer bikin index.html.

## Putusan: LOLOS DENGAN CATATAN
Semua perbaikan W1-W5 sudah masuk, cek-bahasa bersih, dan semua sumber yang dipakai sudah aku buka ulang dan isinya cocok. Catatan di bawah tidak menahan lolos. Naskah boleh lanjut ke desain.

## Cek W1-W5

| W | Yang diminta | Sekarang | Ya/Tidak |
|---|---|---|---|
| W1 | Judul G2 tanpa "yang mana" | "Tiga file namanya “Kayu”, teksturnya file mana?" (7 kata). Cek-bahasa bersih. Kalau dibaca keras, kedengarannya kayak orang nanya beneran. | Ya |
| W2 | Isi G2 dipangkas, payoff tidak kembar 2/12 | Isi: "Panduan Unreal nyaranin awalan jenis aset di depan nama: T_ buat tekstur, M_ buat material, SM_ buat static mesh (model 3D penyusun level)." Penutup: "Jadi T_Kayu, M_Kayu, dan SM_Kayu. Gak bakal ketuker lagi, kan?" Payoff sekarang "gak ketuker" (S3 "prevent potential conflicts or ambiguity"), sedangkan 2/12 pakai "langsung nemu". | Ya |
| W3 | G3 tidak mengulang definisi 7/12, tidak bahas hurtbox | "Bisa jadi hitbox-nya kegedean. Hitbox sering cuma kotak gak kelihatan yang nempel di karakter, bukan bentuk badannya." Kalimat "gak harus sama persis dengan model" sudah hilang. Hurtbox tidak disebut. "Bisa jadi" masih ada. | Ya |
| W4 | Label G3 = judul artikel asli, `sumber` sama persis | Label "Sumber: Wikipedia, Collision detection" dan field `sumber` "Sumber: Wikipedia, Collision detection" sama persis (38 karakter, muat satu baris di 28 px). S6 dicatat sudah dibuang di lembar sumber. | Ya |
| W5 | Caption 3 ikut isi baru, #Unity diganti | "Di banyak game, hitbox cuma kotak gak kelihatan yang nempel di karakter, bukan bentuk badannya. Kalau kotaknya kegedean, pemain bisa kena padahal di layar kelihatannya belum nyentuh." "Bisa kena" masih ada. #Unity sudah diganti #TipsGameDev. | Ya |

Catatan C3 putaran 1 juga dipakai: G4 "dengar" sekarang jadi "denger" (seragam dengan caption "kedengeran"). Catatan C1 dipakai sebagian (slide G1 jadi "berjejer").

## Jawaban titik yang diminta Sari

1. **Judul G2, cek-bahasa bersih?** Ya, 0 temuan. Pakai 7 kata dan bentuknya pertanyaan, jadi bukan instruksi polos. Orang asing yang pernah punya tiga file bernama sama langsung ngerti masalahnya.
2. **Isi G2, 23 + 10 = 33 kata.** Hitunganku sama: isi 23 kata, penutup 10 kata. Ini sedikit di atas patokan "sekitar 20-30", sama dengan G1 di putaran 1 yang juga cuma dapat catatan. **Boleh, tidak wajib dipangkas.** Alasannya: daftar T_/M_/SM_ adalah inti tips dan penutup T_Kayu/M_Kayu/SM_Kayu melunasi judul. Kalau dipangkas, salah satu dari dua bagian itu yang hilang. Tiga kali "buat" sekarang bentuknya daftar sejajar ("T_ buat tekstur, M_ buat material, SM_ buat static mesh"), jadi waktu dibaca keras malah kedengaran berirama, bukan nempel kayak versi lama. Aposisi sudah dikurung dan dipendekkan jadi "(model 3D penyusun level)". Kalau Desainer kesempitan ruang, yang boleh dibuang cuma kata "Jadi" di penutup, tanpa mengubah fakta (catatan C1).
3. **"badannya" dua kali di G3 waktu dibaca keras.** Isi: "...bukan bentuk badannya." Penutup: "Udah pas sama badannya?" Katanya ada di dua elemen yang terpisah, dan pengulangannya justru nyambung, karena isi bilang kotaknya beda dengan badan, lalu penutup nyuruh ngecek apakah kotaknya pas dengan badan. Kalau dibacakan ke teman, ini kedengaran wajar dan gak janggal. **Tidak wajib diubah.** Kalau mau dihindari, ada satu pilihan yang tidak menambah fakta: isi "...yang nempel di karakter, bukan ngikutin bentuk tubuhnya." (belum diuji alat, jadi kalau dipakai cek-bahasa wajib dijalankan lagi). Saranku biarkan saja.
4. **Caption 3 kalimat pertama hampir sama dengan isi slide G3.** Slide: "Hitbox sering cuma kotak gak kelihatan yang nempel di karakter, bukan bentuk badannya." Caption: "Di banyak game, hitbox cuma kotak gak kelihatan yang nempel di karakter, bukan bentuk badannya." Ini memang pola rumah: caption adalah versi teks dari gambar. Contohnya 7/12 caption 2 juga menyalin kalimat collider dari slide hampir persis. Caption 3 tetap menambah hal yang tidak ada di slide, yaitu akibatnya ("pemain bisa kena padahal di layar kelihatannya belum nyentuh") dan pertanyaan lain ("Kamu pernah kesel kena serangan yang kelihatannya meleset?"). **Bukan pengulangan yang menahan lolos.** Soal sumber, "Di banyak game" = "commonly used in video games" dan "cuma kotak" = "often a rectangle ... or cuboid". Kata "di banyak game" yang menjaga kalimat ini supaya tidak jadi klaim mutlak, jadi jangan dihapus.
5. **Label G3 = field sumber.** Ya, sama persis karakter per karakter: "Sumber: Wikipedia, Collision detection".
6. **Caption 1 "disusun berjejer" vs slide G1 "berjejer".** C1 putaran 1 soal jumlah kata di slide, sedangkan caption tidak dibatasi kata. Dua-duanya benar dan tidak bertentangan, jadi **tidak wajib diseragamkan**. Kalau Penulis mau menyamakan caption 1 jadi "...semua frame animasi, berjejer." atau "...semua frame animasi yang berjejer.", itu boleh karena tidak mengubah fakta. Syaratnya cek-bahasa dijalankan lagi dan SHA256 baru dicatat. Kalau tidak diubah, naskah tetap lolos.
7. **Hashtag #TipsGameDev.** Aman, karena tagar ini sudah dipakai late30 di caption 7/12. Caption 3 sekarang punya 5 tagar (#GameDev #GameDesign #TipsGameDev #PemulaGameDev #late30studio), jumlahnya sama dengan baris 1-2.

## Cek per gambar (putaran 2)

| No | Cek | G1 DEFINISI sprite sheet | G2 TIPS awalan aset | G3 KESALAHAN hitbox | G4 PERTANYAAN lagu |
|---|---|---|---|---|---|
| 1 | cek-bahasa / anti-slop | Ya, 0 temuan | Ya, 0 temuan | Ya, 0 temuan | Ya, 0 temuan |
| 2 | Struktur: teks[0] wordmark, judul, isi, penutup, label terakhir; `sumber` = label | Ya | Ya | Ya | Ya, `sumber` "" dan tanpa label |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya, 8: "Animasi lari enam frame, kok file-nya cuma satu?" | Ya, 7: "Tiga file namanya “Kayu”, teksturnya file mana?" | Ya, 5: "Belum nyentuh, kok karakternya udah kena?" | Ya, 8: "Lagu game apa yang masih nempel di kepala?" |
| 4 | Isi + penutup sekitar 20-30 kata | 31 (sedikit lewat, catatan) | 33 (sedikit lewat, boleh, lihat titik 2) | 28 | 21 |
| 5 | Klaim didukung sumber yang dibuka ulang | Ya (S1) | Ya (S3, S4) | Ya (S5); "kegedean" ditulis "bisa jadi" | n/a, pendapat |
| 6 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat | n/a | n/a | n/a | Ya |
| 7 | Harga/promo/klaim produk/"terbaik"/bajakan | Tidak ada | Tidak ada | Tidak ada | Tidak ada |
| 8 | Register kamu/gak/udah | Ya | Ya ("Gak bakal") | Ya ("gak kelihatan", "udah kena", "Udah pas") | Ya ("denger", sudah seragam) |
| 9 | Tes baca keras | Ya | Ya, daftar T_/M_/SM_ berirama | Ya, "badannya" 2x wajar (titik 3) | Ya; C4 putaran 1 ("Tulis judul game-nya, terus...") masih agak loncat, tidak menahan |
| 10 | Penutup spesifik, melunasi judul | Ya: "Animasi lari karakter kamu butuh berapa frame?" | Ya: "Jadi T_Kayu, M_Kayu, dan SM_Kayu. Gak bakal ketuker lagi, kan?" menjawab "teksturnya file mana?" | Ya: "Coba cek hitbox karakter kamu di editor. Udah pas sama badannya?" | Ya |
| 11 | Tidak kembar hari lain | Ya | Ya (lihat bawah) | Ya (lihat bawah) | Ya |

Caption: 4 baris urut gambar. Baris 1-3 berisi 3 kalimat + 5 tagar, baris 4 berisi 2 kalimat + 4 tagar. Semua diakhiri pertanyaan yang spesifik, tanpa tanda pisah panjang. Kutipnya melengkung (“Kayu”). "proyekmu" di caption 2 masih bentuk kamu, jadi register tidak campur.

## Kembar dengan 2/12 dan 7/12 (dibaca ulang dari hasil/naskah-T-52-20261202-late30-final.json dan hasil/naskah-T-54-20261207-late30-final.json)
- **G2 vs 2/12 TIPS "Cube.027 itu apa, ya?"**: payoff 2/12 "kamu langsung nemu objek yang dicari", sedangkan 17/12 "Gak bakal ketuker lagi, kan?". Masalahnya beda (nama bawaan vs nama sama untuk jenis aset beda), payoff-nya beda, dan sumbernya beda (2/12 tanpa sumber, 17/12 panduan Unreal). Tidak kembar. Kemiripan kecil: 2/12 pakai contoh nama "Kursi_Kayu" dan 17/12 pakai "Kayu" (lihat C2).
- **G3 vs 7/12 ANALOGI "Kenapa karakter gak nembus tembok?"**: 7/12 bilang "Collider itu kayak pagar yang gak kelihatan ... gak harus sama dengan mesh". 17/12 sekarang bilang "Hitbox sering cuma kotak ... yang nempel di karakter" dengan sumber lain (Wikipedia, bukan Unity) dan sudut lain (kesalahan "kegedean", bukan definisi). Yang sama tinggal frasa "gak kelihatan", dan itu wajar untuk benda yang memang tidak terlihat. Tidak kembar.
- **G3 vs 24/12 (hitbox vs hurtbox)**: hurtbox tidak disebut. Aman.
- Naskah T-55 late30 18-21/12: dicek dengan grep "hitbox|sprite|Kayu|awalan|lagu game". Yang muncul cuma kata "sprite" di 20/12 (Filter Mode) dan 21/12 (palet NES), sudutnya lain. Tidak ada yang kembar.

## Sumber (dibuka ulang Satpam dengan WebFetch, 1/12/2026)
- S1 Godot 2D sprite animation: frasa "a single sprite sheet containing all the animation's frames" ADA. "Hframes and Vframes are the number of horizontal and vertical frames in your sprite sheet." ADA. Cocok dengan G1.
- S3 Unreal Recommended Asset Naming Conventions: pola "[AssetTypePrefix]_[AssetName]_[Descriptor]_[OptionalVariantLetterOrNumber]" ADA. "This will make it easier for you and your team to locate files and prevent potential conflicts or ambiguity." ADA. Tabel: Static Mesh "SM_", Texture "T_", Material "M_" ADA. Cocok dengan G2 dan caption 2 ("nyaranin" = "Recommended", "ketuker" = "conflicts or ambiguity").
- S4 Unreal Static Meshes: "Static Mesh assets are the basic unit used to create world geometry for levels created in the Unreal Engine." ADA. Cocok dengan "(model 3D penyusun level)".
- S5 Wikipedia Hitbox, dialihkan ke artikel berjudul "Collision detection": "A hitbox is an invisible shape commonly used in video games for real-time collision detection; it is a type of bounding box." ADA. "often a rectangle (in 2D games) or cuboid (in 3D) that is attached to and follows a point on a visible object" ADA. Halaman tidak membahas hitbox kegedean, dan di naskah bagian itu ditulis sebagai kemungkinan ("Bisa jadi", "bisa kena"), jadi tidak dinaikkan jadi fakta. Diterima.
- S2 (pendukung, tidak di label) sudah dibuka di putaran 1 dan tidak berubah di revisi ini. S6 sudah dibuang.
- Revisi tidak menambah fakta baru. Semua klaim di slide dan caption masih ada di kutipan S1/S3/S4/S5.

## Perbaikan WAJIB
Tidak ada.

## Catatan (tidak menahan lolos)
C1. G2 33 kata. Kalau Desainer kesempitan ruang, buang "Jadi" di penutup ("T_Kayu, M_Kayu, dan SM_Kayu. Gak bakal ketuker lagi, kan?"). Daftar awalan jangan dipotong. Setiap ubahan kalimat wajib dicek Satpam lagi.
C2. Desainer: contoh visual G2 jangan pakai kursi kayu atau komposisi panel outliner yang mirip 2/12 (Cube.027 → Kursi_Kayu). Pakai tiga ikon file dengan jenis yang berbeda (tekstur, material, mesh) supaya bedanya kelihatan.
C3. Desainer: G3 jangan pakai komposisi "bentuk transparan di sekitar karakter" yang sama dengan 7/12 G2 (collider). Tunjukkan kotak hitbox yang lebih besar dari badan, dan serangan yang kena di celah antara kotak dan badan.
C4. Caption 1 "disusun berjejer" boleh dibiarkan. Kalau Penulis menyeragamkan, jalankan lagi cek-bahasa dan catat SHA256 baru (titik 6).
C5. C4 putaran 1 (penutup G4) masih berlaku sebagai saran halus, tidak wajib.
C6. cek-naskah wajib dijalankan setelah index.html ada: `python3 alat/cek-naskah.py hasil/naskah-T-55-20261217-late30-final.json carousel/karya/T-55-20261217-late30/index.html`. Kalau Desainer mengubah kalimat, Satpam cek lagi sebelum render/penilaian. Hash acuan untuk lolos ini: 86405a34...a42da7f.
