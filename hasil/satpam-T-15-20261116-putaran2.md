# Satpam T-15 putaran 2 (autoaja.agency, tayang 16/11/2026)

**Verdict: LOLOS** (dengan 3 catatan tidak menahan). Satpam tidak mengubah naskah.

## Berkas dan versi
- Naskah final mesin: /home/kantor/kantor/hasil/naskah-T-15-20261116-v2.json (6 slide + caption)
- SHA256 json v2 (versi diperiksa): fc4c4072e891c5020abee005d331ebf4fc2aa5ea4c4ccd12fb544322b5f14f2e
- SHA256 catatan .md v2: cf4abf2ac7d25574709030086cc59b0f54572a4c460f8f85df8453c4275e9058
- Versi lama (putaran 1) hash 8166df24...30b1ea, sudah berbeda. Bila Desainer mengubah satu kalimat, periksa ulang dan hitung hash baru.

## Cek bahasa
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-15-20261116-v2.json` -> `[]`, 0 temuan (dijalankan Satpam).
- cek-bahasa pada .md: 3 temuan di catatan meta, bukan teks slide/caption (sesuai arahan, diabaikan).

## Tujuh temuan putaran 1: status
1. cek-bahasa (kalimat telegram slide 5): BERES. Baris kalender kini "Senin, posting satu tips edukasi", "Rabu, posting bukti asli", "Jumat, posting pertanyaan ajak ngobrol". Alat 0 temuan.
2. A1 (ajakan "simpan + komen"): BERES. Slide 6 dan caption sama-sama satu ajakan khusus kalender ("Hari apa di minggumu yang paling sepi? Taruh postingan pertamamu di situ.").
3. F1 ("cukup" mutlak): BERES. Cover "Buat mulai, seminggu cukup 3 jenis konten" (7 kata), slide 5 berjudul "Contoh kalender seminggu".
4. F2 (kalimat slide 5): BERES. "Tiga postingan lebih enak dijalani daripada tujuh. Kalau capek, jadwalnya malah berhenti." Terbaca wajar dan berbingkai saran.
5. B1 (udah/sudah): BERES. Caption "udah cukup", slide 3 "udah kamu minta izinnya", slide 6 "Kalau udah kebiasa". Tidak ada "sudah", "tidak", "saja", "lu". Pasangan gak/aja konsisten ("gak pedas", "Gimana").
6. B2 ("jangan bikin sendiri"): BERES. Slide 3 "Pakai yang asli, bukan chat karangan."
7. T1 (tumpang tindih 12/11): BERES. Slide 2 kini tips kecil dari usaha sendiri ("cara merawat barang yang kamu jual"), tidak lagi soal pertanyaan chat.
Tambahan: slide 2 hanya satu penomoran ("2/6", badge "1 dari 3" dihapus), judul slide 4 memuat "susah vs gampang dijawab". BERES.

## Cek SOP
1. Anti-slop: tidak ada pola baru. Ritme "3" masih ada (3 jenis, 3 hari) tapi wajar untuk topik kalender, dan penutup kini keluar dari rumus itu ("satu hari dulu").
2. Fakta/klaim: tidak ada angka statistik, harga, promo, produk Auto Aja, klaim kompetitor. Tidak ada klaim publik, jadi tidak ada URL yang perlu dibuka lewat WebFetch. Semua isi adalah saran Penulis dan ditulis sebagai saran. "Pedas atau gak pedas?" hanya ilustrasi. Tidak menambah fakta (cocok dengan catatan Penulis).
3. Gaya brief: kamu, sopan, membumi, bahasa UMKM. Tidak ada larangan brief yang kena (tidak ada "terbaik", kompetitor, harga). Fokus engagement tanpa jualan: sesuai.
4. Hook slide 1: "Buat mulai, seminggu cukup 3 jenis konten" = 7 kata (maks 8), langsung ke inti. Lolos. Janji kecil "Lengkap dengan hari-harinya, tinggal tiru." spesifik.
5. Penutup: ajakan spesifik ke konten ini (hari paling sepi untuk postingan pertama). Lolos.

## Pelunasan janji cover
- Janji cover: "3 jenis konten" + "hari-harinya, tinggal tiru".
- Dibayar: slide 2-4 (tiga jenis), slide 5 (Senin, Rabu, Jumat). Terbayar.
- Penutup memberi hasil baru yang tidak ada di tengah: "Mulai dari satu hari dulu juga boleh" dan "Kalau udah kebiasa, baru tambah satu hari". Nyambung lembut ke topik, tidak mengulang slide 5, tidak menambah fakta produk. Lolos.

## Slide: tipe dan jangkar
1. Cover: jangkar judul. Oke.
2. Poin: jangkar judul "Jenis 1: edukasi", satu penomoran. Oke.
3. Poin dengan ikon (foto + chat). Oke.
4. Banding: judul menyebut yang dibandingkan + "vs"; dua label sisi "Susah dijawab"/"Gampang dijawab". Oke. Desainer wajib memasang "vs" atau panah terlihat di visual.
5. Kalender: tiga baris hari = jenis, sebagai jangkar. Oke.
6. Penutup: jangkar judul + panel ajakan. Oke.

## Tes baca keras
Dibaca slide 1-6 + caption. Terdengar seperti orang bicara. Sedikit terasa telegram tapi masih wajar: "Senin, posting satu tips edukasi". Tidak ada terjemahan, laporan, atau istilah tanpa penjelasan ("bukti asli" dan "ajak ngobrol" dijelaskan di slide masing-masing).

## Catatan tidak menahan (usul, Penulis/Desainer boleh putuskan)
- N1 (aturan 6, nada). Slide 6 dan caption: "Taruh postingan pertamamu di situ." Perintah pendek, tidak ketus, tapi bisa lebih mengajak: "Coba taruh postingan pertamamu di situ." Kata "taruh" juga mirip daftar kata terjemahan di aturan 7 ("menaruh"). Alternatif: "Coba posting pertamamu di hari itu."
- N2 (klaim umum di caption). "Posting tiap hari itu capek." Generalisasi tanpa dasar, tapi opini pengantar. Bila mau lebih aman: "Posting tiap hari bisa bikin capek."
- N3 (meta .md tidak sinkron). Baris "Tipe yang dipakai ada enam: cover, poin, banding, kalender, penutup, dan langkah", padahal slide 2 sudah ditulis "Poin" dan tidak ada slide langkah. Juga frasa "sesuai arahan owner agen" janggal. Ini hanya catatan, bukan teks tayang. Bereskan agar tidak membingungkan Desainer.
- N4 (kecil). Slide 2 "cara merawat barang yang kamu jual" hanya cocok untuk penjual barang. Bila mau menjangkau UMKM jasa, tambah "atau jasa yang kamu tawarkan". Tidak wajib.

Jumlah kalimat yang kena: nol yang menahan. Tidak perlu tulis ulang.

## Serah terima
Lolos ke manajer sosmed (Sari) dengan catatan "lolos, hash fc4c4072...f14f2e". Hash ini dibekukan sampai Desainer mengubah teks. Bila teks berubah, jalankan cek-bahasa lagi dan hitung SHA256 baru.
