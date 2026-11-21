# Satpam T-29 (late30_studio, GTA VI fix-up-house), putaran 1

Verdik: BELUM LOLOS. Perbaikannya kecil dan bisa ditambal Penulis (bukan setengah lebih kalimat kena, jadi tidak ditulis ulang total). Satpam tidak mengubah naskah.

## Hash yang diperiksa
- hasil/naskah-T-29-20261127.json: 3a34fa413ca213b320d672f097192bfd704d9bc2c029d07d88900a39c90c78df
- hasil/naskah-T-29-20261127.md: bae68d2c9c248f4521e31b9e06f23b9c4a035416766812d9a3c963334a5f9141
- hasil/naskah-T-29-20261127-vo.txt: 107fbf954697a722243e46bd31b440abdb768db934fdf4914d6b24cdd768c1ed

## Verifikasi sumber (Satpam sendiri)
- WebFetch watch?v=3UiRmXUIE9k: halaman YouTube hanya mengembalikan menu/footer (tanpa deskripsi). Isi video TIDAK terverifikasi lewat web.
- WebFetch oEmbed: judul "GTA 6: Fix Your Safehouse FIRST! | How to Fix Up Your House", kanal "IGN". Cocok dengan analisis.
- Transkrip lokal (masuk/transcripts/01315097-...txt) kubaca langsung. Cocok: (a) "a real fixer-upper" (baris 2-3); (b) "Fixing up the house makes Lucia happy and improves your relationship with her" + ikon hati (baris 4-5); (c) "all of your unfinished DIY projects are locked the moment you leave", sebelum "pick up Lucia" (baris 23-25); (d) cat: "Jason will automatically fetch the paint, but you get to pick the color" (baris 10-11).
- Klaim LAYAR (prompt SCREW/NAIL, Stormy Blue, Pastel Peach): tidak bisa kuverifikasi lewat web; bergantung pada frame yang dicek Sari. Belum terverifikasi oleh Satpam. Tidak jadi penahan, tapi Sutradara wajib mengecek frame saat render.
- Tidak ada angka biaya, buff 3%, nama tombol platform, tanggal rilis di VO/layar/caption. Cek 1 bagian ini BERSIH.

## Lembar cek (ya/tidak + bukti)
| # | Cek | Hasil | Bukti |
|---|---|---|---|
| 1a | Semua klaim game berlabel "menurut IGN" | SEBAGIAN | Adegan 2 VO "Menurut IGN, rumahmu fixer-upper..." lalu "Lucia senang kalau kamu benahi." (kalimat kedua tanpa label di VO; label di layar ada). Adegan 6 berlabel. Adegan 3 "Papan dipaku" dan adegan 5 "pilihan cat" tanpa label, tapi keduanya terlihat di klip dan di transkrip. Wajar. |
| 1b | Tak ada klaim tak bersumber | TIDAK | Lihat perbaikan P1 ("Warna cat gak mengubah angka") dan P5 (empat hadiah). |
| 2 | Empat trik jelas sebagai pembacaan desain | TIDAK | Hanya caption yang bilang "empat triknya pembacaan kami". VO hook: "Perbaiki rumah di GTA enam itu trik desain game." dan layar "PERBAIKI RUMAH DI GTA 6 = TRIK DESAIN GAME" terdengar seperti fakta/klaim Rockstar. Penonton yang tak buka caption tak tahu. Lihat P2. |
| 3 | Hook konkret | TIDAK | Hook 9 kata, tanpa angka/hasil. standar-reels poin 1 minta hasil/angka konkret. Janji "bisa kamu tiru" (sudut pilihan owner) tidak ada di hook VO/layar, padahal dibayar adegan 7. Lihat P3. |
| 4 | Bahasa santai, istilah dijelaskan sekali, anti-slop | SEBAGIAN | Istilah: fixer-upper dan deadline dijelaskan sekali (baik). "Lucia" muncul tanpa tahu siapa dia (P4). Gaya telegram ATURAN 1: "Kamu bisa tiru: benda rusak, satu tombol, jadi utuh, lalu hadiah muncul satu-satu." (daftar frasa, tes baca keras: terdengar seperti slide dibacakan). "rampung" (adegan 6) lebih formal daripada gaya gak/kamu. Register gak/kamu konsisten, tak ada aja/saja atau tidak di VO. |
| 5 | .md, .json, vo.txt sinkron | SEBAGIAN | VO md = vo.txt = json "naskah" (identik). Layar md = json. Selisih: json voDurasi 40 vs caption terakhir selesai 40.5; json "vo": "" (isi setelah audio jadi). md adegan 7 "empat hadiah" vs tabel aset adegan 4 "tiga" hadiah (P5). |
| 6 | Tabel Kebutuhan aset ada dan lengkap | YA | md baris 20-35, tujuh kolom sesuai standar-reels, 8 adegan, cadangan terisi, selaras kebutuhan-aset-T-29. Payoff bergerak nyata di adegan 1-5 (klip asli). Catatan: izin owner untuk klip pihak ketiga tercatat, tetapi hak cipta tetap di Rockstar/IGN (risiko sudah ditulis). |
| 7 | Kredit IGN/Rockstar tampil | YA | Label "Klip: IGN" slide 1-5; adegan 8: "Klip: IGN (YouTube @IGN). Game: GTA VI, Rockstar Games"; caption memuatnya. |
| 8 | Durasi VO 38-44 dtk | YA (perkiraan) | 105 kata (md bilang 103, selisih kecil), caption selesai 40,5 dtk, ritme rata-rata 2,6 kata/dtk. Adegan 4 (16 kata/5,5 dtk) dan 6 (20 kata/7,2 dtk) agak padat, sekitar 2,9 kata/dtk. Ukur dari audio jadi. |
| cek-bahasa | | catatan | `--json --naskah` keluar exit 2 ("brand, caption dan slide final wajib valid": skema carousel, tidak cocok untuk reels). Dijalankan mode biasa: vo.txt 0 temuan; json 1 temuan (aturan 1, label pendek, wajar sesuai catatan Sari). Bukan dasar penolakan. |

