# Satpam T-55-20261222 autoaja, putaran 2 (ringan)

Tanggal cek: 2/12/2026. Sesi Satpam terpisah dari Penulis. Hari 21 eksperimen (Sel 22/12).
Naskah: hasil/naskah-T-55-20261222-autoaja-final.json
SHA256: 88969c840867ef648dde094073cef1a789fc410aeb1963a05cc05502e0df05f3 (dicek `sha256sum`, cocok dengan 88969c84... yang disebut Sari)
Pembanding putaran 1: hasil/naskah-T-55-20261222-autoaja-final-putaran1.json (SHA256 8438249d...)
Lembar sumber: hasil/sumber-T-55-20261222-autoaja.md
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-55-penggantian.md, kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, brand/brief.md, hasil/satpam-T-55-20261222-autoaja-putaran1.md.

## Putusan: LOLOS DENGAN CATATAN
Semua pengganti putaran 1 terpasang persis. cek-bahasa `[]`. Sumber dibuka ulang dan masih mendukung. Aturan 3 (gaul per kalimat) gak dilanggar (alasan di bawah). Catatannya cuma satu saran opsional di kalimat pilihan G1. Saran itu gak menahan, dan kalau dipakai, G1 harus dirender ulang.

## Hasil mesin
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261222-autoaja-final.json` dijalankan 2/12/2026 pada berkas SHA256 88969c84...: hasilnya `[]` (0 temuan).
- Naskah uji Satpam (saran opsional G1 dipasang, sisanya sama persis dengan final): /tmp/claude-1001/-home-kantor-kantor/240637ea-4a17-58ac-9ce2-5c4bc2e51267/scratchpad/uji-20261222-autoaja-p2.json, SHA256 79775459ef84c8e4e59c513d8bb50b72c1d94b9a3e93e4da408ae57a8632675e. cek-bahasa `--json --naskah` hasilnya `[]`. Ini cuma uji, bukan berkas final.

## Cocokkan pengganti putaran 1 (satu per satu)
| No | Pengganti | Terpasang persis? | Bukti di final |
|---|---|---|---|
| W1 | Baris S2 di lembar sumber | Ya | Baris "S2 (pendamping, tidak jadi label) / Gambar 3 / https://about.instagram.com/features/stories ... / 1/12/2026 / "You can choose to share your Stories with all your followers or your Close Friends list" / ..." sama kata per kata dengan usulan putaran 1. |
| W1b | Kolom batas S1 | Ya | "Tidak menjamin tampilan/aturan Desember 2026 sama." udah hilang, diganti "Bentuk sekarang di slide 3 didukung S2; aturan privasi daftar hanya dikunci ke 2018." Titik koma ada di lembar sumber, bukan teks publik, jadi gak dihitung. |
| W2 | Penutup G1 (slide 1, teks[4]) | Ya | "Urusan apa yang bikin pembelimu langsung nelpon?" Kata "lagi" udah hilang. |
| W3a | Butir 3 G4 (slide 4, teks[4]) | Ya | "Stiker paket bernama lama udah disiapin gantinya?" |
| W3b | Caption baris 4, kalimat 1 | Ya | "Kalau mau ganti nama akun toko, coba pastikan nama barunya gampang diketik orang yang cuma dengar sekali, pengikut udah dikabari, dan stiker paket bernama lama udah disiapin gantinya." Kalimat 2 dan 3 caption 4 gak berubah. |
| A | G2 isi (slide 2, teks[2]) | Ya | "...tapi kamu bisa ceritain masalah yang diberesin barang itu." |
| A2 | Caption baris 2 | Ya | "Yang bisa diceritain itu masalah yang diberesin barang itu, misalnya ..." |
| - | Bagian lain berubah? | Tidak | Dibandingkan dengan berkas putaran 1: selain enam titik di atas, judul, isi, label sumber, field `sumber`, hashtag, dan urutan caption sama persis. |

Desain (carousel/karya/T-55-20261222-autoaja/index.html): kalimat baru W2, W3a, A, dan kalimat pilihan G1 ketemu. Kalimat lama ("apa lagi yang", "udah dicatat", "yang dia beresin") gak ada lagi. Desainer gak mengubah kalimat.

## Sumber (dibuka ulang Satpam dengan WebFetch, 2/12/2026)
- S1 about.instagram.com/blog/announcements/curate-instagram-stories-for-close-friends-only: tanggalnya "November 30, 2018". Dua kalimat ketemu: "When you share to Stories, you’ll see the option to share with just the people on your close friends list." dan "Only you can see your close friends list and no one can request to be added." Cocok dengan label slide 3 dan caption 3.
- S2 about.instagram.com/features/stories: kalimat "You can choose to share your Stories with all your followers or your Close Friends list" ketemu. Halaman ini gak punya tanggal, tapi ada artikel terkait "Complete 2026 Guide". Mendukung bentuk sekarang di isi slide 3.
- S1b macrumors.com (Tim Hardwick, Friday November 30, 2018): "allows you to share stories with a select group of people rather than all your followers" dan "Close Friends is a private list, so other users can't see it in your profile or request to be added to it" ketemu.
- Kesimpulan: klaim slide 3 dan caption 3 punya sumber yang terbaca. Gak ada klaim baru di putaran ini.

## Tabel cek
| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` pada SHA256 88969c84... |
| 2 | Struktur + label sumber | Ya | Gak berubah dari putaran 1. teks[0] "autoaja.agency" ada di 4 gambar. Field `sumber` G3 sama persis dengan elemen terakhir. Caption 4 baris, urut G1-G4. |
| 3 | Judul maks 8 kata | Ya | Gak berubah (7/7/6/8). |
| 4 | Isi + penutup sekitar 20-30 kata | Ya | G1 7+16+7 = 30. G2 25+7 = 32. G3 24+7 = 31. G4 9+6+7+7 = 29. |
| 5 | Penutup spesifik dan gak menggiring | Ya | G1 "Urusan apa yang bikin pembelimu langsung nelpon?" sekarang terbuka. |
| 6 | Sumber dibuka sendiri dan mendukung | Ya | Lihat bagian Sumber. |
| 7 | Gambar tanpa sumber bebas angka/klaim pasti | Ya | Gak berubah. |
| 8 | Tanpa harga/promo/"terbaik" | Ya | - |
| 9 | Register kamu/gak/udah/aja | Ya | Gak ada saja/tidak/sudah/Anda/lu/nggak. "disiapin", "diberesin", dan "diceritain" seragam pakai akhiran -in. "ditambahkan" (caption 3) dan "diganti" (G4) adalah bentuk baku yang wajar dalam bahasa ngobrol, jadi gak dihitung campur ejaan. |
| 10 | Aturan 3: maks 1 ekspresi gaul per kalimat | Ya, gak melanggar | Lihat bagian Aturan 3. |
| 11 | Tes baca keras | Ya, 1 saran opsional | Lihat bagian Tes baca keras. |
| 12 | Tanpa tanda pisah panjang, kutip rapi | Ya | Gak ada "—" atau tanda kutip di teks publik. |

