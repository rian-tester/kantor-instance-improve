# Satpam T-55, autoaja, 18/12/2026 (hari 17), putaran 1

Diperiksa 01/12/2026 oleh Satpam (sesi terpisah dari Penulis, mulai ulang setelah pemeriksaan sebelumnya terputus limit API). Aturan: hasil/brief-T-54-penulis.md, hasil/brief-T-54-satpam.md, ditimpa hasil/brief-T-55-penggantian.md.

## Putusan: BELUM LOLOS

Bahasa, register, struktur, dan sumber G3 bersih. Yang nahan ada tiga dan semuanya kecil: G2 kerangkanya kembar dengan 14/12 G4 dan penutupnya gak nyambung dengan kata "urutan", G4 bentuk ajakannya bakal digambar jadi gelembung chat, dan G3 kepanjangan (37 kata). G1 lolos.

## Berkas
- Naskah: hasil/naskah-T-55-20261218-autoaja-final.json
- SHA256: `2c8c35f3dfcec2d90a45a68089f8463b71fa335991dddb422702d1eb9eadd854`
- Sumber: hasil/sumber-T-55-20261218-autoaja.md
- Tema batch 3 (18/12): MITOS "Harus posting tiap hari" / CHECKLIST Rutinitas 10 menit sosmed tiap pagi / FAKTA postingan kolaborasi / TIPS Ajak pembeli tag akun tokomu. Keempat gambar sesuai tema.

