# Satpam T-54-20261205 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261205-late30-final.json
SHA256: 1581e3ee758861a0f69f5fd6c4e6c0c7c5b8184f77730c4aebb3fb6b605dafa5
Lembar sumber: hasil/sumber-T-54-20261205-late30.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261205-late30-final.json` keluar `[]` (0 temuan).
cek-naskah: butuh index.html (belum ada desain), jadi struktur dicek manual.

## Putusan: BELUM LOLOS
Sumber semua terbaca dan mendukung, termasuk berkas manual Blender. Ada tiga perbaikan wajib: G1 kepanjangan, G2 kepanjangan dan analoginya bentrok dengan 3/12, G4 penutupnya gak nyambung ke janji judul.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur | Ya | G1 "Sumber: Unity Hub docs, Create a project" = field. G2 "Sumber: Wikipedia Shader, Unity Manual" = field. G4 "Sumber: Blender Manual, Local View dan Areas" = field. G3 tanpa label, `sumber` "". Caption 4 baris urut, tiap baris 3 kalimat + 5 hashtag. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Baru bikin proyek Unity, cek apa dulu?" (7). G2 "Shader sama material, bedanya apa?" (5). G3 "“Grafik bagus, pasti game-nya bagus”" (5, mitos dalam kutip melengkung). G4 "Scene penuh, susah fokus ke satu objek?" (7). |
| 4 | Penutup spesifik / bayar janji judul | Tidak di G4 | G1 "Template mana yang biasanya kamu pilih?" G2 buka material, lihat shader-nya. G3 "Game grafik simpel apa yang pernah bikin kamu begadang?" G4 penutup pindah ke Ctrl+Space (ngatur panel), bukan fokus ke objek (wajib 3). |
| 5 | Sumber dibuka dan mendukung | Ya | Lihat bagian Sumber. |
| 6 | Gambar tanpa sumber bersih | Ya | G3 pendapat pakai "bisa", tanpa angka, tanpa judul game. |
| 7 | Tanpa harga/promo/klaim produk/terbaik/bajakan | Ya | Tidak ada. |
| 8 | Register kamu/gak/udah | Ya | grep saja/tidak/sudah/Anda/lu/namun/titik koma/tanda pisah panjang: kosong. |
| 9 | Tes baca keras | Tidak | G1 "proyek titik awal" (terjemahan "starting point", wajib 1). G2 "takaran ... misalnya warna dan gambar permukaan" (wajib 2). |
| 10 | Panjang | Tidak | G1 checklist 44 kata (butir 4 sendiri 12 kata). G2 40 kata. G3 23. G4 29. |
| 11 | Pilihan gambar pertanyaan | Tidak berlaku | Tidak ada gambar pertanyaan. |
| 12 | Tidak mengulang | Tidak di G2 | G2 memakai frasa persis "misalnya warna dan gambar permukaan (texture)" yang sama dengan 3/12 G3. Di 3/12 material = "cat", di sini material = "takaran", jadi dua analogi untuk hal yang sama bentrok dalam dua hari (wajib 2). |

## Sumber (dibuka ulang dengan WebFetch, 1/12/2026)
- C1 https://docs.unity.com/en-us/hub/project-create: "Select the Editor version you want to use", "They include templates for 2D and 3D application development, virtual reality (VR), augmented reality (AR), mixed reality (MR), and mobile platforms", "Enter a Project name. The Hub uses this name for the project folder that stores your assets, scenes, and other project files.", "Optionally, to create a remote repository for the project, set Source control provider.", "You can also store projects remotely through Unity Version Control, GitHub, or GitLab." Mendukung butir 2 sampai 4. Butir 1 ("sama dengan tutorial") saran Penulis, sudah dicatat.
- C2 https://docs.unity.com/en-us/hub/templates: "A Template is a packaged version of a project that you can use as a starting point for a new project."
- C3 https://en.wikipedia.org/wiki/Shader: shader "calculate the colors in a rendered image", "Pixel shaders range from simply always outputting the same color, to applying a lighting value." Mendukung "cara ngitung warna dan cahaya".
- C4 https://docs.unity.com/en-us/engine/6000.6/manual/materials-and-shaders/materials/introduction: "Materials and shaders are closely linked; you always use materials with shaders." "A material contains a reference to a Shader object. If that Shader object defines material properties, then the material can also contain data such as colors or references to textures."
- C5 https://projects.blender.org/blender/blender-manual/raw/branch/main/manual/editors/3dview/navigate/local_view.rst: Toggle Local View, Menu View > Local View > Toggle Local View, Shortcut "NumpadSlash" atau "Slash". Local view cuma menampilkan objek yang dipilih. Untuk keluar, toggle lagi dengan shortcut yang sama. Mendukung "tekan / ... cuma objek yang dipilih yang kelihatan. Tekan lagi buat balik."
- C6 https://projects.blender.org/blender/blender-manual/raw/branch/main/manual/interface/window_system/areas.rst: Maximize Area, Shortcut "Ctrl-Spacebar", "Expands the editor area so it fills the whole window, keeping only the editor's menu bar and status bar visible." "To return to normal size, use the shortcut again". Mendukung Ctrl+Space.

## Putusan keraguan Penulis
- (1) Sumber Blender: cukup. Berkasnya ada di repo resmi organisasi Blender (projects.blender.org/blender/blender-manual), isinya teks manual yang sama dengan docs.blender.org, dan dua berkas terbaca lalu cocok kata per kata. Batasnya, cabang main = manual versi terbaru/pengembangan, dan shortcut yang ditulis itu keymap bawaan. Batas ini cukup di lembar sumber (sudah ditulis). Tidak wajib masuk slide, karena caption 4 sudah 3 kalimat dan klaimnya tidak menyesatkan untuk pengguna keymap bawaan. Kalau muat tanpa nambah kalimat, boleh tulis "(keymap bawaan)".
- (4) G1 checklist 44 kata: checklist boleh sampai sekitar 40 kalau tiap butir satu baris maks 8 sampai 9 kata. Butir 4 (12 kata) yang bikin lewat (wajib 1).
- (6) "editor", "template", "source control": template sudah dijelaskan (tapi kalimatnya perlu dirapikan, wajib 1). Source control lihat wajib 1.

## Perbaikan WAJIB
1. G1 checklist.
   - Butir 4 "Source control provider kalau mau nyimpen salinan proyek di GitHub atau GitLab" (12 kata): kepanjangan dan istilahnya mentah. Pendekkan jadi maks sekitar 8 kata, mis. buang "provider", lalu sebut maksudnya dengan kata sehari-hari (simpan proyek di GitHub/GitLab). Pakai "simpan" atau "nyimpen", pilih satu.
   - Butir 2 "Template (proyek titik awal) 2D atau 3D sesuai game kamu": "proyek titik awal" kedengarannya terjemahan "starting point". Ganti penjelasannya dengan kata sehari-hari, mis. "proyek siap pakai buat mulai".
   - Target total sekitar 40 kata.
2. G2 analogi: "Material itu takaran yang kamu isi ke resep itu, misalnya warna dan gambar permukaan (texture)."
   - Bentrok dengan 3/12 G3 yang tayang dua hari sebelumnya: di sana material = "cat", di sini material = "takaran". Frasa "misalnya warna dan gambar permukaan (texture)" juga sama persis. Buat analogi 5/12 nyambung atau minimal gak bertentangan dengan 3/12. Contoh arah: material tetap "cat" (warna, texture), shader itu "resep" yang ngitung gimana cat itu kena cahaya. Pakai kalimat sendiri, jangan salin frasa 3/12.
   - Baca keras, "takaran ... misalnya warna dan gambar" terasa janggal, karena warna dan gambar bukan takaran.
   - Total 40 kata, turunkan ke sekitar 32. Penutup "Coba buka satu material di proyek Unity kamu, lalu lihat shader apa yang dipakai." (14 kata) bisa dipendekkan.
   - Fakta tetap: shader ngitung warna/cahaya (C3), material selalu pakai shader dan nyimpan warna/texture (C4). Caption 2 ikut disesuaikan.
3. G4 penutup: "Panelnya kesempitan? Ctrl+Space bikin satu area editor penuh satu jendela."
   - Judul janji "susah fokus ke satu objek?". Local view udah bayar janji itu. Ctrl+Space ngatur ukuran panel, bukan fokus ke objek, jadi penutupnya pindah topik (ATURAN no. 5 dan 8). Pilih satu: (a) Ctrl+Space keluar dari slide, penutup jadi pertanyaan/langkah soal local view, dan Ctrl+Space boleh tetap di caption atau dipakai di hari lain; atau (b) judul diganti supaya menjanjikan dua hal (scene penuh dan panel sempit), tetap maks 8 kata dan bukan instruksi polos. Kalau pilih (a), label sumber jadi "Sumber: Blender Manual, Local View".

Setelah revisi: jalankan ulang cek-bahasa dan catat SHA256 baru.

## Saran (tidak wajib)
- Label G2 "Sumber: Wikipedia Shader, Unity Manual" formatnya beda dari label lain ("Sumber: <situs>, <halaman>"). Boleh "Sumber: Wikipedia Shader dan Unity Manual". Kalau diubah, field `sumber` harus sama persis.
- G3 dibuka "Gak selalu." sama persis dengan mitos 2/12 ("Gak selalu. Di Unreal dan Unity ada visual scripting..."). Kalau mitos tiap minggu dibuka dengan kata yang sama, lama-lama kerasa kayak template. Boleh divariasikan.
