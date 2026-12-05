# Satpam naskah T-60 v3 (late30_studio, reels SummerEngine/summer, tayang Min 13/12/2026), putaran 3 (terakhir)

Tanggal cek: 04/12/2026. Pemeriksa: Satpam. Yang dinilai cuma naskah. Desain dan video belum dinilai.

## Verdict: LOLOS DENGAN CATATAN

Hook, payoff, galeri, biaya, syarat, perintah, label dan kredit jujur terhadap klip dan sumber. Gak ada klaim tanpa sumber. Tapi ada **3 syarat sebelum render (S1-S3)** dan **1 perbaikan kata di layar (R1)**. Semuanya cuma instruksi Sutradara atau ganti satu kata, VO gak berubah. Naskah gak perlu putaran Satpam ke-4 kalau syarat di bawah dipenuhi persis. Sari cukup cek diff-nya, jalankan ulang cek-bahasa, lalu catat SHA256 baru di task.

## Berkas yang dinilai (SHA256)
- hasil/naskah-T-60-20261213-v3.md: d16f5890c5de8ed531a8f73791180493a095b76319574590a7c404f399a16152
- hasil/naskah-T-60-20261213-v3.json: 50f6f7d317406d689ebaf22fc373776b7114c5f5ec048124707344ad08413ff2
- hasil/naskah-T-60-20261213-v3-final.json: cdd8321e9061c5c63addc0971b404feae248658a4c0f318efa52b905c5ce8237
- hasil/naskah-T-60-20261213-v3-vo.txt: 6c4564f803ffa610b1f7cc3aedfe997d79ea70d3306b9a9dd982584e67166e61