## Aturan 3 (permintaan Kritikus)
Bunyi aturan: "Pakai gaul secukupnya, maksimal satu ekspresi per kalimat. Pilih satu ejaan dan pakai sampai selesai. Gaul tidak membuat kata laporan jadi alami."
Pembuka ATURAN.md: "Sapaan dan pilihan aja/saja, gak/tidak, kamu/lu tetap ikut suara brand."

Penilaian Satpam:
- "gak" itu register yang diwajibkan brief (brief-T-54-penulis.md: "Register: kamu, gak, udah"), bukan ekspresi gaul. ATURAN.md sendiri menaruh gak/tidak di luar aturan 3. Jadi "gak" gak dihitung.
- Bentuk kerja sehari-hari dengan akhiran -in atau awalan nge-/n- ("ceritain", "diberesin", "ngetik", "nelpon") itu tata bahasa ngobrol, sesuai "bahasa UMKM sehari-hari" di brand/brief.md. Itu bukan ekspresi tempelan, kiasan, atau slang. Yang dimaksud "ekspresi" di aturan 3 (dan yang dihitung alat untuk aturan 3) adalah tempelan seperti "nahh", "gila sih", "cuy", "gaskan", "mantul", serta kiasan seperti "auto X", "nendang", "bocor". Kalau "nelpon" dihitung gaul, padanannya "menelepon" malah melanggar register "bahasa sehari-hari" brand.
- G2 kalimat 1 "Peniti atau kancing memang gak mencolok di layar, tapi kamu bisa ceritain masalah yang diberesin barang itu." Ekspresi gaul: 0. Register: gak, ceritain, diberesin. Tes baca keras: kedengeran kayak orang ngomong. Gak melanggar.
- Kalimat pilihan G1 "Kalau barangnya rusak atau pesanannya pakai ukuran khusus, pembelimu lebih sering ngetik panjang atau langsung nelpon?" Ekspresi gaul: 0. Register: ngetik, nelpon. Gak melanggar.
- Ejaan konsisten: cuma "gak" (gak ada ga/nggak). Akhiran -in seragam.
- Kesimpulan: gak ada kalimat pengganti wajib untuk aturan 3.

