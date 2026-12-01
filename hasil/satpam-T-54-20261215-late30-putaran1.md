# Satpam T-54-20261215 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Naskah tidak diubah Satpam.
Naskah: hasil/naskah-T-54-20261215-late30-final.json
SHA256: 2007b2e35ccdbd15b1f5ab359b56ace3e5e24f27881048be8cd56eec4b1b8c20
Lembar sumber: hasil/sumber-T-54-20261215-late30.md
Dibaca: brief Satpam/Penulis T-54, kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, anti-slop-indo, brand/selera-late30.md, alat/cek-bahasa.py (buat paham temuan pilihan).

## Putusan: BELUM LOLOS
Ada tiga sebab. (a) cek-bahasa keluar 1 temuan dari elemen pilihan G3, yang bentrok sama aturan brief no. 8 dan butuh keputusan Sari/Builder. (b) Bingkai "mitos" low poly malah dibantah sumbernya sendiri. (c) CPU/GPU di G2 gak dijelasin dan isinya kepanjangan. Kalimat yang kena gak sampai setengah, jadi cukup ditambal.

## cek-bahasa
`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261215-late30-final.json` → exit 1, 1 temuan:
- aturan 1, «4 kalimat ≤3 kata»: "Ide / Coding / Aset 3D / Nyelesain" (pilihan G3).

Ini bentrok antar aturan. Brief no. 8 minta pilihan ditulis sebagai elemen bersih ("Ide", "Coding"). Tapi alat ngitung tiap elemen ≤3 kata yang gak diakhiri "?" sebagai kalimat buntung, dan memicu temuan begitu jumlahnya ≥3 di satu naskah (alat/cek-bahasa.py baris 73–76). Akibatnya, gambar pertanyaan dengan 3–4 pilihan selalu gagal. 16/12 lolos dari aturan ini karena pilihannya cuma 2. FYI: naskah 8/12 late30 (4 pilihan genre) kemungkinan kena hal yang sama.

## Tabel cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Tidak | Lihat di atas. |
| 2 | Struktur | Ya | G1 "Sumber: Wikipedia, Low poly", G2 "Sumber: Unity Manual, Occlusion culling". Keduanya elemen terakhir dan sama persis dengan field. G3/G4 sumber "". Caption 4 baris urut, hashtag 5/5/4/4. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | "“Low poly itu gampang”, katanya" (5), "Objek di balik tembok tetap digambar?" (6), "Bagian paling susah bikin game, menurutmu?" (6), "Ide game kamu susah dijelasin?" (5). |
| 4 | Penutup spesifik | Ya | G1 "Coba bikin satu pohon low poly. Bagian mana yang paling lama kamu atur?", G2 "Paling cocok buat ruangan yang disambung lorong. Level kamu begitu?", G3 "Pilih satu, lalu ceritain kapan terakhir kamu mentok di situ.", G4 "Kalimat ide game kamu bunyinya gimana?" |
| 5 | Sumber dibuka ulang & mendukung | Sebagian | S2 cocok semua. S1: kalimat fokus bentuk/cahaya/tekstur ketemu, tapi bingkai mitos dibantah sumber (wajib 2). |
| 6 | Gambar tanpa sumber bebas angka/klaim pasti | Ya | G3 pertanyaan. G4 saran + contoh buatan. |
| 7 | Tanpa harga/promo/terbaik/bajakan | Ya | Tidak ada. |
| 8 | Register kamu/gak/udah | Ya | "gak", "kamu". Gak ada saja/tidak/sudah/Anda/lu. "memang" di G1 bukan bentuk yang dilarang. |
| 9 | Pilihan PERTANYAAN elemen bersih | Ya (brief), tapi gagal alat | "Ide", "Coding", "Aset 3D", "Nyelesain" bersih. Lihat bentrok di atas. |
| 10 | Tidak kembar | Ya | 2/12 G1 nyebut low poly cuma lewat label sumber ("Polygon mesh dan Low poly") dan isinya soal banyaknya polygon. 15/12 G1 bahas low poly sebagai gaya seni. Occlusion culling, pertanyaan bagian tersusah, dan ide satu kalimat gak ada di 2/12 atau 13/14/16. |
| 11 | Tes baca keras | Tidak, 1 masalah istilah | "waktu CPU dan GPU" (wajib 3). |

