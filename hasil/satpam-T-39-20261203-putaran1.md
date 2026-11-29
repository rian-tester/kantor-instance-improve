# Cek Satpam T-39 (late30_studio reels Godot AI), putaran 1, 28/11/2026

Verdict: **BELUM LOLOS**. Empat perbaikan wajib (1-4), tiga saran (5-7). Penulis revisi, bukan ditambal Satpam. Setelah revisi cek ulang bahasa dan hitung kata.

Dibaca ulang 28/11: README hi-godot/godot-ai, halaman hi-godot/cyberpunk-hud-demo, halaman save-system-godot-claude (WebFetch).

## (1) Fakta vs README
Cocok: tagline "Production-grade MCP server and AI tools for the Godot engine"; 46 tools, 120+ operasi; Godot 4.7+; uv untuk server Python; AssetLib atau release ke addons/godot_ai/; Project, Project Settings, Plugins, centang Godot AI; Configure di samping klien atau Configure all; MIT; GDScript penuh, C# hanya teks; tiga prompt "Try it" persis ("Show me the current scene hierarchy.", "Create a Camera3D named MainCamera under /Main.", "Run the scene test suite."); keterangan GIF huddemo dan blockarena persis. "Seratus dua puluh lebih" = 120+ jujur. Tiga langkah pasang di layar = tiga langkah README. GIF tidak dikaitkan dengan prompt Camera3D: ya (adegan 5 "Hasil tidak ditulis").

Temuan:
- **Hook (adegan 1, VO + layar + caption 1)**: "Menurut README, HUD ini dibuat tanpa menulis kode." README: "without hand-written code or image generation". Kode tetap ditulis, oleh AI; "tanpa menulis kode" bisa terbaca "tanpa kode sama sekali" dan menghilangkan kata "hand-written". Repo demo sendiri menyebut dibuat lewat Claude Code + plugin godot-ai. Menyesatkan, harus diperbaiki (lihat 1).
- **"Tidak ada satu perintah instal" / "Lewat klik di Godot, bukan satu perintah instal"** (layar 4, caption): tidak ada di README yang terbaca; tagline README malah "A Snap to install". Klaim negatif tanpa sumber (lihat 2).
- **"Biaya agen AI ikut layananmu"** (layar 7): turunan, tidak ada di README. Bukan angka, tapi tetap klaim tanpa sumber (lihat 3).
- **Kredit "github.com/dsarno"** (layar 6, tabel aset, kredit): halaman repo menampilkan pemilik hi-godot, hanya URL clone di README memakai dsarno. Kepemilikan tidak konsisten, jangan ditegaskan (lihat 4).
- Bintang: About 3,7k, tapi README memuat teks "3,200+ GitHub stars". Naskah memakai 3,7k per 28 Nov dari halaman repo dan menyebut tanggal: boleh, tetapi catat selisih ini di Fakta yang dipakai.
- "Add-on gratis menurut README": dasar "Totally free and fun." plus MIT; layak, sebut "Godot AI gratis" (itu subjek tagline), bukan sekadar add-on.
- Penjelasan "HUD = info di layar game: nyawa, peta mini, tombol skill": layak. "scene = satu bagian atau level game": agak sempit, scene Godot juga bisa karakter atau UI (lihat 6).

## (2) Klaim terlarang
Tidak ada "terbaik/nomor satu", tidak ada janji sekali jadi, tidak ada harga karangan. Atribusi "menurut README" cukup di adegan 1, 3, 6, 7. Batas lain di (1).

## (3) Standar reels
- Hook 8 kata (Menurut, README, HUD, ini, dibuat, tanpa, menulis, kode): batas pas, judul di frame pertama: ya. Hook konkret: ya, GIF HUD bergerak dari detik 0.
- Payoff gerak nyata: 2 GIF asli (HUD 0-3,3 dtk, blockarena penuh), ±10 dtk dari ±43 dtk. Jujur dinilai: bukti nyata hanya adegan 1 dan 6, sisanya animasi. Memenuhi syarat "minimal satu adegan", tapi tipis. Lolos.
- Dikerjakan di layar: tool/chip (3), langkah tercentang (4), prompt diketik per karakter (5). Ya.
- Tabel Kebutuhan aset lengkap, risiko lisensi tercatat (dua repo demo tanpa LICENSE, dikonfirmasi lagi 28/11; dasar MIT godot-ai + keputusan owner). Berkas masuk/media/huddemo.gif, blockarena.gif dan dua lembar kontak ada. Ya.
- Kredit tampil di adegan 1, 6, 8. Penutup persis "Follow atau repost postingan ini biar yang lain tau juga!". Ya.
- Cover menjanjikan hasil (HUD tanpa kode) dan dilunasi adegan 6 (game + save) tanpa mengulang; fakta terkuat (120+ operasi, game dari beberapa prompt) sudah dijanjikan lewat konteks. Ya.

