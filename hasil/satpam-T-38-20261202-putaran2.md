# Satpam T-38 reels autoaja (tayang 2/12/2026), putaran 2

Verdict: **LOLOS** (dengan syarat produksi dan saran di bawah). Satpam tidak mengedit naskah.

## Naskah beku (SHA256, 28/11/2026)
- hasil/naskah-T-38-20261202-v2.json  e4d40d8a4700344743d8f402c97793abff4ac97fc8c35ba0fdb562d949ad4b95
- hasil/naskah-T-38-20261202-v2-vo.txt  c7e8722be667e7b1e50712d0ac704b11084ac27cb3b5bde64838d4e14ec3ecc8
- (info) hasil/naskah-T-38-20261202-v2.md  eaebda2c3d3614cd6fbf831d42c21ddd6ee11498ee44162bfdc2f055b2982c7f
Kalau Desainer/Sutradara mengubah kalimat, periksa ulang versi baru.

## 5 perbaikan wajib putaran 1
1. Baris teknologi dibuang: YA. Layar adegan 6, json slide 6, tabel Sumber dan caption tidak lagi memuat IBM, Apple, surat 1999, Irish Times. Tidak ada klaim sekunder tersisa.
2. Hook: YA. "Lingkaran gak harus besar, yang penting kenal batasnya" = 8 kata. Tidak lagi "tidak penting". VO adegan 1 "Warren Buffett nulis soal lingkaran. Gak harus besar, ..." tidak memakai "kata Buffett". Label "Tafsiran untuk UMKM, surat ini tentang saham" tampil di layar adegan 1 (json slide 1). Catatan: hook masih abstrak (belum angka atau hasil konkret), sudah diputuskan Sari (sudut nomor 2), jadi dicatat sebagai risiko, bukan blok.
3. Titik koma kutipan: YA. Layar adegan 2 dipecah dua potongan di titik koma sumber, tanpa elipsis. Tabel Sumber memakai titik koma persis. Teks K2 cocok dengan sumber yang dibaca putaran 1 (WebFetch 28/11). Alat cek-bahasa menandai titik koma di potongan pertama kutipan, dimaklumi karena itu kutipan persis dari sumber, berlabel.
4. "Kalau rugi 60%": SEBAGIAN, cukup. Layar sudah benar: "Kalau rugi 60% = hilang Rp3 juta", "Kalau rugi 60% = hilang Rp300 ribu", dan baris baru "Paling parah rugi semua modal uji = Rp500 ribu". Klaim salah "paling rugi" hilang. Di VO kata "kalau" tidak ada ("Pakai lima juta di luar lingkaran, rugi enam puluh persen, hilang tiga juta"). Tidak menyesatkan karena VO dibuka "Simulasi warung sembako" dan layar memuat "Kalau" serta "Angka rekaan", tapi lihat saran 1. Hitungan: 5 jt x 60% = 3 jt benar; 500 rb x 60% = 300 rb benar, 10% dari 3 jt benar; rugi total modal uji 500 rb benar.
5. Penjelasan istilah: YA. "laba inti atau untung jualan utama" dan "uji kecil artinya coba modal kecil" di VO adegan 5 dan layar (Laba inti = untung jualan utama; Uji kecil = coba modal kecil dulu). Tidak ada istilah lain yang tidak dijelaskan. Satu celah baru, lihat saran 2 ("lulus").

## Klaim baru: tidak ada
Dibandingkan v1: tidak ada fakta, sumber, angka, atau harga baru. Baris "Paling parah rugi semua modal uji = Rp500 ribu" adalah turunan hitungan, bukan fakta baru. Foto dan kredit tetap sama, kredit juga masuk caption. Tanpa harga atau promo brand.

## Cek bahasa (alat/cek-bahasa.py, dijalankan Satpam)
- v2-vo.txt: 0 temuan.
- v2.json: 2 temuan, exit 1. (a) aturan 7 ";" pada kutipan "The size of that circle is not very important;": kutipan persis sumber berlabel, dimaklumi. (b) "9 kalimat ≤3 kata": label elemen visual (Bahan, Pelanggan tetap, PAHAM, BELUM, Tafsiran untuk UMKM), dimaklumi putusan Sari seperti T-34. Tidak ada temuan lain.

