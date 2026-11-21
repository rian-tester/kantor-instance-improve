# Desain T-27 (late30_studio, tayang 25/11/2026), revisi 1

Naskah beku: hasil/naskah-T-27-20261125-v2.json, SHA256 99cf7ffb6d4424273546dac8c7027bf91baddcc5c1ae061b84665925f938bfd4. Tidak ada kata yang diubah.
HTML: carousel/karya/T-27-20261125/index.html (sha256 8a1a413f7c3e1f4d9695e9d98557c154274c6880c45f3659bf6d614395c706b1). Render: hasil/carousel-T-27-20261125/.

## Konsep
"Satu baris -> pertanyaan -> paket jadi": alur wizard. Semua ilustrasi SVG/HTML buatan sendiri; tanpa screenshot, logo Phaser, foto, atau teks di dalam gambar.

| Slide | Tipe | Jangkar | Motif |
|---|---|---|---|
| 1 | cover | Satu perintah, lalu pilih template game-mu (96) | terminal + kabel -> tiga kartu template, satu terangkat; lockup |
| 2 | fakta (bidang kuning) | Phaser: kerangka game 2D untuk browser (96); angka 40,7 ribu (96) + label "bintang di GitHub." | slab gelap + bintang |
| 3 | poin visual | Buka terminal, ketik satu baris (96); kode 60 px | slab krem, kode dua baris diketik |
| 4 | poin visual | Alatnya bertanya, kamu menjawab (96) | formulir pilihan + bilah unduh |
| 5 | poin | Hasilnya: paket game pilihanmu sudah disiapkan (96) | kotak paket, kartu keluar, centang |
| 6 | penutup | Belum mau pasang apa-apa? Coba Phaser Sandbox. (96) | jendela editor-browser, bidang krem + lockup |

Lima tipe. Motif tidak ada yang berulang lebih dari dua slide (kabel hanya slide 1; bingkai berbilah pin dipakai sebagai bingkai di 1, 3, 4, 6 tapi isinya beda).
Ukuran: 96 / 60-64 (kode) / 40 / 28. Aksen: kuning. Font lokal Liberation Sans + DejaVu Sans Mono.
Gerak (di CSS): terminal terketik, kabel menggambar, kartu muncul; kode terketik; baris pilihan berurutan, bilah terisi; kartu keluar dari kotak; teks diam setelah masuk.

## Hasil cek
- Render: 0 temuan, gerak 6/6.
- cek-naskah: lolos (teks sama dengan final).
- cek-bahasa: [] (nol).
- Dibuka: slide 1-6, kontak, hp-03.

## Masih lemah
- Angka 40,7 ribu setara 96 px dengan judul, bukan lebih besar (batas empat tingkat ukuran).
- Slide 5 ilustrasi kotak agak datar dan centang terpisah dari kotak; slide 2 slab agak kosong di kanan.
- Cover: jarak antara sub dan ilustrasi cukup lega.
- Loop gerak belum terbukti (strip bukan video). Kritikus belum menilai.
