# Cek Satpam T-44 (late30_studio reels game-creator), putaran 1, 29/11/2026

Verdict: **BELUM LOLOS**. Kurang dari setengah kalimat kena, jadi dikembalikan ke Penulis untuk ditambal (satpam tidak menulis ulang naskah). Tidak ada fakta karangan, dan kejujuran "bukan buatan kami" sudah ada. Yang menahan: satu kalimat yang diam-diam melanggar batas klaim sendiri, hook yang lemah, istilah yang belum dijelaskan, dan satu klaim versi Node yang belum bersumber di VO.

## Bukti sumber (dibuka 29/11/2026 lewat WebFetch)
- https://github.com/PlayableIntelligence/game-creator: "npx skills add playableintelligence/game-creator"; "/game-creator:make-game" di Quick Start; About "Opinionated Claude Plugin to make 2D (Phaser) & 3D (ThreeJS) Games"; "system Google Chrome ... for testing"; Retro Diffusion "(paid)"; lisensi "MIT (games using @strudel/web ... AGPL-3.0-compatible)". README tidak menyebut versi Node. Cocok dengan kutipan riset.
- https://github.com/PlayableIntelligence/game-creator/tree/main/examples: folder `castle-siege`, `asteroid-dodger`, `vampire-survivors` ADA. Jadi "game contoh bawaan repo" untuk ketiga rekaman terbukti. Catatan: halaman menampilkan ±22 folder, bukan 8. "8 game contoh" (di bagian Fakta .md, dari README/riset) tidak dipakai di VO, tapi hapus dari Fakta atau tulis "README menulis 8, folder menampilkan lebih banyak". Jangan dipakai sebagai angka.
- https://vite.dev/guide/: "Vite requires Node.js version 20.19+, 22.12+." Angka Node benar. Yang belum terbukti: bahwa game contoh repo memang jalan di Vite (hanya dari owner). Sumber ini perlu dicatat di Fakta (URL + tanggal 29/11).

## Daftar cek
1. Pola anti-slop: tidak ada pembuka pasaran, ajakan template, klise teknologi, terjemahan harfiah, tanda seru berulang. Ya, bersih. Penutup "Follow atau repost ... biar yang lain tau juga!" dikunci standar, boleh. `python3 alat/cek-bahasa.py hasil/naskah-T-44-20261207-vo.txt` = 0 temuan (dijalankan ulang). Tes baca keras punya temuan, lihat G di bawah.
2. Klaim ke sumber: lihat bagian A.
3. Gaya brief: "kamu", "buat", tanpa "gw/lu", tanpa "Anda". Konsisten. Ya.
4. Hook: lihat bagian B. Belum kuat.
5. Ajakan penutup: dikunci standar, spesifik secukupnya. Ya.

## A. Klaim dan kejujuran
A1. **Adegan 6, "Versi kamu mulai dari perintah yang sama, hasilnya bisa beda."** Gagal. "Perintah yang sama" berarti tiga game tadi lahir dari `make-game`, padahal batas klaim naskah sendiri: tidak ada klaim proses; README hanya menyebut folder examples/, bukan cara pembuatannya (belum terbaca). Ini menyelundupkan klaim yang baru saja dibantah di kalimat sebelumnya.
   - Sebelum: "Versi kamu mulai dari perintah yang sama, hasilnya bisa beda."
   - Sesudah: "Kalau kamu jalankan make-game sendiri, hasilmu bisa beda dari contoh ini." (12 kata, tanpa klaim proses).
A2. **Adegan 7 VO, "Node dua puluh titik sembilan belas ke atas."** Gagal sebagian. (a) Angkanya benar menurut vite.dev, tapi syarat yang dibaca di VO bersebelahan dengan syarat README sehingga terdengar sama-sama dari README; keterangan "catatan praktis" hanya ada di layar dan caption. (b) "Ke atas" tidak akurat: syarat Vite 20.19+ atau 22.12+, Node 21 tidak termasuk, dan 22.12 tidak terucap. (c) Terdengar rumit di telinga ("dua puluh titik sembilan belas"), dan "Node" tidak dijelaskan.
   - Sebelum: "Syaratnya: Claude Code, Chrome buat tes otomatis, Node dua puluh titik sembilan belas ke atas. Retrodiffusion berbayar, tapi opsional."
   - Sesudah: "Syaratnya: Claude Code, Chrome buat tes otomatis, dan Node. Versinya ada di layar. Retrodiffusion berbayar, tapi opsional." Layar: "Node = program penjalan JavaScript. Versi 20.19+ atau 22.12+ (catatan praktis tim, syarat Vite: vite.dev)". Hemat ±2 dtk dan jawaban "cukup jelas" jadi ya karena angka dibaca, bukan didengar.
