# Cek Satpam: naskah contoh autoaja.agency (arah visual T-02)

Naskah: /home/kantor/kantor/hasil/naskah-autoaja-arah-final.json (5 slide + caption). Cek: 2026-11-08.
Naskah ini contoh untuk arah visual, bukan postingan nyata.

## Keputusan: BELUM LOLOS (untuk dipakai sebagai post nyata). Untuk arah visual, aman dipakai setelah 4 perbaikan wajib di bawah.

## Hasil alat
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-autoaja-arah-final.json` keluar `[]` (nol temuan). Nol temuan bukan izin; kalimat dicek manual di bawah.
- File brand/pasangan-bahasa.md tidak ada, jadi pasangan aja/saja, gak/tidak dicek dari brief saja.

## Cek sumber (WebFetch https://autoaja.com/, 2026-11-08)
| Klaim | Slide | Bukti | Status |
|---|---|---|---|
| tanpa biaya per-chat | 1 | "Flat rate, tidak ada biaya per-chat." | terverifikasi |
| setup gratis | 2, 4, 5 | "Setup gratis" | terverifikasi |
| 24/7 | 3 | "Aktif 24/7", "Sistem aktif 24/7." | terverifikasi |
| dikelola penuh | 2, 5 | "100% Fully Managed" | terverifikasi |
| cocok toko/warung/bisnis keluarga | 5 | "Toko, warung, atau bisnis yang dikelola sendiri atau keluarga" | terverifikasi |
| konsultasi gratis, tanpa kewajiban | 1, 5 | "Konsultasi gratis, tidak ada obligasi." | terverifikasi |
| Mulai 1,25jt/bln | 1, 2, 5 | web hanya "Mulai di bawah 2 juta/bulan"; 1,25jt konfirmasi owner 2026-11-08 (fakta.md baris 23) | boleh, dasar = owner |

Larangan: tidak ada "terbaik/nomor 1", tidak ada jelekin kompetitor, tidak ada "satu-satunya", harga selain 1,25jt tidak muncul. Lolos.

## Temuan (perlu revisi Penulis)
1. (cek 2, wajib) Harga ditempel ke produk. Slide 1 "Mulai 1,25jt/bln, konsultasi gratis." dan slide 2 "Mulai 1,25jt/bln, setup gratis." tampil bersama label produk "WhatsApp Broadcast + Reply Agent". fakta.md baris 17 menulis rincian harga produk itu "belum ada"; baris 23 hanya mengizinkan "Mulai 1,25jt/bln" sebagai harga umum. Minta owner konfirmasi bahwa 1,25jt berlaku untuk produk ini, atau pisahkan label produk dari harga.
2. (cek 2, wajib) Slide 2 "Balasan otomatis, langsung jalan." Kata "langsung jalan" menyiratkan aktif seketika. Fakta hanya "Setup gratis, sistem aktif 24/7". Tidak ada janji waktu aktif. Ganti, misalnya "Balasan otomatis, aktif 24/7."
3. (logika slide 2, wajib) Pelanggan bertanya "Harganya berapa?" lalu balasan AI berisi "Mulai 1,25jt/bln, setup gratis." Itu harga autoaja, bukan harga toko pelanggan. Pembaca bisa bingung: apakah AI menjawab dengan harga jasa autoaja? Pakai contoh tanpa harga atau jelas milik toko ilustrasi. Teks "balasan otomatis Mulai 1,25jt/bln, setup gratis." juga menempel jadi satu ("otomatis Mulai"); pisahkan label "balasan otomatis" dari isi balasan.
4. (sumber, wajib) Semua `"sumber": ""` kosong di 5 slide. Isi satu label per slide fakta, misalnya slide 3 "autoaja.com, 2026-11-08", slide 1, 2, 5 untuk harga "konfirmasi owner 2026-11-08". Caption sudah mencatat sumber, tapi lembar slide harus cocok.
5. (janji cover vs penutup, saran kuat) Cover menjanjikan "Balasan otomatis, tanpa biaya per-chat" dan "konsultasi gratis". Penutup (slide 5) hanya mengulang "Setup gratis", "Dikelola penuh tim kami", dan harga yang sudah muncul di slide 2 dan 4. Cek bilang penutup harus memberi hasil baru, bukan mengulang. Jawaban dari "tanpa biaya per-chat" (tagihan bisa diprediksi) ada di slide 4, bukan penutup. Usul: penutup menjawab "dapat apa kalau chat kami" dari fakta yang sudah ada (konsultasi gratis tanpa kewajiban, kontrol lewat WhatsApp dan Google Sheets, fakta.md baris 29) dan hapus pengulangan.
6. (slide banding 4, saran) Sisi SESUDAH hanya "Setup gratis, tagihan bisa diprediksi." Itu bukan lawan dari "Chat dibalas satu-satu, sendirian." Sisi sesudah sebaiknya tentang hasil balas chat (misalnya "Pesan dibalas otomatis, 24/7"), lalu biaya di kalimat lain. Judul dan label sisi sudah ada, jadi struktur bagus.
7. (cek 4, catatan) Hook slide 1 "Balasan otomatis, tanpa biaya per-chat." = 5 kata, langsung ke inti, lolos. Tapi ini pernyataan produk, bukan hal yang akan diucapkan pemilik UMKM; boleh diterima untuk contoh. Jika mau lebih menahan scroll, pasangkan visual chat "99+" (sudah ada).
8. (istilah, catatan) "Reply Agent" dan "Broadcast" muncul di tiap slide tanpa penjelasan, padahal isi hanya soal balasan otomatis. Pembaca awam bisa bertanya "maksudnya?" (kitab bahasa no. 4). Terima sebagai nama produk di footer, tapi jangan jadi kalimat isi.

## Gaya dan tes baca keras
- Register: "kamu" hanya muncul di slide 5 ("Setup gratis untuk kamu"), sopan dan membumi, tidak ada "Anda", "gw/lu", atau campuran gak/tidak dalam kalimat brand. Lolos. "Kak, ready?" ada di teks chat pelanggan contoh; sapaan "Kak" dan "ready" wajar ala pembeli, bukan suara brand.
- Dibaca keras: "Balasan otomatis, tanpa biaya per-chat." wajar. "Pesan masuk jam berapa pun, langsung dibalas." wajar. "Setup gratis untuk kamu" wajar. "Dikelola penuh tim kami" agak kaku tapi bisa diucapkan. Kalimat janggal: slide 2 "balasan otomatis Mulai 1,25jt/bln, setup gratis." (lihat temuan 3).
- Kalimat kena anti-slop: tidak ada (tidak ada pembuka pasaran, klise, terjemahan harfiah, emoji, atau kiasan). Kurang dari setengah kalimat kena, jadi tidak perlu ditulis ulang total.

## Teks chat contoh dan lencana "99+"
- "Kak, ready?", "Harganya berapa?", balasan AI, dan "99+" adalah karangan ilustrasi, bukan klaim fakta tentang pelanggan nyata. Aman dipakai asal tetap ditandai contoh: label "Ini hanya contoh percakapan" ada di slide 1 dan 2, dan caption menulis "Percakapan di slide 1 dan 2 hanya contoh." Syarat: label harus terbaca di HP (ukuran cukup, kontras), jangan ada nama, nomor, atau foto orang nyata, dan "99+" jangan dipakai sebagai angka klaim ("99+ chat per hari").
- Balasan AI jangan memuat janji di luar fakta (lihat temuan 3).
- "Halo? Kok belum dibalas?" tidak ada di naskah. Kalau ditambah, tetap ditandai contoh.

## Daftar perbaikan untuk Penulis (urutan)
1. Konfirmasi atau pisahkan harga dari label produk (temuan 1).
2. Ganti "langsung jalan" (temuan 2).
3. Perbaiki isi dan penulisan balasan AI slide 2 (temuan 3).
4. Isi field `sumber` (temuan 4).
5. Penutup beri hasil baru, bukan ulang (temuan 5); sisi SESUDAH slide 4 (temuan 6).
Setelah revisi, jalankan ulang cek-bahasa dan kirim kembali ke Satpam. Satpam tidak mengubah naskah.
