# Satpam T-55-20261220 autoaja, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-55-20261220-autoaja-final.json
SHA256 baru: 375056d31049e1f82607e2a857ea3f3ee8f68f9691bfa44f0cfee338a1dc027c
(putaran 1: 812deea553deb3485db2e7a696a0ceadbfe4d0f6af11590ab36e445a61b55d3a)
Lembar sumber: hasil/sumber-T-55-20261220-autoaja.md (diperbarui 1/12 setelah putaran 1)
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-54-penulis.md, hasil/brief-T-55-penggantian.md (yang terakhir menang).

## Putusan: LOLOS DENGAN CATATAN
Perbaikan wajib putaran 1 (G1 kembar dengan 5/12 dan 17/12) udah beres: G1 diganti total ke sudut baru. Tiga catatan kecil putaran 1 juga udah masuk. Gak ada perbaikan wajib. Ada dua catatan gak wajib di bawah (penutup G1 dan kata "ready"). Kalau Penulis tetap mengubah kalimat, Satpam wajib cek ulang versi barunya sebelum desain.

## Alat
- cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261220-autoaja-final.json` hasilnya `[]` (0 temuan).
- cek-naskah: belum bisa jalan karena butuh index.html dari Desainer. Struktur dicek manual (cek 2). Setelah desain jadi, cek-naskah wajib dijalankan dengan index.html dan qc.json.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur | Ya (manual) | Keempat `teks[0]` = "autoaja.agency". G2: elemen terakhir "Sumber: Meta for Business, Business Suite" sama persis dengan field `sumber`. G1, G3, G4: `sumber` "" dan gak ada label. Caption 4 baris, urut G1–G4 (kalimat pertama caption, Business Suite, tren, tag). Tipe tips, fakta, mitos, checklist cocok dengan tema 20/12 di batch3 (G1 sudah ditulis "diganti 01/12 setelah Satpam"). |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Info penting malah nyelip di ujung caption?" (7 kata, bentuk masalah). G2, G3, G4 sama dengan putaran 1 (7, 6, 6 kata). |
| 4 | Penutup spesifik | Ya | G1 "Kalimat pertama caption terakhirmu isinya apa?" nyambung langsung ke isi G1. G2 "Udah pernah coba jadwalin satu postingan dari situ?", G3 "Tren apa yang lagi pas buat tokomu?", G4 "Kamu pernah salah tag akun orang?". Lihat catatan 1 soal pola "caption terakhirmu". |
| 5 | Sumber dibuka sendiri dan mendukung | Ya (G2) | S1 dibuka ulang dengan WebFetch 1/12/2026, lihat bagian Sumber. |
| 6 | Gambar tanpa sumber bebas angka, statistik, sebab-akibat pasti, klaim algoritma | Ya | G1: "Coba taruh info terpenting di kalimat pertama ... Cerita soal produknya bisa nyusul di bawah." Murni saran. Gak ada klaim caption terpotong, "...selengkapnya", jumlah karakter, algoritma, atau "orang cuma baca kalimat pertama". Caption 1 juga bersih. Judul "nyelip di ujung caption" itu gambaran masalah, bukan klaim. G3, G4 sama dengan putaran 1. |
| 7 | Tanpa harga/promo/klaim produk/"terbaik"; register kamu/gak/udah | Ya | Gak ada harga, promo, atau Auto Aja. Contoh "Sambal cumi ready hari ini, pesan lewat chat." gak nyebut harga atau merek. Register: "kamu", "gak", "udah", "terakhirmu", "tokomu". Gak ada "Anda", "lu", "saja", "tidak", "sudah". "menandai" di G4 udah hilang. |
| 8 | Contoh G1 sebagai ilustrasi, bukan testimoni | Ya | Di slide dan caption, contoh diawali "misalnya", jadi kebaca sebagai contoh kalimat, bukan kutipan pembeli atau toko nyata. Gak ada label testimoni, nama toko, atau nama orang. Lembar sumber mencatat contoh ini karangan. Grep "sambal cumi" di brand/, hasil/, konten/ cuma nemu berkas ini dan lembar sumbernya, jadi gak nyerempet produk klien. |
| 9 | Butir checklist kalimat utuh | Ya | G4: "Ejaan nama akunnya udah persis benar", "Akunnya asli, bukan akun tiruan", "Pemilik akun udah oke di-tag", "Postingannya memang ada hubungannya dengan dia". Semuanya 4 kata ke atas. |
| 10 | Gak mengulang sudut hari lain | Ya | Lihat bagian Kemiripan. |
| 11 | Perbaikan kecil putaran 1 masuk | Ya | Caption 2 sekarang "lihat insight, yaitu data performa postinganmu" (dulu "lihat data hasil postingan"). G3 dan caption 3 "Tren apa yang lagi pas buat tokomu?" (dulu "belakangan"). G4 istilah seragam "tag": "Sebelum tag akun orang, coba cek dulu:", "Pemilik akun udah oke di-tag", caption 4 "mau di-tag atau gak". |
| 12 | Tes baca keras | Ya, satu catatan | G1 kedengaran kayak orang ngomong: "Info penting malah nyelip di ujung caption?" enak dibacakan. "info terpenting" sedikit baku tapi masih wajar. Catatan 2 soal "ready". |
| 13 | Autoaja: tanpa foto produk, tanpa gelembung chat, tanpa coretan | Ya | G1 soal teks caption, bukan foto produk. Catatan buat Desainer: contoh "Sambal cumi ready..." jangan ditampilkan sebagai gelembung chat atau mockup DM, dan jangan diberi coretan. Tampilkan sebagai contoh kalimat biasa (mis. kotak kutipan atau baris caption dengan penanda "kalimat pertama"). |

## Sumber S1 (https://www.facebook.com/business/tools/meta-business-suite, dibuka ulang 1/12/2026)
Kutipan yang ketemu:
- "Manage all your business activity on Facebook, Messenger and Instagram from one place with Meta Business Suite."
- "You can also create or schedule posts, stories and ads for your business."
- "makes it easy to view notifications and respond to messages quickly."
- "you'll find helpful insights to optimize your efforts as you go."
- Halaman gak menyebut gratis atau harga. Naskah juga gak bilang gratis. Benar.

Penilaian:
- G2 "alat dari Meta buat ngurus Facebook, Instagram, dan Messenger dari satu tempat": didukung kalimat pertama.
- G2 "bikin atau jadwalin postingan, juga balas pesan": didukung ("create or schedule posts", "respond to messages").
- Caption 2 "lihat insight, yaitu data performa postinganmu": "insights" ada di sumber. "data performa" itu penjelasan istilah, bukan fakta baru. Diterima.
- Batas: halaman dari pembuat alatnya sendiri. Buat klaim fungsi alat masih wajar, dan Penulis udah mencatatnya.

## Kemiripan sudut G1 (hasil/eksperimen-jam-posting-tabel.md + naskah 4/12, 5/12, 7/12, 8/12, 10/12, 17/12, 19/12)

Topik caption di autoaja sebelumnya:
- 4/12 G1 KESALAHAN "Caption kamu satu paragraf rapat tanpa enter?" soal jeda baris. Beda: 20/12 soal urutan info, bukan tata letak.
- 8/12 G2 TIPS "Tiap posting, bingung nulis caption dari nol?" soal pola tetap (template). Beda: 20/12 gak ngasih template, cuma posisi info penting.
- 10/12 G1 TIPS "Caption-mu kedengaran kayak pengumuman?" soal nada ngobrol. Beda.
- 19/12 G1 ANALOGI "Postinganmu dilihat, siapa yang jelasin barangnya?" soal caption sebagai penjaga toko. Beda sudut, tapi lihat catatan 1.
- 7/12 G2 KESALAHAN "Pembeli tertarik, tapi gak tau cara pesan" soal nulis cara pesan di tiap postingan. Contoh G1 ikut memuat "pesan lewat chat", tapi pokok G1 itu letak info di kalimat pertama, bukan ada-tidaknya cara pesan. Aman.
- 5/12 G1 dan 17/12 G2 (bahan/ide konten seminggu): G1 baru udah gak nyentuh sudut itu. Gak ada "seminggu", "satu folder", "Minggu ini", atau "baru dicari pas mau posting".
Hasil: G1 sudutnya baru. Grep "kalimat pertama" di semua naskah autoaja T-52/T-54/T-55 lain gak nemu apa-apa.

G2, G3, G4 sama dengan putaran 1: aman.

Catatan ke depan buat Sari: 23/12 "FAKTA: Batas panjang caption Instagram berapa?" dan 24/12 "MITOS: Pembeli gak baca caption" bertetangga dengan G1 ini. Penulis 23/12 dan 24/12 jangan balik ke saran "taruh info penting di depan".

## Perbaikan WAJIB
Tidak ada.

## Catatan (gak wajib, gak menahan lolos)
1. Penutup G1 "Kalimat pertama caption terakhirmu isinya apa?" pakai pola "caption terakhirmu" yang udah muncul di 4/12 ("Caption terakhirmu udah ada jedanya belum?"), 10/12 ("Coba bacakan caption terakhirmu"), dan 19/12, sehari sebelumnya ("Baca lagi caption terakhirmu, anggap kamu pembeli..."). Kata-katanya gak sama dan isinya tetap spesifik, jadi gak menahan lolos. Tapi kalau mau lebih segar, arahnya: ajak ngecek di postingan berikutnya sebelum diunggah, jangan balik lagi ke "caption terakhirmu". Sama untuk caption 1.
2. "ready" di "Sambal cumi ready hari ini": umum dipakai penjual UMKM (mis. "ready stock"), jadi boleh dan terdengar alami buat contoh kalimat jualan. Kalau mau lebih membumi tanpa kata Inggris, bisa diganti "ada" ("Sambal cumi ada hari ini, pesan lewat chat."). Dua-duanya oke, pilihan Penulis/Sari.
3. Desainer: lihat cek 13. Contoh kalimat jangan dibuat gelembung chat.
4. Setelah desain jadi, cek-naskah wajib jalan dengan index.html dan qc.json. Kalau Desainer atau Penulis mengubah kalimat, Satpam cek ulang sebelum render atau penilaian.
