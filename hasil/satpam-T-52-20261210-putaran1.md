# Satpam T-52 reels autoaja (tayang Kam 10/12/2026), putaran 1

Verdict: **BELUM LOLOS**. Kutipannya benar dan tidak dilebih-lebihkan, jadi dasarnya aman. Yang menahan ada tiga: durasi VO hampir pasti lewat 45 dtk, ada kalimat VO yang melanggar ATURAN 6/7, dan atribusi "saran kami" di adegan 7 tidak terdengar di VO. Perbaikannya kecil (kurang dari setengah kalimat yang kena), jadi naskah dikembalikan ke Penulis untuk ditambal, tidak perlu ditulis ulang. Satpam tidak mengedit naskah.

## Naskah yang diperiksa (SHA256, 01/12/2026)
- hasil/naskah-T-52-20261210.json  1498f532ee4a28a21aa961faf92736136b8f91c4fd124cca4d0cd31f9451750c (sumber teks layar)
- hasil/naskah-T-52-20261210-vo.txt  1f4b51beb9d2b0a9cb79c8f73eb177ec17bd6e37461324734acc4393b7ebde62
- (info) hasil/naskah-T-52-20261210.md  b8ec19e88cca485345c631ee41df3cb6b53dd728f9c731adc5b8fe1bc5b8cb64

Cek bahasa: `python3 alat/cek-bahasa.py hasil/naskah-T-52-20261210.json --json --naskah` keluarannya `[]`, artinya 0 temuan. Nol temuan alat tidak membebaskan naskah dari tes baca keras di bawah. Jalankan lagi setelah revisi.

## 1. Fakta dan kutipan (WebFetch dibuka Satpam sendiri, 01/12/2026)
Sumber: https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders, judul "2016 Letter to Shareholders", terbit 17 April 2017. Alat web membatasi kutipan per potongan (≤125 karakter), jadi kalimat dicocokkan satu per satu, tidak satu paragraf utuh.

| Kalimat di surat (persis) | Dipakai di naskah | Cocok? |
|---|---|---|
| "First, never use a one-size-fits-all decision-making process." | tidak | konteks |
| "Many decisions are reversible, two-way doors." | layar adegan 3 (persis), VO 4, caption | ya |
| "Second, most decisions should probably be made with somewhere around 70% of the information you wish you had." | layar adegan 2 (tanpa "Second,", sah), VO 3, caption | ya |
| "If you wait for 90%, in most cases, you’re probably being slow." | caption saja | ya, terjemahannya terlalu yakin (lihat P5) |
| "Plus, either way, you need to be good at quickly recognizing and correcting bad decisions." | tidak | konteks |
| "If you’re good at course correcting, being wrong may be less costly than you think," / "whereas being slow is going to be expensive for sure." | tidak | konteks |

- Kata "irreversible" dan "one-way door" tidak muncul di surat. "Type 1/Type 2" juga tidak ada. Naskah tidak memakainya. Benar.
- Poin 70% ("Second") dan poin reversible ("First") memang terpisah. Penulisannya inline di paragraf, bukan daftar bernomor. Naskah menyambungkannya dengan "Dia juga bilang". Itu tidak mengklaim reversible sebagai syarat dari poin 70%. Tidak dilebih-lebihkan. (Catatan untuk riset T-33 No. 17, yang menulis "Di surat, syaratnya keputusan yang bisa dibalikkan": itu terlalu kuat. Jangan disalin ke caption.)
- Gabungan "70% + bisa dibatalkan → putuskan hari ini" adalah tafsiran kami, bukan kata Bezos. Di layar, adegan 6 berlabel SIMULASI dan caption menulis "tafsiran kami". Cukup, asal P3 di bawah dipasang supaya VO juga jujur.
- Batas di adegan 7 (utang besar dan sewa tahunan, tunggu dulu) tidak ada di surat. Semangatnya sejalan dengan "never use a one-size-fits-all decision-making process", tapi kalimat itu tetap saran kami. Di layar sudah berlabel "Saran kami, bukan kalimat dari surat". Di VO belum ada labelnya (P3).
- Terjemahan "should probably" jadi "sebaiknya" membuang kata "probably". Kalimat Inggris aslinya tampil di layar adegan 2, jadi masih bisa diterima. Lihat juga P5 untuk caption.
- Fakta produk dan harga autoaja: tidak ada. Promo: tidak ada. Cek brand/fakta.md: tidak ada yang perlu dicocokkan.

