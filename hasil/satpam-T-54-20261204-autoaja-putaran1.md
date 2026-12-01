# Satpam T-54-20261204 autoaja, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261204-autoaja-final.json
SHA256: 5b45bc93c0e41c7e20909be14d8df80b250d08055ab0871a20d095f281453d42
Lembar sumber: hasil/sumber-T-54-20261204-autoaja.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261204-autoaja-final.json` keluar `[]` (0 temuan, exit 0).

## Putusan: BELUM LOLOS (gambar 1 saja; gambar 2-4 lolos)
Penyebab: gambar 1 tanpa sumber tapi memuat klaim sebab-akibat pasti. Perbaikannya kecil (melunakkan kalimat).

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]`. |
| 2 | Struktur | Ya | G3 teks[4] = `sumber` = "Sumber: Wikipedia, Evergreen (media)". G1, G2, G4 `sumber` kosong tanpa label. Caption 4 baris urut caption / pertanyaan pembeli / evergreen / followers, tiap baris 3 kalimat + 5 hashtag. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Caption kamu satu paragraf rapat tanpa enter?" (7). G2 "Bingung bikin konten? Pembeli udah kasih pertanyaannya." (7). G3 "Konten evergreen itu apa, sih?" (5). G4 "“Followers banyak, jualan pasti laris”" (4, mitos berkutip). |
| 4 | Penutup spesifik | Ya | G1 "Buka caption terakhirmu, lalu tambah enter tiap ganti ide." (langkah nyata). G2 "Hari ini, pertanyaan apa yang paling sering masuk ke chat tokomu?". G3 "Konten apa di tokomu yang masih berguna sampai tahun depan?". G4 "Pembeli pertamamu dulu datang dari mana, followers atau kenalan?". |
| 5 | Sumber dibuka ulang dan mendukung | Ya | B1 dibuka WebFetch 1/12/2026. Lihat bagian Sumber. |
| 6 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti/algoritma/jam posting | Tidak (G1) | G1: "Caption panjang gak masalah. Yang bikin berat dibaca itu satu blok tulisan tanpa jeda baris." Dua kalimat ini mutlak dan sebab-akibat ("yang bikin ... itu"), tanpa sumber. Caption 1: "Caption panjang gak masalah, asal ada jeda baris." juga mutlak. G4 aman: "Gak pasti", "gak semuanya", lembar sumber benar mencatat ini sengaja dilunakkan. G2 saran murni. |
| 7 | Tanpa harga/promo/klaim produk/terbaik | Ya | Tidak ada. |
| 8 | Register | Ya | "gak", "udah", "kamu", "tokomu". Tidak ada saja/tidak/sudah/Anda/lu. |
| 9 | Tes baca keras | Ya, satu catatan | Kedengarannya orang ngomong. Catatan G2 penutup: "Hari ini, ... paling sering masuk" agak bentrok (paling sering itu ukuran lama, bukan hari ini). |
| 10 | Pilihan elemen bersih | Tidak berlaku | Tidak ada gambar pertanyaan berpilihan. |
| 11 | Tidak mengulang 2/12 atau tanggal lain | Ya, dengan catatan | Lihat keraguan 1. |

## Sumber B1 (https://en.wikipedia.org/wiki/Evergreen_(media), dibuka WebFetch 1/12/2026)
Kutipan yang ketemu, sama dengan lembar Penulis:
- Pembuka: "Within the context of journalism and broadcasting, evergreen content is content that is not time-sensitive."
- "Evergreen content does not rely on current events; thus, an evergreen story can be prepared, then mothballed"
- Halaman tidak membahas web, media sosial, atau SEO.

Penilaian: "konten yang gak terikat waktu atau berita terbaru" = "not time-sensitive" + "does not rely on current events". Didukung. "Masih nyambung walau dibaca lain waktu" turunan wajar dari "prepared, then mothballed". Contoh "cara merawat produk atau cara pesan" contoh Penulis, bukan dari halaman; posisinya sebagai "misalnya" dan tidak diklaim sebagai isi sumber, jadi boleh. Batas (konteks jurnalistik) sudah di lembar sumber, gak perlu masuk gambar.

## Keraguan 1 (mengulang 2/12 sore "Konten harus selalu baru" atau tidak)
Naskah 2/12 sore: "Gak harus baru terus. Pertanyaan pembeli yang sama bisa kamu jawab lagi dari sisi lain atau pakai contoh lain." Sudutnya: boleh mengulang topik lama.
- G2 siang (catat pertanyaan pembeli): **cukup beda.** Sudutnya kebiasaan mengumpulkan bahan (salin ke catatan di HP), bukan izin mengulang. Bahan dasarnya sama-sama "pertanyaan pembeli", jadi jangan pakai frasa "jawab lagi" atau "ceritain ulang" di revisi.
- G3 sore (evergreen): **cukup beda.** Ini definisi istilah bersumber; 2/12 mitos tanpa istilah. Tidak ada kalimat yang sama.
- Catatan buat Sari: tema 7/12 malam "Konten apa yang paling sering ditanya pembeli?" hampir sama dengan penutup G2 hari ini ("pertanyaan apa yang paling sering masuk ke chat tokomu?"). Yang ini lolos; 7/12 yang perlu sudut lain.

## Keraguan 4 (G1 pagi: pendapat atau klaim)
Sudah klaim. "Caption panjang gak masalah" dan "Yang bikin berat dibaca itu satu blok tulisan tanpa jeda baris" ditulis sebagai kebenaran pasti, plus sebab-akibat, tanpa sumber. Brief melarang ini di gambar tanpa sumber. Cukup dilunakkan jadi pendapat/saran.

## Perbaikan WAJIB
1. G1 isi: "Caption panjang gak masalah. Yang bikin berat dibaca itu satu blok tulisan tanpa jeda baris." Arah: "Caption panjang masih enak dibaca kalau ada jeda baris. Satu blok rapat tanpa enter biasanya bikin orang males baca." (atau bentuk saran lain yang tidak mutlak).
2. Caption baris 1: "Caption panjang gak masalah, asal ada jeda baris." samakan nadanya, mis. "Caption panjang masih enak dibaca, asal ada jeda baris."
3. Setelah revisi: jalankan cek-bahasa lagi sampai `[]`, catat SHA256 baru.

## Saran (gak wajib)
- "cara pesan" muncul di G1 ("produk, stok, lalu cara pesan"), G3 ("cara pesan"), G4 ("cara pesannya gimana") dan caption-nya, padahal kemarin juga dua kali. Pengikut yang lihat empat gambar sehari bakal ngerasa diulang. Ganti contoh di salah satu, mis. G3 "cara merawat produk atau cara pakai".
- G2 penutup: buang "Hari ini," jadi "Pertanyaan apa yang paling sering masuk ke chat tokomu?".
- G3 judul "...apa, sih?" sama polanya dengan 3/12 pagi. Bisa jadi "Konten evergreen itu maksudnya gimana?" atau bentuk lain.
