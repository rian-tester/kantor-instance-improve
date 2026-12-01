# Brief Satpam T-54: cek naskah gambar tunggal eksperimen jam posting

Dari Sari, 01/12/2026. Kamu Satpam naskah (sesi terpisah dari Penulis). Jangan menulis ulang naskah; kutip yang kena dan beri arah perbaikan.

## Bahan
- Aturan yang dipakai Penulis: hasil/brief-T-54-penulis.md (baca dulu; itu juga daftar cekmu).
- Contoh lembar cek yang bentuknya dipakai: hasil/satpam-T-52-20261202-putaran3.md dan putaran4.md.
- Kitab bahasa: kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, .claude/skills/anti-slop-indo/SKILL.md, brand/brief.md, brand/selera-<akun>.md.

## Yang dicek per berkas naskah (tiap berkas = 1 tanggal, 4 gambar mandiri)
1. Jalankan `python3 alat/cek-bahasa.py --json --naskah <berkas final.json>` (persis begitu, tanpa flag lain, satu perintah per langkah). Temuan > 0 = belum lolos; kutip temuannya.
2. Struktur: `teks[0]` wordmark, judul, isi, penutup, label sumber terakhir; field `sumber` sama persis dengan elemen label sumber atau kosong; caption 4 baris urut gambar.
3. Judul maks 8 kata dan bukan instruksi polos (orang asing berhenti scroll gak?). Penutup spesifik.
4. Sumber: buka TIAP URL di hasil/sumber-T-54-<tanggal>-<akun>.md dengan WebFetch, cocokkan kutipan dan konteks. Gagal dibuka atau tidak mendukung = klaim belum kebukti = belum lolos untuk gambar itu. Minimal satu gambar bersumber per berkas.
5. Gambar tanpa sumber: tidak boleh ada angka, statistik, klaim sebab-akibat pasti, klaim algoritma/jangkauan, atau saran jam posting.
6. Tanpa harga/promo/klaim produk, tanpa "terbaik/nomor 1", tanpa game bajakan. Register kamu/gak/udah konsisten, tidak campur saja/tidak/sudah/Anda/lu.
7. Tes baca keras: kutip kalimat yang kedengaran terjemahan/laporan.
8. Pilihan di gambar PERTANYAAN berupa SATU kalimat tanya utuh dalam satu elemen (ralat Sari 01/12, karena cek-bahasa menolak elemen 3 kata ke bawah tanpa "?"). Butir checklist berupa kalimat/pertanyaan pendek utuh.
9. Tidak mengulang topik hari 1 (hasil/naskah-T-52-20261202-*-final.json) atau tanggal lain dalam jatahmu.

## Hasil
Satu lembar per berkas: `hasil/satpam-T-54-<YYYYMMDD>-<akun>-putaran<N>.md` berisi putusan (LOLOS / LOLOS DENGAN CATATAN / BELUM LOLOS), tabel cek ya/tidak + bukti, hasil cek-bahasa, SHA256 naskah (`sha256sum <berkas>`), kutipan sumber yang ketemu, dan daftar perbaikan WAJIB bernomor dengan kalimat yang kena.
Balas ke Sari: putusan per tanggal + inti perbaikan wajib. Jangan meloloskan klaim tanpa sumber terbaca.
