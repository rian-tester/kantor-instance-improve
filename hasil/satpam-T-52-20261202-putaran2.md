# Satpam T-52, naskah batch 1 tanggal 2/12, putaran 2

Tanggal cek: 2026-12-01
Putaran sebelumnya: hasil/satpam-T-52-20261202-putaran1.md
Berkas naskah tidak diubah Satpam.

## Naskah yang dicek (bekukan dengan SHA ini)

| Berkas | SHA256 |
|---|---|
| hasil/naskah-T-52-20261202-late30-final.json | 567f80c9543018726bb6f00b507af3f3074dd98c2a28bd2b975c4a8a5e575ea8 |
| hasil/naskah-T-52-20261202-autoaja-final.json | 37ca4eefd20356cb3976dbf4f58d68cb0538d996f71f109d162172df07eb487d |

Kalau field `sumber` diisi (lihat catatan wajib gambar 1 dan 3), SHA late30 berubah. Satpam cukup cek field itu lalu
mencatat SHA baru. Teks slide dan caption tidak perlu dicek ulang.

## Alat

- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-52-20261202-late30-final.json` → `[]` (0 temuan, tanpa galat)
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-52-20261202-autoaja-final.json` → `[]` (0 temuan, tanpa galat)
- `cek-naskah.py` belum dijalankan. Alat ini butuh index.html dan qc.json, jadi baru bisa jalan setelah desain.
  **Status: belum dicek.**

Nol temuan alat belum berarti lolos. Tes baca keras dan cek manual ada di bawah.

## Sumber (WebFetch Satpam)

Sumber S1–S7 sudah dibuka Satpam hari ini di putaran 1 (lihat tabel di putaran 1). Untuk gambar 3 versi pendek, dua
sumber berikut dibuka ulang di putaran 2:
- S3 (dev.epicgames.com, Blueprints Visual Scripting): "a complete gameplay scripting system based on the concept of
  using a node-based interface to create gameplay elements".
- S4 (docs.unity3d.com, Visual Scripting 1.9): "Use Visual Scripting to create logic for games or applications without
  hand-coded C# scripts." / "Visual Scripting uses visual, node-based graphs."

Tidak ada kalimat baru yang butuh sumber di luar S1–S7. Gambar 7 baru tidak memuat angka atau klaim hasil.

Field `sumber` kosong di 8 slide. Penulis belum mencatat URL, kutipan, dan tanggal akses di naskah final.

## Ringkasan putusan

| # | Akun / jam | Judul | Putusan |
|---|---|---|---|
| 1 | late30 pagi | Apa itu polygon? | LOLOS DENGAN CATATAN (field sumber) |
| 2 | late30 siang | Rename objek sejak awal | LOLOS |
| 3 | late30 sore | "Game dev wajib jago coding" | LOLOS DENGAN CATATAN (field sumber) |
| 4 | late30 malam | Unity atau Unreal buat pemula? | LOLOS |
| 5 | autoaja pagi | Foto produk pakai cahaya jendela | LOLOS |
| 6 | autoaja siang | Posting tanpa ajakan apa pun | LOLOS |
| 7 | autoaja sore | "Konten harus selalu baru" | LOLOS (saran opsional) |
| 8 | autoaja malam | Kendala terbesar kelola sosmed toko? | LOLOS |

Teks slide dan caption kedelapan gambar boleh dibekukan. Satu-satunya hal wajib adalah label sumber untuk gambar 1
dan 3. Ini metadata, bukan perubahan kalimat.

Cek umum (8 gambar, slide dan caption):
- Harga, promo, "terbaik", atau "nomor 1": tidak ada.
- "geser" atau "slide berikutnya": tidak ada di slide maupun caption.
- Judul maksimal 8 kata: ya, semua (paling panjang 5 kata).
- Hashtag: tiap baris caption punya 5 tagar yang relevan dengan topik dan diakhiri tagar akun. Wajar.
- Klaim baru di caption: tidak ada. Isi caption cuma mengulang isi slide, lalu ditutup dengan satu pertanyaan.
- Lebih dari setengah kalimat kena: tidak. Naskah tidak perlu ditulis ulang.

---

## Gambar 1: late30 pagi, "Apa itu polygon?" → LOLOS DENGAN CATATAN

