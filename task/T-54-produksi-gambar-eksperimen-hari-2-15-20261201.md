---
kode: T-54
judul: Produksi 112 gambar eksperimen jam posting, hari 2–15 (3–16/12), late30 dan autoaja
divisi: sosmed
pegang: sari
status: beres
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
- 01/12 owner setujui lewat Konten semua 112 gambar (3–16/12): 16 gambar 3–4/12, 48 gambar 5–10/12 (19.59–20.01), 48 gambar 11–16/12 (20.39–20.40). Dicek `node alat/repliz.mjs rencana`: 120 rencana (2–16/12) semuanya Terjadwal, belum ada yang Tayang (eksperimen mulai 2/12). T-54 beres.

## Hasil
- sosmed/terbit/ (112 rencana, tanggal 3–16/12)
- hasil/eksperimen-jam-posting-tabel.md (tabel induk; baris 2–16/12 terisi, kolom angka kosong sampai tayang)
- hasil/eksperimen-jam-posting-batch2-20261201.md
- hasil/carousel-T-54-<tgl>-<akun>/ (tiap set; v2 di folder -v2)

## Keputusan kamu
(kosong)

## Berikutnya
- Gelembung chat tanpa teks di gambar autoaja (3/12 gambar 4, 5/12 gambar 4) belum dijawab owner (sistem desain melarang "gelembung chat karangan"; Kritikus menilai tanpa teks wajar). Tanyakan sebelum batch 17/12.
- Tiap Senin baca sosmed/performa/terbaru.md dan isi angka ke tabel induk. 31/12 analisis sementara, 31/1/2027 kesimpulan (lihat T-52).
- Catatan lanjutan (bukan penghalang): berkas kosong nyasar hasil/kritik-T-54-20261209-late30-putaran-2.json.tmp-ignore minta dihapus owner; sistem desain late30/autoaja perlu catatan (label sumber 28 px, judul 88 px untuk satu hari, pelat lockup terang di kuning, kata jangkar berblok); topik foto produk autoaja sudah 6 kali, batch 17/12 dst. jangan menambah; kerangka berulang (checklist, mitos berkutip, pertanyaan pilihan) batasi sekali per minggu.