## Perbaikan wajib (Penulis yang merevisi)
P1. Klaim "tidak mengubah angka" tidak bersumber (cek 1b). Analisis sendiri bilang efek hati belum terbaca dan HUD "belum kubaca artinya".
- VO adegan 5 dan layar adegan 5, sebelum: "Warna cat gak mengubah angka, tapi kamarnya terasa punya kamu." / "Warna cat gak ubah angka, tapi bikin kamar terasa punya kamu"
- Sesudah (usul): "Kamu yang pilih warna cat, jadi kamarnya terasa punya kamu." / "Kamu yang pilih warna cat, kamar terasa punya kamu". Fakta yang dipakai: pemain memilih warna (transkrip baris 10-11).
Sinkronkan md, json (layar dan caption), vo.txt.

P2. Pembacaan desain harus terdengar sebagai pembacaan, bukan klaim Rockstar (cek 2).
- Hook VO, sebelum: "Perbaiki rumah di GTA enam itu trik desain game."
- Sesudah (usul, sekalian P3): "Perbaiki rumah di GTA enam ternyata menyimpan empat trik desain yang bisa kamu tiru." Lalu adegan 3 buka dengan "Menurut kami, trik satu: ..." atau adegan 2 tutup dengan "Ini empat trik versi kami." Layar slide 1 ganti "=" jadi "4 TRIK DESAIN GAME DARI PERBAIKI RUMAH GTA 6" dan tambah label kecil "pembacaan late30, bukan klaim Rockstar" (sekali, kecil).

P3. Hook konkret dan janjinya dibayar (cek 3).
- Sebelum: "Perbaiki rumah di GTA enam itu trik desain game." (9 kata, tanpa hasil/angka)
- Sesudah: lihat P2 (ada angka empat dan "bisa kamu tiru"). Payoff adegan 7 sebaiknya menyebut tempat meniru, sebelum: "Kamu bisa tiru: benda rusak, satu tombol, jadi utuh, lalu hadiah muncul satu-satu." sesudah: "Di game kecilmu, kamu bisa tiru: benda rusak, tekan satu tombol, jadi utuh, lalu hadiah muncul satu per satu." (kalimat lengkap, kurang telegram, ATURAN 1).

P4. "Lucia" tidak diperkenalkan (ATURAN 4), VO adegan 2.
- Sebelum: "Lucia senang kalau kamu benahi."
- Sesudah (usul): "Menurut IGN juga, Lucia, tokoh di game itu, jadi senang kalau kamu benahi." Peran "tokoh" aman: IGN menyebut Lucia sebagai pihak yang dijemput dan punya hubungan dengan pemain; hindari menyebut "tokoh utama" karena tidak ada di transkrip. Sekaligus menutup label "menurut IGN" di kalimat itu.

P5. Jumlah hadiah tidak konsisten (cek 5).
- md adegan 7 visual: "empat hadiah muncul berurutan"; adegan 4 dan tabel aset: tiga hadiah (buff sengaja dibuang). Pilih satu. Sesudah: "tiga hadiah muncul berurutan" (cerita/hubungan Lucia, warna kamar, rumah rapi). Pertimbangkan ganti label "Cerita" jadi "Hubungan dengan Lucia" (itu yang disebut IGN, "cerita" tidak ada di sumber): VO adegan 4 "dari cerita," jadi "dari hubungan dengan Lucia,".

## Catatan non-blok
- json: samakan voDurasi dengan ujung caption (40,5) atau isi ulang setelah audio jadi; isi field "vo" setelah audio ada.
- Adegan 6 "batas waktu yang gak galak": itu bacaan Sari (analisis: "bisa terasa FOMO, bukan hukuman besar"). Sudah berlabel trik, aman setelah P2. "rampung" boleh diganti "selesai" agar seragam gaya.
- Analisis mencatat satu-satunya peringatan deadline datang dari narator IGN, bukan dari game. Kalimat adegan 6 sudah berlabel "menurut IGN", jangan dilunakkan jadi klaim fitur game.
- Penutup memakai ajakan standar (wajib standar-reels), jadi tidak spesifik ke konten, diterima.
- Ritme VO adegan 4 dan 6 padat; kalau audio jadi lewat 44 dtk, potong frasa "batas waktu yang gak galak".
- Setelah revisi, jalankan ulang cek-bahasa pada vo.txt dan tes baca keras, lalu kirim hash baru ke Satpam putaran 2.