## Tes baca keras (G1, permintaan Kritikus)
Kalau G1 dibacakan utuh: "Urusan ribet, pembelimu pilih chat atau telepon? Buat tanya stok, chat mungkin udah cukup. Kalau barangnya rusak atau pesanannya pakai ukuran khusus, pembelimu lebih sering ngetik panjang atau langsung nelpon? Urusan apa yang bikin pembelimu langsung nelpon?"
- Ada tiga pertanyaan: judul, pilihan, dan penutup. Gambar PERTANYAAN memang wajib punya judul tanya, pilihan berupa satu kalimat tanya utuh (brief Satpam no. 8), dan penutup tanya (ATURAN 8). Jadi tiga pertanyaan itu bawaan format, bukan pelanggaran. Fungsinya juga beda: judul membuka topik, pilihan menyempitkan ke urusan ribet, dan penutup minta contoh dari pengalaman pembaca. Gak menahan.
- Panjang kalimat pilihan: Satpam menghitung 16 kata, bukan 19 ("Kalau barangnya rusak atau pesanannya pakai ukuran khusus," 8 + "pembelimu lebih sering ngetik panjang atau langsung nelpon?" 8). Kalimatnya terbaca dalam satu napas. Gak menahan.
- Yang sedikit berat: "pembelimu" muncul 3 kali dan "langsung nelpon" 2 kali dalam empat kalimat. Ini saran, bukan wajib.

## Saran OPSIONAL (gak menahan, udah diuji cek-bahasa `[]`)
S-G1. SLIDE 1 (G1), teks[3] kalimat pilihan. Kalau diganti, G1 WAJIB dirender ulang.
   Dari: "Kalau barangnya rusak atau pesanannya pakai ukuran khusus, pembelimu lebih sering ngetik panjang atau langsung nelpon?"
   Jadi: "Kalau barangnya rusak atau ukurannya khusus, pembelimu ngetik panjang atau langsung nelpon?"
   12 kata, dan total isi + penutup G1 jadi 26. Kalimat ini dari usulan Kritikus, dengan "panjang" dipertahankan supaya tetap kontras dengan chat pendek untuk tanya stok. Maknanya gak berubah dan gak ada fakta baru.
   Caption 1 gak perlu ikut diganti. Caption tetap pakai "pesanannya pakai ukuran khusus", dan itu gak bentrok.
   Rekomendasi Satpam: gak usah diganti kalau render putaran sekarang udah lolos Kritikus di sisi muat teks. Pakai saran ini cuma kalau Kritikus atau Desainer butuh panel emas lebih pendek.
Gak ada saran untuk G2, G3, dan G4. Gak ada perubahan caption.

## Langkah berikutnya
- Naskah final SHA256 88969c84... boleh lanjut ke desain/Kritikus apa adanya.
- Kalau saran S-G1 dipakai: pasang persis di hasil/naskah-T-55-20261222-autoaja-final.json teks[3] slide 1, jalankan lagi `python3 alat/cek-bahasa.py --json --naskah ...` dan `sha256sum`, lalu render ulang G1 saja. Satpam gak perlu putaran 3 kalau kalimatnya sama persis dengan di atas. Hasil yang diharapkan sama dengan naskah uji: SHA256 79775459... kalau baris dan format JSON-nya identik. Kalau SHA beda, cukup cocokkan teks[3].
