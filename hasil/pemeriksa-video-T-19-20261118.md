# Pemeriksa video T-19: reels video-to-game (late30_studio), putaran 1

Putusan: **LOLOS DENGAN CATATAN** (hanya untuk yang bisa dibuktikan dari frame dan kode). Gerak, audio, dan sinkron BELUM dinilai. Ada 4 perbaikan yang sebaiknya masuk sebelum owner menilai (bagian 7). Tidak ada masalah berat yang membatalkan: teks sama dengan naskah beku, penutup owner utuh, kredit MIT utuh, tidak ada gambar AI seolah foto.

## Yang diperiksa
- hasil/video-T-19-20261118-catatan.md; naskah beku hasil/naskah-T-19-20261118-v2.json dan -v2-vo.txt (SHA256 hanya kuambil dari catatan Satpam, aku tidak bisa menghitung ulang hash; isi file kubaca dan cocok dengan salinan di props); hasil/satpam-T-19-20261118-putaran3.md; skill/video-remotion.md bagian 4; brand/sistem-desain-late30.md; video/src/T19.tsx; video/naskah-T-19.json.
- Gambar yang kubuka semua: f060, f220, s3, s4, s5, s6, s7, s8, tr1, tr2 (hasil/video-T-19-20261118-*.png).
- MP4 TIDAK kubuka (tak ada alat video). Angka teknis (1080x1920, 30 fps, 44,07 dtk, -14,28 LUFS, -2,16 dBTP, beku 0, cut keras 0) kupakai dari laporan Sari/Sutradara, bukan kuukur sendiri. Catatan: sasaran skill sekitar -16 LUFS, hasil -14,28 lebih keras 1,7 LU; alat menandai wajar, tidak kupermasalahkan.

## 1. Teks layar vs JSON beku
Kubandingkan kode T19.tsx (teks ditulis keras di kode, props `layar` tidak dibaca; parameter L tak dipakai) dengan JSON beku, plus frame.
- Adegan 1: "VIDEO GAMEPLAY / JADI GAME YANG / BISA DIMAINKAN" sama (frame f060 terbukti).
- Adegan 2: "video-to-game: repo GitHub berlisensi MIT", "626 bintang di GitHub", "GitHub, dibaca 17/11/2026" sama (f220 terbukti; angka 626 sama dengan caption).
- Adegan 3: sama di kode; frame s3 diambil di awal animasi, teks bawah masih pudar.
- Adegan 4: kedua perintah sama persis di kode (`claude plugin marketplace add lovisdotio/video-to-game`, `claude plugin install video-to-game@video-to-game`). Frame s4 hanya menunjukkan ketikan setengah ("video-to-ga"), hasil akhir ketikan tidak terbukti dari gambar.
- Adegan 5: sama (s5 terbukti).
- Adegan 6: "contoh prompt:", prompt Inggris, "prompt = perintah tertulis ke agen", "Agen membuat GAMBAR, MODEL 3D, dan SUARA" sama di kode; s6 menunjukkan prompt dan baris Agen. Kalimat "prompt = ..." tidak ada di frame yang kubuka.
- Adegan 7: "31 GAME CONTOH DI GALERI REPO", "poster dari galeri repo", kredit "github.com/lovisdotio/video-to-game, MIT, (c) 2026 Lovis Odin" sama; frame s7 menunjukkan angka 31 jadi, kredit utuh dua baris, "(c) 2026 Lovis Odin" tidak terputus.
- Adegan 8: "FOLLOW ATAU REPOST POSTINGAN INI BIAR YANG LAIN TAU JUGA!" utuh 4 baris, tanda seru ada (s8 terbukti). Wordmark "late30_studio" ada. Sesuai VO penutup dan caption owner.
Hasil: sama. Risiko: karena teks ditulis keras di kode, kalau JSON berubah komposisi tidak ikut. Usul: baca dari props atau tambah cek otomatis (bukan blok).

## 2. Tes mute (layar saja)
Lewat dari frame: hook menyatakan janji; repo + MIT + 626 bintang; SKILL bukan aplikasi; dua perintah; API key berbiaya; prompt jadi gambar/model 3D/suara; 31 contoh; ajakan. Cerita terbaca tanpa suara.
Catatan: caption burn-in menyalin seluruh VO sehingga tes mute lewat caption terlalu mudah; yang kunilai hanya elemen layar utama. Celah kecil: "dia pelajari videonya" dan "tiap game ada kodenya" tidak punya elemen layar sendiri (cuma di caption). Tidak berat.

