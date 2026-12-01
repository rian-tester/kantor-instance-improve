# Satpam T-54-20261208 late30, putaran 2 (cek singkat bagian yang berubah)

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261208-late30-final.json
SHA256: 1e900920b07fa72ab697fcd90c91e34287ff0a21f35b9523a51bb34fae22875a
(putaran 1: a34ac3697bfe2ab4415d26330adf34b3810d37f0b0bcebb268317ba0c34fb453)
Lembar sumber: hasil/sumber-T-54-20261208-late30.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261208-late30-final.json` keluar `[]` (0 temuan; putaran 1 ada 1 temuan).

## Putusan: LOLOS DENGAN CATATAN
Tiga perbaikan wajib beres, cek-bahasa bersih. Catatannya saran kecil di caption 3 ("kebiasaan" dua kali), gak wajib.

## Perbaikan wajib putaran 1

| No | Wajib | Beres? | Bukti (kalimat baru) |
|---|---|---|---|
| 1a | G3 judul jangan telegram | Ya | "Kenapa game pertamamu gak kelar-kelar?" (5 kata, satu pertanyaan utuh, masalah yang bikin berhenti scroll). |
| 1b | G4 chip | Ya | Chip dihapus. Pilihan satu elemen: "Platformer, puzzle, horor, atau yang lain?" Sesuai ralat no. 8. "Lainnya" ikut hilang (saran no. 4 terpenuhi). |
| 2 | G1 dipangkas, mesh dijelaskan, "satu mesh" dirapikan, penutup tanpa "digabung" | Ya | Isi: "Draw call itu perintah gambar dari CPU (prosesor) ke GPU (kartu grafis). Di Unity, tiap mesh (permukaan model) bawaannya butuh draw call sendiri. Makin banyak mesh, CPU makin sibuk." Penutup: "Scene kamu isinya berapa mesh?" Hitungan: isi 29 + penutup 5 = 34 (dari 40, padahal nambah penjelasan mesh). Definisi gak lagi bilang "satu mesh". Penutup gak memunculkan konsep baru. |
| 3 | Caption 3 definisi + saran bukan fakta | Ya | "Feature creep itu kebiasaan terus nambah fitur di tengah jalan, dan kebiasaan ini sering bikin jadwal molor dan biaya bengkak. Coba mulai game pertama dengan fitur sesedikit mungkin, sisanya simpan buat game berikutnya." Yang didefinisikan sekarang kebiasaannya; klaim "lebih gampang kelar" diganti saran. |

Saran no. 5 diambil (G3 "Bisa jadi kamu kena feature creep: fitur terus ditambah di tengah jalan."). Saran no. 6 diambil (URL akhir tercatat).

## Klaim yang berubah vs sumber
S1 gak dibuka ulang (kutipan putaran 1 masih menopang): "By default, each mesh needs its own draw call" → "tiap mesh … bawaannya butuh draw call sendiri". "Makin banyak mesh, CPU makin sibuk" tetap turunan yang sama dengan putaran 1. G1 gak menambah klaim.
S3 Polygon mesh dibuka dengan WebFetch 1/12/2026: "a polygon mesh is a collection of vertices, edges and faces that define the shape of a polyhedral object's surface" ketemu persis. "Mesh (permukaan model)" diterima, sama dengan 7/12 G2.

## Keraguan Penulis

| Hal | Putusan | Alasan |
|---|---|---|
| "bawaannya" untuk "by default" | Diterima | Dalam obrolan teknis, "bawaan" memang dipakai buat default ("pengaturan bawaan"). "Tiap mesh bawaannya butuh draw call sendiri" kebaca = kalau belum diapa-apain. Masih jujur ke batas sumber (by default) tanpa kedengaran terjemahan manual seperti "secara bawaan". Caption 1 juga pakai "bawaannya", konsisten. |
| Caption 3 "kebiasaan" dua kali | Diterima, saran | Dibacakan: "…kebiasaan terus nambah fitur di tengah jalan, dan kebiasaan ini sering bikin jadwal molor dan biaya bengkak." Ngulang kata dan dua "dan" bikin agak panjang, tapi maknanya jelas dan ini caption, bukan gambar. Gak menahan. Saran no. 1. |

## Tes baca keras (kalimat yang berubah)
- G1 isi tiga kalimat pendek, kedengaran orang ngejelasin ke teman. Gak lagi kayak terjemahan manual.
- G1 penutup "Scene kamu isinya berapa mesh?" lancar, nyambung ke isi.
- G3 "Bisa jadi kamu kena feature creep: fitur terus ditambah di tengah jalan. Kebiasaan ini sering bikin jadwal molor dan biaya bengkak." Rujukan jelas sekarang.
- G4 "Pilih yang bikin kamu betah ngerjain lama, bukan yang lagi rame." lalu "Platformer, puzzle, horor, atau yang lain?" lalu "Tulis genrenya plus satu game yang jadi patokan kamu." Urutannya enak.

## Perbaikan WAJIB
Gak ada.

## Saran (gak wajib)
1. Caption 3 kalimat pertama, supaya "kebiasaan" gak dua kali dan caption tetap 3 kalimat: "Feature creep itu kebiasaan terus nambah fitur di tengah jalan, yang sering bikin jadwal molor dan biaya bengkak." Kalimat saran dan pertanyaan setelahnya tetap.
