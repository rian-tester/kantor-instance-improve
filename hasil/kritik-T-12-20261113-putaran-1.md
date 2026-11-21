# Kritik T-12-20261113 (late30_studio, Alien: Isolation), putaran 1 dari 3

Cakupan diam (tujuh aspek dinilai, gerak dicatat 1). Hasil: BELUM LOLOS. Bukan setara Ale penuh.
Dibuka: slide-01..06, hp-01..06, strip-01..06, kontak.png, grid.png. Hash render dari qc.json (di JSON).
Berkas JSON: hasil/kritik-T-12-20261113-putaran-1.json

## Skor
hierarki 3, kebaca_hp 4, ritme 3, konsistensi 4, orisinal 3, brand 3, gerak 1, craft 3.

## Pertanyaan wajib yang tidak
- motif_maks_dua: siluet alien di 6 dari 6 slide, kerucut di 1,2,3,4,6, bidik di 1,2,3.
- angka_banding_jelas: slide 3 dua panel tanpa label, slide 2 kepala node kosong, slide 4 segitiga dan urutan waktu tanpa penanda.
- cover_stop_scroll: cover diagram datar, judul putus di tengah nama game ("Alien di Alien:" / "Isolation gak tahu").
- teks_sesuai_naskah: teks PNG cocok dengan naskah final (SHA 00d4041d...), tapi Satpam menilai hash 108a5f1c... BELUM LOLOS dan tidak ada catatan Satpam untuk hash final.

## Masalah berat
1. Slide 1: cover lemah, judul terpecah di nama game; denah datar, lockup kecil di pojok. Jeda baris "Alien di / Alien: Isolation / gak tahu posisi pastimu", alien dan kerucut 1,4x, lockup 240 px.
2. Slide 2-6: motif alien/kerucut/bidik di semua slide. Alien lengkap hanya slide 1 dan 4; slide 2, 3, 5, 6 pakai ikon abstrak atau bidik/titik saja.
3. Naskah final belum punya catatan lolos Satpam (hash baru). Sari kirim ke Satpam dan jalankan cek-bahasa pada hash final.

## Masalah lain
- Slide 2: kepala node kosong, alien+bidik menggumpal di HP, kabel 80 px.
- Slide 3: dua panel tanpa label; garis bawah "gak tahu" terpotong dua baris.
- Slide 4: urutan waktu tidak terbaca, segitiga kuning tanpa makna, cincin suara tercampur kerucut.
- Slide 5: alien melayang, ruang kosong bawah bingkai, titik pudar terlalu samar di HP.
- Slide 6: lockup lebih berat dari ajakan 40 px; petak aksi kecil dan tak berlabel.

## Yang sudah baik (jangan dirusak)
Ilustrasi buatan sendiri dan metafora direktur-bidik vs alien; slide 3 kuning sebagai jeda; margin, token, suara kamu+gak konsisten; sumber 28 px satu baris di slide 2-5; kata-kata wajar dibaca keras (tidak ada "proaktif"/kalimat laporan seperti T-08); cover memuat nama game; penutup membayar janji "apa yang bisa kamu lakuin" dan ada ajakan; lockup di cover dan penutup.

## Pembanding T-08
Tidak kembar: kali ini cover memuat nama game dan penutup baru. Kesalahan berulang: lockup penutup mengalahkan ajakan, banding tanpa penanda, cover belum stop-scroll.

## Batas
Tidak menjalankan cek-bahasa/cek-naskah (tanpa shell). Sumber tidak dibuka sendiri, mengandalkan satpam-T-12-20261113-ulang.md (WebFetch ringkasan alat). Sari jalankan node alat/cek-kritik.mjs.