## Sumber (dibuka Satpam dengan WebFetch, 1/12/2026)
- S1 https://en.wikipedia.org/wiki/Low_poly (keraguan 1). Kalimat aslinya ketemu di bagian "Emergence as an aesthetic style": "Instead of using a low number of polygons as a necessity, creators like Timothy J. Reynolds recognized" ... "how the usage of fewer polygons sharpens the focus on essential artistic elements like form, lighting, and texture." Jadi "fokus ke bentuk, cahaya, dan tekstur" didukung (form, lighting, texture). Pembuka: "Low poly is a polygon mesh in 3D computer graphics that has a relatively small number of polygons." Didukung.
  Masalahnya, bagian "Aesthetic" di halaman yang sama nulis: "They are often used by indie developers due to being faster and cheaper to create." Jadi sumber sendiri bilang low poly lebih cepat dan murah dibikin. Bingkai "mitos" di judul "“Low poly itu gampang”, katanya" bikin pembaca ngerti kalau low poly itu gak gampang, padahal sumber gak bilang gitu dan malah cenderung sebaliknya. Ini klaim tersirat yang dibantah sumber (wajib 2).
- S2 https://docs.unity.com/en-us/engine/current/manual/cameras/occlusion-culling/occlusion-culling (alihan docs.unity3d.com). Ketemu: "Occlusion culling is a process which prevents Unity from performing rendering calculations for GameObjects that are completely hidden from view (occluded) by other GameObjects."; "...frustum culling does not check whether a Renderer is occluded by other GameObjects, and so Unity can still waste CPU and GPU time..."; "Preventing wasted rendering operations can save on both CPU and GPU time."; "Occlusion culling works best in Scenes where small, well-defined areas are clearly separated from one another by solid GameObjects. A common example is rooms connected by corridors." Semua kalimat G2 dan caption 2 didukung.
- Keraguan 7 (tikus kurir): di slide ditulis "Contoh: kamu tikus kurir ...", di caption "Contoh kami: ...". Jelas kebaca sebagai contoh buatan. Diterima.

## Perbaikan WAJIB
1. G3, hasil cek-bahasa: pilihan "Ide / Coding / Aset 3D / Nyelesain" bikin exit 1. Satpam gak bisa meloloskan exit 1. Butuh keputusan Sari: (a) rekomendasi, Builder ngajarin alat supaya elemen pilihan di slide `tipe: pertanyaan` gak dihitung kalimat buntung (atau dipindah ke field `pilihan` yang gak dihitung), lalu cek ulang; atau (b) Penulis kurangi pilihan jadi 2 kayak 16/12, tapi ini ngubah isi tema. Jangan diakalin pakai tanda "?" di tiap pilihan.
2. G1 bingkai mitos: "“Low poly itu gampang”, katanya" + "Polygon-nya memang sedikit. Tapi sebagai gaya seni, low poly justru dipakai buat fokus ke bentuk, cahaya, dan tekstur." Sumber bilang low poly "faster and cheaper to create", jadi slide jangan nyiratin kalau low poly lebih susah. Arah: akui dulu bagian yang benar, baru kasih nuansanya. Mis. "Memang lebih cepat dibikin. Tapi karena polygon-nya sedikit, perhatian orang jadi fokus ke bentuk, cahaya, dan tekstur." Penutup pohon low poly boleh tetap. Kalau judul mitos gak bisa dipertahankan dengan jujur, ganti sudutnya (tipe MITOS tetap, judul kerja boleh ditajamkan).
3. G2: "waktu CPU dan GPU" belum dijelasin buat pemula (ATURAN 4). Isi + penutup juga 36 kata, di atas "sekitar 20–30". Arah: jelasin pakai kata sehari-hari (8/12 udah pakai "CPU (prosesor)", "GPU (kartu grafis)") sekalian dipangkas, mis. "Tanpa fitur ini, Unity bisa tetap ngitung render objek yang ketutup penuh. Occlusion culling melewati objek itu, jadi kerja prosesor dan kartu grafis lebih hemat." Caption 2 juga nyebut CPU dan GPU, jadi disamain.
4. Lembar sumber S1: ganti "(ringkasan WebFetch)" dengan kutipan asli di atas ("sharpens the focus on essential artistic elements like form, lighting, and texture"). Tambah "faster and cheaper to create" di kolom batas. Hapus catatan "Kalimat 'belum tentu sedikit kerja' di caption", karena kalimat itu gak ada di caption sekarang.

## Catatan (opsional)
- G2 penutup "Level kamu begitu?" kedengarannya agak putus. Usul: "Level kamu bentuknya kayak gitu?" (caption udah pakai "bentuknya kayak gitu").
- G1 panjang 32 kata, G4 sekitar 27. Diterima.