- Perbaikan wajib putaran 1 sudah diterapkan, sama persis:
  - "Polygon itu bidang datar, biasanya segitiga atau segi empat. Banyak polygon yang disambung membentuk permukaan model 3D."
  - "Makin banyak polygon, model bisa makin detail, tapi juga makin berat buat ditampilkan."
- Fakta: ya, didukung S1 dan S2.
- Register: ya, tidak ada "sudah" atau "tidak".
- Caption: "Bidang datar, biasanya segitiga atau segi empat, yang disambung jadi permukaan model 3D." sama dengan slide.
  "Kamu udah pernah lihat wireframe model di Blender?" adalah pertanyaan, bukan klaim. "wireframe" tidak dijelaskan,
  tapi slide sudah menjelaskan polygon, jadi masih aman (opsional).
- Wajib: isi field `sumber` slide ini, misalnya "Wikipedia: Polygon mesh, Low poly (diakses 1/12/2026)". Ini slide
  definisi, jadi butuh satu label sumber.

## Gambar 2: late30 siang, "Rename objek sejak awal" → LOLOS

- Cek ulang penuh dilakukan (putaran 1 BELUM LOLOS).
- Fakta: angka "Lima detik / sejam" sudah dibuang. Tidak ada angka atau klaim tanpa sumber. "Cube.027" adalah contoh
  nama bawaan Blender, bukan klaim.
- Register: "udah penuh", "udah rame" sudah sesuai suara late30.
- Anti-slop: aforisme pola 8 sudah hilang. Penutup "Nanti pas scene udah rame, kamu langsung nemu objek yang dicari."
  spesifik ke tips ini.
- Caption: "Rename objek sejak awal bikin scene kamu gampang dirapiin nanti." sama dengan isi slide, tidak ada klaim baru.

## Gambar 3: late30 sore, "Game dev wajib jago coding" → LOLOS DENGAN CATATAN

- Versi pendek dipakai, sama persis dengan usulan putaran 1: "Gak selalu. Di Unreal dan Unity ada visual scripting:
  logika disusun dari kotak yang disambung, tanpa ngetik kode. Banyak game juga dikerjakan tim yang bagi tugas."
- Fakta: ya, didukung S3 dan S4 (dibuka ulang hari ini).
- Register: "Gak selalu" sudah benar.
- Istilah: "visual scripting" sudah langsung dijelaskan ("logika disusun dari kotak yang disambung").
- Tes baca keras (opsional): daftar tugas "seni, desain, suara, kode" ikut terbuang. Akibatnya kata "bagian" di
  penutup "Mulai dari bagian yang kamu suka dulu." dan di caption "Kamu mulai dari bagian apa?" sekarang cuma bersandar
  pada "tim yang bagi tugas". Kalimatnya masih bisa dipahami, jadi tidak wajib diubah. Kalau mau lebih jelas, Penulis
  bisa memakai "Mulai dari tugas yang kamu suka dulu."
- Caption: "Ada visual scripting, dan banyak game dikerjakan tim yang bagi tugas." mengulang slide, tidak ada klaim baru.
- Wajib: isi field `sumber`, misalnya "Dok. Unreal (Blueprint) & Unity (Visual Scripting), diakses 1/12/2026".

## Gambar 4: late30 malam, "Unity atau Unreal buat pemula?" → LOLOS

- Penutup baru "Kalau mulai hari ini, kamu pilih Unity atau Unreal, dan kenapa?" sudah lebih jelas daripada "yang
  mana". Pertanyaannya spesifik ke konten ini, bukan template pola 2.
- Fakta: "Dua-duanya bisa dipakai belajar dari nol." Kekuatan klaimnya sama dengan bukti S5 dan S6 (putaran 1).
  Catat S5 dan S6 di lembar sumber. Label di slide tidak wajib karena ini slide pertanyaan.
- Caption sama dengan slide. Register aman.

## Gambar 5: autoaja pagi, "Foto produk pakai cahaya jendela" → LOLOS

- Judul, isi, dan penutup opsional dipakai sama persis dengan usulan putaran 1.
- Fakta: "Warna produk di foto jadi lebih mirip aslinya" didukung S7 (lampu pijar kekuningan, campuran cahaya bikin
  warna bias). Catat S7 di lembar sumber.
- Caption: "taruh produk dekat jendela, matikan lampu kuning, pakai alas polos dan satu produk per foto. Kamu mau coba
  di produk apa?" Tidak ada klaim baru.

