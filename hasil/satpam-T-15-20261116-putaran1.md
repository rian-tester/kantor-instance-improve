# Satpam T-15 putaran 1 (autoaja.agency, tayang 16/11/2026)

**Verdict: BELUM LOLOS.** Balik ke Penulis. Satpam tidak menulis ulang naskah.

## Berkas
- Naskah: /home/kantor/kantor/hasil/naskah-T-15-20261116.json (6 slide + caption)
- SHA256 (versi diperiksa): 8166df24bd8b67f727da0be5444eb5bcef0ef1add2e5f9760c8cc5f3ef30b1ea
- Catatan Penulis: hasil/naskah-T-15-20261116.md
- Pembanding postingan: sosmed/terbit/ (8 JSON autoaja + late30, dibuka semua yang autoaja)

## Hasil cek-bahasa (exit 1, gagal)
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-15-20261116.json` -> 1 temuan, exit 1:
  aturan 1, "6 kalimat <=3 kata": "Jenis 1: edukasi / 1 dari 3 / Kalender seminggunya / Senin: edukasi / Rabu: bukti asli".
- `python3 alat/cek-bahasa.py hasil/naskah-T-15-20261116.md`: 7 temuan; 6 di catatan meta (titik koma, "Auto Aja") diabaikan sesuai arahan. Yang relevan cuma aturan 1 yang sama.
- Alasan tetap gagal: SOP bilang exit 1 = gagal. Judul memang boleh pendek (ATURAN no. 1), tapi tiga baris kalender (slide 5) dan label berulang adalah kalimat telegram. Usul: lengkapkan baris kalender, mis. "Senin, posting yang mengedukasi", "Rabu, posting bukti asli", "Jumat, posting ajakan ngobrol". Jalankan alat lagi sampai 0 temuan.

## Temuan (nomor cek SOP)

### Cek 1 anti-slop
- **A1 (pola 2, ajakan template).** Slide 6: "Simpan buat nyusun minggu depan, lalu komen: hari apa kamu paling sempat posting?" dan caption "Simpan buat jadwal minggu depan, lalu cerita di komen hari apa kamu paling sempat posting." Rumus "simpan + komen" sama dengan caption 8/11 ("Simpan sebagai pengingat... ceritakan di komentar unsur apa...") dan mirip penutup 12/11. Brief memang minta ajakan simpan/komen, tapi bentuknya jangan dua perintah berurutan yang bisa ditempel ke konten lain. Usul: satu ajakan saja, spesifik ke kalender ini, mis. "Hari apa di minggumu yang paling sepi? Taruh postingan pertamamu di situ." (ajakan komen/jawab tanpa "simpan" template), atau sebut "simpan" hanya di caption.
- **A2 (pola 6, rumus ritme).** Isi rapi tiga-tiga-tiga: 3 jenis, 3 slide jenis, 3 hari, "tiga hari cukup". Dipakai cukup banyak di akun yang sama (catat-3-angka 10/11, tiga-postingan 12/11). Bukan alasan gagal sendiri, tapi jadi bagian temuan tumpang tindih di bawah.

### Cek 2 fakta dan klaim
- Tidak ada angka statistik, harga, promo, produk Auto Aja, atau klaim kompetitor. Sumber slide kosong dan memang tidak ada fakta publik. Hasil: tidak ada klaim tanpa sumber yang disamarkan sebagai fakta, kecuali butir berikut.
- **F1 (klaim "cukup" mutlak, tanpa dasar).** Slide 1 "Seminggu cukup 3 jenis konten" dan slide 6 "Tiga hari udah cukup buat mulai". "Cukup" untuk apa tidak dibuktikan, dan Senin/Rabu/Jumat adalah pilihan Penulis. Caption sudah aman ("cukup buat mulai"). Usul: samakan cover ke bingkai saran, mis. "Buat mulai, seminggu cukup 3 jenis konten" (7 kata) atau "Mulai dari 3 jenis konten seminggu". Tulis jelas bahwa hari itu contoh jadwal ("Contoh kalender seminggu" di slide 5).
- **F2 (slide 5, kalimat tidak jelas).** "Tiga postingan yang jadi lebih enak dijalani daripada tujuh yang bikin capek." Kata "yang jadi" membuat kalimat tidak lengkap, dan "tujuh yang bikin capek" klaim kecapekan, bukan fakta. Usul: "Tiga postingan lebih enak dijalani daripada tujuh. Kalau capek, jadwalnya malah berhenti." atau cukup buang kalimat itu.

### Cek 3 gaya brief (kamu, gak, aja; sopan, membumi)
- **B1 (campuran sudah/udah).** Caption: "sudah cukup", "sudah cukup buat mulai". Slide: "udah" (slide 6 "udah cukup", "udah kebiasa"). Pilih satu. Pasangan lain di postingan sebelumnya memakai "gak/aja"; samakan ke "udah" di caption, mis. "Tiga jenis konten seminggu udah cukup buat mulai".
- **B2 (perintah ketus).** Slide 3 "dan jangan bikin sendiri" (ATURAN no. 6: nada ajakan). Juga ambigu: bikin apa? Usul: "Minta izin dulu sebelum dibagikan. Pakai yang asli, jangan chat karangan." atau "Coba pakai yang asli saja, bukan chat buatan sendiri" (hati-hati "saja", brief pakai "aja").
- Larangan brief: tidak ada "terbaik/nomor 1", tidak menjelekkan kompetitor, tidak ada harga. Aman. Fokus engagement, tanpa produk: sesuai.

### Cek 4 hook slide 1
- "Seminggu cukup 3 jenis konten" = 5 kata, langsung ke inti. **Lolos** kata dan inti. Janji "Lengkap dengan hari-harinya, tinggal tiru." bagus dan spesifik. Hanya F1 di atas yang perlu dipertimbangkan.

### Cek 5 penutup dan pelunasan janji cover
- Janji cover: 3 jenis + hari-harinya. Dibayar slide 2-4 (jenis) dan 5 (hari). **Terbayar.**
- Penutup melunasi sebagian dan memberi hasil baru kecil ("kalau ritme kebiasa, tambah satu hari"). Tapi inti penutup masih mengulang "tiga hari cukup" dari slide 5 (judul slide 6 = ringkasan slide 5), dan ajakan masih template (A1). Usul: judul penutup bawa hal baru, mis. "Mulai dari satu hari dulu juga boleh" atau pertanyaan komen yang cuma masuk akal untuk konten ini (hari apa yang paling sempat). Jangan tambah fakta.

### Slide: tipe dan jangkar
1. Cover: jangkar judul. Oke.
2. Langkah: label "1 dari 3" dan nomor "2/6" tampil bersamaan. Dua penomoran di satu slide membingungkan (angka menempel ke apa?). Pilih satu jangkar: "1 dari 3" di badge, nomor halaman cukup di footer, atau hapus salah satu.
3. Poin: ada ikon (kata Penulis). Oke. Paragraf dua kalimat, masih pendek.
4. Banding: label sisi "Susah dijawab" dan "Gampang dijawab" ada, tapi judul "Jenis 3: ajak ngobrol" tidak menjelaskan apa yang dibandingkan. Aturan banding: judul harus menyebut yang dibanding + vs/panah. Usul judul: "Jenis 3: ajak ngobrol, susah vs gampang dijawab" dan desainer pasang "vs". Teks baris juga: "Susah dijawab: Gimana pendapatmu soal produk kami?" ada kata "Gimana" (kita pakai "gimana" sah, tapi samakan dengan "gak").
5. Fakta/rumus (kalender): tiga baris hari = jenis. Perlu dilengkapi (cek-bahasa).
6. Penutup: jangkar judul + panel ajakan.

## Tumpang tindih dengan sosmed/terbit/ (dibuka)
- **T1 (tumpang tindih nyata, bukan kosmetik).** 20261112-autoaja-satu-pertanyaan-tiga-postingan ("Pertanyaan yang sama berulang dari pembeli bisa jadi bahan konten... Pertanyaan apa yang paling sering masuk ke chat kamu?"). T-15 slide 2: "Pilih satu pertanyaan yang sering masuk ke chat kamu. Jawab di satu postingan." Itu bahan dan sudut yang sama (jawab pertanyaan chat jadi konten), dan penutup keduanya meminta komen yang mirip, empat hari terpisah. Catatan Penulis tidak menyebut ini ("Bukan satu-pertanyaan-tiga-postingan") padahal slide 2 memakai dasarnya. Usul: ganti isi jenis 1 ke contoh edukasi lain yang tidak mengulang "pertanyaan chat" (mis. satu tips pemakaian/cara kerja produk di bisnis kamu, tanpa produk Auto Aja), atau hubungkan eksplisit sebagai lanjutan ("Kemarin kita bahas jawab satu pertanyaan, sekarang jadwalnya"). Pilih salah satu sebelum lolos.
- 20261110 catat-3-angka: tidak tumpang tindih isi, beda topik (keuangan). Ritme "3" mirip (A2).
- 20261114 SAPA UMKM: beda topik. 20261108 prompt foto: beda topik, tapi pola ajakan caption sama (A1).
- late30 (09/11, 11/11, 13/11, 15/11): akun lain, tidak relevan.

## Tes baca keras
Dibaca slide 1-6 + caption. Yang terdengar tidak natural:
- Slide 5: "Tiga postingan yang jadi lebih enak dijalani daripada tujuh yang bikin capek." -> orang tidak bicara begitu. Usul di F2.
- Slide 3: "Foto pesanan yang siap kirim, atau chat pelanggan yang mau dibagikan." Masih jelas, tapi "chat pelanggan yang mau dibagikan" minta izin dulu; terdengar kurang jelas siapa yang mau. Usul: "chat pelanggan yang sudah kamu minta izinnya" (gunakan "udah").
- Slide 4: "Pilih pertanyaan yang bisa dijawab sambil antre." Natural dan konkret, pertahankan.
- Istilah tanpa penjelasan: "bukti asli" dan "ajak ngobrol" dijelaskan di slide masing-masing. Oke.

## Ringkas untuk Penulis (perbaiki lalu kirim ulang ke Satpam)
1. cek-bahasa jadi 0 temuan (slide 5 dan label berulang).
2. Hapus rumus "Simpan + komen" template, ganti ajakan spesifik (A1).
3. Lunakkan "cukup" (F1), betulkan kalimat slide 5 (F2).
4. Samakan udah/sudah (B1), ganti "jangan bikin sendiri" (B2).
5. Selesaikan tumpang tindih dengan 12/11 (T1).
6. Slide 2 satu penomoran saja; slide 4 judul dengan "vs".
7. Setelah revisi, SHA256 baru dan jalankan cek-bahasa lagi. Catat bahwa kamu tidak menambah fakta.

Jumlah kalimat yang kena: kurang dari setengah naskah, jadi ditambal, bukan ditulis ulang total.
