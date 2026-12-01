# Studi kelayakan: PDF per reels + CTA komen "mau"/"bagi" → DM otomatis (29/11/2026)

Ide owner: tiap reels punya 1 PDF (late30 repo = cara menjalankan repo sesuai README; late30 mekanik = PDF soal mekanik: sumber + tips; autoaja = PDF disesuaikan). Reels menyisipkan CTA "komen 'mau' / 'bagi'". Repliz diset kirim DM berisi PDF itu otomatis.

## Ringkasan
**Layak sebagian.** PDF-nya gampang. Mata rantai yang belum terbukti adalah DM otomatis berisi file lewat Repliz. Itu harus dites dulu sebelum produksi massal.

## Per komponen

| Komponen | Status | Catatan |
|---|---|---|
| Bikin PDF (cara jalanin repo / mekanik / tips) | **Layak** | Chromium + Playwright ada di mesin, HTML → PDF bisa. Isi dari README repo (wajib baca README + LICENSE, jangan ngarang langkah), mekanik dari sumber bertag. Desainer pakai sistem desain brand. Perkiraan 1 PDF = 1 task kecil, ±1 sesi. |
| Sisipin CTA di reels | **Layak** | Tambah 1 adegan akhir + 1 baris caption. Perlu aturan di `brand/standar-reels.md`. Hati-hati: CTA "komen" dan penutup follow/repost yang sudah ada jangan tabrakan; pilih 1 CTA utama. |
| Hosting PDF | **Belum terjawab** | DM butuh tautan atau lampiran. Aturan kantor: Drive cuma satu folder kantor, `drive.mjs kirim` dilarang. Share file ke publik = ranah owner. Opsi: link Drive "siapa saja yang punya link" (owner yang share), atau halaman web statis. Perlu keputusan owner. |
| Repliz kirim DM otomatis kalau komen berisi kata kunci | **Belum terverifikasi** | Lihat di bawah. |
| Alat kantor (`alat/repliz.mjs`) | **Gak bisa sekarang** | Alat cuma: status, rencana, cek, performa, masuk, draf. Balas DM di `repliz-inti.mjs` cuma `type: text`, tanpa lampiran, tanpa aturan kata kunci. Balas otomatis bawaan kantor hanya untuk draf bertanda aman, bukan trigger komen → DM. |

## Yang aku ketahui soal Repliz (dan yang belum)
- Terverifikasi dari pencarian web: dokumentasi Repliz punya fitur **DM Comment** (kirim DM ke orang yang komen di post; tipe aksi teks tetap, AI, pembuka + tombol cepat, dan berbasis kata kunci; ada pengaturan jeda; untuk Facebook dan Instagram), plus Reply DM dan Reply Comment. Itu fitur **dashboard** Repliz (set-automation), dari ringkasan hasil pencarian.
- **Belum terverifikasi:** apakah DM bisa membawa file PDF atau hanya teks + tautan; apakah aturannya bisa diatur lewat API (bukan dashboard); paket yang dibutuhkan; apakah berlaku di akun @late30_studio dan @autoaja.agency. Halaman dokumentasinya GitBook yang gak bisa dibaca dari mesin ini (hanya kerangka JavaScript), jadi aku tidak mengisi dari perkiraan.
- Kalau memang hanya dashboard: **owner yang menyetel** di Repliz (sekali per akun), bukan aku. Aku menyiapkan kata kunci, teks DM, dan PDF/tautannya.
- Batasan Meta pada umumnya (dari artikel pihak ketiga, bukan Repliz): balasan pribadi ke komentar ada jendela waktu (disebut 7 hari). Perlu dicek di dokumentasi Repliz.

## Risiko
1. **Pagar:** DM otomatis = kirim ke luar + menyentuh data pelanggan (nama akun yang komen). Penyetelan dan penyalaannya harus lewat owner; aku gak mengirim sendiri.
2. **Lisensi:** PDF "cara menjalankan repo" membagikan ulang isi README. Cek LICENSE tiap repo (T-44 game-creator: MIT menurut README, LICENSE belum terbaca). Cantumkan nama repo + tautan + lisensi di PDF.
3. **Konten mekanik:** PDF mekanik harus bersumber (tag), tips bukan klaim yang dikarang.
4. **Kualitas akun:** komen kata kunci buat DM bisa terlihat seperti bait; wajar dan umum dipakai, tapi pakai kata kunci yang natural dan jujur isi DM-nya.
5. **Hasil:** reels yang sudah jalan perlu angka komen; dari analisis T-46 komen hampir selalu 0. CTA ini yang bakal menaikkannya, tapi itu hipotesis, belum terbukti.

## Usulan langkah (tes kecil dulu)
1. Owner buka dashboard Repliz → Set Automation → DM Comment, lihat apakah ada opsi lampiran/tautan, dan kirim ke aku teks halamannya atau screenshot (supaya aku gak nebak).
2. Pilih 1 reels yang sudah tayang atau akan tayang (usulan: T-44 game-creator, 7/12, karena repo baru dan README ada) untuk uji coba: 1 PDF + 1 CTA.
3. Pilih hosting PDF (tautan Drive publik atau halaman web).
4. Kalau tes jalan: tambahkan ke standar reels dan SOP, lalu pasang di T-45 dan seterusnya, PDF jadi bagian tiap task produksi reels.

## Perkiraan beban
- Per reels: +1 PDF (Penulis + Desainer, ±1 sesi) + 1 adegan CTA.
- Satu kali: aturan standar reels, template PDF (3 jenis: repo, mekanik, autoaja), penyetelan Repliz oleh owner.
