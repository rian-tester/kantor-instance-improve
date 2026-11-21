# Satpam T-15 putaran 4 (autoaja.agency, tayang 16/11/2026)

**Verdict: LOLOS.** Satpam tidak mengubah naskah.

## Berkas dan versi
- Naskah final mesin: /home/kantor/kantor/hasil/naskah-T-15-20261116-v4.json
- SHA256 json v4 (versi diperiksa): be4cd5e63aa62162787393ce2059014b625dd655f3a0f7dfaa6f823dafa6519a
- Pembanding: putaran 3 (v3, BELUM LOLOS karena cek-bahasa 1 temuan di slide 6). Hanya dua kalimat berubah dari v3.
- Sudah dibaca: kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, brand/brief.md. brand/pasangan-bahasa.md tidak ada, jadi register mengacu ke brief (kamu, sopan, membumi) dan pola gak/udah di naskah.

## Cek bahasa (alat)
`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-15-20261116-v4.json` -> `[]` (0 temuan, dijalankan Satpam sendiri). Temuan putaran 3 (aturan 1, slide 6) hilang.

## Perubahan v4 dan hasilnya
1. Slide 6 judul: "Tiga hari itu udah cukup buat mulai." Kalimat utuh, "udah", tanpa "saja". Register: lolos.
2. Caption: "Posting tiap hari bisa bikin capek, dan menurutku tiga postingan seminggu lebih enak dijalani." Generalisasi sudah dilunakkan (catatan N2 putaran 2 dan 3 terselesaikan).

## Pertanyaan khusus: slide 6 vs janji cover dan slide 5
- Janji cover (slide 1): "Seminggu cukup 3 jenis konten" + "Lengkap dengan hari-harinya, tinggal tiru."
- Penutup (slide 6): "Tiga hari itu udah cukup buat mulai." + "Tulis satu tips kecil untuk Senin ini."
- Melonggarkan janji? Tidak. Penutup tidak menurunkan 3 jenis/3 hari jadi "minimal" dan tidak menambah syarat. "Udah cukup" tetap sejalan dengan "cukup" di cover. "Buat mulai" nyambung ke ajakan Senin. Catatan non-blocking: frasa "buat mulai" sempat dibuang dari cover di v3 karena terasa meringankan janji. Di penutup ia muncul lagi dengan makna berbeda (ajakan langkah pertama, bukan batas isi), jadi diterima. Kalau Sari mau bersih sepenuhnya, "Tiga hari itu udah cukup." tanpa "buat mulai" juga lolos, tapi tidak wajib.
- Berulang dengan slide 5? Sebagian. Slide 5 ("Hari lain boleh kosong. Menurutku, tiga postingan lebih enak dijalani daripada tujuh.") sudah menyatakan tiga hari cukup. Slide 6 mengulang ide itu sebagai pegangan, hasil barunya adalah ajakan Senin. Bentuk kalimat dan sudutnya beda (opini perbandingan vs penegasan lalu langkah), jadi bukan salin ulang. Tidak menahan.

## Cek SOP
1. Anti-slop: tidak ada pola baru. Lolos.
2. Fakta/harga/promo/klaim: tidak ada angka statistik, harga, promo, produk Auto Aja, klaim kompetitor, atau klaim publik. Tidak ada URL yang perlu dibuka. Opini ditandai "Menurutku"/"menurutku". Lolos.
3. brief.md: kamu, sopan, membumi, tanpa jualan dan harga, topik tips social media management. Tidak ada larangan yang kena. Lolos.
4. Hook slide 1: "Seminggu cukup 3 jenis konten" = 5 kata, langsung ke inti. Lolos.
5. Penutup: "Tulis satu tips kecil untuk Senin ini." spesifik ke konten ini (tips edukasi slide 2, Senin slide 5). Lolos.

## Register (aja/saja, gak/tidak, kamu/lu)
- Dipakai: gak ("Pedas atau gak pedas?"), udah ("udah kamu minta izinnya", "udah cukup"), kamu/-mu. Tidak ada saja, tidak, lu. Tidak ada campuran yang bentrok.
- Catatan kecil non-blocking: slide 6 dan caption memakai "untuk Senin ini" sementara judul slide 6 memakai "buat mulai". Pilihan untuk/buat bukan bagian pasangan yang diatur, tidak ada alat atau aturan yang menolak. Kalau mau konsisten santai: "Tulis satu tips kecil buat Senin ini."

## Janji cover dan pembayarannya
Dibayar: slide 2-4 (tiga jenis), slide 5 (Senin, Rabu, Jumat). Penutup memberi langkah baru (Senin). Terbayar.

## Slide: tipe dan jangkar
1 cover (judul), 2 poin (judul), 3 poin ikon (judul), 4 banding (judul "susah vs gampang dijawab", dua label sisi; Desainer wajib memasang "vs"/panah terlihat), 5 kalender (tiga baris hari), 6 penutup (judul + panel ajakan). Semua punya jangkar. Slide 5: kotak harus berhuruf hari (urusan visual, kritik putaran 1).

## Tes baca keras
Slide 1-6 dan caption dibaca berurutan: terdengar seperti orang bicara. "Tiga hari itu udah cukup buat mulai." wajar diucapkan. Tidak ada kalimat terjemahan/laporan, istilah tanpa penjelasan, atau kalimat janggal.

## Tumpang tindih sosmed/terbit/
Sama dengan putaran 3: tema "tiga postingan" dekat dengan terbit 12/11 (T-08), tapi sudut beda (kalender 3 jenis) dan jarak 4 hari. Tidak menahan.

## Catatan untuk tahap berikutnya
- Hash di atas boleh dibekukan sebagai versi lolos. Kalau Desainer mengubah kalimat apa pun, periksa ulang sebelum render/penilaian.
- Keputusan soal "buat mulai" dan "untuk/buat" ada di Sari/Penulis, bukan syarat lolos.
