# Satpam T-54-20261209 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261209-late30-final.json
SHA256: da8e07ead9bfc038797dbddf202b4fa860e1fdc2e1a129b10908b5149ebfecdc
Lembar sumber: hasil/sumber-T-54-20261209-late30.md

## Putusan: BELUM LOLOS
Penyebabnya cuma satu: cek-bahasa keluar exit 1 (1 temuan) di gambar 3. Sumber gambar 1 dan 4 sudah kebukti.

## Hasil cek-bahasa
`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261209-late30-final.json` keluar exit 1:
- aturan 1, "4 kalimat ≤3 kata": "Unity / Unreal / Godot / Lainnya"

Temuan ini datang dari elemen pilihan yang ditulis terpisah sesuai brief Penulis. Hasilnya tetap gagal karena aturan Satpam: exit 1 atau temuan > 0 berarti belum lolos. Catatan buat Sari: naskah 8/12 late30 ("Platformer / Puzzle / Horor / Lainnya") kena temuan yang sama. Alat menghitung semua elemen ≤3 kata tanpa tanda tanya di seluruh naskah, dan baru menandai kalau ada 3 atau lebih. Dua pilihan, seperti "2D"/"3D" di 11/12 dan "Sendiri"/"Bareng tim" di 6/12, gak ditandai.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Tidak | Lihat atas. |
| 2 | Struktur | Ya | Tiap `teks[0]` = "late30_studio". Label sumber ada di elemen terakhir gambar 1 ("Sumber: Wikipedia, Rasterisation") dan gambar 4 ("Sumber: Wikipedia, Skeletal animation"), sama persis dengan field `sumber`. Gambar 2 dan 3 `sumber` kosong. Caption 4 baris, urut segitiga, blockout, engine, rigging. Tiap caption 2 sampai 3 kalimat dengan 4 sampai 5 hashtag. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Modeling pakai segi empat, kok jadi segitiga?" (7 kata). G2 "Level udah cantik, ternyata lorongnya kesempitan" (6). G3 "Engine pertama yang kamu buka apa?" (6). G4 "Karakter kaku kayak patung? Mungkin belum di-rig" (7). Semuanya masalah atau pertanyaan, gak ada yang instruksi polos. |
| 4 | Penutup spesifik | Ya | G1 "Kamu biasa modeling pakai segi empat atau segitiga?" G2 "Udah enak dilewati? Baru ganti kubusnya pakai model asli." G3 "Kamu masih pakai engine itu sampai sekarang?" G4 "Paha diangkat, betis ikut naik. Kamu pernah coba rigging sendiri?" |
| 5 | Sumber dibuka ulang (WebFetch 1/12/2026) | Ya, G1 dan G4 | Lihat bagian Sumber. |
| 6 | Gambar tanpa sumber bebas angka, statistik, sebab-akibat pasti, klaim algoritma | Ya | G2 isinya saran ("Coba jalanin karakter di situ"). Caption 2 "lebih gampang dibenerin waktu isinya masih kubus" itu pendapat yang lunak. G3 isinya pertanyaan. |
| 7 | Tanpa harga, promo, "terbaik", bajakan. Register kamu/gak/udah | Ya | "udah" di G2, "kamu" di semua gambar. Gak ada saja/tidak/sudah/Anda/lu. "sampai" dipakai konsisten, gak ada "sampe". |
| 8 | Pilihan PERTANYAAN berupa elemen bersih | Ya | "Unity", "Unreal", "Godot", "Lainnya" jadi elemen terpisah (tapi lihat cek 1). |
| 9 | Gak mengulang topik | Ya, dengan catatan | Lihat bagian Topik. |
| 10 | Tes baca keras | Ya | Kedengarannya kayak orang ngomong. Kalimat istilah "Polygon itu bidang datar yang membentuk permukaan model 3D" mirip definisi 2/12, tapi di sini fungsinya cuma jelasin istilah. |

## Sumber (dibuka ulang Satpam, 1/12/2026)
- S1 https://en.wikipedia.org/wiki/Rasterisation: ketemu "Polygons are a common representation of digital 3D models." dan "Before rasterization, individual polygons are triangulated". Ini mendukung kalimat "Sebelum digambar ke layar, polygon dipecah dulu jadi segitiga." Batasnya: halaman ini bahas rasterisasi, bukan semua cara render. Caption sudah pakai "umumnya", jadi cukup.
- S1b https://en.wikipedia.org/wiki/Polygon_(computer_graphics): ketemu "A renderer may support only 3-sided faces" dan "convert polygons to triangles on the fly". Sejalan dengan S1. Frasa "bidang datar" gak ada di halaman ini maupun di Polygon mesh. Itu definisi geometri umum, sama dengan yang lolos di 2/12, jadi diterima sebagai penjelasan istilah.
- S2 https://en.wikipedia.org/wiki/Skeletal_animation: ketemu "Skeletal animation or rigging is a technique in computer animation", "So moving a thigh-bone will move the lower leg too.", dan "Each bone in the skeleton is associated with some portion of the character's visual representation". Kalimat "Model dikasih rangka tulang, lalu kulitnya ikut gerak waktu tulangnya digerakkan" dan "Paha diangkat, betis ikut naik" didukung.

## Keraguan Penulis (5): label sumber di gambar analogi rigging
Label diterima. Semua isi faktanya (rangka tulang, kulit ikut tulang, contoh paha dan betis) ada di sumber. Kiasan "masang tulang di dalam boneka" gak ada di sumber, tapi gak menyesatkan karena cara kerjanya sama: tulang di dalam, kulit ikut gerak. Judul "Mungkin belum di-rig" sudah lunak.

## Topik
- 9/12 segitiga vs 2/12 polygon: beda. 2/12 bahas apa itu polygon dan makin banyak makin berat. 9/12 bahas polygon dipecah jadi segitiga sebelum digambar. Kalimat istilahnya mirip, tapi isinya baru. Diterima.
- 9/12 blockout vs 4/12 greybox: naskah 4/12 late30 belum ada, jadi isinya belum bisa dibandingkan. Blockout dan greybox praktis hal yang sama. Sudut 9/12 adalah jalanin karakter dan cek lebar lorong serta tinggi pintu. Catatan buat Sari: waktu 4/12 ditulis, jangan pakai sudut tes ukuran lorong/pintu, biar keduanya gak kembar.
- 9/12 engine pertama vs 2/12 "Unity atau Unreal buat pemula?": gak disebut Sari. Sudutnya beda (pengalaman pertama vs pilihan sekarang), dan temanya dari Sari sendiri. Diterima, cuma dicatat.

## Perbaikan WAJIB
1. Gambar 3: cek-bahasa harus 0 temuan. Elemen "Unity" / "Unreal" / "Godot" / "Lainnya" kena aturan 1. Pilih salah satu, dan Sari yang memutuskan:
   a) Builder mengubah alat supaya elemen pilihan di gambar PERTANYAAN gak dihitung sebagai kalimat buntung (ini juga beresin 8/12). Setelah itu jalankan ulang cek-bahasa.
   b) Penulis kurangi pilihan jadi 2 elemen, mis. "Unity atau Unreal" / "Godot atau lainnya". Jangan ubah fakta.
   Belum lolos sampai cek-bahasa keluar `[]`.

## Saran (gak wajib)
- G1: judul "kok jadi segitiga?" kesannya nanya kenapa, sedangkan isinya cuma jawab apa yang terjadi. Sumber memang gak kasih alasannya, jadi biarkan, jangan nambah alasan tanpa sumber.