## 2. Standar reels (brand/standar-reels.md)
| Butir | Jawaban | Bukti |
|---|---|---|
| Hook 1 kalimat utuh, angka konkret, ≤8 kata, tanpa logo | ya | Layar adegan 1: "Keputusan yang kamu tunda bisa diambil hari ini" (8 kata) + "Patokannya sekitar 70% info yang kamu mau". Orang asing paham dapat apa: cara memutuskan hari ini. |
| Janji cover dibayar penutup | ya | Janji: "bisa diambil hari ini, patokan 70%". Dibayar di adegan 5 ("5 dari 7 = 71%") dan adegan 6 (stempel "Putuskan hari ini juga"), lalu batas jujur di adegan 7. Penutup adegan 8 bertanya "Keputusan apa yang kamu tunda minggu ini?", jadi tidak sekadar mengulang isi. |
| Payoff bergerak nyata (GIF/video/rekaman asli) | sebagian | Satu-satunya bukti "asli" adalah rekaman layar adegan 2, dan rekaman itu cuma membuktikan sumber, bukan payoff. Kalau pakai kartu kutipan buatan sendiri (sesuai saranku di bagian 6), semua visual jadi buatan sendiri. Butir #2 standar itu artinya cuma terpenuhi lewat preseden T-38/T-41 (angka yang dikerjakan di layar). Ini keputusan Sari, tolong catat di task. |
| Ada yang dikerjakan di layar | ya | Adegan 5: tujuh baris muncul satu per satu, ada centang, bar 0→14→29→43→57→71% (hitungannya benar, 5/7 = 71,4%), timer. Adegan 6: coretan dibuat lalu dihapus, stempel. |
| Hal baru tiap 1–2,5 dtk | ya (rencana) | Beat adegan 2 dan 5 sudah dipecah. Nanti dicek Pemeriksa video. |
| Tabel Kebutuhan aset | ya | Lengkap 7 kolom di .md, cadangan per baris ada. |
| Kredit | ya (bersyarat) | Foto Bezos opsional, harus CC BY/BY-SA/PD dengan kredit di layar dan caption. Persetujuan owner untuk foto tokoh berlisensi belum tercatat di task (sama dengan syarat T-41). |
| Penutup standar | ya | "Follow atau repost postingan ini biar yang lain tau juga!" persis di VO, layar, dan caption. |
| Video tanpa fal | ya | Remotion, fal hanya untuk suara. |
| Label sumber satu baris | perhatian | Adegan 2 dan 3 memuat "Sumber: Surat pemegang saham Amazon 2016" di `teks` dan juga di `sumber`. Sutradara wajib merendernya sekali saja. |

## 3. Bahasa: brief, anti-slop, ATURAN, tes baca keras VO
Register: "kamu" konsisten. "tidak/gak" tidak muncul di VO dan layar ("bukan" dipakai). "tau" hanya di penutup baku. Tidak ada "Anda", "Namun", "Oleh karena itu", tidak ada klise pembuka, tidak ada "terbaik". Brief autoaja sopan dan membumi: terpenuhi.

Tes baca keras (11 kalimat VO). Kalimat yang kena ada 4, kurang dari setengah, jadi cukup ditambal:
- VO 8 "Jadi putuskan hari ini." Ini perintah ketus (ATURAN 6). Juga tidak menggemakan janji hook "bisa diambil hari ini". Lihat P2.
- VO 9 "Tapi utang besar atau sewa tahunan susah dibalikkan, tunggu info lebih lengkap." Dua klausa disambung koma, ada perintah "tunggu", dan pendengar yang tidak melihat layar akan mengira ini kata Bezos karena tidak ada "saran kami". Lihat P3.
- VO 3 "...info yang kamu harapkan." Rasanya terjemahan dari "you wish you had" (anti-slop pola 3). Lagi pula tidak konsisten dengan "info yang kamu mau" di hook dan adegan 5. Lihat P4.
- VO 4 / layar 3, 6, 7 "dibalikkan". Kalau dibacakan ke teman awam, kemungkinan dia bertanya "dibalikkan gimana?". Kata "dibatalkan" lebih sehari-hari dan pas untuk menu maupun sewa. Ini saran, bukan wajib (P6).
- Yang lain wajar didengar. "Kalau sepi, roti bakarnya tinggal dicoret dari menu." bagus. "Dari tujuh info yang kamu mau, lima sudah ada, sekitar tujuh puluh persen." jelas.
- VO 1 "pakai patokan tujuh puluh persen". Pendengar tanpa layar bisa bertanya "tujuh puluh persen apa?", tapi kalimat berikutnya langsung menjawab. Biarkan saja.

Ajakan penutup (cek 5): pertanyaan spesifik "Keputusan apa yang kamu tunda minggu ini?" cuma ada di layar dan caption. "Simpan buat nanti" adalah ajakan template (anti-slop pola 2). Tetap kuterima karena itu formula owner T-46, dan pertanyaan spesifiknya sudah ada di layar.