A3. **Adegan 3 layar:** dua perintah berurutan di satu terminal. `npx skills add ...` jalan di terminal biasa, `/game-creator:make-game` adalah perintah slash di dalam Claude Code. Terminal yang mengetik keduanya berurutan menyiratkan keduanya diketik di shell. Perbaiki di layar: baris pertama di terminal, lalu `claude` dibuka, baru baris kedua (atau label "di dalam Claude Code"). Kalau urutan README berbeda, ikuti README, bukan tebakan. Label "Ilustrasi, perintah dari README, bukan rekaman" sudah jujur, pertahankan.
A4. Klaim lain: Chrome buat tes otomatis, Phaser 3/Three.js "(menurut README)", retrodiffusion berbayar, MIT "menurut README": semuanya cocok dengan README. "Castle Siege", "asteroid", "kerumunan musuh" = nama folder dan isi rekaman, cocok. Tidak ada bintang, "40+ agen", biaya deploy. Bersih.
A5. Fakta .md "Folder examples/ berisi 8 game contoh": lihat catatan di Bukti sumber, perbaiki.

## B. Hook dan janji (adegan 1)
Kutipan janji cover: "Game 3D ini contoh dari satu plugin Claude." (8 kata). Verdict: **lemah, perbaiki**.
- Frame pertama bergerak (benteng, proyektil, MEGA KILL), jadi tidak ada hambatan visual. Itu bagus.
- Kata kerjanya "contoh dari": pasif, tidak menjanjikan hasil atau apa yang didapat kalau menonton terus. Benchmark T-19 menjanjikan hasil konkret ("video gameplay jadi game yang bisa dimainkan"). Orang asing bertanya "ya terus?".
- "Satu ide jadi game" memang tidak boleh dipakai karena itu klaim proses yang tidak dibuktikan rekaman. Jalan tengah jujur yang masih konkret: sebut apa yang bisa dibuat plugin (2D dan 3D), karena itu ada di README About.
- Sebelum: "Game 3D ini contoh dari satu plugin Claude."
- Sesudah (disarankan): "Satu plugin Claude, buat bikin game 2D dan 3D." (9 kata) atau "Plugin Claude ini bisa bikin game 2D dan 3D." (8 kata, kalimat utuh, lebih sesuai aturan hook satu kalimat). Layar tetap frame castle bergerak. Adegan 6 yang menyatakan "bukan buatan kami" tetap menjaga kejujuran.
- Pasangan cover dan penutup: cover berjanji "plugin untuk game 2D dan 3D", dibayar adegan 4-5 (bukti game 2D dan 3D bergerak) dan adegan 3 (cara pasang). Penutup (adegan 7-8) memberi hal baru yang dijanjikan: syarat. Ya. Catatan: jawaban "bisa bikin" tidak dibuktikan dengan rekaman proses, hanya dengan contoh repo. Kejujuran ini harus tetap dijaga dengan adegan 6, jadi adegan 6 jangan dipotong kalau durasi mepet.

## C. Payoff bergerak dan "dikerjakan" di layar
- Payoff nyata: adegan 1, 4, 5 = ±20 dtk rekaman asli (vampire 11-24 dtk, asteroid, castle). Lolos standar poin 2, ilustrasi bukan satu-satunya bukti. Ya.
- Dikerjakan di layar: perintah diketik (3), kartu syarat tercentang (7), node "punyamu" tersambung (6). Ya. Catatan: adegan 3 tidak menampilkan hasil eksekusi, jadi tidak ada "hasil dari perintah itu" di layar. Itu justru jujur, jangan ditambah mock-up hasil.
- Jangan menambah perintah ke-3 atau output palsu di terminal.

## D. Durasi
- Hitung kata VO: 8+11+13+10+10+18+19+10 = 99. Cocok. Dengan perbaikan A1-A2 total ±99 (A1 +2, A2 -3). Perbaikan hook +0-1.
- Json `voDurasi: 43` dan waktu caption masih perkiraan. Kepadatan ±2,3 kata/dtk, sama kelas T-37/T-39. Ukur dari audio jadi; batas keras 46 dtk. Kalau lewat, potong dulu "Retrodiffusion berbayar, tapi opsional" jadi catatan layar (sesuai Catatan Sutradara), bukan memangkas adegan 6.

