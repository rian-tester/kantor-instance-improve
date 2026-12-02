# Satpam T-55-20261217 autoaja, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Hari 16 eksperimen (Kam 17/12; jam autoaja 08.34 / 11.52 / 16.13 / 19.37).
Naskah: hasil/naskah-T-55-20261217-autoaja-final.json
SHA256 putaran 2: 86a89a4f5576c707f0f79ceb8a9ac021bc3d16f1ce805799d3917907464da916 (putaran 1: e27d25ae3878c8c33cd98495cf5203230fad78b18995be4c5b97d7373374350f)
Lembar sumber: hasil/sumber-T-55-20261217-autoaja.md
Aturan: hasil/brief-T-54-penulis.md, hasil/brief-T-54-satpam.md, hasil/brief-T-55-penggantian.md (menang kalau bentrok), hasil/satpam-T-55-20261217-autoaja-putaran1.md.
Pembanding: hasil/eksperimen-jam-posting-tabel.md (2-16/12), hasil/eksperimen-jam-posting-batch3-20261201.md, hasil/naskah-T-55-2026121{8,9}-autoaja-final.json, hasil/naskah-T-55-2026122{0,1}-autoaja-final.json.

## Hasil mesin
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261217-autoaja-final.json` keluar `[]` (0 temuan).
- cek-naskah belum bisa jalan (butuh index.html desain). Struktur dicek manual. Desainer wajib menjalankan cek-naskah dengan index.html + qc.json.

## Putusan: BELUM LOLOS
G1 lolos. G3 lolos (tidak berubah). G2 dan G4 kena perbaikan wajib: G2 bertentangan dengan mitos 18/12, G4 kerangkanya kembar dengan 19/12 dan punya tiga pertanyaan yang saling tarik. Putaran berikut = putaran 3 (terakhir sesuai batas owner).

## Tabel cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur dan label sumber | Ya | teks[0] "autoaja.agency" di 4 gambar. G1 teks[4] "Sumber: Wikipedia, Instagram" = field `sumber` (sama persis, karakter per karakter). G2-G4 `sumber` "" tanpa label. Caption 4 baris urut, tiap baris 3 kalimat + 4-5 hashtag. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Story kemarin hilang, kok postingan feed masih ada?" 8. G2 "Tokomu punya tema posting tetap tiap Senin?" 7. G3 7. G4 "Hari paling ramai di tokomu, siapa yang datang?" 8. |
| 4 | Isi + penutup 20-30 kata | Ya | G1 6 + 11 + 10 = 27. G2 18 + 8 = 26. G3 25 + 7 = 32 (sama dengan putaran 1, diterima). G4 18 + 7 = 25. |
| 5 | Penutup spesifik | G1-G3 ya; G4 tidak | G4 "Beda paling jelas yang pernah kamu lihat apa?" menganggap pasti ada beda, padahal isi baru saja nanya "sama, atau beda jauh?". Lihat wajib 3. |
| 6 | Sumber dibuka ulang | Ya | S1 dibuka ulang WebFetch 1/12/2026, empat kutipan cocok (lihat bawah). |
| 7 | Gambar tanpa sumber bebas angka/klaim pasti/algoritma/saran jam | Ya | G2 saran, G3 pendapat lunak, G4 pertanyaan. |
| 8 | Tanpa harga/promo/klaim produk/"terbaik" | Ya | Tidak ada. |
| 9 | Register kamu/gak/aja | Ya, satu catatan | "kok", "gak", "aja", "cocoknya". Catatan: G4 dan caption 4 "Coba bandingkan", sedangkan 19/12 pakai "bandingin". Tidak salah, tapi kalau G4 ditulis ulang pilih yang santai. |
| 10 | PERTANYAAN tanpa baris pilihan valid? | Ya, dengan syarat | Brief cuma mengatur BENTUK pilihan kalau ada (satu kalimat tanya utuh), tidak mewajibkan pilihan. 13/12 "Siapa yang pegang sosmed tokomu?" juga pertanyaan terbuka. Syaratnya: satu pertanyaan jelas yang dijawab di komentar. G4 sekarang punya tiga (judul, isi, penutup), jadi belum memenuhi syarat ini. |
| 11 | Tanpa foto produk, tanpa gelembung chat | Ya | Catatan Desainer G3 dari putaran 1 tetap berlaku. |
| 12 | Tidak mengulang sudut hari lain | Tidak (G2, G4) | Lihat bagian Kemiripan sudut. |
| 13 | Tanpa coretan, tanpa tanda pisah panjang, kutip melengkung | Ya | Kutip “ ” di G3 dan caption 3. |
| 14 | Tes baca keras | Tidak, 2 kalimat (G2) | Lihat bagian Tes baca keras. |

## Sumber S1 (https://en.wikipedia.org/wiki/Instagram, dibuka ulang dengan WebFetch 1/12/2026)
- Pembuka: "...with each post accessible to others for 24 hours." Ketemu.
- Instagram Stories: "Images uploaded to a user's story expire after 24 hours." Ketemu.
- Features and tools: "Users can also "archive" their posts in a private storage area, out of visibility for the public and other users." Ketemu.
- Paragraf yang sama: "The move was seen as a way to prevent users from deleting photos that don't garner a desired number of "likes" or are deemed boring." Ketemu.
Penilaian: "Story hilang sendiri setelah 24 jam." didukung. "Postingan feed tetap ada di profil sampai kamu arsipkan atau hapus." simpulan yang wajar dari arsip-sebagai-pengganti-hapus; klaim "bisa dilihat orang" sudah dibuang (wajib 1 putaran 1 beres). Lembar sumber jujur soal batasnya. Caption 1 sudah disamakan.

## Perbaikan putaran 1, status
| Wajib putaran 1 | Status | Bukti |
|---|---|---|
| 1 G1 lunakkan klaim feed + caption + lembar sumber | Beres | Slide dan caption 1 "tetap ada di profil sampai kamu arsipkan atau hapus"; kutipan pembuka + konteks arsip ada di lembar sumber. |
| 2 G1 kata ke ~30 | Beres | 27 kata. |
| 3 G2 ganti judul | Beres | "Tokomu punya tema posting tetap tiap Senin?" tidak lagi kembar 5/12, 8/12, 20/12 (20/12 pagi sekarang "Info penting malah nyelip di ujung caption?"). |
| 4 G2 buang tempelan, rapikan, ~30 kata | Beres | "Kamu tinggal ngisi..." hilang; "kasih satu tema tetap buat tiap hari"; 26 kata. Tapi ada masalah baru, wajib 1-2. |
| 5 G4 ubah sudut dan bentuk | Sebagian | Pola 9/12 (waktu + baris pilihan + "sebut di komentar, sekalian X") hilang. Tapi bentuk baru kembar dengan 19/12 malam. Wajib 3. |
| 6 Lapor ke Sari soal sudut G2 | Belum terlihat di naskah/lembar sumber | Satpam ulang di bawah. |
| 7 Cek-bahasa ulang + SHA256 | Beres | Di atas. |

## Kemiripan sudut
- G1: aman. Tidak ada naskah 18-21/12 yang menjelaskan 24 jam story.
- G2 (tema tetap per hari):
  - Aman terhadap 5/12 "Tiap hari bingung mau posting apa?" dan 8/12 "caption dari nol", sudutnya sekarang beda.
  - BERTENTANGAN dengan 18/12 pagi MITOS "“Harus posting tiap hari”" yang isinya "Gak harus kok." G2 17/12 bilang "Coba kasih satu tema tetap buat tiap hari", caption 2 sama. Pengikut yang baca dua hari berturut-turut dapat dua pesan yang saling bantah: kemarin disuruh isi tiap hari, besoknya dibilang gak harus posting tiap hari.
  - Contoh "Senin cerita proses bikin" = isi 6/12 siang "Cuma posting barang jadi? Coba tunjukin proses bikinnya". Contoh "Kamis jawab pertanyaan pembeli" = isi 4/12 siang "Bingung bikin konten? Pembeli udah kasih pertanyaannya." Dua contoh dari dua postingan lama, jadi gambar ini terasa rangkuman tips lama, bukan ide baru.
- G3: aman terhadap 2-16/12. Catatan ke Sari: naskah 21/12 gambar 4 "Komentar “bagus kak” cuma kamu balas “makasih”?" kerangkanya kembar dengan G3 17/12 "Ditanya “harga?”, kamu cuma balas “DM aja”?" (kutipan komentar + "cuma balas" + kutipan balasan), penutupnya juga dekat ("Komentar “harga?” terakhir di akunmu dijawab gimana?" vs "Komentar terbaru di postinganmu mau kamu tanya balik apa?"). Karena 17/12 tayang duluan dan sesuai tema batch 3, yang diubah 21/12.
- G4 (hari ramai):
  - Aman terhadap 9/12 "Jam berapa chat tokomu paling rame?" dan 5/12; yang ditanya sekarang "siapa", bukan "kapan", dan tanpa baris pilihan.
  - KEMBAR dengan 19/12 malam PERTANYAAN "Aplikasi favoritmu juga yang paling bawa pembeli?" yang penutupnya "Sekarang bandingin sama aplikasi yang paling sering kamu buka tiap hari. Sama atau beda?". G4 17/12: "Coba bandingkan dengan hari paling sepi minggu lalu. ... sama, atau beda jauh?". Dua slot malam PERTANYAAN dalam tiga hari, sama-sama "bandingkan A dengan B, sama atau beda?". 19/12 diarahkan ke bentuk itu oleh Satpam 19/12 putaran 1, jadi yang diubah 17/12.

## Tes baca keras
1. G2 judul + isi: "Tokomu punya tema posting tetap tiap Senin? Coba kasih satu tema tetap buat tiap hari, ..." Kalau dibacakan, "tetap" dan "tiap" masing-masing muncul dua kali dalam dua kalimat pertama; kedengaran diulang. Caption 2 sama. Arah: "tetap" cukup sekali (di judul), isi pakai "satu tema buat ..." atau "temanya sendiri-sendiri".
2. G2 "Coba kasih satu tema tetap buat tiap hari" sekaligus kena bentrok 18/12 (lihat atas); perbaikannya satu paket dengan wajib 1.
3. G4: "Hari paling ramai di tokomu, siapa yang datang?" lalu "Coba bandingkan dengan hari paling sepi minggu lalu." lalu "Orang yang datang dan barang yang dibeli sama, atau beda jauh?" lalu "Beda paling jelas yang pernah kamu lihat apa?" Dibacakan ke teman, dia bakal bingung mau jawab yang mana: siapa yang datang, sama atau beda, atau beda paling jelas. "Minggu lalu" juga muncul tiba-tiba, judul gak membatasi ke minggu lalu.
Kalimat lain lolos baca keras: G1 dan G3 kedengaran kayak orang ngomong.

## Perbaikan WAJIB (Penulis merevisi, Satpam cek di putaran 3)
1. G2 isi "Coba kasih satu tema tetap buat tiap hari, misalnya ..." dan caption 2 "Coba kasih satu tema tetap buat tiap hari, ...": jangan menyiratkan posting tiap hari, karena 18/12 MITOS bilang "Gak harus kok". Arah: tema buat hari-hari kamu biasa posting (mis. "buat tiap hari kamu posting"). Sekalian buang "tetap" kedua dan "tiap" ganda (tes baca keras 1). Jumlah kata tetap sekitar 20-30.
2. G2 contoh "Senin cerita proses bikin dan Kamis jawab pertanyaan pembeli" mengulang isi 6/12 dan 4/12. Ganti minimal satu, sebaiknya dua, dengan isi yang belum pernah jadi gambar sendiri di 2-21/12. Arah tanpa fakta baru: barang yang baru masuk, kenalan sama orang yang jaga toko, atau cara pakai/merawat barang (hindari "cara milih" karena dekat 21/12 edukasi). Jangan pakai testimoni/konten pembeli (7/12, 19/12), stok habis (13/12), atau caption.
3. G4 isi + penutup + caption 4: buang kerangka "bandingkan A dengan B, sama atau beda?" (kembar 19/12 malam) dan sisakan SATU pertanyaan yang dijawab di komentar, yaitu jawaban judul "siapa yang datang". Isi boleh satu kalimat pendapat lunak tanpa angka/klaim yang membuka jawabannya (mis. tiap toko orangnya beda-beda), penutup minta pembaca cerita siapa yang paling sering datang di hari ramai tokonya. Jangan balik ke baris pilihan waktu (9/12), jangan "Coba ingat ..." (pola 7/12/19/12), jangan "sebut di komentar, sekalian X" (9/12). Pakai register santai.
4. Setelah revisi Satpam jalankan lagi cek-bahasa dan catat SHA256. G1 dan G3 jangan diubah.

## Catatan ke Sari (bukan tugas Penulis 17/12)
- Wajib 6 putaran 1 belum kelihatan: sudut G2 diganti dari judul kerja batch 3 "Jadwalin ide posting seminggu sekali duduk" ke "tema tetap per hari" karena judul kerja itu sama dengan 5/12. Jenis TIPS tetap.
- 21/12 gambar 4 "Komentar “bagus kak” cuma kamu balas “makasih”?" kembar kerangka dengan G3 17/12; ubah judul dan penutup 21/12 sebelum Satpam 21/12.
- 18/12 mitos "Harus posting tiap hari" dan G2 17/12 harus nyambung; setelah wajib 1, cek lagi bahwa 18/12 tidak membantah 17/12.
- Catatan putaran 1 soal 23/12 ("Cek DM aja") dan 23/12 malam + 25/12 siang (story) masih berlaku.