## Hasil alat
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261218-autoaja-final.json` → `[]`, 0 temuan.
- `python3 alat/cek-naskah.py hasil/naskah-T-55-20261218-autoaja-final.json` → exit 2, "Pakai: python3 alat/cek-naskah.py <final.json> <index.html> [qc.json]". carousel/karya/T-55-20261218-autoaja belum ada. Struktur aku cek manual di bawah; alat wajib dijalankan setelah Desainer selesai.

## Tabel cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | Pola anti-slop | Ya, bersih | Gak ada pembuka pasaran, "Namun", "Anda", tanda pisah panjang. Daftar isi tiga gak ada. |
| 2 | Harga/promo/klaim produk/"terbaik" | Ya, gak ada | |
| 3 | Register kamu/gak/udah | Ya, konsisten | "Gak harus kok" (G1), "biar gak keasyikan scroll" (G2), "tokomu gak ditandai" (G4). Gak ada saja/tidak/sudah/Anda/lu. |
| 4 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "“Harus posting tiap hari”" (4), G2 "Pagi cuma punya 10 menit buat sosmed toko?" (8), G3 "Satu postingan bisa tampil di dua akun?" (7), G4 "Pembeli posting barangmu, tapi tokomu gak ditandai?" (7). G3 paling kuat buat orang asing. |
| 5 | Penutup spesifik | G1, G3, G4 ya; G2 **tidak** | G2 "Dari empat ini, mana yang belum pernah kamu coba?" bertabrakan dengan "Coba urutan ini…" (lihat perbaikan 1). |
| 6 | Struktur teks[0] wordmark, judul, isi, penutup, label terakhir | Ya | Semua diawali "autoaja.agency". G3 label "Sumber: TechCrunch 2021, Meta Developers" (40 karakter) elemen terakhir, sama persis dengan field `sumber`. G1, G2, G4 `sumber` kosong. |
| 7 | Caption 4 baris urut, maks 3 kalimat + 3–5 hashtag | Ya | 4 baris, masing-masing 3 kalimat + 5 hashtag, diakhiri pertanyaan. |
| 8 | Minimal 1 gambar bersumber, URL dibuka ulang | Ya (G3) | Lihat bagian Sumber. |
| 9 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat/algoritma | Ya, dengan catatan | G1 sengaja gak nyentuh algoritma/jangkauan. "10 menit" G2 = batas waktu yang disarankan ke pembaca (setel alarm sendiri), bukan statistik; aku nilai boleh tetap, gak perlu diganti "sebentar" (angkanya yang bikin saran ini konkret). G4 "orang yang lihat jadi tahu barangnya dari mana" itu fungsi tag, bukan klaim jangkauan. |
| 10 | Panjang isi+penutup (patokan 20–30, toleransi Sari 31–35) | G1 34, G4 33 ya; G3 **37** tidak; G2 checklist 42 | Perbaikan 3; G2 lihat catatan. |
| 11 | Gak ngulang sudut/kerangka hari lain | G1, G3, G4 ya; G2 **tidak** | Lihat Kemiripan sudut. |
| 12 | Tes baca keras | Ya, dua catatan kecil | Lihat bagian Tes baca keras. |
| 13 | Tanpa foto produk / gelembung chat | G1–G3 ya; G4 **tidak** | Perbaikan 2. |

## Sumber (dibuka ulang dengan WebFetch, 01/12/2026)

S1 https://techcrunch.com/2021/10/19/instagram-is-adding-collabs-new-music-features-for-reels-desktop-posting-and-more/ terbuka. Sarah Perez, 19 Okt 2021. Kutipan yang ketemu:
- "users can invite another account to be a collaborator from the tagging screen on Instagram" → mendukung "Kamu undang akun lain waktu menandai orang."
- "If the other person accepts, both accounts will appear in the post or the Reels header." → mendukung "Kalau undangannya diterima".
- "the post or Reel will appear on both their Profile Grids" → mendukung "tampil di profil kalian berdua".
- "it will have a shared view count, like count and comment thread" → mendukung "like dan komentar yang jadi satu".
- "Instagram describes this feature as a "test"" → batas: berita 2021, status uji coba.

S2 https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-facebook-login/collaboration terbuka. Dokumen API Meta for Developers. Kutipan yang ketemu:
- "You are able to accept or decline a collaboration invite."
- "only media created by other users where the user has been added and accepted as a collaborator"
- "Collaborative media supports Feed Image, Reels and Carousel objects." / "Stories is not supported."
- Dokumen ini GAK bilang postingan tampil di dua profil. Like dan komentar cuma muncul sebagai field (`total_like_count`, `total_comments_count`), bukan pernyataan "jadi satu".

Penilaian G3: klaim didukung, tapi dukungannya lemah. Cara kerja tampilan (dua profil, like dan komentar gabung) cuma ditopang berita 2021 waktu fitur masih "test". S2 bukan panduan pengguna; dia cuma membuktikan fitur kolaborasi masih ada sekarang dan undangan bisa diterima/ditolak. Label "Sumber: TechCrunch 2021, Meta Developers" jujur soal tahun dan jenis dokumen, dan caption 3 udah nulis batasnya ("jadi tampilan di aplikasimu bisa sedikit beda"). Dengan label dan caption itu, G3 **boleh lolos**. Jangan dinaikkan jadi klaim lebih kuat (mis. jumlah kolaborator, collab di story, atau "pasti nambah jangkauan"). Tiga URL help.instagram.com yang gagal dibuka dan about.instagram.com (404) udah benar gak dipakai.

## Kemiripan sudut
Dibanding hasil/eksperimen-jam-posting-tabel.md (khususnya 8/12, 14/12, 16/12), naskah T-54 8/12, 14/12, 16/12 autoaja, naskah T-55 17/12, 19/12, 20/12 autoaja.

- G1 (mitos posting tiap hari): judul baru. 8/12 G3 ("Akunmu kayak toko yang bukanya gak tentu?", saran jadwal tetap yang sanggup dijaga) gak bertentangan: G1 bilang gak wajib tiap hari, 8/12 bilang pilih jadwal yang sanggup. Isi "balas komentar dan chat yang masih nunggu" nyerempet 3/12 G4 dan 14/12 G4 (chat/komentar belum dibalas), tapi di sini perannya cuma pengganti posting, jadi masih lolos. Catatan Desainer: 14/12 G1, 16/12 G3, dan 20/12 G3 juga mitos berkutip, dan 20/12 G3 sama-sama "“… harus …”". Komposisi dan ilustrasi G1 harus beda dari ketiganya.
- G2 (checklist pagi): sudut "batasi waktu pakai alarm" baru. Tapi kerangkanya kembar dengan 14/12 G4 "Mau tutup toko, sosmed udah dicek belum?": sama-sama checklist rutinitas yang dijangkar ke jam toko ("Sebelum lampu toko dimatikan, coba cek ini:" vs "Coba urutan ini sebelum buka toko:"), 4 butir, penutup "Mana yang …" ("Mana yang paling sering kelewat di tokomu?" vs "Dari empat ini, mana yang belum pernah kamu coba?"). Butir "Unggah story soal jam buka hari ini" juga ngulang dua hal yang berdekatan: 16/12 G2 (jam buka di bio) dan 17/12 G1 (info yang cuma berlaku hari ini taruh di story), plus 14/12 butir "Story buat besok pagi". WAJIB diubah (perbaikan 1).
- G3 (collab): baru. Satu hari sama G4 dan dekat 20/12 G4 (checklist sebelum tag akun orang), semua seputar menandai. Catatan Desainer: jangan pakai ikon "@" atau layar tag yang sama di G3, G4, 19/12 G3, dan 20/12 G4.
- G4 (ajak pembeli tag): sesuai tema. Tetangga 19/12 G3 (UGC, "Pernah ada pembeli yang bikin konten soal tokomu?") dan 7/12 G3 (izin pajang chat pujian). Sudutnya beda (minta tag sebelum pembeli posting), jadi lolos dari sisi sudut. Satpam 19/12 udah minta ilustrasi 19/12 G3 jangan mirip G4 ini.

## Tes baca keras
- G2 "Coba urutan ini sebelum buka toko:" lalu "Dari empat ini, mana yang belum pernah kamu coba?". Kalau dibacain ke teman, kedengarannya aneh: tadi disebut urutan, terus ditanya yang mana belum dicoba, kayak daftar tips lepas. Ikut diganti di perbaikan 1.
- Caption 3 "Ini menurut TechCrunch (2021) dan dokumen Meta untuk developer, jadi tampilan di aplikasimu bisa sedikit beda." "Jadi" di sini bikin sebab-akibatnya kebalik (tampilan beda bukan gara-gara sumbernya). Arah (opsional): "Info ini dari berita TechCrunch 2021 dan dokumen Meta untuk developer. Tampilan di aplikasimu sekarang bisa sedikit beda." Tetap maks 3 kalimat.
- G3 "Kamu undang akun lain waktu menandai orang." Wajar, aman.
- G1 "Itu juga bagian dari ngurus sosmed toko." Kedengaran kayak orang ngomong, aman.

## Perbaikan WAJIB
1. **G2 kerangka + penutup + caption 2.** "Coba urutan ini sebelum buka toko:" dan "Dari empat ini, mana yang belum pernah kamu coba?" kembar dengan 14/12 G4, dan penutupnya gak cocok sama kata "urutan". Arah: lepas jangkar "sebelum buka toko" (pakai jangkar waktu lain yang belum dipakai, mis. sambil nunggu air mendidih/sebelum berangkat), ganti butir "Unggah story soal jam buka hari ini" dengan langkah yang belum muncul 14/12, 16/12, 17/12 (jangan story, jangan jam buka), dan bikin penutup yang nyambung ke urutan (mis. minta pembaca nyebut langkah yang mau ditambah atau dibuang), bukan pola "Mana yang …". Alarm 10 menit boleh tetap. Sesuaikan caption 2. Penulis yang nulis kalimatnya.
2. **G4 bentuk ajakan + caption 4.** "Coba minta terang-terangan waktu barang dikirim, misalnya “Kalau sempat foto, tandai @tokomu ya.”" Medium-nya gak disebut, jadi Desainer hampir pasti menggambarnya sebagai pesan WA/DM konfirmasi kirim, artinya gelembung chat (dilarang untuk autoaja). Arah: jangkar ajakannya ke benda fisik yang bisa digambar tanpa chat, mis. kartu kecil di dalam paket, stiker di kemasan, atau tulisan di nota. Kalimat ajakannya boleh tetap. Sesuaikan caption 4.
3. **G3 panjang 37 kata** (isi 28 + penutup 9), lewat batas 35. Pangkas isinya tanpa buang satu pun dari tiga syarat yang bersumber (undang waktu menandai, diterima, tampil di dua profil dengan like dan komentar gabung). Arah: buang kata yang gak bawa info, mis. "Kamu", "undangannya" jadi "diterima", "dengan … yang jadi satu" jadi "…, like dan komentarnya gabung". Label dan caption 3 jangan diubah isinya kecuali opsi tes baca keras.

## Catatan (gak wajib, dicek lagi di putaran 2)
- G2 checklist 42 kata, lebih berat dari checklist yang udah lolos (14/12 sekitar 28). Waktu ngerjain perbaikan 1, butirnya dipendekin sekalian.
- Caption 3 "jadi" (lihat tes baca keras).
- Desainer: G1 komposisi beda dari mitos 14/12, 16/12, 20/12; G3/G4 jangan ikon "@" atau layar tag kembar; G4 ilustrasi benda fisik (kartu/stiker/nota), tanpa gelembung chat dan tanpa foto produk.
- "10 menit" G2 tetap (saran, bukan statistik), asal gak ditambah klaim hasil (mis. "cukup buat naikin penjualan").
- Setelah desain: `python3 alat/cek-naskah.py hasil/naskah-T-55-20261218-autoaja-final.json carousel/karya/T-55-20261218-autoaja/index.html`.
- Putaran 2: jalankan ulang cek-bahasa dan catat SHA256 baru.
