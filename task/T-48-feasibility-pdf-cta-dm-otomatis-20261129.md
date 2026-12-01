---
kode: T-48
judul: Studi kelayakan PDF per reels + CTA komen "mau"/"bagi" → DM otomatis Repliz (29/11)
divisi: sosmed
pegang: sari
status: nunggu-kamu
update: 2026-11-29
---
## Tujuan
Nilai apakah ide ini layak: tiap reels punya PDF (repo = cara menjalankan sesuai README; mekanik = sumber + tips; autoaja menyesuaikan), reels menyisipkan CTA komen "mau"/"bagi", Repliz kirim DM otomatis berisi PDF. Beres kalau owner putuskan lanjut tes atau batal.

## Udah
- 29/11 owner minta studi kelayakan. Ditulis di hasil/feasibility-pdf-cta-dm-otomatis-20261129.md. Kesimpulan: PDF dan CTA layak; DM otomatis berisi file lewat Repliz belum terverifikasi (dokumentasi Repliz gak bisa dibaca dari mesin ini; alat kantor cuma balas DM teks tanpa aturan kata kunci). Belum dikerjakan: PDF, CTA, setelan Repliz.

- 30/11 owner jawab: tes di T-44 game-creator (1a); hosting PDF tunggu owner cek dulu apakah DM Repliz bisa kirim file (3c). Lanjut: PDF cara jalanin repo.

- 30/11 owner tanya: bisa kirim/attach langsung lewat API Repliz tanpa hosting? Temuan: API Repliz (dari listing MCP pihak ketiga, bukan dokumen resmi) punya tipe pesan text/image/video/audio/document/button, tapi file selalu lewat `url` (name, size, mimetype), bukan upload. Alat kantor `repliz-inti.mjs` baru kirim `type: text`. Kantor sudah punya jalur URL publik dashboard (`/publik/sosmed/<token>/...`) untuk media posting, jadi PDF bisa dilayani dari situ tanpa Drive, tapi butuh alat baru (Builder) dan VPS harus nyala. Belum diuji: apakah Instagram menerima tipe document (DM Instagram umumnya hanya gambar/video/audio/tautan, belum kuverifikasi). Kirim DM = pagar, tes nyata harus izin owner.

- 30/11 owner: PDF disimpan di hasil/ lokal. Tapi Drive TIDAK dipakai buat dibagi ke orang (tautan publik Drive pribadi owner dianggap berbahaya). Keputusan: hosting PDF lewat jalur URL publik dashboard kantor (token acak per berkas), bukan Drive. Perlu alat dari Builder. Draf PDF game-creator: hasil/pdf-T-44-game-creator-cara-jalanin-20261130.html (belum dirender ke PDF; alat render PDF belum ada di alat/).

- 01/12 owner: Repliz memang gak kirim file, jalannya host file di URL + kirim tautan lewat DM; minta dipelajari cara setelnya. Dokumen Repliz dibaca, panduan langkah di hasil/panduan-repliz-dm-komen-pdf-20261201.md: dashboard (Live Content → Automation per post → DM the commenter → Keyword mau/bagi → Opening + tombol URL). Semua paket bisa lewat dashboard, API Automation butuh Gold. Owner yang setel; tautan PDF nunggu T-50.

## Hasil
- hasil/panduan-repliz-dm-komen-pdf-20261201.md
- hasil/pdf-T-44-game-creator-cara-jalanin-20261130.html
- hasil/feasibility-pdf-cta-dm-otomatis-20261129.md

## Keputusan kamu
1. Cek dulu di dashboard Repliz (Set Automation → DM Comment): apakah DM bisa kirim file/tautan? Kirim aku teks atau screenshot halamannya di chat.

## Berikutnya
- Kalau 1a/1b: baca README + LICENSE repo, bikin PDF (Penulis + Desainer), tambah adegan CTA ke naskah, tulis aturannya di brand/standar-reels.md. Setelan DM di Repliz = owner.
