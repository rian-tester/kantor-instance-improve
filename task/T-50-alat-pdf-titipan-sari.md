---
kode: T-50
judul: Alat PDF dari HTML + jalur link PDF buat DM (titipan Sari, T-48)
divisi: builder
pegang: builder
status: nunggu-kamu
update: 2026-11-30
---
## Tujuan
Alat render HTML jadi PDF buat T-48 (titipan Sari 30/11). Beres kalau alatnya udah kepasang di `alat/` dan hasil uji udah dicek. Jalur link publik PDF & DM nunggu keputusan owner.

## Udah
- 30/11 owner tanya: punya alat PDF? bisa setting? Jawaban: belum ada di `alat/`, tapi Chromium udah ada di cache Playwright (`~/.cache/ms-playwright`), jadi gak perlu install paket.
- 30/11 alat dibikin di `masuk/usulan-alat/siap-pasang/html-ke-pdf.mjs` (`alat/` dikunci, jadi owner yang copy). Pakai: `node alat/html-ke-pdf.mjs <html> <pdf>`. Gak nimpa PDF yang udah ada, jaringan diputus waktu render, output harus di folder kantor.
- 30/11 tes: draf T-44 jadi `hasil/pdf-T-44-game-creator-cara-jalanin-20261130.pdf`: 2 halaman, A4 (210×297 mm), 48 KB. Header/footer gak ikut (render tanpa flag ukurannya 58 KB, jadi flag bekerja). Belum dilihat visual: `pdftoppm` (poppler-utils) belum terpasang, pasangnya perlu izin owner.
- 30/11 titipan Sari dibaca dan dipindah ke `kotak-masuk/builder/selesai/`. Balasan ke Sari ada di `kotak-masuk/sosmed/`.
- 30/11 cek lisensi & dokumen Repliz (lewat subagen web-fetch). Repliz: DM otomatis dari komen ada di IG & FB, tapi jenis pesannya (Text, Keyword, AI, Opening) gak punya tipe file. Opening bisa teks + gambar + sampai 3 tombol tautan. Tipe `document` cuma di endpoint chat buat Facebook & Telegram. Jadi PDF buat DM IG = tautan. DM otomatis lewat API minta paket Gold; dashboard belum dicek. Lisensi: README repo bilang MIT (catatan: game pakai @strudel/web harus kompatibel AGPL-3.0). File LICENSE gagal dibuka (503), jadi belum terverifikasi.
- 30/11 koreksi ke Sari (`kotak-masuk/sosmed/2026-11-30-dari-builder-repliz-dm-tautan.md`): DM = tautan, bukan lampiran.

## Hasil
- hasil/pdf-T-44-game-creator-cara-jalanin-20261130.pdf
- masuk/usulan-alat/siap-pasang/html-ke-pdf.mjs

## Keputusan kamu
1. Link PDF buat DM (jalur publik dashboard, token acak per berkas) hidup berapa lama?
   a) 30 hari (rekomendasi: komen bisa masuk berminggu-minggu setelah reels tayang)
   b) 3 hari (sama kayak media posting, paling aman)
   c) Sampai dicabut manual (perlu alat tambahan buat nyabut link)
2. Paket Repliz kita cukup buat DM Comment? Cek di dashboard Repliz → Set Automation → DM Comment.
   a) Ada, bisa dipakai (kirim screenshot ke aku)
   b) Gak ada, perlu paket lebih tinggi
   c) Belum dicek

## Berikutnya
- Kamu: copy alat ke folder `alat/` (folder dikunci, perlu kamu yang jalanin): `cp masuk/usulan-alat/siap-pasang/html-ke-pdf.mjs alat/html-ke-pdf.mjs`. Cek: `node alat/html-ke-pdf.mjs` harus nampilin cara pakai.
- Abis kamu jawab masa berlaku: bikin jalur publik PDF di staging (token acak, cocokin sha256, route baru di `dashboard/server.mjs`). Perubahan dashboard = kamu yang pasang & restart.
- Kirim DM berisi PDF: lewat tautan, bukan lampiran. Kode kantor baru kirim teks, jadi butuh alat baru. Tes kirim DM = pagar, butuh izin kamu.
- Sebelum PDF T-44 dipakai publik: file LICENSE repo belum kebaca (503). Coba lagi nanti, atau kamu cek sendiri di github.com/PlayableIntelligence/game-creator.