## 3. Tata letak, zona aman, kontras
- Zona aman: caption kanan 930 px (batas 940) dan bawah 1705 px (batas 1720): lolos tipis. Node, meter, strip S7, badge play (kanan 914 px) semua di dalam 940. Tidak ada teks di 200 px bawah di frame yang kubuka. Batas atas tidak diberi aturan; judul mulai y=230, pin y=150.
- Kontras: krem/kuning/redup di atas gelap baik. Label sumber 30 px mono (minimal 28, lolos). Teks sumber S2 (redup) terbaca.
- Adegan 2 (f220): area kosong y sekitar 1100-1450 (sepertiga bawah) dan kolom kanan di samping 626; susunan condong kiri atas. Terlalu longgar, tapi tidak terpotong.
- Adegan 5 (s5): kosong y sekitar 1250-1620 (370 px). Koin "$" hanya 80 px, satu koin tampil di frame dan lebih kecil dari meter, mudah terlewat di HP. Meter kuning terisi tanpa angka (lihat masalah 3).
- Adegan 3: "kemampuan tambahan buat Claude Code" patah jadi "... Claude / Code": satu kata yatim di baris dua (s3, lebar 860 px pada 48 px). Node "agen coding" tanpa label (garis abu saja).
- Adegan 6 (s6): setelah prompt mengecil (scale 0,62 di kode) teks prompt jadi sekitar 26 px dan label "contoh prompt:" sekitar 21 px. Di HP sulit dibaca dan di bawah aturan sistem desain (isi minimal 32 px, label 28). Bawah (y 1130-1580) kosong di frame ini; payoff hero baru muncul belakangan (tidak ada frame).
- Caption: "model tiga / D" patah di s6 (ganti spasi biasa jadi nbsp).
- Adegan 8: ikon repost terbaca seperti spinner/lingkaran terputus (panah tak jelas dan berputar). Kilau kuning di lockup bisa menutup huruf "l" (terlihat di s8: huruf "l" gelap-cokelat). Bawah krem di bawah wordmark kosong, tapi di dalam zona aman, wajar.

## 4. Gambar/klaim AI dan atribusi GIF
- Tidak ada gambar AI yang dipajang sebagai foto. Hero dan poster adalah GIF/poster resmi galeri repo (tangkapan layar hasil alat), bukan foto.
- Atribusi: kredit lisensi di adegan 7 ("MIT, (c) 2026 Lovis Odin") jelas dan di caption posting; "poster dari galeri repo" menandai asal. Hero di hook (adegan 1), adegan 6, dan penutup tanpa label asal di layar; atribusi hanya di adegan 7 dan caption. Cukup untuk lisensi MIT, tapi penonton yang berhenti di hook tidak melihat sumber. Usulan opsional: label kecil "dari repo video-to-game" di hook.
- Klaim: hero menampilkan "GAME live · playable" dan "generated on fal" (kecil). Itu isi GIF resmi, bukan klaim kita. Gambar hook menjanjikan hasil yang butuh biaya API; biaya dibahas di adegan 5, wajar.
- Sistem desain (anti-pola) melarang tangkapan layar/foto pihak lain tanpa izin per karya (bagian 17). Aset ini berlisensi MIT dengan kredit; tetap tulis ke owner bahwa pemakaian GIF pihak lain ini keputusan yang perlu disetujui, bukan diasumsikan.

## 5. Hook tanpa logo, wordmark di penutup
- f060 dan tr1: tidak ada logo/wordmark di hook; hanya pin progres, judul 3 baris, hero. Lolos.
- s8: lockup besar + wordmark "late30_studio" di penutup. Lolos.
- Catatan: di frame 0 judul masih sekitar 15% opasitas dan node belum muncul (opacity mulai 0,15 dan node di frame 12-22 dari kode), jadi frame pertama/thumbnail hampir kosong. Tidak terbukti dari gambar; cek frame 0 dan pilih thumbnail.

## 6. Kesesuaian sistem desain late30
Sesuai: palet token (gelap, krem, pink, kuning, node, garis, redup), kisi titik 54 px, kepala node dengan pin kuning, satu kata kuning per adegan, lockup terang di bidang krem untuk penutup, wordmark dengan kotak kuning.
Menyimpang, perlu keputusan:
1. Font: video pakai Plus Jakarta-style "Jakarta" + JetBrains Mono. Keputusan owner 08/11 untuk carousel: Liberation Sans + DejaVu Sans Mono; font final belum disetujui owner (T-11 usulan Archivo, belum disetujui). Jakarta/JetBrains tidak tertulis di brand mana pun.
2. Anti-pola: "kabel/pin/node berkepala di lebih dari dua slide per carousel". Video memakai node di hampir semua adegan (1, 2, 3, 6, 8) dan kabel di transisi. Aturan itu untuk carousel, tapi sistem desain bagian 11 menyebut gerak belum didefinisikan; keputusan apakah konsep Graph penuh boleh di video ada di owner/Kritikus.
3. Anti-pola: "batang proporsional tanpa data" dan "angka/fakta tidak dikarang". Meter biaya di adegan 5 terisi tanpa angka; menyiratkan biaya tinggi tanpa data (kuning ke pink saat penuh).
4. Wordmark kiri atas dan "nomor n/6" diganti pin progres; wajar untuk hook tanpa logo, catat saja.
5. Kanvas 1080x1920 beda dari 1080x1350 (area aman 72 px); margin kanan 140 px dipakai sesuai instruksi.

