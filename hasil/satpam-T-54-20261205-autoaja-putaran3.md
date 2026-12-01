# Satpam T-54-20261205 autoaja, putaran 3

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Cek singkat untuk 3 perubahan Sari atas kritik hasil/kritik-T-54-20261205-autoaja-putaran-1.md. Bagian lain sama dengan putaran 2 (LOLOS).
Naskah: hasil/naskah-T-54-20261205-autoaja-final.json
SHA256: b081c68ffd5ff2aed0f9ff0ca2b6f5c024d4a59b1930b9d82aa6dd99466531c4 (cocok dengan yang disebut Sari)
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261205-autoaja-final.json` keluar `[]` (0 temuan).

## Putusan: BELUM LOLOS (1 perbaikan wajib, kecil)

Sumbernya aman. Yang kena cuma tes baca keras: kata "tetap" muncul dua kali dengan arti beda di satu kalimat.

## Cek sumber C1 (dibuka ulang dengan WebFetch 1/12/2026)
URL: https://en.wikipedia.org/wiki/Visual_brand_language
- Ketemu: "Color can be used similarly as consistent imagery, as demonstrated by The Home Depot's application of orange across all of its brand materials."
- Ketemu: "While the grille size and design details evolve over time, the underlying idea is consistent, allowing it to stay familiar to its audience." Konteksnya gril BMW (bentuk), bukan warna.
- Tidak ada kalimat di halaman yang bilang warna konsisten bikin merek dikenali/akrab. Yang paling dekat: "Effective visual brand language aims to create a consistent experience for consumers."

| Frasa di naskah | Didukung? | Catatan |
|---|---|---|
| "warna memang bisa jadi ciri tetap" | Ya | "can be used ... as consistent imagery" = bisa dipakai sebagai ciri yang konsisten. "ciri tetap" masih jujur (bukan "ciri khas" atau "pasti dikenali"). "memang" sedikit menegaskan, tapi tetap "bisa", bukan jaminan. |
| "biar merek tetap akrab di mata orang yang lihat" | Ya, dengan batas yang sama seperti putaran 2 | "tetap akrab" ikut "stay familiar" lewat kata "similarly". "biar" = tujuan, bukan hasil pasti. Batas (contoh merek besar, asal "stay familiar" dari gril) sudah tercatat di lembar sumber. |

Putusan sumber: didukung, gak terlalu kuat.

## Tes baca keras
| Kalimat | Alami? | Catatan |
|---|---|---|
| G3 "Coba pilih satu warna utama dan pakai terus." | Ya | Jelas. |
| G3 + caption 3 "Di desain merek, warna memang bisa jadi ciri tetap, biar merek tetap akrab di mata orang yang lihat." | Tidak | "ciri **tetap**, biar merek **tetap** akrab": dua "tetap" berdekatan dengan arti beda (tidak berubah / masih). Kalau dibacakan, kedengaran kayak keselip. |
| Caption 3 "Coba pilih satu warna utama buat postinganmu, misalnya buat latar atau garis tepi, lalu pakai terus." | Ya | Contoh konkret, enak. |
| G4 judul "Balasanmu minggu lalu santai, minggu ini kaku?" | Ya | Kedengaran kayak orang ngomong. |

## Cek judul baru G4
| Cek | Ya/Tidak | Bukti |
|---|---|---|
| Maks 8 kata | Ya | 7 kata: Balasanmu / minggu / lalu / santai / minggu / ini / kaku. |
| Bukan instruksi polos, bikin berhenti scroll | Ya | Pertanyaan yang nyentil kebiasaan, gampang dikenali penjual. |
| Janji dibayar isi | Ya | Isi G4: "Kalau cara nyapa dan gaya tulisanmu ganti-ganti, akunmu bisa kedengaran kayak dikelola orang yang beda tiap minggu. Coba tentuin satu sapaan buat pembeli, misalnya “kak”, dan pakai di semua balasan." Masalah (nada ganti tiap minggu) dijelaskan akibatnya + diberi jalan keluar. Penutup "Sapaan apa yang paling sering kamu pakai ke pembeli?" spesifik. |
| Register | Ya | "-mu", "gak", "tentuin". Tidak campur. |

## Perbaikan WAJIB
1. G3 teks[2] dan caption 3, kalimat "Di desain merek, warna memang bisa jadi ciri tetap, biar merek tetap akrab di mata orang yang lihat." Hilangkan "tetap" dobel. Kalimat yang Satpam anggap lolos (setia ke "consistent imagery ... across all of its brand materials", tanpa menaikkan klaim):
   "Di desain merek, warna memang bisa jadi ciri yang selalu muncul, biar merek tetap akrab di mata orang yang lihat."
   Ganti di dua tempat (gambar 3 dan caption 3), jalankan cek-bahasa lagi, catat SHA256 baru. Bagian lain jangan disentuh.

Setelah itu: kalau cek-bahasa `[]` dan cuma frasa itu yang berubah, LOLOS tanpa perlu putaran Satpam penuh.
