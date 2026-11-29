# Cek Satpam T-45 (autoaja, reels, tayang Sel 8/12/2026), putaran 1

Hasil: **BELUM LOLOS** (balik ke Penulis, 6 perbaikan wajib, 3 saran).

Berkas diperiksa
- hasil/naskah-T-45-20261208.md, .json (SHA256 455242ae23efb47ae3af11ee35bda002bb72a8c092c0df9fd39841e8ae7c1a60), -vo.txt
- Alat: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-45-20261208.json` hasilnya `[]` (nol temuan). Nol temuan bukan izin; tes baca keras dan logika tetap dinilai di bawah.

## Verifikasi sumber (dibuka 29/11/2026 lewat WebFetch)
- Perpustakaan Metropolitan Tokyo (d=5682): terbuka. Kutipan asli: "More properly known as Mitsui Echigo-ya ... forerunner of Mitsukoshi department stores ... a new business strategy best defined as 'cash only, prices as advertised'." Tahun di halaman: 1673 (didirikan), 1683 (pindah ke Suruga-cho). Jadi "cikal bakal Mitsukoshi" dan "tunai + harga" didukung langsung oleh satu sumber ini. YA.
- Catatan: sumbernya berbunyi "prices as advertised" (harga sesuai yang diumumkan), bukan "dipasang di toko". Riset T-45 sendiri yang menyarankan "harga yang dipasang", jadi boleh, tapi lihat perbaikan 1.
- Gambar (Wikimedia Commons, File:A_sketch_of_the_Mitsui_shop_in_Suruga_street_in_Edo.jpg): terbuka. Pembuat Katsushika Hokusai, lisensi domain publik (PD-old, Public Domain Mark). TAPI isinya bukan sketsa dan bukan dari "Guide to Famous Spots of Edo": ini cetakan balok kayu, sekitar 1830, nomor 02 seri "Thirty-six Views of Mount Fuji", koleksi The Met. Lihat perbaikan 5.

## Daftar cek
1. Pola anti-slop: ada satu (ajakan penutup "Follow atau repost ..."), tapi itu kalimat wajib standar-reels poin 7, jadi dibolehkan. Pola lain: kalimat adegan 6 klaim hasil tanpa bukti (lihat perbaikan 2). Selebihnya bersih.
2. Fakta/klaim bersumber: SEBAGIAN GAGAL.
   - Bagian "Jangan ditulis" riset: LOLOS. Tidak ada tahun mulai tunai, "penemu/pertama", "tanpa kredit", "tanpa tawar", "1.000 ryo". Slide 2 "Tanpa tahun, tanpa angka" benar.
   - GAGAL: slide 1/VO adegan 1 "Pembeli gak perlu tanya." Tidak ada di sumber manapun. Sumber cuma bilang harga sesuai yang diumumkan; akibat buat pembeli Edo itu dugaan yang dinaikkan jadi fakta.
   - GAGAL: slide 6 / VO adegan 6 "jadi kamu gak perlu jawab hal yang sama terus." Hasil tanpa data; ditulis sebagai fakta, padahal "Belum terverifikasi" md mengaku tidak mengklaimnya.
   - "Edo = Tokyo zaman dulu" tidak ada di riset T-45. Ini pengetahuan umum, tapi aturan: fakta hanya sah dari riset. Tambahkan ke riset dengan URL (mis. halaman Perpustakaan Metropolitan Tokyo "Edo Tokyo Library" atau Wikipedia Edo) sebelum dipakai.
3. Gaya bahasa brief (kamu, sopan, membumi): LOLOS. Konsisten "gak", "aja", "tau", "kamu". Tidak ada "Anda/kalian/lu". Tanpa harga produk autoaja. Harga Rp15.000 dst. rekaan berlabel.
4. Hook maks 8 kata, langsung ke inti: TEKS LOLOS (5 kata), SUBSTANSI GAGAL. Hook cuma fakta Edo; penonton UMKM belum diberi tahu dapat apa kalau geser. Standar-reels poin 1 minta hasil konkret. Juga VO hook 12 kata (~5 dtk), bukan ≤1 dtk.
5. Ajakan penutup spesifik ke konten: AJAKAN WAJIB ADA (standar). Payoff isi ada di adegan 6; spesifik ("tulis 5 barang + harga"). Janji hook dan payoff belum berpasangan, lihat perbaikan 3.

## Uji cover dan payoff
- Janji cover (slide 1): "Pembeli gak perlu tanya harga. / Toko kain Edo, Echigoya". Orang asing yang bukan penjual belum tahu ini buat apa; "Edo" dan "Echigoya" asing. Belum berhenti scroll.
- Payoff penutup (adegan 6): "Harganya kelihatan duluan ..." melunasi janji hook, memberi hasil baru (langkah 1 menit sudah di adegan 4-5). Setelah hook diperbaiki, pastikan pasangannya.
- Slide banding (adegan 6): ada dua sisi, kiri "Berapa, Kak?", kanan harga; judul perlu label sisi "Tanpa daftar harga" vs "Dengan daftar harga" agar jelas. Slide angka: harga menempel pada baris barang di catatan HP. Baik.

## Payoff "dikerjakan di layar" (standar-reels poin 2-3)
LOLOS. Adegan 4 (lima baris diketik per karakter) dan 5 (baris terbang ke kertas/story/bio) adalah kerja nyata di layar, sesuai jenis "autoaja tips UMKM: simulasi dikerjakan di layar". Bukti Edo hanya gambar statis, tapi fakta Edo bukan janji utama, jadi boleh. Opsional: rekaman tangan owner (sudah dicatat).

## Durasi
- Hitung kata VO: sekitar 88-92 kata. Wajar untuk TTS Indonesia (±2,3-2,5 kata/dtk): ±37-41 dtk bicara, ditambah jeda ±3-5 dtk, jadi ±42-46 dtk. Realistis dekat 45.
- INKONSISTEN: header md bilang target maks 45 dtk, tapi tabel adegan berakhir di 49 dtk. Tabel adegan 7 (45-49) melewati target sendiri. Pilih satu: target ≤49 (tulis jelas) atau pangkas. Ukur dari VO fal sebelum produksi.
- Adegan 4 (21-33): VO selesai ±5,5 dtk, sisa ±6 dtk hanya ketikan. Itu oke karena ada aksi layar, asal tiap baris tampil ≥1,5 dtk (sudah ditulis).

## Perbaikan wajib (Penulis yang merevisi)
1. Hook dan klaim akibat (cek 2, 4). VO adegan 1 + teks slide 1.
   - Sebelum: "Toko kain di Edo ini tercatat memasang harga. Pembeli gak perlu tanya." / "Pembeli gak perlu tanya harga."
   - Sesudah (usulan): VO "Capek jawab 'Berapa, Kak?' terus? Toko kain di Edo punya caranya." / teks "Capek jawab 'Berapa, Kak?' terus?" (5 kata). Kalimat "Pembeli gak perlu tanya" dibuang. Cover kini menjanjikan jawaban ke masalah penjual, dan payoff adegan 4-6 membayarnya.
2. Klaim hasil di adegan 6 (cek 2).
   - Sebelum: "Harganya kelihatan duluan, jadi kamu gak perlu jawab hal yang sama terus."
   - Sesudah: "Harganya kelihatan duluan, jadi pembeli bisa lihat sendiri sebelum bertanya." (atau "Harganya kelihatan duluan, pembeli tinggal baca.") Samakan teks layar adegan 6 dan json slide 6.
3. Pertanyaan adegan 3 dibuka dengan dugaan. "pembeli mungkin sering nanya ... Dan kamu jawab terus." Kalimat "Dan kamu jawab terus" terdengar menuduh dan mulai dengan "Dan". Usul: "Di warungmu, mungkin pembeli sering nanya, 'Berapa, Kak?' Jawab satu-satu itu capek." Tidak menambah fakta (masih dugaan berlabel SIMULASI).
4. Istilah awam (cek tes baca keras). "Edo" dan "cikal bakal Mitsukoshi" bikin teman awam bertanya "maksudnya?". Sebelum: "Namanya Echigoya, cikal bakal Mitsukoshi." Sesudah: "Namanya Echigoya, toko di Edo, nama Tokyo zaman dulu. Dari toko ini lahir Mitsukoshi, toko serba ada di Jepang." Syarat: "Edo = Tokyo dulu" dan "toko serba ada/department store" dimasukkan dulu ke riset T-45 dengan URL (halaman Library sudah memuat "department stores"). Teks layar adegan 1 juga ganti "Toko kain Edo (Tokyo zaman dulu)".
5. Kredit gambar salah jenis dan data aset basi.
   - Sebelum (slide 1 md/json): "Gambar: Katsushika Hokusai, sketsa toko Mitsui di Suruga-cho, domain publik, Wikimedia Commons".
   - Sesudah: "Cetakan Katsushika Hokusai, sekitar 1830, domain publik (The Met, via Wikimedia Commons)". Ganti "sketsa" jadi "cetakan balok kayu" di md adegan 1, json, dan caption. Buang baris kredit panjang dari frame hook (3 baris di frame pertama merusak hook), pindahkan kredit ke pojok kecil.
   - Tabel Kebutuhan aset baris 1 masih "Guide to Famous Spots of Edo (1834-1836)", "belum dicari", "URL asli belum ada", dan butir "Belum terverifikasi" tentang judul. Ganti dengan: "Cetakan Hokusai c. 1830, nomor 02 seri Thirty-six Views of Mount Fuji, koleksi The Met; berkas masuk/media/A_sketch_of_the_Mitsui_shop_in_Suruga_street_in_Edo.jpg; https://commons.wikimedia.org/wiki/File:A_sketch_of_the_Mitsui_shop_in_Suruga_street_in_Edo.jpg; domain publik; Status: ada". Catat persetujuan owner pihak ketiga di task.
   - Caption wajib memuat kredit gambar sekarang (catatan di md bilang "kalau dipakai, tambahkan"; sekarang dipakai, jadi belum ada).
6. Label SIMULASI belum lengkap dan header durasi (cek 2, durasi).
   - Adegan 5 menampilkan papan harga berisi harga rekaan, tapi teks layar md/json hanya "Saran praktis, bukan klaim Echigoya". Tambah "SIMULASI warung kopi" di adegan 5, dan json slide 6 "Contoh di atas rekaan" diganti "SIMULASI: harga rekaan".
   - Samakan header md ("maksimal 45 detik") dengan tabel (berakhir 49 dtk) atau pangkas; ukur VO fal.

## Saran (tidak wajib)
- Kalimat adegan 2: pertimbangkan versi lebih setia ke sumber: "Menurut Perpustakaan Metropolitan Tokyo, tokonya berjualan tunai dengan harga sesuai yang diumumkan." ("prices as advertised"). Catatan Penulis "harga dipasang" boleh, tapi ini lebih dekat ke sumber.
- Slide banding adegan 6: tambah label sisi "Tanpa daftar harga" vs "Dengan daftar harga".
- Sumber #2 (Wikipedia/Mitsui PR) tidak perlu ditulis di slide; halaman Library sudah menyatakan "forerunner of Mitsukoshi".

## Tes baca keras
Kalimat yang membuat teman bertanya "maksudnya?":
- "Toko kain di Edo ini tercatat memasang harga." Edo siapa? tercatat oleh siapa? (perbaikan 1 dan 4)
- "Namanya Echigoya, cikal bakal Mitsukoshi." Mitsukoshi apa? (perbaikan 4)
- "Menurut Perpustakaan Metropolitan Tokyo, tokonya berjualan tunai dengan harga yang dipasang." Terdengar seperti laporan; panjang untuk diucapkan satu napas. Usul pendek: "Kata Perpustakaan Metropolitan Tokyo, tokonya bayar tunai, harganya diumumkan."
Kalimat adegan 4-5 terdengar wajar diucapkan.

Setelah revisi: jalankan lagi cek-bahasa.py dan saya cek ulang (putaran 2). Tidak ada fakta baru yang saya tambahkan; semua usulan hanya mengubah kalimat Penulis.