## 4. Pagar
- Harga, produk, janji untung: tidak ada. Ya.
- Label SIMULASI: adegan 4 ("SIMULASI: contoh warung kopi" + "Contoh rekaan, bukan data nyata"), adegan 5, adegan 6. Ya. Adegan 7 berlabel "Saran kami". Ya.
- Tag Bezos: naskah menulis "Tanpa tag akun Bezos (keputusan Sari)". **Ini berbenturan dengan SOP owner 28/11** (sop/produksi-konten-mingguan.md, "Tag akun resmi tokoh"): riset dulu apakah akun resminya ada, simpan di `hasil/riset-akun-resmi-<tokoh>-*.md`. Kalau tidak ketemu atau ragu, jangan tag, catat, dan tanyakan owner. Riset akun Bezos belum ada (hasil/riset-akun-resmi-tokoh-20261128.md tidak memuat Bezos). Aku tidak memverifikasi handle apa pun, jadi jangan ngarang. Ini tidak menahan naskah, tapi menahan rencana posting: Sari riset akun dulu, baru putuskan tag atau tanya owner.
- Lima autoaja terakhir: Martha Tilaar (30/11), Buffett lingkaran kompetensi (2/12), CT bagi hasil (4/12), Munger inversi (6/12), Echigoya harga jelas (8/12). Tidak ada yang soal kecepatan memutuskan. Topiknya tidak mengulang. Catatan: polanya sama dengan T-38 Buffett, yaitu "surat pemegang saham + tafsiran + simulasi warung". Ini konten tokoh-barat-cara-berpikir ketiga dalam lima slot. Sari sebaiknya melirik variasi format untuk slot berikutnya.

## 5. Durasi
`wc -w` -vo.txt = 104 kata (Penulis menulis 103). Kalibrasi dari VO fal kantor sendiri: T-41 100 kata = 48,12 dtk, T-38 104 kata = 49,24 dtk (≈2,1 kata/dtk). **Perkiraan T-52 ±49 dtk, bukan 42–45.** Target ≤45 dtk berarti VO maksimal ±93–94 kata, dan adegan 8 tetap ≥5 dtk. P2 dan P3 menambah kata, jadi pangkasan wajib.

Urutan pangkas (hitungan sesudah P2–P4):
1. VO 10 "Simpan buat nanti." → hapus dari VO. Tetap ada di layar adegan 8 dan caption. (−3)
2. VO 2 "Patokannya dari surat Jeff Bezos untuk pemegang saham Amazon, dua ribu enam belas." → "Ini dari surat Jeff Bezos, Amazon, dua ribu enam belas." Layar adegan 2 tetap menulis lengkap. (−3)
3. VO 5 + 6 "Dari tujuh info yang kamu mau, lima sudah ada, sekitar tujuh puluh persen." → "Lima dari tujuh info sudah ada, sekitar tujuh puluh persen." (−3)
4. VO 7 + 8 digabung: "Kalau sepi, roti bakarnya tinggal dicoret dari menu. Jadi bisa diputuskan hari ini." → "Kalau sepi, tinggal dicoret dari menu. Jadi bisa diputuskan hari ini." (−1)
5. VO 5 "Contoh simulasi: warung kopi mau tambah roti bakar?" → "Contoh: warung kopi mau tambah roti bakar?" Label SIMULASI tetap di layar adegan 4. (−1). Pakai ini hanya kalau langkah 1–4 masih belum cukup.

Hasil langkah 1–4: ±95 kata, ±45 dtk. Ukur dari VO fal. Kalau masih >45 dtk, pakai langkah 5.

## 6. Rekaman layar halaman Amazon (pihak ketiga): risiko dan saran
- Hukum dan hak cipta: risikonya rendah. Halaman publik, kutipannya pendek, dipakai sebagai bukti sumber dan diberi atribusi. Tapi aku belum membaca Conditions of Use situs Amazon, jadi ini bukan kepastian.
- Merek dan kesan afiliasi: risikonya sedang. Header halaman memuat logo/branding Amazon. Kalau tampil besar di akun agensi, penonton bisa mengira ada hubungan dengan Amazon.
- Praktis: risikonya sedang sampai tinggi. Kantor tidak punya alat rekam layar, jadi rekaman harus dari owner, dan itu menahan produksi (bertentangan dengan "jangan jadikan owner penghalang"). Teks paragraf di layar HP juga kecil, banner cookie bisa ikut terekam, dan tata letak halaman bisa berubah.
- Manfaatnya terbatas. Rekaman hanya membuktikan sumber, bukan payoff, dan kalimat Inggris persisnya sudah tampil di kartu adegan 2.
- **Saran: pakai kartu kutipan buatan sendiri sebagai jalur utama**, dengan kalimat Inggris persis, terjemahan, dan label kecil "aboutamazon.com, 2016 Letter to Shareholders". Rekaman layar cukup opsional: kalau owner mengirimnya sendiri dan menyetujui pemakaiannya, pakai maksimal 2–3 dtk dengan bagian yang disorot adalah paragraf, bukan logo, dan tanpa kesan afiliasi. Permintaan materi ke owner disampaikan lewat chat (aturan owner), bukan lewat "Keputusan kamu". Catat di task bahwa butir #2 standar dipenuhi lewat preseden T-38/T-41.

