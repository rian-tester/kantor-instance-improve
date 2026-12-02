# Satpam T-55-20261217 autoaja, putaran 3 (terakhir)

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Hari 16 eksperimen (Kam 17/12; jam autoaja 08.34 / 11.52 / 16.13 / 19.37).
Naskah: hasil/naskah-T-55-20261217-autoaja-final.json
SHA256 putaran 3: afa5f80e59abc62ee3d43863decf6bb5814933f5a4dacabe86426e93afeb46dd
Pembanding putaran 2: hasil/naskah-T-55-20261217-autoaja-final-putaran2.json, SHA256 86a89a4f5576c707f0f79ceb8a9ac021bc3d16f1ce805799d3917907464da916 (cocok dengan yang dicatat di lembar putaran 2).
Lembar sumber: hasil/sumber-T-55-20261217-autoaja.md
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-55-penggantian.md (menang kalau bentrok), hasil/satpam-T-55-20261217-autoaja-putaran2.md, kitab-bahasa/ATURAN.md, brand/brief.md, brand/selera-autoaja.md.
Pembanding sudut: hasil/eksperimen-jam-posting-tabel.md (2-16/12), hasil/eksperimen-jam-posting-batch3-20261201.md (17-31/12), hasil/naskah-T-55-2026121{8,9}-autoaja-final.json, hasil/naskah-T-55-2026122{0,1}-autoaja-final.json.

