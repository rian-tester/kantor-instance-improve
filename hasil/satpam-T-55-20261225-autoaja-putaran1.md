# Satpam T-55-20261225 autoaja, putaran 1

Tanggal cek: 2/12/2026. Satpam memeriksa di sesi terpisah dari Penulis. Hari 24 eksperimen (Jum 25/12, jam autoaja 06.33 / 11.16 / 16.49 / 19.48).
Naskah: hasil/naskah-T-55-20261225-autoaja-final.json
SHA256: 61f5bbc9b38ba469df81f7e1802a06f2f998844718c56d6c6b34304a60b4c82a
Salinan yang diperiksa: hasil/naskah-T-55-20261225-autoaja-final-putaran1.json (SHA256 sama persis, dicek `sha256sum`).
Lembar sumber: hasil/sumber-T-55-20261225-autoaja.md
Aturan: hasil/brief-T-54-satpam.md, hasil/brief-T-54-penulis.md, hasil/brief-T-55-penggantian.md (menang kalau bentrok), tema hasil/eksperimen-jam-posting-batch3-20261201.md, kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, .claude/skills/anti-slop-indo/SKILL.md, brand/brief.md, brand/selera-autoaja.md, brand/sistem-desain-autoaja.md (Pedoman suara). brand/pasangan-bahasa.md belum ada (berkasnya gak ketemu), jadi gak ada bank pasangan milik owner yang bisa dicocokkan.

## Putusan: BELUM LOLOS (6 wajib, semuanya tambalan kecil)
Isi fakta G4 cocok dengan sumber yang aku buka sendiri, dan tanpa promo, harga, gelembung chat, atau foto produk. Mesin `[]`. Yang menahan:
1. G1 checklist isinya pas tiga butir tanya tanpa pengantar. Pola anti-slop 6 ("tiap daftar isinya pas 3"), dan kerangkanya kembar dengan 22/12 G4.
2. Penutup G4 "Kalau libur, tokomu buka lagi hari apa?" mengulang butir G1 ("tanggal buka lagi") di hari yang sama. Penutupnya jadi gak khas G4.
3. Logika G2: alasannya "pelanggan WhatsApp belum tentu ngikutin Instagram", tapi solusi pertamanya "tulis di bio" (Instagram). Kalau dibacakan, orang bakal tanya "lho, kan mereka gak buka Instagram?".
4. G3 "Sebelum libur, coba jadwalkan" tayang 25/12 jam 16.49, padahal hari itu sudah libur nasional. Buat toko yang sudah tutup, sarannya telat.
5. Label G4 "Sumber: detikNews, SKB 3 Menteri 2026": "SKB" belum dijelaskan, dan labelnya kebaca seolah kita membaca dokumen SKB. Yang kebaca cuma berita detik.
6. Caption 4 menyebut "24 Desember sebagai cuti bersama" tanpa batas sumber. Detik menulis cuti bersama buat swasta "bersifat fakultatif atau pilihan". Buat pemilik UMKM, kalimat ini bisa kebaca seolah 24/12 wajib libur. Buang bagian itu (gak dibutuhkan buat G4).
Kalimat yang kena di bawah setengah, jadi cukup ditambal, gak perlu ditulis ulang. Semua pengganti udah dipasang di naskah uji dan dicek `[]`.

