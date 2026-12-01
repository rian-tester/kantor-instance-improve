# Satpam T-54-20261214 late30, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Naskah tidak diubah Satpam. Putaran ini cuma ngecek bagian yang berubah.
Naskah: hasil/naskah-T-54-20261214-late30-final.json
SHA256: dc688126994d25e8f765248936dcb2460e2b3bbfed366b2f7ededd9ecf43047d
Lembar sumber: hasil/sumber-T-54-20261214-late30.md
Pembanding: hasil/satpam-T-54-20261214-late30-putaran1.md (SHA256 naskah putaran 1: feab41f7...7a3a)

## Putusan: LOLOS

## cek-bahasa
`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261214-late30-final.json` → `[]`, 0 temuan, JSON valid.

## Perbaikan wajib putaran 1

| No | Wajib putaran 1 | Beres? | Kalimat baru / bukti |
|---|---|---|---|
| 1 | G4 tiga kalimat ≤3 kata | Ya | Judul "Build pertama mau di-upload, udah dicek?" (6 kata, satu pertanyaan). Pengantar "Sebelum di-upload, coba cek daftar ini:". Item "Kontrol game udah ditulis jelas". cek-bahasa 0. |
| 2 | G1 "Mesh dengan material beda gak ikut digabung" terlalu mutlak | Ya | Penutup jadi "Unity sendiri nyaranin satu material dipakai bareng di sebanyak mungkin objek. Ada material kembar di scene-mu?" Caption 1 kalimat 2 sama. Kalimat mutlak udah gak ada di slide maupun caption. |
| 3 | Lembar sumber: Software build buat definisi "build" | Ya | S4 di lembar sumber: https://en.wikipedia.org/wiki/Software_build, kutipan "standalone software artifact(s)" dan "the result of doing so", akses 1/12/2026. |

## Klaim baru: cek sumber (dibuka Satpam dengan WebFetch, 1/12/2026)
- URL: https://docs.unity.com/en-us/engine/6000.6/manual/analysis/graphics-performance-profiling/reduce-draw-calls/draw-call-batching/set-up (S1b di lembar sumber).
- Ketemu kata per kata, di bawah judul "Get the best results from batching": "To get the best results from batching, do the following: * Share materials among as many GameObjects as possible. * If you have two material assets that are identical apart from their textures, combine the textures into a single, larger texture. ..."
- Kalimat naskah: "Unity sendiri nyaranin satu material dipakai bareng di sebanyak mungkin objek."
- Putusan: **jujur**. "Nyaranin" cocok sama bentuk daftar saran ("do the following"), bukan aturan. "Sebanyak mungkin" = "as many ... as possible". "Satu material dipakai bareng" itu arti "share materials". Gak nambah fakta. Label "Sumber: Unity Manual, Static batching" masih wajar karena halaman ini bagian dari bab draw call batching Unity yang sama.

## Tes baca keras (kalimat yang berubah)
- "Unity sendiri nyaranin satu material dipakai bareng di sebanyak mungkin objek. Ada material kembar di scene-mu?" Wajar, alurnya nyambung dari saran ke cek scene.
- "Build pertama mau di-upload, udah dicek?" Wajar.
- "Sebelum di-upload, coba cek daftar ini:" Wajar. "Daftar ini" nunjuk butir di bawahnya, cek-bahasa gak nandain.
- Caption 4: "Build pertama itu momen deg-degan, jadi cek hal dasarnya dulu: ..." Wajar.

## Panjang G1
Isi 18 kata ("Di Unity, static batching menggabungkan mesh (bentuk 3D) diam yang materialnya sama, jadi render-nya lebih jarang ganti setting.") + penutup 16 kata = 34 kata. Di atas "sekitar 20–30", tapi tambahannya muncul karena kalimat mutlak diganti kalimat bersumber, dan "(bentuk 3D)" itu penjelasan istilah yang wajib. Diterima. Kalau Desainer kekurangan ruang, buang "sendiri" (jadi "Unity nyaranin ...", 33 kata). Arti dan sumbernya gak berubah.

## Catatan (opsional, gak menahan)
- G3 masih "Menurut PBR (physically based rendering), iya, sedikit." Saran putaran 1 gak diambil. Bukan wajib.
