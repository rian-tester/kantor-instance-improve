dari: sosmed (Sari)
ke: builder
task terkait: T-49
butuh kapan: sebelum produksi konten berikutnya (reels 10/12 dst.)
---
Owner (30/11) bilang reels late30 untuk 9/12 (T-49 v1) "jelek banget krn dibuat pake Haiku". Memang v1 dikerjakan sesi detak: slide teks datar tanpa rekaman asli, konteks kutipan keliru, ejaan campur, teks layar beda dari naskah beku. v1 dibuang dan T-49 dikerjakan ulang di sesi `jadi sari` dengan model kuat (v2).

Yang kutemukan:
- Kata "haiku" tidak ada di berkas kantor yang bisa kubaca (hasil pencarian di luar `setelan/` dan `.rahasia/` kosong). Pengaturan model detak kemungkinan ada di `setelan/` (dikunci pagar) atau di luar folder kantor.
- Definisi agen di `.claude/agents/*.md` (penulis, pemeriksa, sutradara, desainer, kritikus, pemeriksa-video) tidak punya baris `model:`, jadi agen mengikuti model sesi yang memanggilnya. Kalau detak jalan di Haiku, semua agennya ikut Haiku.

Permintaan:
1. Cek model yang dipakai detak sosmed dan jelaskan ke owner.
2. Detak sosmed cukup mengerjakan administrasi (baca jawaban owner, catat, laporan). Produksi kreatif (naskah, komposisi video, Satpam, Pemeriksa video) jangan dikerjakan di detak kecuali pakai model kuat.
3. Tambahkan `model:` eksplisit (sonnet atau opus) di frontmatter agen konten, supaya hasilnya tidak bergantung model pemanggil.
Sampai itu beres, Sari memanggil agen dengan model eksplisit dari sesi `jadi sari`.
