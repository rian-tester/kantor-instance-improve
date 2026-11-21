# Kritik T-07 angin (K1) putaran 1, cakupan diam

JSON: hasil/kritik-T-07-angin-putaran-1.json (hash dari hasil/carousel-T-07-angin/qc.json, 23 gambar dibuka: 7 slide, 7 hp, 7 strip, kontak, grid). cek-kritik belum dijalankan (kritikus tanpa Bash). Sari jalankan: node alat/cek-kritik.mjs hasil/kritik-T-07-angin-putaran-1.json hasil/carousel-T-07-angin

Skor: hierarki 4, kebaca_hp 4, ritme 3, konsistensi 4, orisinal 3, brand 3, gerak 1, craft 3.

Pertanyaan wajib yang "tidak": cover_stop_scroll (ritme, orisinal), motif_maks_dua (orisinal, brand), bahasa_alami (craft).

Temuan utama dari PNG:
- Cover: headline "di game ini" tanpa nama game (Ghost of Tsushima baru di subjudul 32 px); ilustrasi di jendela berbar kuning masih terbaca kartu UI generik; di grid.png slide 2 kuning lebih menahan mata. Lockup, wordmark, janji cover terbaca baik.
- Motif: daun sama di slide 1, 2, 4, 5, 7; arus titik di 1, 2, 4, 5. Ini bukan borderline. Kabel/pin hanya slide 1 dan 4 (patuh). Panah lurus vs berkelok di slide 6 dan 7 hampir kembar.
- Slide 4: lingkaran panah menimpa tepi node dan awal arus kanan; dua node sama tinggi sudah benar.
- Slide 6: celah kosong sekitar 110 px dan 140 px; judul menyentuh x1004. Slide 7: kolom isi sempit (kanan atas kosong), pita hitam sekitar 40 px dari lockup; label sumber 28 px terbaca, kontras aman.
- Bahasa: slide 2, 3, 7 kaku/laporan; judul slide 7 "boleh gak kamu ikuti" ambigu. Label sumber slide 4 dan 6 formatnya beda dari yang lain.
- Teks PNG sama dengan naskah dan qc.json, "Yōtei" bermakron tampil benar, tidak ada teks baru di gambar. Mesin nol.
- Hash: tugas menyebut 66ecb828...c630e9, tetapi hasil/satpam-T-07-angin-ulang.md mencatat d64be936.... Tidak bisa saya verifikasi tanpa Bash.

Keputusan:
(a) Lolos standar penuh: TIDAK (gerak 1; juga ritme, orisinal, brand, craft 3).
(b) Lolos cakupan diam: TIDAK. Orisinal 3 sendirian sudah menahan (ilustrasi generik + motif daun lima slide), tetapi bukan satu-satunya: ritme (cover), brand (motif), craft (bahasa) juga 3. Kalau lolos pun, ini bukan setara Ale penuh.

Perbaikan terpenting (urut):
1. Desainer: cover, buang kop bar kuning, satu objek besar sebagai fokus, daun maks 3; daun hanya di dua slide (misal 1 dan 5); ganti ilustrasi penutup supaya tidak mengulang slide 6.
2. Sari/Penulis (naskah, lewat Satpam ulang, hash baru): headline cover menyebut game; rapikan slide 2, 3, 7 (kalimat laporan, judul 7 ambigu); samakan format label sumber slide 4 dan 6.
3. Desainer: rapikan slide 4 (lingkaran panah), 6 (celah kosong), 7 (kolom isi 936 px, napas lockup).
4. Sari: hitung hash naskah, jalankan ulang cek-bahasa dan cek-naskah pada file hash 66ecb828, catat hasilnya.
