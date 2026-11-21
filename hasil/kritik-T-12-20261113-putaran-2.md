# Kritik T-12-20261113 putaran 2 (v2): BELUM LOLOS

Render: hasil/carousel-T-12-20261113-v2/ (20 gambar dibuka: slide, hp, strip, kontak, grid). JSON: hasil/kritik-T-12-20261113-putaran-2.json (terikat sha256 qc.json v2).
Naskah: hasil/naskah-T-12-20261113-final.json, SHA 00d4041d..., Satpam ulang-2 LOLOS, teks render sama.

## Skor
hierarki 4 | kebaca_hp 4 | ritme 3 | konsistensi 4 | orisinal 3 | brand 3 | gerak 3 | craft 3

## Putaran 1 yang sudah beres
- Jeda baris cover benar (Alien di / Alien: Isolation / gak tahu / posisi pastimu).
- Alien hanya di S1 dan S4; bidik dan tanda tanya hanya S1 dan S3; S5 dan S6 tanpa alien.
- S3 banding terbaca lewat bentuk (bidik vs lingkaran putus-putus + tanda tanya).
- S4 urutan waktu: panah kuning dan kerucut makin terang.
- S6 ajakan merah kini lebih berat dari lockup (400 px).
- Naskah final lolos Satpam, hash cocok.

## Masalah berat
1. S1 cover belum menahan jempol (cover_stop_scroll false). Judul 4 baris makan separuh tinggi; alien lonjong pink bergaris tidak terbaca sebagai alien (mirip ikan/senter); corong kuning datar, bidik kecil, lockup kecil di pojok.

## Masalah lain (ringan, menahan skor)
- Motif cincin konsentris + titik pusat: S2, S4, S6 petak 2 (tiga slide, motif_maks_dua false). Ganti S6 petak 2 dan/atau S2 kanan.
- Bahasa S4 "makin kuat tanda keberadaanmu buat dia" dan S5 "Apa yang alien tangkap dari inderanya makin lama makin memudar" agak terjemahan (bahasa_alami false). Perlu Penulis + Satpam, bukan Desainer.
- S6: petak rapat 30 px ke isi, tanpa label, krem bawah lengang.
- S3: ekor "g" menembus garis bawah; panel kanan belum berwarna pink (alien) seperti S2.
- S2: ruang tengah antar node kosong.
- Gerak: nyata di 6 strip (frame beda, teks diam), tapi sekali lalu diam, cover bukan gerak terkuat, belum MP4.

## Bukti gerak (strip)
S1 kerucut menyala bertahap lalu bidik berkedip; S2 kabel tergambar; S3 bidik redup lalu menyala; S4 tiga kerucut bertahap lalu panah; S5 titik memudar; S6 tiga petak berurutan. Frame berbeda di semua enam.

## Perbaikan konkret
Lihat bagian "masalah" di JSON (ukuran, posisi, warna).
