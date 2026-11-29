# Cek Satpam T-37 (late30_studio reels OpenGame), putaran 1, 28/11/2026

Verdict: **BELUM LOLOS**. Dua perbaikan wajib (klaim "satu kalimat" dan klaim keamanan "folder kosong"), satu perbaikan kecil (jumlah kata). Sisanya lolos.

## Verifikasi sumber (dibaca ulang 28/11/2026 lewat WebFetch)
README raw dan halaman repo leigest519/OpenGame.
- Lisensi Apache-2.0 dan 3,2k bintang: terverifikasi di halaman repo. (Teks README sendiri tidak memuat lisensi, jadi sumbernya halaman repo. Naskah sudah menulisnya begitu.)
- Node.js 20+; git clone, cd OpenGame, npm install, npm run build, npm link: cocok persis, "from source (recommended)".
- `opengame -p "Build a Snake clone with WASD controls and a dark theme." --yolo`: cocok.
- "Shell commands stay disabled by default ... pass --yolo (or --approval-mode yolo) if you want the agent to also run shell commands": cocok.
- OPENAI_API_KEY wajib; kunci penyedia aset terpisah, "ships with no defaults": cocok.
- "OpenGame's agent runtime supports an OpenAI-compatible API": mendukung frasa "kompatibel OpenAI". Lolos, lihat saran 4.
- 6 demo, Hajimi Defense: The Tuna Crisis, tower defense kucing: cocok.
- "Lima baris": README memang menampilkan 5 baris di blok kode (termasuk cd). Lolos.
- "Biayanya ikut penyedia": README tidak menyebut harga atau biaya. Ini turunan logis dari "bring your own keys", bukan kutipan. Boleh, karena tidak ada angka.

## Perbaikan (kalimat asli → usulan)
1. WAJIB, klaim tidak didukung sumber. Hook adegan 1 (VO, layar, caption JSON, caption posting): "Satu kalimat, lalu AI membangun game ini sendiri." / "SATU KALIMAT, LALU AI MEMBANGUN GAME INI". README bilang demo dibuat "from a single prompt", dan prompt Hajimi Defense berisi sekitar enam kalimat (nama game, menara kucing, mekanik klik kotak, gaya gambar kawaii). Menyebut game di klip lahir dari "satu kalimat" itu keliru.
   → "Satu prompt, lalu AI membangun game ini." (layar: "SATU PROMPT, LALU AI MEMBANGUN GAME INI"), atau tanpa istilah: "Satu deskripsi, lalu AI membangun game ini." Rapikan juga "Janji hook" di .md dan kalimat pertama caption posting. "Prompt" tetap dijelaskan di adegan 4.
2. WAJIB, adegan 4 selaras dengan perbaikan 1. "Versi kamu: tulis prompt, deskripsi game dalam satu kalimat." / layar "prompt = deskripsi game dalam satu kalimat".
   → "Versi kamu: tulis prompt, deskripsi game yang kamu mau." / layar "prompt = deskripsi game yang kamu tulis". Contoh Snake README memang satu kalimat dan tetap tampil sebagai contoh.
3. WAJIB, klaim keamanan tanpa sumber. Adegan 6: "Jadi pakai di folder kosong." README hanya bilang shell mati secara default dan --yolo menyalakannya. Folder kosong tidak membatasi perintah shell (agen tetap bisa menjalankan perintah di luar folder itu). README contoh membuat folder baru (mkdir -p games/my-game), tapi tidak menjadikannya pengaman. Kalimat ini mengesankan aman, itu menyesatkan.
   → VO: "Tanda yolo mengizinkan agen menjalankan perintah di komputermu. Jadi awasi, dan coba di folder baru." Layar: "Perintah shell mati secara default. --yolo menyalakannya. Coba di folder baru, awasi prosesnya". Caption ikut ("pakai di folder kosong" → "coba di folder baru dan awasi"). Tabel aset adegan 6 ("ikon folder kosong") ikut diganti "ikon folder baru".