## Gambar 6: autoaja siang, "Posting tanpa ajakan apa pun" → LOLOS

- Perbaikan wajib diterapkan: "Coba tambahkan satu ajakan: "chat buat pesan" atau "simpan dulu"."
- Caption: "Postingan tanpa ajakan bikin orang bingung mau ngapain." Ini cuma mengulang kalimat slide "Orang udah suka
  fotonya, lalu bingung harus ngapain." Sifatnya saran umum, bukan angka atau klaim performa. Pertanyaan "Ajakan apa
  yang paling sering kamu pakai?" spesifik.

## Gambar 7: autoaja sore, "Konten harus selalu baru" → LOLOS

Topiknya baru, jadi dicek penuh.
- Cek 1 (fakta): ya. "Gak harus baru terus. Pertanyaan pembeli yang sama bisa kamu jawab lagi dengan sudut atau contoh
  yang berbeda." Ini saran ("bisa"), tidak ada angka, tidak ada klaim jangkauan atau penjualan. Tidak butuh sumber.
- Strategi: topik ini tidak bertabrakan dengan akun yang posting 4x sehari. Saran memakai ulang pertanyaan pembeli
  justru sejalan dengan posting yang sering.
- Cek 2 (register autoaja: kamu, gak, udah): "Gak harus", "kamu", "pengin" sesuai. Campuran kecil: "ceritakan" (baku)
  di samping "pengin" (santai), dan gambar 8 di akun yang sama memakai "Ceritain". Ini tidak wajib diubah.
- Cek 3 (anti-slop): tidak kena pola. Judul dalam tanda kutip sebagai mitos sudah jelas.
- Cek 4: judul 4 kata, isi 2 kalimat.
- Cek 5 (penutup): "Konten lama mana yang pengin kamu ceritakan ulang?" Pertanyaan ini cuma masuk akal untuk konten
  ini, bukan template.
- Tes baca keras (opsional):
  - "dengan sudut atau contoh yang berbeda": kata "sudut" sendirian terdengar seperti terjemahan "angle", dan bisa dibaca
    sebagai sudut foto. Lebih enak: "dari sisi lain atau pakai contoh lain".
  - Penutup bisa disamakan registernya: "Konten lama mana yang pengin kamu ceritain ulang?"
- Caption: "Gak perlu baru terus. Pertanyaan pembeli yang sama bisa dijawab lagi dengan cara berbeda." Tidak ada klaim
  baru.

## Gambar 8: autoaja malam, "Kendala terbesar kelola sosmed toko?" → LOLOS

- Penutup slide berubah dari "Cerita di komentar." menjadi "Ceritain di komentar ya." Perubahan ini aman dan registernya
  cocok.
- Catatan kecil (opsional): caption masih memakai "Cerita di komentar ya." sementara slide memakai "Ceritain". Ini
  bukan kesalahan, cuma tidak seragam.
- Daftar tiga "Waktu, ide, atau foto?" tetap wajar karena berfungsi sebagai pilihan jawaban.

---

## Tes baca keras

Kedelapan gambar, slide dan caption, dibaca seperti diucapkan ke teman. Semua terdengar seperti orang ngobrol. Yang
masih agak janggal:
- Gambar 7, "dengan sudut atau contoh yang berbeda" → "dari sisi lain atau pakai contoh lain" (opsional).
- Gambar 3, "bagian" kehilangan rujukan setelah daftar tugas dibuang → "tugas" (opsional).
Tiga temuan baca keras dari putaran 1 (visual scripting, judul gambar 5, "warna lebih jujur") sudah beres.

## Langkah berikutnya

1. Penulis mengisi field `sumber` di gambar 1 dan 3 (wajib), lalu menyimpan lembar sumber (S1–S7: URL, kutipan,
   tanggal akses 1/12/2026) untuk gambar 1, 3, 4, dan 5. Satpam cek field itu dan mencatat SHA baru.
2. Saran opsional gambar 3, 7, dan 8 boleh dipakai. Kalau dipakai, kirim ulang ke Satpam untuk cek baris itu dan
   `cek-bahasa.py` ulang.
3. Setelah desain: `python3 alat/cek-naskah.py <final.json> <index.html> <qc.json>` per akun. Kalau Desainer mengubah
   kalimat, versi barunya dicek sebelum render.