## Hasil alat (dijalankan ulang Satpam)
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-60-20261213-v3-final.json`: `[]`
- `python3 alat/cek-bahasa.py hasil/naskah-T-60-20261213-v3-vo.txt`: "0 temuan. Nol temuan tetap perlu tes baca keras."
- `wc -w hasil/naskah-T-60-20261213-v3-vo.txt`: 105. Perkiraan ±42-44 dtk, masih di bawah batas 46. Wajib diukur lagi dari audio jadi.
- `python3 alat/cek-naskah.py` baru bisa jalan setelah render, karena butuh index.html.

## Sinkron empat berkas: ya
- Isi `-v3-vo.txt` sama dengan `naskah` di `-v3.json`, dan sama dengan gabungan `caption[].kalimat`. Persis.
- `slide[n].teks[0]` = VO adegan n, lalu `teks[1..]` = `layar[n]`. Dicek di 9 adegan, sama persis dan urutannya sama.
- Tabel adegan di `.md` = `layar`. Caption Versi A di `.md` = `caption` di `-v3-final.json`.

## Cek klip terhadap frame (Satpam membaca f_*.jpg per detik, bukan cuma lembar kontak)
Catatan: `sheet.jpg` cuma berisi 24 gambar kecil hasil sampel, jadi bukan 1 frame per detik. Bukti per detik ada di `f_NNN.jpg` (t = n-1, sesuai `study.json`).

| Adegan / klip | Frame dicek | Cocok? | Bukti |
|---|---|---|---|
| 1, rec3 42,0-46,2 | f_042, f_043, f_046, f_047 | ya | f_043 (t=42): panel "Summer Agent", baris YOU berisi "Create". f_046 (t=45): kalimat lengkap "Create a magical forest clearing with floating crystals.", game berkilat. f_047 (t=46): dinding kristal biru sudah muncul. Header situs SUMMER ENGINE dan label "IN-ENGINE RECORDING" terlihat. f_042 (t=41) masih menampilkan prompt sebelumnya ("Make the crystals glow when I cast a spell." + Done.), jadi potongan harus mulai tepat di 42,0 |
| 4, rec3 46,6-50,6 | f_048, f_051, f_052 | ya | f_048 (t=47): semburan kristal + "Generating forest_biome.tscn..." / "Importing 'CrystalShader' from Asset Library...". f_051 (t=50): barisan kristal di sekitar karakter, log "Done." |
| 5, rec3 4,0-5,2 | f_005 | ya, dengan S2 | Judul "Play games made with Summer" / "Press play and try one right here." **Di atasnya ada baris logo "Trusted by people from" (Activision, Tencent, Google, ByteDance, NYU, Berkeley, dst.)**, lihat S2 |
| 5, rec2 0,0-2,6 | f_001, f_002, f_003 | ya, dengan S1 | Judul "Founderstar", label "Plays in browser", "Built with Summer Engine" di dalam game. f_003 (t=2): game jalan (kartu Maya Zhang). **Panel kanan "MADE BY Garry Tan"** terlihat di semua frame, lihat S1 |
| 5, rec1 12,0-14,4 | f_013, f_015 | ya | f_013: "Watch your step / Outer ring falls in 1s", lingkaran merah, HUD "6 / 8 alive". f_015: platform mengecil di atas lava. Gak ada alamat situs di frame |

Hook dan payoff gak mengklaim itu prompt tim late30 atau prompt docs: **ya**. VO hook diatribusikan ke "demo situs" dengan kalimat pasif "diketik". Ada label "Ini video demo dari situs, bukan rekaman tim late30" dan "Hasilmu bisa beda dari demo ini". Kredit muncul di adegan 1, 4 dan 5. Log teknis panel gak dikutip, dan kecepatan demo gak diklaim.
Galeri gak menyiratkan game dibikin dengan satu prompt: **ya**. Ada layar "Game ini bukan buatan tim late30, dan bukan bukti hasil satu prompt" dan judul "MENURUT SITUSNYA".

## Verifikasi sumber (dibuka ulang Satpam lewat WebFetch, 04/12/2026)
| Klaim (adegan) | Sumber | Cocok? | Kutipan |
|---|---|---|---|
| Situs majang game yang dibikin pakai Summer (5) | https://www.summerengine.com | ya | "Play games made with Summer" / "Press play and try one right here." Galeri: Finding Flowers, Warlock, Founderstar, The Space Above, Sunrunner |
| Founderstar, "Plays in browser" (5) | https://www.summerengine.com/games/founderstar | ya | Label "Plays in browser", "Made with Summer Engine", Made by: Garry Tan, "Free to play". "A comedy startup game." terbaca di frame rec2 f_001 |
| Game arena lava dipajang di situs (5) | https://www.summerengine.com/games/warlock | ya (baru terverifikasi) | "Eight wizards. One small island. One spell from the edge." / "A multiplayer spell arena surrounded by lava." / "Plays in browser". Cocok dengan rec1: karakter penyihir, HUD "/8 alive", lava. Judul tetap gak disebut, dan itu boleh |
| "sebagian bisa dimainkan di browser" (VO 5) | rec3 f_011 + halaman game | ya | Kartu galeri: Warlock "Best on desktop", Sunrunner "Play in your browser". Halaman Founderstar dan Warlock: "Plays in browser". Kata "sebagian" masih aman |
| Demo kristal di situs (1, 4) | frame rec3 | ya, dari frame | Demonya animasi, jadi WebFetch gak bisa membaca isinya. Bukti = frame rekaman owner yang memperlihatkan header summerengine.com |
| Pro $20/bulan, top-up mulai $5, Claude dibayar ke Anthropic, aset butuh paket berbayar/top-up, MIT (8, caption) | https://www.summerengine.com/claude-code-game-development.md | ya | "Pro is $20 a month and includes $20 of usage, and top-ups start at $5." / "You pay Anthropic for Claude as usual." / "Generating assets needs a paid plan or a top-up." / "The Summer CLI, MCP server, skills and plugin manifests are MIT open source." |
| Syarat, ruang disk, Node 22+, perintah README, Godot, kuota Summer Agent, paket gratis terbatas, yang gratis (2, 3, 6, 7, 8) | installation.md, fresh-project.md, README, pricing.md, faq.md | ya | Teksnya sama dengan v2 yang sudah diverifikasi Satpam putaran 2 (lihat `hasil/satpam-T-60-20261213-putaran2.md`). B4 beres: layar 8 berbunyi "Paket Pro $20/bulan, top-up mulai $5" dan caption "Paket Pro Summer $20/bulan (dicek 04/12/2026)" |

Larangan dicek dan **gak ditemukan**: $6, Basic $5, "open source" untuk engine, versi/tahun rilis, bintang/fork, jumlah alat, durasi build, multiplayer, Linux/Mac Intel, claude.ai browser, nama Garry Tan, judul game arena, "rekaman tim late30" untuk klip.

## Temuan

### Berat
Gak ada.

### Sedang (syarat sebelum render, tanpa perubahan teks publik)
**S1. Crop Founderstar belum jadi instruksi yang mengikat.** Keputusan Sari (crop ke kolom kiri) **cukup** untuk aturan "tag akun resmi tokoh". Alasannya, kontennya bukan soal orang itu, namanya gak tampil dan gak disebut. Masalahnya, `.md` masih menulis "pilih crop ke kolom kiri ... atau riset akun resminya dulu" di bagian "Untuk Sari", jadi masih berupa pilihan dan belum masuk Catatan Sutradara. Task T-60 juga belum mencatat keputusan itu. Panel kanan "MADE BY Garry Tan" ada di semua frame rec2 0,0-2,6, mulai x ≈ 875 px dari lebar 1280.
Perbaikan persis:
- Tambah satu baris di Catatan Sutradara `.md`: **"rec2 (Founderstar): crop hanya kolom kiri, batas kanan maks x = 840 px (dari lebar 1280). Panel kanan (deskripsi, MADE BY, GENRE, dst.) gak boleh tampil di frame mana pun, termasuk saat zoom, pan atau transisi. Keputusan Sari 04/12."**
- Hapus bullet pertama "Untuk Sari" (atau ganti jadi "Diputuskan: crop kolom kiri, lihat Catatan Sutradara").
- Catat keputusannya di "Udah" task T-60 dengan tanggal.

**S2. rec3 4,0-5,2 memuat baris logo perusahaan.** f_005 memperlihatkan "Trusted by people from" dengan logo Activision, Tencent, Google, ByteDance, NYU, Berkeley dan lainnya, tepat di atas judul galeri. Crop 9:16 setinggi penuh pasti ikut memuatnya. Kalau tampil di video kita, logo itu bisa terbaca seolah perusahaan tersebut terkait dengan konten late30.
Perbaikan persis: tambah di Catatan Sutradara **"rec3 4,0-5,2: zoom ke judul 'Play games made with Summer' dan subjudulnya saja. Baris logo 'Trusted by people from' dan sisa demo di atasnya gak boleh tampil. Kalau gak bisa, buang potongan ini (prioritasnya memang paling rendah)."**

**S3. Risiko sebab-akibat palsu dari adegan 3 ke adegan 4.** Adegan 3 menampilkan perintah `npx` yang diketik di terminal ilustrasi. Begitu pindah adegan, kristal langsung muncul. Gaya Graph late30 suka transisi "bermakna" (kabel, kamera menyusur), dan kalau dipakai di sini, penonton bisa mengira kristal itu hasil perintah npx. VO "Ini lanjutan demonya" dan judul "LANJUTAN DEMO TADI" sudah menolong, tapi transisinya tetap harus dijaga.
Perbaikan persis: tambah di Catatan Sutradara **"Transisi adegan 3 ke 4 gak boleh menyiratkan sebab-akibat: tanpa kabel, panah atau kamera yang bergerak dari terminal ke klip demo, dan tanpa efek 'hasil keluar' dari terminal. Pakai transisi balik ke klip hook (mis. zoom out dari node lalu masuk lagi ke bingkai demo yang sama seperti adegan 1)."**

### Ringan
**R1 (wajib diganti, cuma satu kata).** Layar adegan 5: "Founderstar, game komedi startup. Halamannya bertulisan Plays in browser". Kata "bertulisan" itu salah bentuk, yang benar "bertuliskan". Ganti jadi **"Founderstar, game komedi startup. Halamannya bertuliskan Plays in browser"**. Ubah persis di `-v3.json` (`layar[4][1]`), `-v3-final.json` (`slide[4].teks[2]`) dan tabel adegan 5 di `.md`. Jalankan ulang `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-60-20261213-v3-final.json` dan catat SHA256 baru di task. Kalau yang berubah cuma kata ini, gak perlu balik ke Satpam.
**R2 (cuma di `.md`, bukan teks publik).** Bukti adegan 5 perlu diperbarui:
- Tabel klip baris rec1, catatan "[verifikasi judul: kemungkinan "Warlock" di galeri, belum dicek]", diganti jadi "Cocok dengan Warlock (https://www.summerengine.com/games/warlock: 'A multiplayer spell arena surrounded by lava.', dicek Satpam 04/12). Judul sengaja gak disebut."
- Daftar klaim baris "Game arena lava dipajang di situs": sumbernya diganti ke halaman Warlock di atas.
- Daftar klaim baris "Sebagian bisa dimainkan di browser": tambahkan bahwa halaman Warlock sendiri menulis "Plays in browser", sedangkan kartu galerinya "Best on desktop". Kata "sebagian" tetap aman.
**R3 (opsional).** Layar adegan 5 "Game arena di atas lava" lebih tepat ditulis "Game arena yang dikelilingi lava", sesuai sumber "surrounded by lava". Versi sekarang gak salah karena platformnya memang di atas lava, jadi gak wajib.
**R4 (opsional, register).** VO selalu pakai "buat", tapi layar masih pakai "untuk" di dua tempat: adegan 6 "tambahan kemampuan untuk Claude Code" dan adegan 7 "Untuk Linux gak ada aplikasinya". Ini gak salah karena layar memang lebih rapi. Kalau mau satu gaya, ganti jadi "buat".
**R5 (catatan, gak perlu diubah).** Kristal sudah muncul di ujung klip hook (f_047, t=46), jadi adegan 4 bukan pertama kalinya kristal terlihat. Tapi adegan 4 tetap menambah hasil baru: kristal di sekitar karakter dan "Done.". Gak menahan verdict.

## Cek khusus dari Sari (ya/tidak + bukti)
1. Hook dan payoff jujur terhadap klip, tanpa klaim prompt late30 atau docs: **ya** (lihat tabel klip, adegan 1 dan 4).
2. Klip adegan 5 cocok dengan frame dan gak menyiratkan satu prompt: **ya**, dengan syarat S1 dan S2 soal crop.
3. Biaya, syarat dan perintah benar terhadap riset: **ya**, teksnya gak berubah dari v2 yang sudah lolos, dan B4 beres.
4. Label dan kredit: **ya**. Kredit ada di setiap adegan klip (1, 4, 5), adegan ilustrasi (3, 6) berlabel, dan adegan 2 serta 9 gak memakai klip. Crop Founderstar cukup, asal ditulis sebagai instruksi (S1). Judul game arena gak disebut: ya.
5. VO 105 kata (±42-44 dtk), tes baca keras, anti-slop: **ya** (lihat bawah).
6. Kalimat ≤3 kata: cek-bahasa `[]`: **ya**.
7. Tabel aset, klaim dan sumber lengkap serta sinkron: **ya**. Tabel aset punya 7 kolom dan adegan 1-9 tercakup. Bukti rec1 perlu diperbarui (R2).

## Tes baca keras
- "Di demo situs Summer Engine, satu kalimat diketik ke chat, kristal muncul di game." Wajar. Subjeknya jelas dan bentuk pasifnya terdengar alami.
- "Repo GitHub-nya berisi MCP server, jalur agen AI ke alat engine." Wajar, istilahnya dijelaskan di layar.
- "Di terminal, pakai baris README ini." Wajar. Gunanya sudah dijelaskan di layar (R7 putaran 2 beres).
- "Ini lanjutan demonya, tapi hasilmu tetap perlu kamu cek." Wajar, peringatannya jujur.
- "Situsnya majang game yang dibikin pakai Summer, sebagian bisa dimainkan di browser." Wajar.
- "Pakai Claude Code? Pasang plugin-nya, lalu ketik slash summer start." Wajar.
- "Aplikasinya cuma buat Windows dan Mac Apple silicon, butuh ruang beberapa giga." Wajar.
- "Agen di aplikasi Summer pakai kuota AI, jatah gratisnya terbatas. Langganan Claude-mu dibayar terpisah ke Anthropic." Wajar. Layar sudah menambah "Kalau lewat Claude Code" (R9 beres).
- Penutup: pakai formula standar reels + "Simpan video ini buat nanti". Wajar.
- Layar: "bertulisan" janggal (R1). Selain itu gak ada kalimat terjemahan kaku, kalimat laporan, atau istilah yang dibiarkan tanpa penjelasan.

## Daftar cek umum
1. Pola anti-slop: alat 0 temuan. Gak ada "hal ini", "menariknya", titik koma, klise, atau "X menyebut bahwa".
2. Klaim bersumber: semua ya. brand/fakta.md gak relevan, karena ini bukan produk fitra-social.
3. Register: "kamu"/"-mu", "gak" dan "tau" konsisten. Gak ada "tidak", "saja", "lu" atau "nggak". Campuran buat/untuk di layar dicatat di R4.
4. Hook: satu kalimat utuh (14 kata VO). Judul ada di frame pertama, klip sudah bergerak, langsung ke hasil.
5. Penutup: formula wajib standar reels. Janji hook dibayar adegan 4.
6. R7-R11 putaran 2: beres semua (R7 layar 3, R8 layar 7, R9 layar 8, R10 caption, R11 Catatan Sutradara).

## Langkah berikut
1. Penulis atau Sari: R1 (satu kata, tiga berkas) dan R2 (cuma `.md`). Tambah tiga baris S1-S3 di Catatan Sutradara `.md`. Jalankan ulang cek-bahasa dan catat SHA256 baru di task.
2. Sari: catat keputusan crop Founderstar (S1) dan lembar ini di "Udah" task T-60.
3. Lanjut ke VO, lalu Remotion. Ukur VO dari audio (batas 46 dtk). Pemeriksa video wajib cek frame adegan 5: gak boleh ada "MADE BY" dan gak boleh ada baris logo.
