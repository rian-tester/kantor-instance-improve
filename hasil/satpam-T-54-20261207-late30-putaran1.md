# Satpam T-54-20261207 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261207-late30-final.json
SHA256: e5073c48528403424f4fff2970edb0a2aa6617f5622f66dffc09f069d1dec1e1
Lembar sumber: hasil/sumber-T-54-20261207-late30.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261207-late30-final.json` keluar `[]` (0 temuan, exit 0).

## Putusan: LOLOS DENGAN CATATAN
Sumber S1 dibuka ulang di URL akhir docs.unity.com dan mendukung isi. Ada 2 perbaikan wajib kecil (register "tak" dan kutipan lembar sumber). Setelah diperbaiki, Satpam cek singkat: cek-bahasa ulang, SHA256 baru, kalimat yang diubah.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur | Ya | G2 elemen terakhir = `sumber` = "Sumber: Unity Manual, Colliders". G1, G3, G4 `sumber` kosong tanpa label. Caption 4 baris urut (backup, collider, playtest, game kecil), tiap baris maks 3 kalimat, 4–5 hashtag, diakhiri pertanyaan. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Proyek rusak, backup terakhir minggu lalu?" (6). G2 "Kenapa karakter gak nembus tembok?" (5). G3 "Teman kamu bengong di 10 menit pertama?" (7). G4 "“Game kecil gak layak dirilis”" (4, bentuk mitos seperti hari 1). |
| 4 | Penutup spesifik | Ya | G1 "Kerjaan kamu sekarang terakhir di-backup kapan?"; G2 "Game apa yang pernah bikin kamu nembus tembok?"; G3 "Minta satu teman playtest (main buat nguji) 10 menit. Kamu cukup diam dan catat."; G4 "Game kecil apa yang bisa kamu selesaikan bulan ini?" |
| 5 | Sumber dibuka ulang dan mendukung | Ya | Lihat bagian Sumber. 1 dari 4 gambar bersumber (memenuhi minimal). |
| 6 | Gambar tanpa sumber bersih | Ya, satu catatan | G1 saran tanpa fitur software. G4 pendapat. G3 memuat "10 menit": ini takaran saran dari tema Sari ("Playtest 10 menit pertama"), bukan data, dan gak ada klaim seperti "pemain berhenti dalam 10 menit". Diterima sebagai saran. |
| 7 | Tanpa harga/promo/terbaik/bajakan | Ya | Gak ada. |
| 8 | Register kamu/gak/udah | Tidak | G2 "Collider itu kayak pagar tak kelihatan" lalu "collider gak kelihatan" di gambar yang sama; caption 2 juga "pagar tak kelihatan" lalu "collider gak kelihatan". "tak" campur dengan "gak". Wajib no. 1. |
| 9 | Istilah dijelaskan | Ya | collider (analogi + definisi), mesh "(kerangka model)", playtest "(main buat nguji)", prototipe "(versi coba-coba)". "backup" kata serapan umum, diterima. Catatan soal "kerangka model" di saran no. 3. |
| 10 | Tes baca keras | Ya, dua catatan | Lihat bawah. |
| 11 | Pilihan gambar pertanyaan | Gak ada gambar pertanyaan | - |
| 12 | Gak mengulang hari 1 dan tanggal lain di jatah | Ya | Gak sama dengan hari 1 atau 6/12, 8/12. Catatan untuk Sari (di luar jatahku): 11/12 late30 juga soal backup proyek (sebelum upgrade engine), dan 10/12 late30 juga soal playtest. Sudut berbeda, tapi temanya dekat dengan G1 dan G3 di sini. |
| 13 | Panjang isi + penutup | Ya | G1 28, G2 33, G3 30, G4 32. |

## Sumber (dibuka ulang dengan WebFetch 1/12/2026)

S1 https://docs.unity3d.com/Manual/CollidersOverview.html menjawab 302 ke https://docs.unity.com/en-us/engine/current/manual/physics-section/physics-overview/collision-section/colliders-overview. URL akhir dibuka langsung. Kutipan yang ketemu:
- "A collider is a Unity component that defines the shape of a GameObject for the purposes of physical collisions."
- "Colliders are invisible, and do not need to be the same shape as the GameObject's mesh."
- "To handle collision between GameObjects, Unity uses colliders."
- "When two colliders meet, the physics system uses the properties of each surface to calculate the friction and bounce between them."
- "Trigger colliders don't cause collisions. Instead, they detect other Colliders that pass through them"

Penilaian isi: "bentuk yang dipakai buat ngecek tabrakan" dan "gak kelihatan dan gak harus sama dengan bentuk mesh" didukung langsung. Lolos.

Keputusan keraguan Penulis (1), judul "Kenapa karakter gak nembus tembok?": MASIH DIDUKUNG, diterima. Alasannya:
- Halaman bilang "To handle collision between GameObjects, Unity uses colliders" dan collider adalah bentuk "for the purposes of physical collisions". Jadi jawaban "karena ada collider" sejalan dengan manual.
- Isi gak bilang collider sendirian yang menahan karakter; isi bilang collider itu "bentuk yang dipakai buat ngecek tabrakan". Penyederhanaan ada di judul yang berbentuk pertanyaan, bukan di kalimat klaim. Ini sama dengan batas yang sudah ditulis Penulis di lembar sumber.
- Batas yang gak perlu masuk gambar: trigger collider justru bisa ditembus, dan tabrakan dihitung sistem fisika. Cukup di lembar sumber.
Syarat: kutipan "To handle collision between GameObjects, Unity uses colliders." ditambahkan ke lembar sumber, karena kutipan itulah yang menopang judul (wajib no. 2).

## Tes baca keras
- G2 "Collider itu kayak pagar tak kelihatan: … Di Unity, collider gak kelihatan …" Kata "kelihatan" muncul dua kali dalam dua kalimat; dibacakan, kedengaran mengulang. Diselesaikan sekalian dengan wajib no. 1.
- G3 subjek berganti-ganti: judul "Teman kamu", butir 1 "Pemain ngerti tujuannya…", butir 3 "Ada momen dia berhenti…". Pendengar bisa nanya "pemain itu siapa, temanmu?" Saran no. 4.

## Perbaikan WAJIB
1. G2 isi dan caption 2: "pagar tak kelihatan" mencampur "tak" dengan "gak" di kalimat berikutnya ("collider gak kelihatan"). Pakai satu bentuk register brand (gak) dan hindari "kelihatan" dua kali berturut-turut, mis. hapus pengulangan di kalimat kedua. Fakta tetap: gak kelihatan, gak harus sama dengan mesh.
2. Lembar sumber S1: tambahkan kutipan "To handle collision between GameObjects, Unity uses colliders." sebagai pendukung judul, plus URL akhir yang sudah tercatat.

## Saran (gak wajib)
3. G2 "mesh (kerangka model)": di 3D, "kerangka" sering dipahami sebagai rig/tulang (armature), bukan permukaan model. Pertimbangkan penjelasan yang lebih pas, mis. "bentuk asli model". Kalau tema 3/12 ("Mesh itu kerangka…") tetap dipakai, samakan saja istilahnya antar tanggal.
4. G3: pakai satu sebutan untuk orang yang mencoba game (mis. "teman kamu"/"dia") di semua butir.
5. G4: bantahan bicara soal manfaat menyelesaikan game, sedangkan mitosnya soal "layak dirilis". Sudah tersambung lewat "nyiapin halaman rilis", tapi kalau mau lebih kena, sebut di isi bahwa yang dirilis itu yang ngajarin.

Setelah perbaikan: jalankan lagi `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261207-late30-final.json` dan catat SHA256 baru.
