# Satpam T-27 putaran 1 (late30_studio, tayang 25/11/2026)

Vonis: BELUM LOLOS (klaim terbukti semua; yang gagal pagar janji/bahasa, perbaikan kecil).
Naskah dicek: hasil/naskah-T-27-20261125.json (md cocok JSON, teks slide dan caption sama).
Cek bahasa: python3 alat/cek-bahasa.py --json --naskah ... = [] (nol temuan). Dijalankan 20/11/2026.

## 1. Verifikasi klaim (WebFetch 20/11/2026, github.com/phaserjs/phaser, raw README.md, raw LICENSE.md)
| Klaim naskah | Bukti | Status |
|---|---|---|
| npm create @phaserjs/game@latest | README, daftar perintah: "npm create @phaserjs/game@latest" | TERBUKTI |
| "The easiest way to get started quickly with Phaser is our create-phaser-game app." (caption "cara termudah mulai") | README persis | TERBUKTI |
| alat bertanya, kamu menjawab, alat mengunduh dan menyiapkan | README: "Issue the command, answer some questions and the app will download and configure the right package for you." | TERBUKTI (kutipan persis, lebih kuat dari catatan Penulis yang bilang cuma ringkasan) |
| template resmi atau game demo | README: "interactive selection of official project templates and demo games" | TERBUKTI |
| JS dan TS, kebanyakan template | README: "Most come in both JavaScript and TypeScript versions." | TERBUKTI |
| Phaser Sandbox online di browser desktop | README: "fully-configured online editor... ready to go direct in your desktop browser." | TERBUKTI |
| MIT | LICENSE.md: "The MIT License (MIT)", "Copyright (c) 2026 Richard Davey, Phaser Studio Inc."; sidebar repo MIT. README sendiri tidak punya bagian lisensi. | TERBUKTI di repo, BUKAN di README |
| 40,7 ribu bintang | halaman repo: "40.7k stars" | TERBUKTI di halaman repo, bukan README |
| game 2D (slide 2) | Deskripsi repo (rekaman riset): "2D game framework"; README tidak menyebut 2D | TERBUKTI lewat deskripsi repo, label "GitHub" benar |

Tidak ada klaim melebihi sumber. Tambahan yang belum ditulis naskah: README bilang Sandbox butuh akun Phaser gratis untuk membuat dan menyimpan entri (hasil WebFetch pertama).

## 2. Temuan dan perbaikan per slide (Penulis yang merevisi)

### A. Fakta penutup tidak dijanjikan cover (ATURAN no. 5 dan 8; Pagar carousel)
- Cover (slide 1): "Satu perintah, lalu pilih template game-mu | Tips repo Phaser: cukup ketik di terminal." Janji = satu perintah + pilih template. Payoff slide 5 melunasinya.
- Slide 6: "Belum mau pasang apa-apa? Coba Phaser Sandbox. | Editor online yang jalan di browser desktop." Sandbox fakta baru yang gak dijanjikan cover. Penutup juga belum memberi "hasil baru" yang menyambung ke janji.
- Perbaikan: pilih satu. (a) cover subjudul menyebut jalur tanpa pasang, mis. "Satu perintah, atau tanpa pasang apa pun." (jaga maks 8 kata di judul), atau (b) jadikan Sandbox bonus ringan di slide 6 dan pastikan cover menyebut "ada jalan tanpa pasang". Jangan menambah fakta baru.

### B. Slide 6: dua ajakan follow bertumpuk
- "Follow late30_studio buat tips repo game dev berikutnya." dan "Follow atau repost postingan ini biar yang lain tau juga!" Ajakan wajib dari owner dipakai persis (diterima), tapi kalimat pertama redundan dan masuk pola anti-slop no. 2.
- Perbaikan: buang "Follow late30_studio buat tips repo game dev berikutnya." dari slide (tinggal di caption), sisakan Sandbox + ajakan wajib.

### C. Istilah belum dijelaskan (ATURAN no. 4)
- Slide 1 "template game-mu" dan "Tips repo Phaser": "repo" dan "template" belum dijelaskan; "repo" asing untuk pemula. Usul: "Tips Phaser" atau "repo (tempat simpan kode)" di slide 2.
- Slide 2: "Berlisensi MIT" tanpa penjelasan; pembaca awam bertanya "maksudnya?". Usul: buang MIT dari slide (tetap di caption) atau jelaskan dengan kata dari sumber (README menyebut "free"): "Gratis dan open source" (README: "fast, free, and fun open source HTML5 game framework").
- Slide 5: "TypeScript" belum dijelaskan (JavaScript sudah di slide 3). Usul: "JavaScript atau TypeScript (JavaScript versi yang lebih ketat)" atau cukup "versi JavaScript dan TypeScript, pilih salah satu".

### D. Caption: atribusi MIT dan bintang
- "Menurut README Phaser (berlisensi MIT, 40,7 ribu bintang di GitHub per 20/11/2026), cara termudah..." Kurung bikin MIT dan bintang tampak berasal dari README; README tidak memuatnya (lisensi dari LICENSE.md/halaman repo, bintang dari halaman repo).
- Perbaikan: "Repo Phaser di GitHub berlisensi MIT dan punya 40,7 ribu bintang (per 20/11/2026). Menurut README-nya, cara termudah mulai adalah npm create @phaserjs/game@latest..." Tambahkan di caption: Sandbox butuh akun Phaser gratis untuk membuat dan menyimpan (batas sumber, jangan hilang).

### E. Payoff slide 5 tipis
- "Sekarang kamu bisa pilih template game" hampir mengulang slide 4. Itu jujur (README tak menyebut nama template), jadi tidak gagal sendiri, tapi dengan perbaikan A tambahkan hasil yang bisa dipegang tanpa fakta baru: mis. "Hasilnya satu proyek game siap dibuka: kamu tinggal pilih templatenya." hanya kalau mengikuti "download and configure the right package". Jangan sebut nama template atau isi folder.

## 3. Cek lain
- Hook slide 1: 6 kata, ke inti. Berhenti scroll: cukup (angka "satu perintah" konkret), tapi tanpa kata Phaser di judul; boleh, subjudul menyebut.
- Manfaat geser: jelas (dapat perintahnya dan tahu hasilnya).
- Suara: kamu/gak konsisten, tidak ada lu/gue, tidak ada Anda. "tau" konsisten gaya gak. Ada nada agak formal ("mengunduh dan menyiapkan", "Berlisensi") campur "gak/buat/tau"; diterima tapi di tes baca keras "Alat itu lalu mengunduh dan menyiapkan proyeknya" agak kaku. Usul: "Lalu alat itu mengunduh dan menyiapkan proyeknya buat kamu."
- Label sumber: satu baris per slide, OK. Slide 2 label "GitHub, 20 Nov 2026" diulang di teks dan sumber, sama dengan JSON; OK.
- Slide 6 label "README Phaser" untuk Sandbox: benar.
- Angka: 40,7 ribu menempel pada teks slide 2 (bukan visual); catatan untuk Desainer: tampilkan sebagai angka besar berlabel "bintang GitHub".
- 2D bukan 3D, tanpa cd/localhost: diterima, tidak ada klaim melebihi README. Tidak ada harga/promo, tidak ada kata "terbaik".
- Tes baca keras: yang janggal: "Berlisensi MIT" (A/C), "Tips repo Phaser" (C), dua ajakan follow berurutan (B).

## 4. Hash
Tidak dibuat karena belum LOLOS. Setelah revisi: Penulis kirim ulang, Satpam jalankan ulang cek-bahasa, verifikasi sumber hanya untuk kalimat berubah, lalu hash.