## E. Istilah dijelaskan sekali
- Sudah dijelaskan: plugin, agen coding (di VO), terminal (di VO), skill (layar).
- Belum: **repo** ("bawaan repo", adegan 6) dan **README** (adegan 3) tidak dijelaskan di VO maupun layar; target campuran gamer dan pemula. Tambah di layar adegan 2: "repo = tempat kode proyek di GitHub" dan adegan 3: "README = halaman petunjuk repo" (cukup di layar, VO tidak ditambah). **Node** (lihat A2) dan **Retrodiffusion** ("alat gambar pixel art", dari README: "pixel art sprites") belum dijelaskan; tambahkan satu frasa di layar.
- Kalimat adegan 2 ambigu: "plugin tambahan buat agen coding, AI yang menulis kode." Anak kalimat "AI yang menulis kode" bisa terbaca menerangkan plugin.
  - Sebelum: "Namanya game-creator, plugin tambahan buat agen coding, AI yang menulis kode."
  - Sesudah: "Namanya game-creator, plugin tambahan buat agen coding, yaitu AI yang menulis kode." (+1 kata)

## F. "Dua D" dan "tiga D" untuk TTS
Cukup, tulisan VO "dua D"/"tiga D" aman dan layar boleh "2D"/"3D". Risiko TTS: "make-game", "README", "Retrodiffusion", "game-creator" bisa terbaca aneh oleh Gemini TTS. Dengar audio jadi sebelum render. Kalau salah, tulis ejaan lisan di vo.txt (mis. "mek gem"), jangan ubah layar. Kalau diubah, naskah beku ulang dan cek-bahasa ulang.

## G. Tes baca keras (kalimat yang bikin bertanya "maksudnya?")
1. "plugin tambahan buat agen coding, AI yang menulis kode." (lihat E; perbaikan ada).
2. "pasang satu baris dari README" : "satu baris" apa? Sebelum: "pasang satu baris dari README, lalu jalankan make-game". Sesudah: "pasang dengan satu baris perintah dari README, lalu jalankan make-game buat bikin game." (+4 kata). Ini juga menutup celah: make-game tidak pernah dikatakan fungsinya, dan sekarang payoff di adegan 4-5 nyambung ke "bikin game".
3. "Node dua puluh titik sembilan belas ke atas": lihat A2.
Selain itu terdengar seperti orang bicara; register konsisten ("kamu", "buat", tanpa campuran).

## H. Kredit
- Kredit tampil adegan 1, 4, 5, 6, 8. Adegan 2 dan 7 memakai latar castle diburamkan tetapi kredit tidak ada. Sebelum: "Tampil di adegan 1, 4, 5, 6, 8." Sesudah: tampil di semua adegan yang memakai rekaman (1, 2, 4, 5, 6, 7, 8), atau ganti latar 2 dan 7 jadi bukan rekaman. Adegan 3 tanpa rekaman, boleh tanpa kredit.
- Lisensi: "README menulis MIT" dipakai dengan benar; LICENSE belum terbaca; tercatat. Aman.

## I. Tabel Kebutuhan aset
8 adegan, 7 kolom lengkap, cadangan ada, status jujur (ada/belum dibuat). Ya. Koreksi kecil: baris 2, 6, 7 menulis lisensi "milik sendiri" padahal 2 dan 7 memakai latar rekaman (aset sama dengan baris 1): ubah jadi "Sama dengan adegan 1; kredit tampil". Baris 4: sebutkan bahwa label folder video-study tertukar (sudah di Catatan Sutradara, cukup).

## J. Caption
Tidak ada klaim baru; mencantumkan nama repo, "bukan game buatan kami", "lisensi menurut README: MIT", Node "(catatan praktis kami)". Ya. Perbaikan: tambah sumber angka Node dan hapus kalimat "Plugin Claude ini dipasang dengan satu baris dari README lalu /game-creator:make-game" bila A3 mengubah urutan. Sebelum caption: "Tiga game ini contoh bawaan folder examples repo..." Sesudah: tetap, sebab folder terbukti ada. Boleh tambah: "Node: syarat Vite (vite.dev)". Hashtag lima, wajar.

## K. Konsistensi file
JSON `naskah` identik dengan vo.txt; caption 1-8 sama dengan kalimat adegan 1-8; layar 8 = adegan 8. Ya. Perbaikan A-H harus diulang di .md, .json (naskah, caption, layar), dan vo.txt serentak.

## Ringkasan perbaikan wajib sebelum putaran 2
1. A1 adegan 6 (klaim "perintah yang sama").
2. A2 adegan 7 (Node dan "ke atas"), plus catat sumber vite.dev di Fakta.
3. B hook: ganti ke kalimat yang menjanjikan 2D dan 3D.
4. E dan G: jelaskan repo, README, Node, Retrodiffusion di layar; rapikan kalimat adegan 2 dan 3.
5. A3 urutan perintah adegan 3.
6. H kredit adegan 2 dan 7; tabel aset baris 2, 6, 7; koreksi "8 game contoh" di Fakta.
7. Ukur durasi dari audio jadi, dengar pelafalan TTS.

Jalankan ulang `python3 alat/cek-bahasa.py hasil/naskah-T-44-20261207-vo.txt` setelah revisi. Hash naskah belum dibekukan (menunggu putaran 2).