## Hasil mesin
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261225-autoaja-final.json` (Satpam, 2/12/2026): `[]`, 0 temuan, pada berkas SHA256 61f5bbc9...
- cek-naskah belum bisa jalan karena carousel/karya/T-55-20261225-autoaja/index.html belum ada. Struktur aku cek manual. Desainer wajib jalankan cek-naskah setelah index.html + qc.json ada.
- Naskah uji (semua wajib dipasang): /tmp/claude-1001/-home-kantor-kantor/240637ea-4a17-58ac-9ce2-5c4bc2e51267/scratchpad/uji-pengganti-20261225-autoaja-p1.json, SHA256 069d9a8c96dae608f7179347f399e82ba71a97d586a01842d3043615daf986bc, `cek-bahasa --json --naskah`: `[]`. Ini uji Satpam, bukan berkas final.

## Tabel cek
| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur dan label sumber | Ya (manual) | teks[0] "autoaja.agency" di 4 gambar. G4 elemen terakhir "Sumber: detikNews, SKB 3 Menteri 2026" (37 karakter) sama persis dengan field `sumber`. G1-G3 `sumber` "" tanpa label. Caption 4 baris urut G1-G4. Tipe checklist/kesalahan/tips/pertanyaan cocok dengan tema batch 3 tanggal 25/12. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Libur akhir tahun, info tutupnya udah lengkap?" 7. G2 "Info libur cuma di story, pesanan tetap masuk?" 8 (pas batas). G3 "Tokomu libur, akunnya ikut libur juga?" 6. G4 "Tokomu buka atau libur hari ini?" 6. Semuanya pertanyaan/kejadian. |
| 4 | Isi + penutup sekitar 20-30 kata | Ya | Sekarang: G1 22+8 = 30, G2 22+7 = 29, G3 22+7 = 29, G4 23+7 = 30. Setelah wajib: G1 25+8 = 33, G2 26+7 = 33, G3 20+7 = 27, G4 23+7 = 30. Sedikit lewat di G1/G2; Desainer cek muat. |
| 5 | Penutup spesifik | Sebagian | G1 "Mana yang belum ada di info libur tokomu?", G2 "Pelanggan siapa yang perlu kamu kabari duluan?", G3 "Cerita asal nama tokomu udah pernah kamu posting?" nyambung. G4 "Kalau libur, tokomu buka lagi hari apa?" ngulang G1 (wajib 2). |
| 6 | Sumber dibuka sendiri dan mendukung | Ya untuk isi G4 dan caption 4 bagian 25/12; Tidak untuk label (wajib 5) dan batas cuti bersama (wajib 6) | Lihat bagian Sumber. |
| 7 | Gambar tanpa sumber bebas angka, statistik, sebab-akibat pasti, algoritma, saran jam | Ya | G1-G3 cuma saran/pertanyaan. "belum tentu", "bisa kelewat" bentuk lunak. Gak ada jam buka angka. |
| 8 | Tanpa harga, promo, klaim produk, "terbaik" | Ya | Gak ada diskon libur, harga, atau Auto Aja. |
| 9 | Register kamu/gak/udah/aja | Ya | Dipakai: kamu, gak, udah, ngikutin, nebak, kabari, cuma. Gak ada saja/tidak/sudah/Anda/lu. "jadwalkan" (G3, caption 3) dan "jadwalin" (20/12) dua-duanya wajar, bukan campur register. |
| 10 | Tanpa foto produk, gelembung chat, coretan | Ya (teks) | Gak ada kutipan chat/komentar, mockup DM, atau topik memotret. "chat" di G1/G2 cuma kegiatan. Lihat Catatan Desainer. |
| 11 | Gak mengulang sudut/kerangka | Tidak (G1), ada catatan lain | Lihat Kemiripan. |
| 12 | Tes baca keras | 2 kalimat wajib, 2 saran | Lihat Tes baca keras. |
| 13 | Tanpa tanda pisah panjang, kutip rapi | Ya | Gak ada "—" atau tanda kutip. |
| 14 | Istilah dijelaskan | Tidak (label G4) | "SKB" di label belum dijelaskan (wajib 5). Di caption 4 sudah ditulis "surat keputusan bersama (SKB)". "bio", "story" umum di akun ini. |
| 15 | Nada netral di hari Natal | Ya | G4 cuma menyebut "libur nasional Natal" sebagai fakta kalender, tanpa ucapan, tanpa klaim agama, tanpa ajakan dagang di hari raya. Netral. Lihat Catatan Desainer soal simbol. |

## Sumber (dibuka ulang Satpam dengan WebFetch, 2/12/2026)
S1, https://news.detik.com/berita/d-8237588/kalender-libur-nasional-dan-cuti-bersama-2026-cek-tanggal-tanggalnya
- Judul "Kalender Libur Nasional dan Cuti Bersama 2026, Cek Tanggal-tanggalnya!", Kanya Anindita Mutiarasari, Senin 01 Des 2025 15:06 WIB. Cocok dengan lembar sumber.
- Libur nasional: "Jumat, 25 Desember 2026: Kelahiran Yesus Kristus(Natal)" ketemu. Gak ada baris 24 Desember di bagian libur nasional.
- Cuti bersama: "Kamis, 24 Desember 2026: Natal" ketemu.
- Dasar: SKB Menteri Agama, Menteri Ketenagakerjaan, dan Menteri PANRB tentang libur nasional dan cuti bersama 2026. Nomor yang disebut 1497 Tahun 2025, 2 Tahun 2025, 5 Tahun 2025, dan 1497 memang tertulis dua kali. Penulis benar gak memakai nomor.
- Batas yang Penulis belum catat: buat perusahaan swasta, cuti bersama "bersifat fakultatif atau pilihan"; "Saat cuti bersama, PNS/ASN juga libur mengikuti jadwal pemerintah." Ini dasar wajib 6.

S2 (pembanding), https://www.kompas.tv/info-publik/661023/sisa-libur-nasional-dan-cuti-bersama-2026-mulai-mei-ini-daftarnya-menurut-skb-3-menteri
- "5 April 2026, 17:05 WIB". "Kamis, 24 Desember 2026: Cuti bersama Hari Raya Natal" dan "Jumat, 25 Desember 2026: Hari Raya Natal" ketemu persis. Menyebut "Surat Keputusan Bersama (SKB) 3 Menteri". Sejalan dengan S1.

Setneg: gak aku coba lagi (Penulis sudah timeout 3 kali). Dua media sepakat soal 25/12, jadi klaim G4 cukup kuat buat konten edukasi, dengan catatan sumbernya media, bukan dokumen SKB.

Penilaian per kalimat:
- G4 isi "Hari ini 25 Desember, libur nasional Natal menurut keputusan tiga menteri soal libur 2026." Didukung S1 dan S2. "keputusan tiga menteri" ringkasan jujur dari "SKB 3 Menteri". Lolos. Syarat: hanya benar kalau tayang 25/12 (lihat Catatan ke Sari).
- G4 isi "Ada toko yang tutup, ada juga yang tetap buka." Kalimat umum, bukan data, gak butuh sumber. Lolos.
- G4 label "Sumber: detikNews, SKB 3 Menteri 2026". Menyiratkan dokumen SKB ikut jadi sumber yang dibaca, padahal cuma berita detik; singkatan SKB gak dijelaskan di slide. WAJIB 5.
- Caption 4 "Menurut detikNews (1 Desember 2025), surat keputusan bersama (SKB) tiga menteri soal libur 2026 menetapkan 25 Desember sebagai libur nasional Natal ..." Bagian 25/12 lolos. Bagian "dan 24 Desember sebagai cuti bersama" benar, tapi tanpa batas "fakultatif buat swasta". WAJIB 6.

## Kemiripan sudut dan kerangka
Pembanding: tabel judul 2-16/12 (hasil/eksperimen-jam-posting-tabel.md), semua naskah autoaja T-55 17-24/12 di hasil/ (versi final terbaru), tema 26-31/12 batch 3.

G1 checklist info libur:
- Sudut: belum ada topik info libur di 2-24/12. 14/12 G4 "Mau tutup toko, sosmed udah dicek belum?" (tutup harian, cek sosmed) dan 8/12 G3 "Akunmu kayak toko yang bukanya gak tentu?" (konsistensi posting) beda. Aman.
- Kerangka: judul tanya + 3 butir kalimat tanya tanpa pengantar + penutup tanya. Ini persis bentuk 22/12 G4 ("Ganti nama akun, pelanggan lama masih bisa nemu?" + 3 butir tanya + "Nama baru apa yang lagi kamu timbang?"). Lembar sumber Penulis cuma membandingkan dengan 18/12 dan 20/12, kelewat 22/12. Ditambah pola anti-slop 6 (pas tiga). WAJIB 1: jadi 4 butir, sejalan dengan caption 1 yang memang menyebut 4 hal.
- "tanggal buka lagi" muncul lagi di penutup G4 hari yang sama. WAJIB 2 (yang diganti penutup G4, karena tanggal buka inti checklist).

G2 info libur cuma di story:
- 17/12 G1 soal story hilang 24 jam: alasan G2 beda (pembeli WhatsApp). Aman.
- "bio": 11/12 G1 analogi papan nama, 21/12 G1 link di bio. G2 memakai bio sebagai tempat tulis info. Sudut beda. Aman.
- Gak ada kutipan komentar atau gelembung chat. Aman.
- Logika bio vs WhatsApp: WAJIB 3.

G3 tips jadwalkan konten:
- Gak menyebut fitur/alat (Meta Business Suite sudah 20/12). Aman.
- 17/12 G2 tema hari posting: beda (isi selama libur). Aman.
- Contoh "cerita asal nama tokomu": dekat 17/12 caption 2 "Sabtu kenalan sama orang di balik tokomu" (cerita toko) dan 22/12 G4 (nama akun), tapi sudutnya beda. Gak menahan.
- Bentuk "Tokomu libur, akunnya ikut libur juga?" mirip "X, Y juga?" yang umum, gak kembar judul lama.
- Tema 26/12 empat-empatnya soal penjadwalan (definisi, analogi shift, mitos kaku, kesalahan gak dicek ulang). 25/12 G3 jadi pembuka rentetan lima postingan penjadwalan dalam dua hari. Bukan salah Penulis (jadwal Sari), lihat Catatan ke Sari.

G4 pertanyaan buka/libur:
- Kunci tanggal pakai "menurut keputusan tiga menteri soal libur 2026", bukan "Pas/Waktu diumumkan <tanggal>" (21, 22, 24/12). Sesuai catatan C3 24/12. Aman.
- Kerangka pertanyaan dengan satu fakta bersumber di isi: beda dari 24/12 G2 (pilihan kalimat tanya) dan 22/12 G1. Pertanyaan diri pembaca 19/12 G4 beda bentuk. Aman.
- Kartu/nota 18/12 dan 24/12: gak dipakai di naskah 25/12. Analogi toko fisik (19/12 penjaga toko, 23/12 meja kasir): gak dipakai. "caption terakhirmu" (20/12): gak dipakai.

Tema 26-31/12: 31/12 CHECKLIST "Tutup tahun, akun dan kontak penting dicadangkan?" kerangkanya checklist lagi; Penulis 31/12 jangan pakai judul "X, Y udah ...?" + butir tanya seperti 22/12 dan 25/12.

## Tes baca keras
1. G2 "Pelanggan yang biasa pesan lewat WhatsApp belum tentu ngikutin Instagram tokomu. Coba tulis juga di bio, lalu kabari pelanggan tetap lewat chat." Teman bakal tanya "kalau mereka gak buka Instagram, bio-nya juga gak kebaca dong?". WAJIB 3.
2. G3 "Sebelum libur, coba jadwalkan ..." dibaca sore 25/12 saat banyak toko sudah tutup: "lho, aku udah libur dari pagi". WAJIB 4.
3. G3 "postingan yang gak bikin pembeli buru-buru pesan" muter; maksudnya "postingan yang gak ngajak pesan". Ikut diganti di wajib 4.
4. Caption 3 "Tokomu libur bukan berarti akunnya harus kosong." Bentuk "X bukan berarti Y" kalimat mutiara yang bisa ditempel ke mana aja. Saran A.
5. Caption 1 "Jadi pembeli gak perlu nebak sendiri." Wajar diucapkan. Lolos.
6. G4 "Hari ini 25 Desember, libur nasional Natal menurut keputusan tiga menteri soal libur 2026." Agak panjang di bagian "menurut ...", tapi masih kedengaran orang ngomong. Lolos.

Anti-slop: pola 6 (pas tiga) kena di G1 (wajib 1). Gak ada pembuka pasaran, ajakan template, "hal ini", terjemahan harfiah, atau nada campur.

## Perbaikan WAJIB (kalimat pengganti persis)
1. G1, ganti tiga butir
   "Tanggal tutup dan tanggal buka lagi udah ditulis?"
   "Pesanan yang masuk pas libur dikirim kapan?"
   "Chat yang masuk pas libur dibalas kapan?"
   jadi empat butir (satu elemen per butir):
   "Tanggal mulai tutup udah ditulis?"
   "Pembeli tahu tokomu buka lagi tanggal berapa?"
   "Pesanan yang masuk selama libur dikirim kapan?"
   "Chat dari pembeli mulai dibalas kapan?"
   Alasan: gak pas tiga lagi, gak kembar 22/12 G4, dan sama dengan 4 hal di caption 1. Dua butir terakhir gak lagi berbentuk rumus "X yang masuk pas libur Y kapan?". Judul, penutup, caption 1 tetap.
2. G4 penutup, ganti
   "Kalau libur, tokomu buka lagi hari apa?"
   jadi
   "Kalau tetap buka, siapa yang jaga tokonya?"
3. G2 isi, ganti
   "Pelanggan yang biasa pesan lewat WhatsApp belum tentu ngikutin Instagram tokomu. Coba tulis juga di bio, lalu kabari pelanggan tetap lewat chat."
   jadi
   "Gak semua pembeli buka story, jadi coba tulis juga di bio. Pelanggan yang biasa pesan lewat WhatsApp belum tentu ngikutin Instagram tokomu, makanya kabari juga lewat chat."
   Caption 2, dua kalimat pertama diganti jadi
   "Gak semua pembeli buka story tokomu, jadi coba tulis info liburnya juga di bio. Pelanggan yang biasa pesan lewat WhatsApp belum tentu ngikutin Instagram tokomu, makanya kabari juga lewat chat."
   Pertanyaan dan hashtag caption 2 tetap. Alasan: tiap alasan sekarang punya solusinya sendiri (yang gak buka story -> bio, pelanggan WhatsApp -> chat). Gak nambah fakta.
4. G3 isi, ganti
   "Sebelum libur, coba jadwalkan beberapa postingan yang gak bikin pembeli buru-buru pesan, misalnya cerita asal nama tokomu atau cara merawat barang."
   jadi
   "Sebelum libur berikutnya, coba jadwalkan beberapa postingan yang gak ngajak pesan, misalnya cerita asal nama tokomu atau cara merawat barang."
   Caption 3 kalimat kedua ikut diganti dengan kalimat yang sama.
5. G4 label dan field `sumber`, ganti
   "Sumber: detikNews, SKB 3 Menteri 2026"
   jadi
   "Sumber: detikNews, 1 Des 2025"
   (29 karakter, elemen terakhir dan field `sumber` harus sama persis). Bentuknya sama dengan label tanggal lain (TechCrunch, 18 Apr 2023).
6. Caption 4, ganti seluruh teks sebelum hashtag
   "Menurut detikNews (1 Desember 2025), surat keputusan bersama (SKB) tiga menteri soal libur 2026 menetapkan 25 Desember sebagai libur nasional Natal dan 24 Desember sebagai cuti bersama. Ada toko yang tutup, ada juga yang tetap buka. Tokomu buka atau libur hari ini, dan kalau libur, buka lagi hari apa?"
   jadi
   "Menurut detikNews (1 Desember 2025), surat keputusan bersama (SKB) tiga menteri soal libur 2026 menetapkan 25 Desember sebagai libur nasional Natal. Tokomu buka atau libur hari ini? Kalau tetap buka, siapa yang jaga tokonya?"
   Hashtag tetap "#UMKM #LiburNatal #UMKMIndonesia #autoaja". Alasan: buang cuti bersama yang tanpa batas "fakultatif buat swasta"; ikut ganti pertanyaan sesuai wajib 2; tetap 3 kalimat ("Ada toko yang tutup ..." sudah ada di slide).

## Saran (gak wajib, sudah ikut diuji `[]`)
A. Caption 3 kalimat pertama, ganti "Tokomu libur bukan berarti akunnya harus kosong." jadi "Tokomu libur, akunnya gak harus ikut sepi." (Kalau Penulis gak mau, kalimat lama boleh tetap; wajib 4 tetap berlaku.)

## Caption lengkap setelah wajib + saran A (sama dengan naskah uji)
1. Sebelum libur akhir tahun, cek lagi info tutup tokomu: tanggal tutup, tanggal buka lagi, kapan pesanan dikirim, dan kapan chat dibalas. Jadi pembeli gak perlu nebak sendiri. Mana yang belum ada di info libur tokomu? #UMKM #TipsSosmed #LiburAkhirTahun #UMKMIndonesia #autoaja
2. Gak semua pembeli buka story tokomu, jadi coba tulis info liburnya juga di bio. Pelanggan yang biasa pesan lewat WhatsApp belum tentu ngikutin Instagram tokomu, makanya kabari juga lewat chat. Pelanggan siapa yang perlu kamu kabari duluan? #UMKM #JualanOnline #TipsSosmed #UMKMIndonesia #autoaja
3. Tokomu libur, akunnya gak harus ikut sepi. Sebelum libur berikutnya, coba jadwalkan beberapa postingan yang gak ngajak pesan, misalnya cerita asal nama tokomu atau cara merawat barang. Cerita asal nama tokomu udah pernah kamu posting? #UMKM #KontenUMKM #TipsSosmed #UMKMIndonesia #autoaja
4. Menurut detikNews (1 Desember 2025), surat keputusan bersama (SKB) tiga menteri soal libur 2026 menetapkan 25 Desember sebagai libur nasional Natal. Tokomu buka atau libur hari ini? Kalau tetap buka, siapa yang jaga tokonya? #UMKM #LiburNatal #UMKMIndonesia #autoaja

## Catatan ke Penulis (gak menahan)
- Lembar sumber: tambah batas S1 "cuti bersama buat swasta bersifat fakultatif atau pilihan" walaupun 24/12 sudah dibuang dari caption.
- Lembar sumber: perbandingan checklist kelewat 22/12 G4. Lain kali bandingkan semua checklist di rentang.

## Catatan ke Desainer
- Gak boleh gelembung chat, mockup DM/WhatsApp, foto produk, atau coretan di semua gambar.
- G1: 4 butir; komposisi harus beda dari 22/12 G4 (3 butir tanya) dan 18/12/20/12 (pengantar + butir). Mis. kalender garis dengan dua tanda (tutup/buka) di sisi, bukan daftar centang biasa.
- G2: jangan gambar layar story atau logo WhatsApp/Instagram resmi. Ikon garis profil (bio) + ikon pesan sederhana cukup.
- G3: jangan gambar tampilan aplikasi penjadwal atau ikon Meta Business Suite (20/12). Mis. ikon garis jam/kalender kecil di atas tumpukan kartu postingan kosong (tanpa teks terbaca).
- G4: hindari simbol agama (salib, malaikat) dan dekorasi Natal yang meriah. Kalender garis bertanda 25 dan pintu toko cukup. Jangan pakai papan "BUKA/TUTUP" kalau sudah dipakai 8/12 G3 (cek desain T-54 8/12 dulu). Label sumber 28 px satu baris.
- Kalau Desainer mengubah kalimat apa pun, Satpam cek versi barunya sebelum render.

## Catatan ke Sari (di luar 25/12)
- G4 dan caption 4 memakai "hari ini" dan "Hari ini 25 Desember". Hanya benar kalau tayang 25/12 (19.48). Kalau jadwal digeser, naskah wajib ditulis ulang.
- 26/12 empat-empatnya soal penjadwalan konten, setelah 25/12 G3 juga soal jadwal. Pertimbangkan menukar satu tema 26/12 dengan tanggal lain supaya gak lima postingan penjadwalan dalam dua hari. Penulis 26/12 jangan pakai sudut "isi postingan selama libur".
- 31/12 CHECKLIST: hindari kerangka judul tanya + butir tanya yang sudah dipakai 22/12 dan 25/12.
- brand/pasangan-bahasa.md belum ada, padahal kitab-bahasa/ATURAN.md merujuknya. Perlu dibuat Builder (kosong pun gak apa-apa) supaya cek pasangan owner bisa jalan.

## Langkah berikutnya
1. Penulis memasang wajib 1-6 (dan saran A kalau mau) di hasil/naskah-T-55-20261225-autoaja-final.json. Naskah uji lengkap ada di /tmp/claude-1001/-home-kantor-kantor/240637ea-4a17-58ac-9ce2-5c4bc2e51267/scratchpad/uji-pengganti-20261225-autoaja-p1.json.
2. Jalankan `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261225-autoaja-final.json` dan `sha256sum` berkas itu.
3. Satpam putaran 2 cukup cek kalimat pengganti. Kalau terpasang persis, putusan bisa LOLOS.
