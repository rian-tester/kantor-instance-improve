# Cek Satpam T-44 (late30_studio reels), putaran 2, 29/11/2026

Verdict: **BELUM LOLOS**. Enam dari tujuh butir putaran 1 beres. Yang menahan: hook 9 kata (batas 8), plus dua sisa kecil di .md (baris tabel aset 2 dan 7, baris Kredit). Tidak ada klaim tanpa sumber. Tidak ada hash dibekukan.

Hash json saat ini, bukan beku (akan berubah kalau hook diganti): c76186f27674192ee970da211e8c3e90ce76f3fa43c54596d9c106376ef4cd3f (hasil/naskah-T-44-20261207.json)

## Cek butir putaran 1
1. Hook (B): **GAGAL di hitungan kata**. Isi sudah benar dan terbayar (README About: "Opinionated Claude Plugin to make 2D (Phaser) & 3D (ThreeJS) Games", dibuka ulang 29/11 lewat WebFetch). Tapi "Plugin Claude ini bisa bikin game 2D dan 3D." = 9 kata (Plugin, Claude, ini, bisa, bikin, game, 2D, dan, 3D). Putaran 1 salah hitung (menulis 8). Cek 4 maks 8 kata. Perbaikan konkret (pilih satu, jaga janji 2D dan 3D):
   - "Claude bisa bikin game 2D dan 3D lewat plugin." (8 kata, tapi "lewat plugin" di akhir melemahkan frame pertama), atau
   - "Plugin Claude ini bikin game 2D dan 3D." (8 kata; "bisa" dibuang, tetap tidak klaim proses karena adegan 6 menjaga kejujuran), atau
   - "Plugin Claude buat bikin game 2D dan 3D." (8 kata, paling dekat dengan wording lama).
   Ubah serentak di .md (baris adegan 1, layar, Janji hook), .json (naskah, caption 1, layar 1), vo.txt.
2. Adegan 6 (A1): **OK**. "Kalau kamu jalankan make-game sendiri, hasilmu bisa beda." Tidak lagi mengklaim perintah yang sama. Layar: "bukan hasil kami memakai make-game". Ya.
3. Adegan 7 (A2): **OK**. VO "dan Node. Versinya ada di layar." Layar json: "Node (program penjalan kode JavaScript) 20.19+ atau 22.12+ (catatan praktis tim: Vite butuh versi itu)". Angka cocok dengan vite.dev yang dibuka putaran 1 ("20.19+, 22.12+"). Catatan: Fakta .md bagian "Dari owner" belum mencatat URL vite.dev + tanggal akses 29/11; tambahkan satu baris (non-blok, tapi tulis).
4. Istilah di layar (E): **OK**. repo = "folder kode di GitHub" (adegan 2), README = "petunjuk pakai di halaman repo" (adegan 3), Node dan /retrodiffusion ("pembuat gambar") (adegan 7), plugin, agen coding, terminal. Ya.
5. Kalimat adegan 2: **OK**. "Namanya game-creator, tambahan buat agen coding, yaitu AI yang menulis kode." Tidak ambigu lagi.
6. Adegan 3 (G2 dan A3): **OK**. VO: "...pasang satu baris dari README, lalu jalankan make-game buat bikin game." Fungsi make-game jelas; README mendukung ("Multi-session game-dev workflow: idea -> scaffold -> development phases"). Layar memisahkan "1. Di terminal: npx skills add ..." dan "2. Di dalam Claude Code: /game-creator:make-game". Catatan: flag `-a claude-code` hanya terbaca dari riset 29/11, tidak muncul di kutipan WebFetch saya hari ini (kutipan install tanpa flag); tidak diblok, tapi Penulis harus cek baris itu di README sebelum render. Sedikit ketidakcocokan VO "Di terminal... jalankan make-game" dengan layar "di dalam Claude Code" ditutup layar; boleh.
7. Kredit (H): **SEBAGIAN**. json: kredit ada di layar 1, 2, 4, 5, 6, 7, 8 (adegan 3 tanpa rekaman, boleh). Tapi:
   - .md bagian "## Kredit" masih "Tampil di adegan 1, 4, 5, 6, 8." Perbaikan: "Tampil di adegan 1, 2, 4, 5, 6, 7, 8."
   - Tabel aset baris 2 dan 7 lisensi masih "Milik sendiri (teks dari README)" / "Milik sendiri", padahal memakai latar castle. Perbaikan: "Latar sama dengan adegan 1 (rekaman tim, kredit tampil); kartu milik sendiri".
   - Fakta: "8 game contoh" sudah dihapus dan diganti catatan "jumlah folder lebih dari 8". OK.

## Daftar cek
1. Pola anti-slop: `python3 alat/cek-bahasa.py hasil/naskah-T-44-20261207-vo.txt` = 0 temuan. Tidak ada pola. (Perintah --json --naskah belum dijalankan karena json punya field "vo" kosong dan satpam mengikuti perintah kantor; Penulis jalankan ulang setelah hook diganti.) Ya.
2. Klaim ke sumber: README (About, install, make-game, Chrome, Retro Diffusion "(paid)", MIT) dibuka lagi 29/11 dan cocok. Folder examples/ terbukti putaran 1. Node = catatan praktis berlabel. Ya, kecuali flag install di atas.
3. Gaya brief: "kamu", "buat", "bikin", tanpa gw/lu/Anda, tidak ada campuran. Ya.
4. Hook maks 8 kata: **Tidak** (9 kata).
5. Ajakan penutup: dikunci standar. Ya.

## Tes baca keras
Dibaca penuh seperti ke teman. Mengalir. Satu catatan: "Di terminal, tempat mengetik perintah, pasang satu baris dari README, lalu jalankan make-game buat bikin game" cukup panjang (18 kata) tapi terdengar wajar; "buat bikin game" memang agak berat setelah "make-game", boleh dipertahankan. "make-game", "README", "game-creator", "Retrodiffusion" tetap risiko pelafalan TTS: dengarkan audio jadi, kalau salah ubah ejaan lisan di vo.txt saja.

## Konsistensi
json "naskah" identik dengan vo.txt. Caption 1-8 sama dengan kalimat adegan. Setelah hook diganti, ubah di ketiga file serentak.

## Perbaikan sebelum putaran 3
1. Hook jadi maks 8 kata (opsi di atas) di .md, .json, vo.txt.
2. .md Kredit: adegan 1, 2, 4, 5, 6, 7, 8.
3. Tabel aset baris 2 dan 7: lisensi latar rekaman.
4. Fakta: tambah baris sumber Node (vite.dev, dibuka 29/11/2026).
5. Verifikasi flag `-a claude-code` di README sebelum render.
6. Jalankan ulang cek-bahasa; ukur durasi dari audio jadi (batas keras 46 dtk).

Putaran 3 cukup cek lima butir ini dan hash dibekukan bila lolos.