## Hasil mesin
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261217-autoaja-final.json` keluar `[]` (0 temuan).
- cek-naskah belum bisa jalan (butuh index.html desain). Struktur dicek manual di bawah. Desainer wajib menjalankan cek-naskah dengan index.html + qc.json.
- Kalimat pengganti di bawah sudah diuji: salinan naskah dengan pengganti terpasang (scratchpad Satpam, uji-pengganti-20261217-autoaja.json) dijalankan `cek-bahasa --json --naskah`, keluar `[]`. Itu uji Satpam, bukan berkas final; setelah Sari memasang pengganti, cek-bahasa dijalankan lagi di berkas final dan SHA256 baru dicatat.

## Putusan: BELUM LOLOS (putaran terakhir), dengan kalimat pengganti siap pakai
G1 dan G3 lolos (tidak berubah, dicocokkan per karakter). G4 lolos dengan catatan (satu kata disarankan diganti). G2 belum lolos: penutup "Tema ketiga" cacat logika, contoh "cara merawat" tidak cocok untuk UMKM makanan dan dekat isi 21/12, dan baca keras masih kena pengulangan. Sesuai batas owner (maks 3 putaran), Satpam tidak minta putaran 4. Sari pasang pengganti di bawah (atau serahkan dua versi), jalankan cek-bahasa ulang, catat SHA256, lalu serahkan ke owner dengan catatan jujur.

## G1 dan G3: dicocokkan dengan putaran 2
| Bagian | Sama persis? | Bukti |
|---|---|---|
| slide[0] G1 (5 elemen + field sumber) | Ya | "Story kemarin hilang, kok postingan feed masih ada?" / "Story hilang sendiri setelah 24 jam. Postingan feed tetap ada di profil sampai kamu arsipkan atau hapus." / "Coba taruh info yang cuma berlaku hari ini di story." / "Sumber: Wikipedia, Instagram" = field `sumber`. |
| caption baris 1 | Ya | Sama dengan putaran 2. |
| slide[2] G3 | Ya | "Ditanya “harga?”, kamu cuma balas “DM aja”?" + isi + penutup sama. |
| caption baris 3 | Ya | Sama dengan putaran 2. |
Yang berubah hanya slide[1], slide[3], caption baris 2 dan 4.

## Sumber S1 (https://en.wikipedia.org/wiki/Instagram, dibuka ulang dengan WebFetch 1/12/2026)
- Pembuka: "with each post accessible to others for 24 hours." Ketemu.
- Instagram Stories: "Images uploaded to a user's story expire after 24 hours." Ketemu.
- Features: "Users can also "archive" their posts in a private storage area, out of visibility for the public and other users." Ketemu.
- Paragraf arsip yang sama: "The move was seen as a way to prevent users from deleting photos that don't garner a desired number of "likes" or are deemed boring." Ketemu.
Penilaian sama dengan putaran 2: G1 didukung; "tetap ada di profil sampai kamu arsipkan atau hapus" simpulan wajar, batasnya jujur di lembar sumber. G2-G4 tanpa klaim fakta, sumber kosong.

## Tabel cek
| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur dan label sumber | Ya | teks[0] "autoaja.agency" di 4 gambar; G1 label = field `sumber`; G2-G4 `sumber` "" tanpa label; caption 4 baris urut gambar, tiap baris judul/isi/penutup + 4-5 hashtag. Caption 2 dan 4 sama dengan slide. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G2 "Hari posting tokomu udah ada temanya?" 5 kata. G4 "Hari paling ramai di tokomu, siapa yang datang?" 8 kata. |
| 4 | Isi + penutup sekitar 20-30 kata | Ya | G2 20 + 6 = 26. G4 15 + 10 = 25. |
| 5 | Penutup spesifik dan logis | G2 tidak; G4 ya | G2 "Tema ketiga buat tokomu kira-kira apa?" lihat wajib 1. G4 satu pertanyaan, jawab dari pengalaman sendiri. |
| 6 | Sumber dibuka ulang | Ya | S1, empat kutipan ketemu. |
| 7 | Gambar tanpa sumber bebas angka/klaim pasti/algoritma/saran jam | Ya | G2 saran, "Selasa"/"Sabtu" cuma contoh hari (lembar sumber menulis begitu), bukan saran jam/hari posting. G4 "Tiap toko jawabannya beda" pendapat lunak. |
| 8 | Tanpa harga/promo/klaim produk/"terbaik" | Ya | Tidak ada. |
| 9 | Register kamu/gak/aja | Ya | "udah", "kira-kira", "pas", "ramai sama" santai. Tidak ada saja/tidak/sudah/Anda/lu. Catatan kecil: 9/12 menulis "rame", 17/12 "ramai"; satu naskah konsisten "ramai", tidak masalah. |
| 10 | PERTANYAAN satu pertanyaan jelas | Ya | G4 judul dan penutup menanyakan hal yang sama (siapa yang datang di hari ramai); tidak ada lagi "sama atau beda" dan "beda paling jelas". Wajib 3 putaran 2 beres. |
| 11 | Tanpa foto produk, tanpa gelembung chat | Ya | Tidak ada di teks. Catatan Desainer di bawah. |
| 12 | Tidak mengulang sudut hari lain | G2 sebagian; G4 ya | Lihat Kemiripan sudut. |
| 13 | Tanpa coretan, tanpa tanda pisah panjang, kutip melengkung | Ya | Tidak ada tanda pisah panjang; kutip “ ” di G3. |
| 14 | Tes baca keras | G2 tidak; G4 lolos dengan catatan | Lihat Tes baca keras. |

## Kemiripan sudut
G2 (tema buat hari posting):
- 18/12 MITOS "“Harus posting tiap hari”" ("Gak harus kok."): TIDAK bertentangan lagi. "Temanya cukup buat hari yang biasa kamu pakai posting" mengakui orang tidak posting tiap hari. Wajib 1 putaran 2 beres. Caption 2 juga sudah tanpa "tiap hari".
- 5/12 "Tiap hari bingung mau posting apa?", 8/12 "Tiap posting, bingung nulis caption dari nol?", 20/12 "Info penting malah nyelip di ujung caption?": aman, judul dan sudut beda.
- 26/12 (DEFINISI penjadwalan konten, ANALOGI karyawan shift, MITOS konten terjadwal kaku, KESALAHAN jadwalin gak dicek ulang): aman. 26/12 soal menjadwalkan posting (alat dan kebiasaan cek), G2 soal isi tema per hari posting. Catatan ke Sari: Penulis 26/12 jangan memakai contoh "hari X tema Y".
- 4/12 (pertanyaan pembeli) dan 6/12 (proses bikin): contoh lama sudah dibuang. Wajib 2 putaran 2 beres.
- BARU: "Sabtu cara merawat barangnya" dekat 21/12 sore ANALOGI "Pedagang kue kasih icip, kamu kasih apa?", yang isinya "misalnya cara milih cat tembok" dan caption 3 21/12 "toko kue bisa berbagi cara nyimpen kue biar gak cepat keras". "Cara merawat/nyimpen barang" jadi muncul dua kali dalam lima hari sebagai contoh konten edukasi. Arahan putaran 2 memang menyebut "cara pakai/merawat" sebagai pilihan; saat itu Satpam belum menghitung caption 21/12. Ini koreksi Satpam, bukan salah Penulis.
- "Selasa barang yang baru masuk" dekat 13/12 malam "Udah posting, ternyata stoknya habis?" secara tema stok, tapi sudutnya beda (barang datang vs barang habis). Aman.

G4 (siapa yang datang di hari ramai):
- 9/12 malam "Jam berapa chat tokomu paling rame?": aman, yang ditanya "siapa", bukan "jam", tanpa baris pilihan.
- 19/12 malam "Aplikasi favoritmu juga yang paling banyak bawa pembeli?" ("bandingin ... Sama atau beda?"): aman, kerangka bandingkan dibuang. Wajib 3 putaran 2 beres.
- 13/12 siang "Siapa yang pegang sosmed tokomu?" juga PERTANYAAN "siapa", tapi soal pengurus akun, bukan pembeli. Selisih empat hari, aman; Desainer jangan memakai komposisi/ilustrasi yang sama dengan 13/12.

## Tes baca keras
1. G2 judul + isi: "Hari posting tokomu udah ada temanya? Temanya cukup buat hari yang biasa kamu pakai posting, ..." Kalimat pertama ditutup "temanya", kalimat kedua dibuka "Temanya". "Hari" dan "posting" juga muncul lagi di kalimat kedua. Dibacakan ke teman, kedengaran seperti mengulang judul. Ini jenis masalah yang sama dengan putaran 2 ("tetap/tiap" ganda). "Temanya cukup buat ..." juga bisa ditangkap "temanya sudah cukup" (memadai), bukan "cukup dibikin buat". Catatan: diucapkan, "temanya" (tema) mirip "temannya" (teman); di gambar aman karena dibaca, konteks "hari posting" menjelaskan.
2. G2 penutup "Tema ketiga buat tokomu kira-kira apa?" Contoh di isi cuma dua hari, jadi "ketiga" mengandaikan pembaca punya (atau harus punya) hari posting ketiga. Pembaca yang posting dua kali seminggu tidak bisa menjawab, dan pembaca yang belum punya tema sama sekali (sasaran judul) juga tidak nyambung. Penutup juga belum mengajak cerita dari pengalaman sendiri (ATURAN 8).
3. G2 "Sabtu cara merawat barangnya": untuk UMKM makanan (audiens autoaja, mis. 16/12 foto makanan, 20/12 "Sambal cumi") "merawat" tidak pas; makanan disimpan, bukan dirawat. Ditambah dekat dengan 21/12 (lihat atas).
4. G4: "Hari paling ramai di tokomu, siapa yang datang? Tiap toko jawabannya beda. Ada yang ramai sama pekerja kantor, ada yang sama anak sekolah. Di tokomu, yang paling sering datang pas hari ramai siapa?" Kedengaran kayak orang ngomong; satu pertanyaan. Dua catatan:
   - "datang" cocok untuk toko fisik, kurang cocok untuk toko online, padahal caption 4 memakai #JualanOnline. "belanja" berlaku untuk dua-duanya.
   - Contoh "pekerja kantor"/"anak sekolah" tidak membocorkan jawaban pembaca (jawabannya tetap tentang tokonya sendiri), tapi bisa menggiring jawaban ke dua kelompok itu. Masih wajar sebagai pancingan; Desainer jangan membuatnya tampil seperti tombol pilihan (itu pola 9/12).
G1 dan G3 lolos baca keras (sama dengan putaran 2).

## Perbaikan WAJIB, dengan kalimat pengganti siap pakai
Putaran terakhir: Sari yang memasang (bukan dikembalikan ke Penulis untuk putaran 4). Jumlah kata dan cek-bahasa sudah diuji Satpam.

1. G2 isi, ganti
   "Temanya cukup buat hari yang biasa kamu pakai posting, misalnya Selasa barang yang baru masuk dan Sabtu cara merawat barangnya."
   jadi
   "Coba kasih tema buat hari-hari itu, misalnya Selasa produk baru dan Sabtu kenalan sama orang di balik tokomu."
   Alasan: buang "temanya. Temanya" dan pengulangan "hari/posting"; "hari-hari itu" menunjuk hari posting di judul, jadi tetap tidak menyiratkan posting tiap hari (aman terhadap 18/12); "produk baru" pas untuk makanan dan barang; "kenalan sama orang di balik toko" belum pernah jadi gambar di 2-31/12 dan tidak dekat 21/12 (edukasi), 7/12/19/12 (konten pembeli) atau 13/12 (stok habis / siapa pegang sosmed).
2. G2 penutup, ganti
   "Tema ketiga buat tokomu kira-kira apa?"
   jadi
   "Tema pertama yang mau kamu coba apa?"
   Alasan: tidak mengandaikan jumlah hari posting, bisa dijawab pembaca yang belum punya tema, dan jawabannya dari tokonya sendiri.
   Jumlah kata G2 baru: 17 + 7 = 24.
3. Caption baris 2, ganti kalimat kedua dan ketiga supaya sama dengan slide:
   "Hari posting tokomu udah ada temanya? Coba kasih tema buat hari-hari itu, misalnya Selasa produk baru dan Sabtu kenalan sama orang di balik tokomu. Tema pertama yang mau kamu coba apa? #IdeKonten #UMKM #KontenUMKM #UMKMIndonesia #autoaja"
4. Lembar sumber: catatan gambar 2 diperbarui (contoh "barang yang baru masuk" dan "cara merawat barangnya" diganti "produk baru" dan "kenalan sama orang di balik tokomu", alasan dekat 21/12). Tanpa fakta baru.

## Saran (bukan syarat lolos), G4
5. Ganti "datang" jadi "belanja" di judul, penutup dan caption 4, supaya cocok untuk toko online (#JualanOnline):
   - Judul: "Hari paling ramai di tokomu, siapa yang belanja?" (8 kata)
   - Penutup: "Di tokomu, yang paling sering belanja pas hari ramai siapa?"
   - Caption 4: "Hari paling ramai di tokomu, siapa yang belanja? Tiap toko jawabannya beda, ada yang ramai sama pekerja kantor, ada yang sama anak sekolah. Di tokomu, yang paling sering belanja pas hari ramai siapa? #UMKM #JualanOnline #UMKMIndonesia #autoaja"
   Kalau tidak dipasang, G4 tetap boleh jalan; catat di serahan ke owner.

## Status perbaikan putaran 2
| Wajib putaran 2 | Status | Bukti |
|---|---|---|
| 1 G2 jangan siratkan posting tiap hari, buang "tetap/tiap" ganda | Beres sebagian | Bentrok 18/12 beres. "tetap/tiap" hilang, tapi muncul ulangan baru "temanya. Temanya" (wajib 1 di atas). |
| 2 G2 ganti contoh 6/12 dan 4/12 | Beres, dengan koreksi Satpam | Dua contoh diganti; "cara merawat" ternyata dekat 21/12 dan kurang pas untuk makanan (wajib 1). |
| 3 G4 buang kerangka bandingkan, sisakan satu pertanyaan | Beres | Lihat cek 10. |
| 4 cek-bahasa ulang + SHA256, G1/G3 tidak diubah | Beres | `[]`, SHA256 di atas, G1/G3 sama persis. |

## Langkah Sari setelah memasang pengganti
1. Pasang wajib 1-3 (dan saran 5 kalau setuju) di hasil/naskah-T-55-20261217-autoaja-final.json; simpan salinan versi ini sebagai -final-putaran3.json kalau mau dibandingkan.
2. Jalankan `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261217-autoaja-final.json` dan `sha256sum` berkas itu, catat di task.
3. Serahkan ke owner dengan catatan jujur: Satpam 3 putaran tidak meloloskan versi Penulis; versi yang diserahkan memakai kalimat pengganti Satpam yang belum dicek Satpam di berkas final (hanya diuji di salinan).
4. Desainer: cek-naskah dengan index.html + qc.json. Kalau Desainer mengubah kalimat, Satpam cek ulang sebelum render/penilaian.

## Catatan ke Sari (di luar 17/12)
- 26/12: jangan pakai contoh "hari X diisi tema Y" supaya tidak kembar G2 17/12.
- Catatan putaran 2 soal 21/12 gambar 4 ("Komentar “bagus kak” cuma kamu balas “makasih”?" kembar kerangka dengan G3 17/12) masih berlaku: naskah 21/12 yang ada sekarang belum berubah.
- Catatan 23/12 ("Cek DM aja" dan story) sudah diganti di tabel batch 3; tetap cek naskahnya waktu ditulis.
