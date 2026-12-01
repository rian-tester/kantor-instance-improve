# Brief Desainer T-54: 4 gambar mandiri per hari (eksperimen jam posting)

Dari Sari, 01/12/2026. Berlaku untuk semua tanggal T-54 (3–16/12), dua akun. Aset dua akun TIDAK dicampur.

## Yang dibuat
Satu berkas HTML per tanggal per akun berisi 4 `section.slide` (1080×1350). Tiap section = SATU POSTINGAN MANDIRI yang tayang
sendirian di jam berbeda, bukan carousel. Jadi: tanpa nomor slide, tanpa "geser", tiap gambar punya wordmark + logo asli,
judul jangkar, isi, penutup, dan tiap gambar harus menang sendirian di grid profil.
Murni HTML/CSS/SVG buatan sendiri. Tanpa fal, tanpa gambar AI, tanpa jaringan, tanpa foto stok, tanpa logo pihak lain (Unity, Unreal, Blender, Instagram dst. cukup kata).

- Naskah beku: `hasil/naskah-T-54-<YYYYMMDD>-<akun>-final.json` (hash dicatat Sari di prompt). Jangan ubah satu kata pun. Teks kurang pas? Laporkan, jangan diedit.
- HTML: `carousel/karya/T-54-<YYYYMMDD>-<akun>/index.html` (CSS dasar `../../dasar.css`).
- Render: `node carousel/render.mjs carousel/karya/T-54-<YYYYMMDD>-<akun>/index.html hasil/carousel-T-54-<YYYYMMDD>-<akun>`
- Cek teks: `python3 alat/cek-naskah.py hasil/naskah-T-54-<YYYYMMDD>-<akun>-final.json carousel/karya/T-54-<YYYYMMDD>-<akun>/index.html hasil/carousel-T-54-<YYYYMMDD>-<akun>/qc.json`
- Baca QC ulang: `node alat/qc-ringkas.mjs hasil/carousel-T-54-<YYYYMMDD>-<akun>/qc.json`
- Catatan desain: `hasil/desain-T-54-<YYYYMMDD>-<akun>.md` (konsep, tabel tipe/jangkar/motif per gambar, putaran kritik diri, hasil mesin, hash, catatan jujur).

## Acuan wajib dibaca (yang sudah disetujui owner dan tayang 2/12)
- late30: `carousel/karya/T-52-20261202-late30/index.html`, render `hasil/carousel-T-52-20261202-late30-v2/`, catatan `hasil/desain-T-52-20261202-late30.md` (bagian v2), kritik `hasil/kritik-T-52-20261202-late30-putaran-2.md`. Sistem: `brand/sistem-desain-late30.md`, `brand/selera-late30.md`, `brand/late30-logo.md`.
- autoaja: `carousel/karya/T-52-20261202-autoaja/index.html`, render `hasil/carousel-T-52-20261202-autoaja-v3/`, catatan `hasil/desain-T-52-20261202-autoaja.md` (v2 dan v3), kritik `hasil/kritik-T-52-20261202-autoaja-putaran-2.md`. Sistem: `brand/sistem-desain-autoaja.md`, `brand/selera-autoaja.md`.
Pakai kerangka CSS, token, pelat logo, dan cara pasang lockup dari karya itu sebagai titik awal (ini seri yang sama), tapi ILUSTRASI dan KOMPOSISI tiap gambar harus baru dan menggambarkan isi gambar itu. Jangan menyalin ilustrasi hari 1.

## Aturan yang sudah terbukti di hari 1 (jangan diulang salahnya)
- late30: skala huruf 96 / 40 / 32 / 28. Lockup asli dari `hasil/logo-late30-svg-v4` sebagai `<img>`, maksimal 560 px (lebih besar = gambar pecah menurut QC). Nama objek/kode pakai DejaVu Sans Mono.
- autoaja: pelat logo 320×96 radius 24 dengan logo asli (horizontal-trans-crop-logo.png, lihat karya hari 1), wordmark teks[0] sebagai span di pelat; warna isi redup #C9CBEF; skala 112 / 96 / 48 / 36; emas hanya untuk menandai inti (masalah/solusi), bukan hiasan. Tanpa maskot.
- Area aman 72 px untuk semua teks, termasuk tanda kutip gantung. Teks biasa minimal 28 px.
- Label sumber: satu baris, `data-sumber data-kecil`, 28 px, tanpa padding vertikal, terbaca di HP, di posisi yang sama dengan urutan `teks` naskah (elemen terakhir).
- Judul dipatah manual bila perlu; baris terakhir judul jangan satu kata. Jangan ada kata/kutipan terpotong di tengah.
- Urutan teks di HTML harus sama persis dengan array `teks` naskah. Jangan menambah teks apa pun di ilustrasi (label, angka, nama tombol) yang tidak ada di naskah; ilustrasi tanpa teks.
- Pilihan di gambar PERTANYAAN ditulis naskah sebagai satu kalimat tanya utuh ("Pagi, siang, sore, atau malam?"). Tampilkan sebagai satu baris kalimat yang utuh. JANGAN dipotong jadi tombol/kartu per kata (hari 1: tombol berkoma ditolak Kritikus). Ilustrasi pilihan boleh ikon tanpa teks.
- Ilustrasi harus mendukung pesan, bukan membalikkannya (hari 1: gambar "konten lama → baru" terbaca seperti "buang yang lama").
- Empat gambar = empat komposisi berbeda (bukan satu layout ganti warna). Motif yang sama maksimal di dua gambar.
- Hasil gambar diam: nyatakan cakupan diam, jangan mengaku lolos aspek gerak.

## Kerja dan serah terima
- Satu perintah per langkah. Jangan `cd`, jangan gabung perintah dengan `&&`/`;`/`|`, jangan `python3 -c`/`node -e`, jangan `cp`/`mv`. Baca berkas pakai Read.
- Render memakai browser dan mesin ini cuma 4 inti, dipakai Desainer lain juga. Jangan render berulang tanpa perubahan.
- Minimal dua putaran kritik diri dengan membuka slide-01..04.png, hp-01..04.png, kontak.png. Mesin (render QC) harus nol temuan dan cek-naskah harus lolos sebelum serah terima.
- Jangan timpa folder tanggal/akun lain. Revisi sesudah kritik eksternal: render ke folder baru `hasil/carousel-T-54-<YYYYMMDD>-<akun>-v2` (HTML diedit di tempat).
- Tanpa skor sendiri, tidak posting. Balas ke Sari: folder render final, hasil mesin (temuan, cek-naskah), hash HTML/QC, dan catatan jujur yang belum beres.
