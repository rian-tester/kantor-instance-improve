# Satpam T-55-20261223 late30, putaran 2 (ringan)

Tanggal cek: 2/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-55-20261223-late30-final.json
SHA256: a316186e55e74093cc2e9014bbb6b52b7312e8981ee3c9759b72e72fc09e6f00
Pembanding putaran 1: hasil/naskah-T-55-20261223-late30-final-putaran1.json, SHA256 63c5bfa25f2f2210f4a6d2612342d06bd8c392422144da80526f3c53b4ea6265
Lembar sumber: hasil/sumber-T-55-20261223-late30.md, SHA256 70e1aa3e1216fa8631b26574e778ab9fa2de2cbf3d4755943d23eb9701b7ce0d (belum diperbarui)
Aturan: hasil/satpam-T-55-20261223-late30-putaran1.md, hasil/brief-T-54-satpam.md, hasil/brief-T-55-penggantian.md.

## Putusan: LOLOS DENGAN CATATAN
Semua perbaikan wajib 1–3 dari putaran 1 terpasang persis, kata per kata. cek-bahasa `[]`. Gak ada kalimat lain yang berubah, jadi sumber gak dibuka ulang (klaim tetap sama dengan yang diverifikasi 2/12/2026 di putaran 1).
Catatan yang tersisa: lembar sumber belum memuat catatan 1 putaran 1. Ini dokumen pendamping, bukan teks slide atau caption, jadi gak menahan render. Tapi wajib dipasang sebelum task ditandai beres. Teks penggantinya ada di bawah.

