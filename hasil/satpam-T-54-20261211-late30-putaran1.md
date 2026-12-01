# Satpam T-54-20261211 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261211-late30-final.json
SHA256: 8392fe11bf711e2d53d34abd34780c93301afa33f2ea3b21d3af4cab2aab8134
Lembar sumber: hasil/sumber-T-54-20261211-late30.md

## Putusan: BELUM LOLOS
Ada dua perbaikan kecil yang wajib: kalimat terjemahan di caption 2 dan rujukan yang kabur di gambar 4. Sumber G2 dan G3 kebukti.

## Hasil cek-bahasa
`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261211-late30-final.json` keluar `[]` (0 temuan).

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur | Ya | `teks[0]` wordmark. Label sumber ada di elemen terakhir dan sama persis dengan field `sumber`: G2 "Sumber: Unity Manual, Lightmaps and baking", G3 "Sumber: Unity Manual, Upgrade your project". G1 dan G4 `sumber` kosong. Caption 4 baris urut mekanik, baking, backup, 2D/3D. Tiap caption 3 kalimat dengan 3 sampai 5 hashtag. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Level udah banyak, tapi lompatannya masih gak enak?" (8). G2 "Bayangan bagus, tapi lampunya gak bisa digeser?" (7). G3 "Abis update engine, proyekmu error semua?" (6). G4 "Game pertamamu, 2D atau 3D?" (5). |
| 4 | Penutup spesifik | Ya | G1 "Mekanik utama game kamu sekarang apa?" G2 "Lampu di scene kamu perlu gerak atau diam aja?" G3 "Belum pakai version control? Salin dulu folder proyeknya ke drive lain." G4 "Pilih satu, terus ceritain game apa yang mau kamu bikin." |
| 5 | Sumber dibuka ulang (WebFetch 1/12/2026) | Ya, G2 dan G3 | Lihat bagian Sumber. |
| 6 | Gambar tanpa sumber bebas angka, statistik, sebab-akibat pasti, klaim algoritma | Ya | G1 saran. G4 pertanyaan dan pendapat. |
| 7 | Tanpa harga, promo, "terbaik", bajakan. Register | Ya | "aja", "gak", "udah", "kamu" konsisten. Gak ada saja/tidak/sudah/Anda/lu. |
| 8 | Pilihan PERTANYAAN elemen bersih | Ya | "2D" dan "3D" jadi elemen terpisah. |
| 9 | Gak mengulang topik | Ya, dengan catatan | Lihat bagian Topik. |
| 10 | Tes baca keras | Tidak | Lihat perbaikan wajib 1 dan 2, juga saran. |

## Sumber (dibuka ulang Satpam, 1/12/2026)
- S1 https://docs.unity3d.com/Manual/Lightmappers.html dialihkan (302) ke https://docs.unity.com/en-us/engine/current/manual/lighting-overview/direct-and-indirect-lighting/lightmapping/baking-before-runtime/lightmappers, dan URL akhirnya yang dibuka. Judulnya "Introduction to lightmaps and baking". Ketemu:
  - "Lightmapping is the process of pre-calculating the brightness of surfaces in a Scene, and storing the result in a Texture called a lightmap for later use."
  - "we trade the ability to move our lights at gameplay for a potential increase in performance, suiting less powerful hardware such as mobile platforms."
  - "The data baked into lightmaps cannot change at runtime."
  Isi G2 didukung. "Bisa lebih ringan" sesuai dengan "potential".
- S1b https://en.wikipedia.org/wiki/Lightmap: ketemu "the brightness of surfaces in a virtual scene is pre-calculated and stored in texture maps for later use" dan "Lightmaps are most commonly applied to static objects". Sejalan dengan S1.
- S2 https://docs.unity.com/en-us/engine/6000.6/manual/upgrade-guides/upgrade-project, judulnya "Upgrade your Unity project". Ketemu:
  - "Before you update your project, it's crucial that you back up your project files. A backup ensures that you can revert to the previous version of your project if you have any issues during the upgrade process."
  - "The recommended best practice to back up your project is to use version control."
  - "you can manually back up your project by copying the project folder to another location on your computer or an external drive."
  Isi G3 dan caption 3 didukung.

## Keraguan Penulis (3): panjang definisi G2
Isi plus penutup 34 kata. Masih bisa diterima untuk gambar definisi, sama dengan LOD 10/12 (sekitar 35 kata) dan draw call 8/12 yang lebih panjang. Jangan ditambah lagi.

## Topik
- 11/12 satu mekanik vs 8/12 feature creep: beda. 8/12 soal jumlah fitur bikin game gak kelar. 11/12 soal mekanik inti belum enak tapi level sudah banyak. Diterima.
- 11/12 G3 backup sebelum upgrade vs 7/12 G1 "Proyek rusak, backup terakhir minggu lalu?" (simpan salinan tiap selesai kerja): gak disebut Sari. Pemicunya beda (upgrade engine), sumbernya manual Unity, dan ada version control. Tapi penutup "Salin dulu folder proyeknya ke drive lain" dekat dengan 7/12 "simpan salinan proyek". Gak kembar, jadi diterima. Catatan buat Sari: biar dua gambar backup dalam lima hari gak kerasa sama, sudut version control atau momen upgrade sebaiknya jadi yang paling menonjol.

## Perbaikan WAJIB
1. Caption baris 2: "Menurut manual Unity, cara ini menukar kebebasan menggeser lampu dengan potensi performa yang lebih ringan, cocok buat perangkat yang gak terlalu kuat seperti HP." Ini kerasa terjemahan dari "trade the ability to move our lights ... for a potential increase in performance". "Potensi performa yang lebih ringan" juga janggal, karena yang ringan itu game-nya, bukan performanya. Arahnya: lampunya jadi gak bisa digeser waktu game jalan, tapi game bisa lebih ringan, cocok buat HP. Kata "bisa" wajib tetap ada, jangan dijadikan pasti.
2. G4: "Yang satu banyak urusan gambar, yang satu lagi banyak urusan model dan kamera." Pembaca harus nebak mana yang 2D dan mana yang 3D. Sebut langsung, mis. 2D banyak urusan gambar, 3D banyak urusan model dan kamera (aturan 1, siapa melakukan apa). Caption 4 boleh ikut disesuaikan.

## Saran (gak wajib)
- G3: "Menurut manual Unity, backup proyek dulu sebelum upgrade." Perintah setelah "Menurut" agak aneh. Bisa jadi "Manual Unity nyaranin backup proyek dulu sebelum upgrade."
- G3: judul pakai "update", isinya pakai "upgrade". Pilih satu.
- G3: "error semua?" agak lebay. "proyekmu error?" sudah cukup bikin berhenti scroll.
- Caption 1: "Level baru susah nolong kalau aksi utamanya belum seru." Kalimat ini janggal kalau dibaca keras. Bisa jadi "Nambah level gak banyak nolong kalau aksi utamanya belum seru."