## 7. Masalah dan usulan (urutan prioritas)
| # | Berat | Lokasi | Masalah | Usulan |
|---|---|---|---|---|
| 1 | sedang | Adegan 6, s6 | Prompt menyusut ke sekitar 26 px, label 21 px; di bawah minimal 32/28 dan sulit dibaca di HP | Jangan skala 0,62 sampai kecil; tahan prompt minimal 32 px (mis. dua baris pendek) atau hilangkan prompt sesudah beat A |
| 2 | sedang | Adegan 5, s5 | Meter biaya terisi tanpa data (anti-pola); koin 80 px kecil; bawah kosong 370 px | Ganti meter dengan koin besar jatuh ke gembok tanpa batang, atau beri label "per pemakaian" tanpa angka; koin minimal 140 px; naikkan komposisi ke tengah |
| 3 | sedang | Font seluruh video | Jakarta + JetBrains Mono tidak disetujui owner (keputusan: Liberation Sans + DejaVu Mono) | Tanyakan ke owner lewat Sari; atau ganti font ke keputusan 08/11 |
| 4 | ringan-sedang | Adegan 2, f220 | Sepertiga bawah kosong, kolom kanan kosong | Pindahkan blok 626 ke tengah vertikal (sekitar y 1000-1300) atau perbesar node di atas; bintang sebelah angka lebih besar |
| 5 | ringan | Adegan 3, s3 | Kata "Code" yatim; node tanpa label | Lebarkan ke 900 px atau pecah "kemampuan tambahan / buat Claude Code"; beri label mono "agen coding" di node |
| 6 | ringan | Caption s6 | "tiga / D" terpisah | nbsp antara "tiga" dan "D" |
| 7 | ringan | Adegan 8 | Ikon repost terbaca spinner; kilau menutup "l" di lockup | Gambar dua panah melingkar yang jelas, jangan diputar; kilau hanya sekali atau di luar huruf |
| 8 | ringan | Frame 0 | Judul 15% dan node kosong di frame pertama | Mulai judul di opasitas penuh pada frame 0 atau tetapkan thumbnail di frame ~60 |

## 8. Yang tidak bisa kubuktikan
- Audio: pelafalan ("model tiga D", "tau/tahu", "API key"), kenyamanan dengar, kekerasan -14,28 LUFS yang terdengar.
- Gerak: seluruh transisi (hanya tr1 dan tr2 kubuka, dua frame dari satu transisi; rangkaian tiap 3 frame belum ada), kecepatan ketik adegan 4 dan 6, hitung 626 dan 31, loop hero (OffthreadVideo di Loop), kilau lockup, keterbacaan teks yang bergerak.
- Sinkron VO-visual: batas adegan (frame 133/292/427/539/670/985/1140) kuhitung dari kata.json via kode (kalimat mulai dikurangi 6 frame, cocok secara aritmetika), tapi pas-tidaknya di MP4 tidak teruji. Adegan 6 (sekitar 10,5 dtk, dua kalimat VO) berisi dua beat; urutan tampil vs ucap tidak terbukti.
- Frame yang tidak ada: adegan 4 sesudah ketikan selesai, adegan 6 beat B akhir dan payoff hero (frame ~880), hook frame 0, hero ~1230 (hanya s8).
- Frame ~880 dan ~1230 yang disebut Sutradara di kode sebagai hero: yang dibuka hanya frame adegan terdekat.
- Rendering lain: apakah video sekarang di MP4 persis seperti kode (aku tidak membuka MP4).
- Lembar kontak 360 px tak ada; keterbacaan di layar HP sebenarnya tidak dicoba.

## 9. Skor (aspek yang kubuktikan; semuanya belum final karena gerak tak dinilai)
| Aspek | Skor | Alasan |
|---|---|---|
| Cerita/payoff | 4 | Urutan jelas (repo, skill, perintah, biaya, prompt, hasil, galeri, ajakan); payoff hero di adegan 6 tidak terbukti dari frame |
| Hook | 4 | Judul + hero + tanpa logo jelas; frame 0 hampir kosong tak terbukti |
| Ritme | belum dinilai | Perlu gerak/audio |
| Transisi | belum dinilai | Hanya dua frame dari satu transisi |
| Kebaca HP | 3 | Prompt adegan 6 sekitar 26 px, koin kecil, kosong di adegan 2 dan 5 |
| Fakta | 4 | Cocok JSON beku dan sumber GitHub 17/11/2026; meter biaya tanpa data |
| Kesesuaian brand | 3 | Font belum disetujui, node berlebih menurut anti-pola |

Putaran 1 dari 3. Revisi usulan #1-#3 dulu, lalu periksa ulang dengan rangkaian frame transisi, frame adegan 4/6 akhir, hero ~880, frame 0, dan s8 baru. Keputusan owner (font, GIF pihak lain, konsep Graph di video) terpisah dari penilaian ini; belum ada JSON kritik karena Pemeriksa video tak punya MP4 dan belum bisa memberi putusan penuh.
