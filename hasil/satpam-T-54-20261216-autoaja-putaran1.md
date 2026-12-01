# Satpam T-54-20261216 autoaja, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Naskah tidak diubah Satpam.
Naskah: hasil/naskah-T-54-20261216-autoaja-final.json
SHA256: 6432157e44c83c1f1d771f6fe8e681447080e5c1e2e7098eafdaf7f36c969189
Lembar sumber: hasil/sumber-T-54-20261216-autoaja.md
Dibaca: sama dengan lembar 13/12.

## Putusan: BELUM LOLOS

Alasan: cek-bahasa exit 1 (1 temuan), dan G1 belum bisa berdiri sendiri: gambar alt text gak bilang di mana nulisnya.
Lebih dari setengah kalimat kena: tidak.

## cek-bahasa

`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261216-autoaja-final.json` → exit 1, 1 temuan:
- aturan 7 "hal ini": G4 "Sebelum jepret, coba cek empat hal ini:"

## Tabel cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Tidak | Lihat atas. |
| 2 | Struktur | Ya | G1 label terakhir "Sumber: Wikipedia, Alt attribute" = field `sumber`. G2–G4 kosong tanpa label. Caption 4 baris urut, ≤3 kalimat + 5 hashtag. |
| 3 | Judul ≤8 kata, bukan instruksi polos | Ya | G1 "Ada pembeli yang gak bisa lihat fotomu?" (7), G2 "Pembeli chat tengah malam, nunggu balasan?" (6), G3 "“Akun baru gak bakal dilihat orang”" (6), G4 "Foto makanan kelihatan kurang menggugah selera?" (6). |
| 3b | Penutup spesifik | Sebagian | G2 "Jam buka tokomu udah ada di bio?", G3 "Udah pasang nama akunmu di meja kasir?", G4 "Menu apa yang mau kamu foto ulang besok?" spesifik. G1 "Coba tulis satu kalimat: produk apa, warnanya apa." gak jelas ditulis di mana kalau gambar dibaca sendirian. |
| 4 | Sumber dibuka ulang, cocok | Ya (G1, caption 1) | Lihat bagian Sumber. |
| 5 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti/algoritma/jam posting | Ya | G2 jam "08.00 sampai 17.00" itu contoh jam buka, bukan saran jam posting. G3 sengaja tanpa klaim jangkauan akun baru. G4 saran. |
| 6 | Tanpa harga/promo/klaim produk; register | Ya | Tidak ada Anda/saja/tidak/sudah. "tahu" dipakai 3 kali, konsisten di berkas ini. |
| 7 | Tes baca keras | Tidak | G4 "coba cek empat hal ini:" (pola terjemahan, kena alat). G1 penutup lihat 3b. |
| 8 | Pilihan bersih | Tidak berlaku | Checklist G4 elemen terpisah, bersih. |
| 9 | Tidak mengulang | Ya, catatan | G2 jam buka di bio bersinggungan dengan 3/12 G2 (checklist bio, butir "Jam buka"); sudutnya beda (chat tengah malam). G4 butir "Latar polos tanpa barang lain" mirip 6/12 G4 "Latar bersih dari barang pribadi" dan 2/12 "alas polos"; tiga butir lain khusus makanan. Diterima. |

## Sumber (dibuka Satpam dengan WebFetch, 1/12/2026)

S1 https://en.wikipedia.org/wiki/Alt_attribute
- "to specify alternative text (alt text) that is to be displayed in place of an element that cannot be rendered."
- "Screen readers and text-based web browsers read the alt attribute in place of the image."
- "The alt attribute is used to increase accessibility and user friendliness, including for blind internet users who rely on special software for web browsing."
- Halaman ini tidak menyebut Instagram atau media sosial sama sekali.

S2 https://en.wikipedia.org/wiki/Instagram, bagian Features and tools (2018):
- "In November, Instagram began to support Alt text to add descriptions of photos for the visually impaired."
- Kalimat sesudahnya: deskripsi dibuat otomatis lewat pengenalan objek atau ditulis manual oleh pengunggah.

help.instagram.com/503708446705527: Satpam coba buka ulang, hasilnya sama ("Help Center" saja). Tidak bisa dipakai.

Keraguan Penulis no. 3: klaim caption "Instagram juga punya alt text buat menjelaskan isi foto." didukung S2 (Instagram mendukung
alt text untuk deskripsi foto bagi pengguna dengan gangguan penglihatan, ditulis manual oleh pengunggah). Batasnya: sumbernya
Wikipedia soal mulai 2018, bukan halaman bantuan resmi yang menunjukkan menu sekarang. Jadi jangan tulis letak menu. Diterima.
S1 mendukung definisi di slide. Tapi di slide, "foto produkmu" (konteks Instagram) bersandar ke S2, sedangkan label slide cuma S1.

## Keraguan yang diputus

- (3) Lihat atas: didukung lewat S2, bukan S1.
- (6) "Buka 08.00 sampai 17.00, Minggu libur": jelas contoh (diawali "misalnya", di dalam kutip). Gak bisa dikira jam toko asli
  atau saran jam posting. Diterima. Desainer jangan memisahkan contoh ini dari "misalnya".
- (7) Checklist G4: isi 7 + daftar 17 + penutup 7 = 31 kata. Masih wajar.
- (4) "Pembeli jadi tahu kapan chatnya dibalas", "bisa jadi yang pertama lihat": akibat langsung yang wajar / kemungkinan, bukan sebab-akibat pasti. Diterima.

## Perbaikan WAJIB

1. G4 "Sebelum jepret, coba cek empat hal ini:" → buang "hal ini" (arah: "Sebelum jepret, coba cek empat bagian ini:" atau
   "Sebelum jepret, coba cek dulu:"). Jalankan cek-bahasa ulang.
2. G1 harus bisa dimengerti sendirian: sebut di gambar bahwa Instagram punya kolom alt text untuk foto (didukung S2), supaya
   "Coba tulis satu kalimat" punya tempat. Label ikut dua sumber, mis. "Sumber: Wikipedia, Alt attribute dan Instagram"
   (±46 karakter, masih dekat batas 45) dan field `sumber` disamakan persis. Jangan sebut letak menu atau tahun.

## Opsional
- G3 "di meja kasir" beruntun dengan 14/12 G3 "di meja kasir".

Setelah revisi: jalankan cek-bahasa ulang, catat SHA256 baru, kirim balik ke Satpam.