## (4) Bahasa
- `python3 alat/cek-bahasa.py hasil/naskah-T-39-20261203-vo.txt`: 0 temuan. `wc -w` = 101 (cocok .md). Target 41-44 dtk, batas 46 dtk: 101 kata padat tapi dalam kisaran T-37 (104 kata). Ukur dari audio jadi.
- Tes baca keras: terdengar seperti orang bicara; register konsisten (kamu, agenmu, tidak campur gaul). Dua kalimat berat: adegan 3 "dari membuat scene sampai mengatur animasi" (scene dijelaskan hanya di layar, VO tidak) dan adegan 7 "uv untuk menjalankan server Python-nya" (terdengar teknis, tapi dijelaskan di layar). Dapat diterima.
- Urutan: "Syaratnya" baru di adegan 7, setelah cara pasang dan prompt (4-5). Penonton bisa mulai memasang sebelum tahu butuh uv. Saran 5.
- Anti-slop-indo: tidak ada pola terlarang yang terbaca.

## (5) Konsistensi
JSON naskah = vo.txt (kalimat identik); caption 1-8 = naskah; layar 8 = caption 8 = adegan 8. Konsisten. Perhatikan JSON layar 4/7/6 ikut direvisi bila perbaikan 2-4 diterapkan (JSON, .md, vo.txt harus sama).

## Perbaikan bernomor
1. (Wajib, adegan 1) VO, layar, caption: "Menurut README, HUD ini dibuat tanpa menulis kode." -> "Menurut README, HUD ini tanpa kode tulisan tangan." (8 kata). Judul layar: "MENURUT README, HUD INI TANPA KODE TULISAN TANGAN." Caption: "tanpa kode tulisan tangan" sudah benar, samakan. Juga ubah "Janji hook" di .md. Kata "tanpa image generation" tetap di sub-layar.
2. (Wajib, layar 4 dan caption) "Lewat klik di Godot, bukan satu perintah instal" -> "Pasangnya lewat Godot: AssetLib, Plugins, Configure". Caption: hapus "dan tidak ada satu perintah instal, jadi pasangnya lewat klik di Godot lalu tekan Configure" -> "lalu pasang lewat Godot dan tekan Configure". Hapus "Tidak ada perintah CLI install tunggal" dari Fakta yang dipakai.
3. (Wajib, layar 7) "Add-on gratis menurut README. Biaya agen AI ikut layananmu" -> "Godot AI gratis menurut README (MIT). Agen AI: cek ketentuan layanannya sendiri".
4. (Wajib, layar 6, kredit, tabel aset, JSON) "Kredit: save-system-godot-claude (github.com/dsarno)" -> "Demo: save-system-godot-claude, lewat README hi-godot/godot-ai (MIT)". Di tabel aset hapus klaim pemilik dsarno, tulis "halaman repo menampilkan pemilik hi-godot; README memakai URL dsarno".
5. (Saran) Pindahkan syarat sebelum langkah pasang, atau tambahkan di adegan 4 "Siapkan uv dulu". Bila VO dipindah, hitung ulang kata (target tetap ≤ 104) dan jalankan ulang cek-bahasa.
6. (Saran, layar 3) "scene = satu bagian atau level game di Godot" -> "scene = satu paket isi game di Godot, mis. satu level atau karakter".
7. (Saran, .md Fakta) tambahkan baris: "README memuat teks '3,200+ stars', halaman About 3,7k per 28/11; dipakai 3,7k."

## Hash revisi 0 (belum beku, hanya rujukan)
- hasil/naskah-T-39-20261203.md: a164b390f782590a1e8de7fcf96b57c9bd85d86034dc914d065984f20f70a607
- hasil/naskah-T-39-20261203.json: 2cb63a92c3ed26883d7033bd5ad752aacd787755c180509384838e25a16d4fa8
- hasil/naskah-T-39-20261203-vo.txt: b65f669a44febfcfc1dbc0381327ea327887038b0be7d325b0c173bc2722aa53
