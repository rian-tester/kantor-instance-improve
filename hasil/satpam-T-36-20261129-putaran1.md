# Cek Satpam T-36 (late30_studio reels godogen), putaran 1, 28/11/2026

Verdict: **BELUM LOLOS** (1 klaim salah kutip sumber, 2 kalimat VO gagal tes baca keras, 1 data sumber kurang lengkap). Sisanya bersih. Balik ke Penulis, bukan ditulis ulang Pemeriksa.

Berkas yang diperiksa (SHA256):
- hasil/naskah-T-36-20261129.json: 462064891ba08d0bc9fb161c704ec463718cebd1fe4bff66e6c3cab83270427e
- hasil/naskah-T-36-20261129-vo.txt: c7344e87fc7fe45113b04b6e236e353d1842254fdfa5e288010a2655b81bb69b
- hasil/naskah-T-36-20261129.md (naskah, tabel aset, caption)

## Cek bahasa otomatis
- `python3 alat/cek-bahasa.py hasil/naskah-T-36-20261129-vo.txt`: 0 temuan. Alat sendiri bilang nol temuan tetap perlu tes baca keras (di bawah).
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-36-20261129.json`: exit 2, "brand, caption dan slide final wajib valid". Mode ini skema carousel, bukan reels. Ini bukan lolos, cuma tidak berlaku. Pagar bahasa dinilai dari run VO dan tes baca keras. Brand/pasangan-bahasa.md tidak ada, jadi pilihan gak/tidak, aja/saja pakai brief ("rapi, sedikit English") dan ATURAN.md.

## 1. Fakta vs sumber (README raw dibaca ulang via WebFetch 28/11/2026)

| Klaim | Status |
|---|---|
| `npx skills add htdt/godogen`, butuh Node.js | TERVERIFIKASI. README juga menyebut "di folder proyek" (tidak ada di naskah, boleh) |
| Agen: Claude Code, Codex, Antigravity | TERVERIFIKASI |
| API key opsional, hanya bila pakai generasi berbayar | TERVERIFIKASI. Daftar README: OPENAI (gambar, direkomendasikan), XAI, GEMINI/GOOGLE, TRIPO. Naskah cuma 3 dari 4 (lihat perbaikan 4) |
| 3D lokal gratis butuh GPU NVIDIA | TERVERIFIKASI. README: GPU NVIDIA untuk 3D, suara, voice lokal |
| Sebut batas biaya (gratis/lokal saja/anggaran); kalau tidak, agen bertanya sebelum panggilan berbayar pertama | TERVERIFIKASI ("Otherwise the agent asks before its first paid call") |
| Demo bertanggal 14 Maret 2026 | TERVERIFIKASI ("are from March 14, 2026") |
| **"kata penulisnya sudah usang"** | **SALAH KUTIP.** README persis: "They were cool at the time; now they're boring, and the repo has changed dramatically since." Kata "outdated/dated" tidak muncul. Maknanya: sekarang terasa biasa, repo sudah banyak berubah. "Usang" lebih keras dan bukan kata penulis. Ada di VO adegan 4, layar adegan 4, caption, tabel, Fakta yang dipakai, analisis T-34 |
| Kartu "Prompt in, Godot game out. No human in the loop." | Dari analisis klip (kartu 0 sampai 5 dtk). Saya tidak membuka ulang klip (tidak bisa di sini). Terverifikasi lewat analisis, belum lewat mata sendiri |
| Tiga game di demo (balap 3D, jalur sepeda 2D, snowboard 3D), "Powered by Claude Code" | Dari analisis klip, sama seperti di atas |
| Lisensi klip, bintang, biaya per game, prompt demo | Tidak dipakai. Bersih |
| Hook "Game 3D ini dibuat dari deskripsi teks" | Didukung kartu klip dan README ("demo dan prompt-nya"). demo_prompts.md belum dibaca Penulis, jadi tidak ada klaim soal isi prompt. Boleh, dengan "Contoh dari demo" di frame 1 (sudah ada) |

## 2. Klaim terlarang
Tidak ada "terbaik/nomor satu", bintang, lisensi, biaya, prompt karangan, janji sekali jadi. Caption sudah menulis "hasilmu bisa berbeda". Bersih. Catatan: VO adegan 3 ("tanpa manusia di tengah proses") bertabrakan halus dengan adegan 7 (agen bertanya ke kamu). Aman karena dikutip sebagai tulisan demo, tapi jangan dilepas atribusinya (perbaikan 3).

## 3. Standar reels
- Hook konkret: ya (hasil 3D dari teks). Batas ≤1 dtk: VO 7 kata, caption 0,06 sampai 2,6 dtk. Lolos hanya kalau judul sudah ada di frame pertama (naskah menjanjikan itu). Sutradara wajib menjaga.
- Payoff bergerak nyata: ya, adegan 1, 3, 4 klip asli.
- Dikerjakan di layar: ya, ketikan terminal (2) dan centang langkah (5).
- Tabel Kebutuhan aset lengkap 7 kolom, 8 adegan, ada cadangan: ya. Lisensi klip = izin owner 28/11 + kredit (sejalan dengan T-29).
- Penutup persis "Follow atau repost postingan ini biar yang lain tau juga!": ya (VO, layar, caption).
- Kredit klip: ya, adegan 1 sampai 4 dan 8.
- Dua catatan ke Sutradara: (a) adegan 4 klip 90 sampai 97 dtk melintasi titik cut 93,3 dtk (analisis), jadi ada cut keras di tengah. Pakai 93,3 sampai ±100 atau 85 sampai 93. (b) adegan 5, 6, 7 berturut-turut ±17 dtk murni kartu teks tanpa gerak game; standar minta hal baru tiap 1 sampai 2,5 dtk. Taruh klip game diburamkan/dikecilkan di latar tiga adegan itu.

## 4. Bahasa dan tes baca keras
Anti-slop: tidak ada pembuka pasaran, kiasan, emoji, atau klaim kosong. Ajakan penutup mirip pola 2, tapi diwajibkan standar reels (dikecualikan). Gaya late30 (rapi, English secukupnya: Node.js, API key, GPU, follow, repost) pas, tidak berlebihan. "tidak" vs "tau" di CTA: "tau" dikunci oleh standar, dicatat sebagai pengecualian.

Tes baca keras, kalimat yang bikin teman awam bertanya "maksudnya?":
- Adegan 2: "Di terminal, jendela untuk mengetik perintah, pasang godogen dengan satu baris ini." Susunan apositif, tersendat saat diucapkan. Dan "godogen" tidak pernah dijelaskan itu apa; hook janji game dari teks, lalu langsung install.
- Adegan 3: "dan demonya menulis: tanpa manusia di tengah proses." Pola laporan ("X menulis"), ATURAN poin 7; terjemahan harfiah "no human in the loop".
- Adegan 5: "batas biaya aset". "Aset" tidak dikenal penonton umum.
- Adegan 6: "API key berbayar itu opsional" tanpa penjelasan apa itu API key.
- Adegan 7: "panggilan berbayar" istilah teknis.
- Istilah "agen AI": disebut bareng "seperti Claude Code", cukup. Terminal dan skill dijelaskan di layar (sekali). OK.

Kepadatan: 104 kata / 43,6 dtk = ±2,4 kata/dtk. Lumayan rapat tapi masih bisa diucapkan. Titik padat: adegan 5 (20 kata dalam ±7,8 dtk) dan adegan 6. Perbaikan di bawah menambah kata, jadi harus ada pemangkasan seimbang supaya total tetap ±104 sampai 110 kata. Kalau audio jadi lebih dari 46 dtk, potong adegan 6.

## Daftar perbaikan (Penulis yang merevisi)

1. Cek 1 (fakta): salah kutip "usang". Semua tempat.
   - VO adegan 4: "Terakhir simulator snowboard 3D, contoh dari demo 14 Maret 2026 yang kata penulisnya sudah usang." → "Terakhir simulator snowboard 3D, dari demo 14 Maret 2026. Kata penulisnya, sekarang demo itu terasa biasa karena repo sudah banyak berubah."
   - Layar adegan 4: "Menurut penulis repo, demo ini sudah usang" → "Menurut penulis repo, demo ini sekarang terasa biasa dan repo sudah banyak berubah". Satu baris kecil, cukup.
   - Caption: "kata penulis repo sudah usang" → "kata penulis repo, sekarang terasa biasa karena repo sudah banyak berubah". Sesuaikan juga "Janji hook/Batas klaim/Fakta yang dipakai" di naskah dan analisis T-34.
2. Cek 4/5 (kejelasan): godogen belum dijelaskan. Adegan 2: "Di terminal, jendela untuk mengetik perintah, pasang godogen dengan satu baris ini." → "Godogen itu skill tambahan untuk agen AI. Pasang di terminal, jendela untuk mengetik perintah, dengan satu baris ini." (hanya fakta README.)
3. Cek 4 (laporan/terjemahan, ATURAN 7): adegan 3: "Ini jalur sepeda ala Amsterdam, dan demonya menulis: tanpa manusia di tengah proses." → "Ini game jalur sepeda ala Amsterdam. Di demonya tertulis: tanpa manusia di tengah proses." Atribusi "di demonya" tetap, jangan dilepas (adegan 7 menunjukkan agen tetap bertanya).
4. Cek 1 (kelengkapan sumber): layar adegan 6 "OpenAI/Gemini/Tripo" → "OpenAI, Gemini, Tripo, xAI" atau "OpenAI, Gemini, Tripo, dll". README menyebut xAI juga.
5. Cek 5 (istilah): adegan 5 "sebut batas biaya aset, misalnya gratis" → "sebut batas biaya untuk gambar, 3D, dan suaranya, misalnya gratis". Layar "batas biaya aset" → "batas biaya untuk gambar, 3D, suara".
6. Cek 5 (istilah): adegan 6 "API key berbayar itu opsional" → "kunci layanan berbayar (API key) itu opsional". Adegan 7 "panggilan berbayar pertama" → "sebelum memakai layanan berbayar yang pertama".
7. Cek 3 (kepadatan): setelah perbaikan 2, 5, 6 total kata naik. Pangkas supaya ≤ ±110 kata, misalnya adegan 6 jadi "Syaratnya: Node.js. 3D lokal gratis butuh GPU NVIDIA. Kunci layanan berbayar itu opsional." Ukur ulang dari audio jadi; target 42 sampai 44 dtk, batas keras 46 dtk.
8. Catatan Sutradara (bukan revisi teks): hook judul harus ada di frame pertama; hindari cut keras 93,3 dtk di adegan 4; isi latar adegan 5 sampai 7 dengan klip game agar tidak 17 dtk kartu teks.
9. Caption: "Game 3D, game 2D jalur sepeda..." → "Trek balap 3D, game 2D jalur sepeda ala Amsterdam, dan simulator snowboard 3D di klip ini adalah contoh dari demo godogen..." (sebut yang pertama, "Game 3D" terlalu umum).

Setelah revisi: kirim ulang untuk putaran 2 (jalankan lagi cek-bahasa pada VO baru, baca ulang README tidak perlu kecuali ada klaim baru).

## Yang sudah baik (jangan diubah)
Tabel aset lengkap dengan cadangan, atribusi "contoh dari demo", pengakuan "hasilmu bisa berbeda", penutup persis, kredit di tiap adegan klip, tidak ada bintang/lisensi/biaya karangan.
