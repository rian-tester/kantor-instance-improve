# Satpam T-54-20261203 late30, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Cek singkat bagian yang berubah sejak putaran 1.
Naskah: hasil/naskah-T-54-20261203-late30-final.json
SHA256: 477d0bdce06ec8a4e78d6fd83cdaaa266578dc83a087158fe9ad1f9c611bebc9
(putaran 1: 55e8c028ce55f9ff9ae19e630a0e016e0fbdf168cf8c262e4ad56eab1e4518bf)
Lembar sumber: hasil/sumber-T-54-20261203-late30.md (revisi putaran 2, URL dan kutipan sama dengan putaran 1)
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261203-late30-final.json` keluar `[]` (JSON valid, 0 temuan).

## Putusan: LOLOS
Empat perbaikan wajib putaran 1 beres. Tidak ada masalah baru. Sumber tidak dibuka ulang karena klaimnya tidak berubah (cuma dilemahkan), kutipan WebFetch putaran 1 tetap berlaku.

## Perbaikan wajib putaran 1

| No | Wajib | Beres? | Kalimat baru / bukti |
|---|---|---|---|
| 1 | G1 klaim pasti, "gambarnya dua kali lipat", panjang | Ya | "Fps (frames per second) itu jumlah gambar yang tampil tiap detik. Di 60 fps, jumlahnya dua kali lipat dari 30 fps, jadi gerakan biasanya lebih mulus." Penutup "Pernah bandingin dua-duanya di game yang sama?" Isi + penutup 34 kata (dari 37). "biasanya" cocok dengan A1 "considered the minimum frame rate for smoothly animated game play" dan tidak melawan A2 (frame time). Caption 1 tetap menyebut patah-patah kalau jarak antar frame gak rata. |
| 2 | G2 logika bolong | Ya | "Di objek sekecil itu, detailnya belum tentu kelihatan, jadi ukurannya mungkin gak perlu segede itu." Akibatnya sekarang disebut, tanpa klaim memori/performa. Total 34 kata. |
| 3 | G3 "permukaan" dua kali, panjang | Ya | "Material itu catnya, yang ngatur tampilan permukaan, misalnya warna dan texture (gambar yang ditempel)." Penutup "Coba pasang dua material beda ke satu model yang sama." Total 32 kata. |
| 4 | G4 pengantar kepanjangan | Ya | "Cek sebelum export ke Unity/Unreal:" (5 kata). Total checklist 41 kata. |

## Keraguan Penulis
- G1 "jumlahnya": jelas. Kalimat sebelumnya diakhiri definisi "jumlah gambar yang tampil tiap detik", jadi "jumlahnya" langsung nunjuk ke situ. Dibaca keras gak ada yang nanya "jumlah apa?".
- G4 "Cek sebelum export ke Unity/Unreal:": wajar. Dibaca keras jadi "cek sebelum export ke Unity atau Unreal", kedengaran kayak orang ngasih aba-aba sebelum daftar, bukan telegram. Garis miring aman untuk dua nama engine.

## Tes baca keras (kalimat yang berubah)
- G1: lancar. Gak ada lagi kesan "gambarnya jadi dua kali lebih besar".
- G2: lancar. Ada tiga "itu" ("Texture itu", "sekecil itu", "segede itu"), tapi dua yang terakhir berpasangan dan kedengarannya kayak orang ngomong. Tidak wajib diubah.
- G3: lancar. "satu model yang sama" sedikit dobel, tapi wajar diucapkan. Tidak wajib.
- G4: lancar.

## Cek ulang cepat
| Cek | Ya/Tidak | Bukti |
|---|---|---|
| Label = field `sumber` | Ya | G1 "Sumber: Wikipedia, Frame rate", G2 "Sumber: Unity Manual, Max Size texture", G3 "Sumber: Unity Manual, Introduction to materials", G4 "" tanpa label. |
| Caption 4 baris urut, ikut kalimat baru | Ya | Caption 1 "gambar yang tampil tiap detik dua kali lipat", caption 2 "belum tentu kelihatan, jadi coba turunin Max Size". |
| Register kamu/gak/udah | Ya | Tidak ada saja/tidak/sudah/Anda/lu. |
| Analogi nyambung dengan 5/12 G2 | Ya | Dua-duanya material = cat. |

## Perbaikan WAJIB
Tidak ada.
