---
kode: T-54
judul: Produksi 112 gambar eksperimen jam posting, hari 2–15 (3–16/12), late30 dan autoaja
divisi: sosmed
pegang: sari
status: nunggu-kamu
update: 2026-12-01
---
## Tujuan
Semua gambar eksperimen T-52 untuk hari 2–15 (Kam 3/12 sampai Rab 16/12), 4 gambar per hari per akun (112 gambar),
jadi dan masuk halaman Konten sebagai rencana posting "Nunggu kamu setujuin". Selesai saat 112 rencana ada di Konten
dan owner sudah menyetujui atau minta revisi.

## Udah
- 01/12 owner minta: kerjakan konten hari 2–15 sampai muncul di Konten. Protokol tetap di T-52 (hasil/eksperimen-jam-posting-protokol-20261201.md). Jadwal jam batch 2 + 16/12 dan tema 9–16/12: hasil/eksperimen-jam-posting-batch2-20261201.md.
- 01/12 alur per set (14 tanggal × 2 akun = 28 set, tiap set 4 gambar mandiri): Penulis → Satpam (putaran 1–3, hasil/satpam-T-54-…) → Desainer (HTML brand, hasil/carousel-T-54-<tgl>-<akun>/) → Kritikus (hasil/kritik-T-54-…) → rencana posting. Brief: hasil/brief-T-54-penulis.md, -satpam.md, -desainer.md, -kritikus.md, -rencana.md.
- 01/12 SEMUA 28 set lolos Satpam (naskah beku: hasil/naskah-T-54-<tgl>-<akun>-final.json, sumber di hasil/sumber-T-54-…, semua URL dibuka ulang) dan lolos Kritikus untuk cakupan diam (cek-kritik.mjs dijalankan; BUKAN setara standar Ale penuh karena gambar diam, aspek gerak 1).
- 01/12 7 set dirender ulang (v2) sesudah kritik berat, rencananya memakai folder v2: autoaja 5/12, 9/12, 15/12; late30 7/12, 9/12, 12/12, 15/12. Sebabnya: coretan kata membalik arti (late30 7/12), ilustrasi/kerangka kembar dengan hari lain (autoaja 9/12, late30 9/12, 12/12), kalimat naskah terjemahan (autoaja 5/12, late30 15/12), sudut naskah berulang (autoaja 15/12).
- 01/12 112 rencana posting masuk Konten (sosmed/terbit/<tgl>-<akun>-img1..4.json, task T-54), dicek `node alat/repliz.mjs rencana`: semuanya "Nunggu kamu setujuin", tanpa ✗, jam sesuai jadwal acak. Jam jangan diubah (variabel eksperimen).
- 01/12 keputusan Sari yang dipakai: pilihan di gambar pertanyaan = satu kalimat tanya utuh (alat cek-bahasa menolak kata lepas); label sumber 28 px satu baris = ukuran seri ini; tanpa coretan kata di kutipan/judul.

## Hasil
- sosmed/terbit/ (112 rencana, tanggal 3–16/12)
- hasil/eksperimen-jam-posting-tabel.md (tabel induk; sedang dilengkapi baris 3–16/12)
- hasil/eksperimen-jam-posting-batch2-20261201.md
- hasil/carousel-T-54-<tgl>-<akun>/ (tiap set; v2 di folder -v2)

## Keputusan kamu
1. Setujuin 112 gambar (28 set) di halaman Konten?
   Kenapa: pratinjau, caption, dan jam ada di sana. Jam tayang acak adalah variabel eksperimen, jadi jangan diubah; kalau satu gambar mau direvisi, pakai Minta revisi.
   a) Setujuin per hari di Konten, mulai dari Kam 3/12 (rekomendasi: yang tayang paling dekat dulu; hari 3/12 jam 06.37 sudah makin dekat)
   b) Mau diubah dulu: tulis catatannya lewat tombol Minta revisi di Konten
2. Gambar autoaja yang memakai gelembung chat tanpa teks (mis. 3/12 gambar 4, 5/12 gambar 4) boleh?
   Kenapa: sistem desain autoaja melarang "gelembung chat karangan"; Kritikus menilai gelembung tanpa teks wajar.
   a) Boleh, catat pengecualiannya di sistem desain (rekomendasi)
   b) Jangan pakai gelembung, ganti bentuk lain

## Berikutnya
- Setelah owner menyetujui: cek `node alat/repliz.mjs rencana` (Terjadwal/Tayang), task jadi beres.
- Tiap Senin baca sosmed/performa/terbaru.md dan isi angka ke tabel induk. 31/12 analisis sementara, 31/1/2027 kesimpulan (lihat T-52).
- Catatan lanjutan (bukan penghalang): berkas kosong nyasar hasil/kritik-T-54-20261209-late30-putaran-2.json.tmp-ignore minta dihapus owner; sistem desain late30/autoaja perlu catatan (label sumber 28 px, judul 88 px untuk satu hari, pelat lockup terang di kuning, kata jangkar berblok); topik foto produk autoaja sudah 6 kali, batch 17/12 dst. jangan menambah; kerangka berulang (checklist, mitos berkutip, pertanyaan pilihan) batasi sekali per minggu.