4. Kecil, kejelasan penonton umum. Adegan 5: "kunci akses model yang kompatibel OpenAI" masih kabur ("kunci" apa?).
   → "kunci API, akses ke model AI, dari OpenAI atau penyedia yang kompatibel." Jika kepadatan terlalu naik, "kunci API untuk model AI yang kompatibel OpenAI" sudah cukup. Layar sudah menulis OPENAI_API_KEY, bagus.
5. Kecil, data tidak konsisten. .md dan Catatan Sutradara menulis "104 kata", hitungan `wc -w` pada vo.txt = 105. → Perbaiki angka (setelah revisi, hitung ulang dan samakan di .md, JSON, task).
6. Kecil, kejujuran cadangan. Adegan 1 dan 7 bergantung klip demo yang BELUM ADA. Hook "membangun game ini" tidak boleh menunjuk animasi buatan sendiri tanpa label. Tabel sudah menulis label "ilustrasi, bukan rekaman demo", tapi belum ada di `layar` JSON. → Beri baris label itu di JSON adegan 1 dan 7 versi cadangan saat klip tidak datang, dan ganti hook jadi tanpa kata "game ini" (mis. "Satu prompt, lalu AI membangun sebuah game.") bila memakai cadangan. Tanpa klip, payoff gerak nyata (standar reels poin 2) tidak terpenuhi; tabel sudah mengakui ini dan meminta kabar ke Sari/owner. Itu cukup, tapi owner wajib tahu sebelum render.

## Cek lain
- (2) Klaim terlarang: tanpa "terbaik/nomor satu", tanpa hasil sekali jadi (caption: "hasilmu bisa berbeda"), tanpa harga atau biaya karangan, tanpa IP pihak ketiga (demo Marvel dst. tidak disebut). Lolos.
- (3) Standar reels: hook 8 kata (layar 7 kata), caption tampil 3,2 dtk. Cukup, asal judul sudah ada di frame pertama (tertulis di Catatan Sutradara). Ada yang dikerjakan di layar (ketikan terminal adegan 3 dan 4, gerbang --yolo adegan 6). Tabel Kebutuhan aset lengkap, 7 kolom, 8 adegan, cadangan ada. Penutup persis "Follow atau repost postingan ini biar yang lain tau juga!" di VO, layar, caption. Kredit ada. Lolos kecuali butir 6.
- (4) `python3 alat/cek-bahasa.py hasil/naskah-T-37-20261201-vo.txt`: 0 temuan (dijalankan ulang). Tes baca keras: lancar kecuali "Lima baris, lalu perintah opengame siap" (agak telegram, tidak gagal) dan butir 4. Anti-slop: tidak ada pola klise yang mencolok. Istilah repo, terminal, prompt, agen dijelaskan sekali; "yolo" belum dijelaskan artinya, tapi fungsinya sudah disebut di kalimat yang sama, cukup. Kepadatan: 105 kata dalam ±44 dtk, ±2,4 kata/dtk, rapat, sama dengan T-36. Wajib ukur dari audio jadi, target 42-44 dtk, batas keras 46 dtk; kalau lewat potong adegan 6 lalu 2, kabari Penulis. Perbaikan 3 menambah sedikit kata, pangkas di tempat lain agar tidak melonjak.
- (5) Konsistensi: JSON naskah = vo.txt (identik), caption JSON 8 = layar 8 = adegan 8. Konsisten. Perbaikan 1 sampai 3 harus diterapkan serempak di .md, JSON (naskah, caption, layar), vo.txt, caption posting.

## Hash berkas yang diperiksa (putaran 1, belum beku)
- hasil/naskah-T-37-20261201.md: ae5d92ac671f581c6881d28f406a27b7d3ee77ff53fc684cedee686c175d516d
- hasil/naskah-T-37-20261201.json: b189001824cf7a8192e5617719490c20dbd1277b07e07a973ff7ce96438bb17c
- hasil/naskah-T-37-20261201-vo.txt: 235cf65ad5c56231f50140c1d9494519b312b7e078c463916b51490d94e6f66d

Putaran 2: baca ulang tidak perlu untuk README, cukup periksa tiga perbaikan wajib, jalankan ulang cek-bahasa, hitung ulang kata.