## Alat
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261223-late30-final.json` hasilnya `[]` (0 temuan).
- cek-naskah: sudah dijalankan Desainer (lolos, menurut Sari). Gak diulang di sini.

## Pencocokan dengan perbaikan wajib putaran 1

| Bagian | Teks di naskah final | Cocok persis? |
|---|---|---|
| G1 judul (slide) | "Game baru dibuka, karakternya langsung di depan bos?" | Ya |
| G1 butir 1 (slide) | "Karakter mulai dari titik awal level?" | Ya |
| G1 butir 2 (slide) | "Mode kebal buat ngetes udah dimatiin?" | Ya (tetap) |
| G1 butir 3 (slide) | "Tulisan debug (catatan ngecek kode) udah hilang dari layar?" | Ya |
| G1 butir 4 (slide) | "Tombol pintas buat lompat level udah dihapus?" | Ya |
| G1 penutup (slide) | "Pernah lupa matiin apa sebelum kirim game ke teman?" | Ya |
| Caption 1 | "Sebelum kirim game ke teman, cek dulu alat ngetes yang masih nyangkut, ... dan tombol pintas lompat level. Kalau kelewat, ... Pernah lupa matiin apa sebelum kirim game ke teman? #GameDev #IndieGameDev #PemulaGameDev #late30studio" | Ya (seluruh baris sama) |
| G3 isi (slide) | "Kalau gerak ditambah tiap frame (gambar di layar), PC yang frame-nya lebih banyak tiap detik bikin karakter lebih cepat. Kecepatannya bisa dikali delta time, alias jeda waktu antar frame, biar geraknya dihitung per detik." | Ya |
| G3 penutup (slide) | "Di script gerak kamu, kecepatannya udah dikali Time.deltaTime?" | Ya |
| Caption 3 kalimat 2 (opsional) | "Di contoh dokumentasi Unity, objek diputar pakai kecepatan per detik yang dikali Time.deltaTime, jadi putarannya tetap rata walau jumlah frame naik-turun." | Ya (ikut dipasang) |
| G4 judul (slide) | "Level dua masih satu scene sama level satu?" | Ya |
| G4 isi (slide) | "Di teater, tiap babak punya dekorasi dan pemainnya sendiri. Di Unity, satu level bisa jadi satu scene (wadah isi game), dan scene lama bisa ditutup pas ganti level." | Ya |
| G4 penutup (slide) | "Kalau dipecah per level, game kamu butuh berapa scene?" | Ya |
| Caption 4 | Dua kalimat pertama sama dengan putaran 1; kalimat 3 "Kalau dipecah per level, game kamu butuh berapa scene?" | Ya |

Yang gak berubah dari putaran 1 (dibandingkan langsung dengan berkas putaran 1): G2 seluruhnya, caption 2, caption 3 kalimat 1 dan 3, label sumber G3/G4 dan field `sumber`, `teks[0]` wordmark. Struktur tetap: G1 sekarang 1 judul + 4 butir + penutup, `sumber` "".

## Cek ulang ringan

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 3 | Judul maks 8 kata, gak kontradiktif | Ya | G1 8 kata, G4 8 kata. "bos" sekarang nempel ke karakter. G4 gak lagi "ditumpuk di sebelah". |
| 4 | Penutup spesifik dan logis | Ya | G3 yang dikali sekarang "kecepatannya". G4 bertanya jumlah scene, gak perlu menerjemahkan balik "babak". |
| 9 | Kerangka gak mengulang | Ya | G4 gak lagi "X itu kayak Y:". Urutannya dunia nyata dulu, baru Unity. G1 judul tanpa subjek "teman". |
| 11 | Istilah dijelaskan | Ya | "scene (wadah isi game)", "delta time, alias jeda waktu antar frame", "frame (gambar di layar)", "debug (catatan ngecek kode)". |
| 13 | Tes baca keras | Ya | Kalimat baru kedengaran kayak orang ngobrol. Gak ada yang kebaca terjemahan. |
| 14 | Klaim slide sesuai sumber | Ya | G4 "scene lama bisa ditutup" sesuai batas S5 (mode Single). G3 kalimat bersyarat, ditopang S2 + S3 (putaran 1). |
| 15 | Anti-slop daftar pas 3 | Ya | G1 4 butir, caption 1 juga 4 hal. |
| - | Lembar sumber memuat catatan Satpam | **Tidak** | Lihat bagian di bawah. |

## Lembar sumber: yang belum dan teks pengganti persis

Temuan (sama dengan catatan Kritikus):
- S3 belum memuat kutipan "Frame rate Dependent games have a frame rate that varies based on the computer running the software." Padahal ini dasar paling langsung untuk judul G3.
- Batas S3 masih "Wikipedia mengaitkan percepat/perlambat dengan beban kerja dan refresh rate, bukan 'PC lain' secara harfiah". Ini terlalu hati-hati dan gak sesuai isi halaman.
- Kolom gambar S5 masih "pendukung 'babak lama ditutup'". Kalimat itu sudah gak ada di slide.
- Batas S2 masih mengutip kalimat slide lama "PC dengan frame lebih banyak bikin karakter lebih cepat".
- Baris bawah tabel masih "checklist sisa ngetes", istilah yang sudah diganti.

Teks pengganti persis (ganti baris S2, S3, S5 dan kalimat "Gambar 1 ..." di bawah tabel). Baris S1 dan S4 tetap. Salinan siap tempel: /tmp/claude-1001/-home-kantor-kantor/240637ea-4a17-58ac-9ce2-5c4bc2e51267/scratchpad/sumber-T-55-20261223-late30-baris-pengganti.md

```
| S2 | 3 sore (pendukung: gerak terlalu cepat/lambat) | https://docs.unity.com/en-us/engine/current/manual/scripting/managing-time-and-frame-rate (Unity Manual, "Manage time and frame rate") | 1/12/2026 (dibuka ulang Satpam 2/12/2026) | "If your code makes changes in the wrong update loop or doesn't allow for variations in time, effects like movement might be too fast, too slow, or jumpy instead of smooth." / "Updates which happen once per frame and whose frequency therefore depends on frame rate." | Dasar isi "PC yang frame-nya lebih banyak tiap detik bikin karakter lebih cepat" (logika: gerak ditambah per frame, frekuensi update ikut frame rate, gerak bisa "too fast"). Halaman tidak menyebut "PC lain"; bagian itu ditopang S3. Contoh lari buatan kami. |
| S3 | 3 sore (pendukung judul "lebih cepat di PC lain", masuk label "Wikipedia") | https://en.wikipedia.org/wiki/Delta_timing | 1/12/2026 (dibuka ulang Satpam 2/12/2026) | "Frame rate Dependent games have a frame rate that varies based on the computer running the software." / "Delta time or delta timing is a concept used by programmers in relation to hardware and network responsiveness." / delta timing "avoids the gameplay slowing down or speeding up depending on the complexity of what is happening at any given time." / delta time "is used to calculate how far, for instance, a video game character would have travelled during that time." | Wikipedia menyebut frame rate beda tergantung komputer yang menjalankan game (kalimat "varies based on the computer"), plus contoh refresh rate 120 Hz vs 60 Hz. Halaman ini tidak menulis "karakter lari lebih cepat di PC lain" secara harfiah: itu rangkaian S3 (frame rate beda antar komputer) + S2 (update per frame ikut frame rate, gerak bisa terlalu cepat). Kalimat di slide bersyarat ("Kalau gerak ditambah tiap frame ..."), bukan klaim semua game begitu. Wikipedia = sumber sekunder; dasar teknis utama tetap Unity Docs. |
| S5 | 4 malam (pendukung "scene lama bisa ditutup pas ganti level") | https://docs.unity.com/en-us/engine/current/script-reference/unityengine/scenemanagement/loadscenemode/single (Unity Scripting API, LoadSceneMode.Single) | 1/12/2026 (dibuka ulang Satpam 2/12/2026) | "Closes all current loaded Scenes and loads a Scene." / komentar di contoh kode: "The SceneManager loads your new Scene as a single Scene (not overlapping). This is Single mode." | Hanya berlaku di mode Single. Di mode Additive scene lama tidak ditutup (scene ditumpuk), jadi slide 4 memakai "scene lama bisa ditutup" dan caption 4 memakai "bisa menutup", bukan "pasti ditutup". |
```

Kalimat di bawah tabel, ganti jadi:
"Gambar 1 (checklist alat ngetes yang ketinggalan sebelum kirim game ke teman, 4 butir) dan gambar 2 (kesalahan: aksi tanpa bunyi): saran/pendapat tanpa sumber, tanpa angka."

Ini cuma teks lembar sumber, bukan slide atau caption. Naskah final gak perlu diubah, jadi SHA256 naskah tetap a316186e.... Setelah lembar sumber diganti, catat SHA256 barunya di task.

## Catatan
1. Kalau Desainer mengubah satu kalimat pun di slide (mis. memendekkan G3 karena sempit), Satpam wajib cek ulang sebelum render atau penilaian. Pemendekan yang sudah diizinkan di putaran 1 cuma "(gambar di layar)" jadi "(gambar)".
2. Catatan Desainer dan catatan untuk Sari dari putaran 1 (komposisi G1/G3/G4 dan jadwal 25–28/12) tetap berlaku.