## Perbaikan wajib (teks persis sebelum → sesudah)
P1. **Sinkronkan .md dengan .json** (.json jadi sumber):
- Adegan 1 layar: "Keputusan yang kamu tunda bisa diambil hari ini / Patokan: 70%" → "Keputusan yang kamu tunda bisa diambil hari ini / Patokannya sekitar 70% info yang kamu mau"
- Adegan 5 layar, baris akhir: "SIMULASI" → "SIMULASI: contoh di atas hanya rekaan"
- Adegan 6 layar: "Putuskan hari ini / SIMULASI" → "Putuskan hari ini juga / SIMULASI: contoh warung kopi, bukan data nyata" (lalu disesuaikan dengan P2). Kolom Visual: stempel "Putuskan hari ini" → teks stempel yang baru.
- Adegan 8 layar: "Simpan buat nanti" → "Simpan postingan ini buat nanti"
- Baris Status: "BELUM cek-bahasa" → catat hasil 0 temuan (01/12) dan putaran Satpam ini.
- Perkiraan durasi "42–45 dtk" → "±49 dtk sebelum pangkas" (lihat bagian 5).

P2. VO 8: "Jadi putuskan hari ini." → "Jadi bisa diputuskan hari ini."
Layar adegan 6: "Putuskan hari ini juga" → "Bisa diputuskan hari ini". Begitu juga teks stempel di kolom Visual .md.

P3. VO 9: "Tapi utang besar atau sewa tahunan susah dibalikkan, tunggu info lebih lengkap." → "Tapi utang besar atau sewa tahunan susah dibalikkan. Saran kami, tunggu info lebih lengkap."
(Kalau P6 diambil: "dibalikkan" → "dibatalkan".)

P4. VO 3: "Kebanyakan keputusan sebaiknya diambil dengan sekitar tujuh puluh persen info yang kamu harapkan." → "Kebanyakan keputusan sebaiknya diambil dengan sekitar tujuh puluh persen info yang kamu mau."
Layar adegan 2: "Kebanyakan keputusan sebaiknya diambil dengan sekitar 70% info yang kamu harapkan" → "...70% info yang kamu mau"

P5. Caption: "dan kalau menunggu 90%, biasanya kamu sudah kelamaan." → "dan kalau menunggu 90%, dalam banyak kasus kamu mungkin sudah kelamaan." (Sumbernya: "in most cases, you’re probably being slow")

P-durasi. Pasang urutan pangkas di bagian 5. Wajib, karena perkiraannya ±49 dtk.

## Saran (tidak wajib)
P6. "dibalikkan" → "dibatalkan" di semua tempat (VO 4 dan 9, layar 3 "Banyak keputusan bisa dibatalkan", layar 6 "Bisa dibatalkan?", layar 7 "Susah dibatalkan: utang besar, sewa tahunan", caption dua tempat). Kutipan Inggris tidak diubah.
P7. Kalau ada sisa waktu setelah pangkas, ganti "Simpan buat nanti" di VO dengan pertanyaan spesifik "Keputusan apa yang kamu tunda minggu ini?" (ATURAN 8). Kemungkinan besar tidak muat.

## Syarat sebelum render/terbit
1. Revisi P1–P5 dan pangkasan masuk ke versi baru (jangan menimpa versi ini). Cek bahasa dijalankan lagi, lalu Satpam putaran 2.
2. Riset akun resmi Bezos sesuai SOP 28/11 sebelum rencana posting. Jangan ngarang handle.
3. Foto Bezos: hanya kalau lisensinya bebas, kreditnya tampil, dan ada persetujuan owner untuk foto tokoh. Kalau tidak, pakai tipografi.
4. Label sumber di adegan 2 dan 3 dirender sekali saja.
5. Durasi diukur dari VO fal: ≤45 dtk dengan adegan 8 ≥5 dtk.