## Tes baca keras VO baru
Wajar didengar: baris 1, 2, 3, 4, 7 ("Uji kecil artinya coba modal kecil, lima ratus ribu" jelas), 8, 9. Janggal tapi dipahami: baris 6 "Pakai lima juta di luar lingkaran, rugi enam puluh persen, hilang tiga juta" masih seperti catatan, bukan orang bicara. Baris 5 "laba inti atau untung jualan utama tiga juta sebulan" agak kaku tapi jelas.

## Kepadatan adegan 5 (±14 dtk)
VO adegan 5 sekitar 42 kata (baris 5 sampai 7) dalam 14 detik, sekitar 3 kata per detik. Layar punya 8 baris dan 6 angka, dengan aturan "tiap hasil minimal 3 detik" untuk tiga hasil (Rp3 juta, Rp300 ribu, Rp500 ribu) = 9 detik sendiri. Ini padat, risiko utama video. Sudah dipecah jadi tiga kalimat, itu membantu. Syarat: baris layar muncul berurutan, tidak sekaligus. Kalau VO fal adegan 5 melebihi 15 detik atau total lewat 45 detik, jalankan rencana Penulis memangkas kalimat adegan 4 menjadi "Paham artinya bisa dijelaskan." Bila masih sempit, beri adegan 5 tambahan waktu dari adegan 1 sampai 4, jangan membuang baris "Paling parah" karena itu penjaga kejujuran angka.

## Register
"gak" dipakai konsisten di hook, VO dan terjemahan; "kamu/lingkaranmu/usahamu" konsisten; penutup "tau" wajib persis. Campuran kecil di terjemahan layar: "gak terlalu penting. Yang vital, mengenali batasnya" (informal lalu baku). Prioritas rendah.

## Payoff dan penutup
Janji hook dibayar: adegan 3 (arti lingkaran), 4 (menulis batas), 5 (kenapa batas penting, simulasi), 6 (geser lewat uji). Gerak: kutipan diketik per kata, centang, bar naik, garis bergeser. Bukan bukti asli dari sumber, sama pola T-34. Penutup persis "Follow atau repost postingan ini biar yang lain tau juga!" di VO, layar, caption. Tidak menambah angka baru.

## Saran (tidak memblok, untuk Sari atau Penulis bila mau putaran kecil)
1. Tambah "kalau" di VO adegan 5 agar sejalan dengan layar, dan jadikan lebih seperti orang bicara: "Kalau kamu pakai lima juta di luar lingkaran dan rugi enam puluh persen, hilang tiga juta." Bila diubah, SHA di atas tidak berlaku dan harus dicek ulang.
2. "Lulus uji" di adegan 6 belum didefinisikan (lulus kalau apa?). Penonton bisa bertanya. Tanpa menambah fakta Buffett, cukup definisi tafsiran, misalnya "kalau modalnya balik". Bila diubah, cek ulang.
3. Samakan register terjemahan layar adegan 2 ("gak terlalu penting" dengan "mengenali").

## Syarat sebelum render atau terbit
1. Persetujuan owner untuk foto Buffett dicatat di "Keputusan kamu" T-38. Tanpa itu pakai cadangan tipografi. Foto 818 px, jangan di-zoom, tampil netral tanpa distorsi, kredit tampil.
2. Hook tampil di frame awal, tanpa logo.
3. Label "Tafsiran untuk UMKM" jangan dihilangkan Desainer, dan label SIMULASI tampil sepanjang adegan 5.
4. Ukur durasi dari VO fal, maks 45 detik.
5. Cek ulang cek-bahasa dan baca ulang kalimat bila Desainer atau Sutradara mengubahnya. Pemeriksaan video terpisah dan pemeriksaan owner tetap jalan sebelum terbit.
