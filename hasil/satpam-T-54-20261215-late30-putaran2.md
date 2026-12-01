# Satpam T-54-20261215 late30, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Naskah tidak diubah Satpam. Putaran ini cuma ngecek bagian yang berubah.
Naskah: hasil/naskah-T-54-20261215-late30-final.json
SHA256: 45c2cc4b1c501752d83a1b6bac1817bd2811a8191009662627a21448b9bc189c
Lembar sumber: hasil/sumber-T-54-20261215-late30.md
Pembanding: hasil/satpam-T-54-20261215-late30-putaran1.md (SHA256 naskah putaran 1: 2007b2e3...8c20)

## Putusan: LOLOS DENGAN CATATAN
Semua wajib beres. Catatannya opsional (bacaan G1 dan panjang G1), gak menahan.

## cek-bahasa
`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261215-late30-final.json` → `[]`, 0 temuan, JSON valid.

## Perbaikan wajib putaran 1

| No | Wajib putaran 1 | Beres? | Kalimat baru / bukti |
|---|---|---|---|
| 1 | G3 pilihan "Ide / Coding / Aset 3D / Nyelesain" bikin exit 1 | Ya, lewat ralat brief no. 8 | Pilihan jadi satu kalimat tanya utuh dalam satu elemen: "Ide, coding, aset 3D, atau nyelesain?" Gak ada "?" yang ditempel ke kata lepas. cek-bahasa 0. |
| 2 | G1 bingkai mitos dibantah sumber | Ya | Judul "“Low poly cuma biar cepat kelar”, katanya" (7 kata). Isi "Low poly memang lebih cepat dibikin. Tapi dengan polygon sedikit, bentuk, cahaya, dan tekstur jadi sorotan, dan tiap pilihanmu ikut kelihatan." Yang dibantah sekarang kata "cuma", bukan soal cepatnya. Caption 1 juga ngaku "lebih cepat dan murah dibikin". |
| 3 | G2 CPU/GPU gak dijelasin + kepanjangan | Ya | "Occlusion culling bikin Unity gak ngitung render objek yang ketutup penuh, jadi kerja prosesor dan kartu grafis bisa lebih hemat." Isi + penutup 30 kata. Caption 2: "kerja prosesor (CPU) dan kartu grafis (GPU) bisa lebih hemat". |
| 4 | Lembar sumber S1: kutipan asli, batas, hapus catatan basi | Ya | S1 sekarang mencatat "sharpens the focus on essential artistic elements like form, lighting, and texture" dan "faster and cheaper to create". Catatan "belum tentu sedikit kerja" udah dihapus. |

## Klaim baru: cek sumber (dibuka Satpam dengan WebFetch, 1/12/2026)
URL: https://en.wikipedia.org/wiki/Low_poly
- Bagian "Aesthetic": "They are often used by indie developers due to being faster and cheaper to create." → mendukung "Low poly memang lebih cepat dibikin" dan caption "cepat dan murah dibikin".
- Bagian "Emergence as an aesthetic style": "...how the usage of fewer polygons sharpens the focus on essential artistic elements like form, lighting, and texture." → mendukung "bentuk, cahaya, dan tekstur jadi sorotan".
- Bagian "Aesthetic": "Some artists use the resulting low-detail from a low polygon count as an aesthetic rather than as an optimization technique." → mendukung bantahan kata "cuma": low poly juga dipilih sebagai gaya, bukan sekadar buat cepat.
- "Tiap pilihanmu ikut kelihatan": ini penjelasan Penulis dari "sharpens the focus". Kalau fokus orang ke bentuk, cahaya, dan tekstur makin tajam, pilihan pembuat di tiga hal itu memang yang dilihat. Ini turunan langsung, gak nambah fakta, dan lembar sumber nyatet kalau ini penjelasan kami, bukan kutipan. Putusan: **jujur**.
- Judul mitos sekarang jujur. Sumber gak bilang low poly "cuma" buat cepat, malah nyebut pemakaian sebagai gaya.

## Tes baca keras (kalimat yang berubah)
- "Low poly memang lebih cepat dibikin." Wajar.
- "Tapi dengan polygon sedikit, bentuk, cahaya, dan tekstur jadi sorotan, dan tiap pilihanmu ikut kelihatan." Bisa dimengerti, tapi pas dibacain agak kesandung. "dengan polygon sedikit, bentuk, cahaya, ..." sekilas kedengeran kayak satu daftar, terus ada dua "dan" beruntun. Gak wajib. Kalau mau lebih enak didenger (bentuknya disamain sama caption): "Tapi polygon yang sedikit bikin bentuk, cahaya, dan tekstur jadi sorotan, dan tiap pilihanmu ikut kelihatan."
- "Ide, coding, aset 3D, atau nyelesain?" Wajar, kayak orang nanya.
- "Occlusion culling bikin Unity gak ngitung render objek yang ketutup penuh, jadi kerja prosesor dan kartu grafis bisa lebih hemat." Wajar. Istilahnya dijelasin lewat judul dan kalimat itu sendiri.
- Caption 3 "Tiap orang mentoknya beda, ada yang di ide, coding, aset 3D, atau pas mau nyelesain." Wajar.

## Panjang G1
Isi 21 kata + penutup 13 kata ("Coba bikin satu pohon low poly. Bagian mana yang paling lama kamu atur?") = 34 kata. Di atas "sekitar 20–30", tapi tambahannya ada karena Penulis wajib mengakui sisi "lebih cepat dibikin" biar jujur. Diterima. Kalau Desainer kekurangan ruang, buang "ikut" (33 kata).

## Cek ulang lain
- Register: "gak", "kamu/-mu", "nyelesain", "ngitung". "memang" bukan bentuk yang dilarang. Gak ada saja/tidak/sudah/Anda/lu.
- Label sumber G1/G2 gak berubah, sama persis dengan field `sumber`.

## Catatan (opsional, gak menahan)
- G2 penutup "Level kamu begitu?" masih agak putus (saran putaran 1 gak diambil). Bukan wajib.
