# Satpam T-15 putaran 3 (autoaja.agency, tayang 16/11/2026)

**Verdict: BELUM LOLOS.** Satpam tidak mengubah naskah. Penahan: cek-bahasa tidak 0 temuan pada json v3.

## Berkas dan versi
- Naskah final mesin: /home/kantor/kantor/hasil/naskah-T-15-20261116-v3.json
- SHA256 json v3 (versi diperiksa): 676dfe8d23a8d847f93aff810a2fd3ec18e1f3b1618d8f877bacffea3fa3bc0f
- Pembanding: v2 LOLOS (fc4c4072...f14f2e), kritik putaran 1 (masalah berat 2 dan 3).

## Cek bahasa (alat, dijalankan Satpam dua kali)
`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-15-20261116-v3.json` -> exit 1, 1 temuan (bukan 0):
- Aturan 1, "4 kalimat <=3 kata": "Jenis 1: edukasi / Contoh kalender seminggu / Senin, Rabu, Jumat. / Itu saja cukup." Saran alat: kalimat dipadatkan seperti telegram, lengkapi (siapa melakukan apa).
- Sumber temuan di v3: slide 6 "Senin, Rabu, Jumat. Itu saja cukup." (dua potongan pendek; di v2 judul slide 6 lebih panjang sehingga tidak kena). Judul slide 2 dan 5 ikut terhitung tapi sudah ada di v2.
- Sesuai SOP: exit 1 = gagal, tidak bisa diloloskan dengan alasan "alat cuma bantu". Perlu direvisi Penulis lalu dijalankan ulang. Klaim "0 temuan" dari pemberi tugas tidak cocok dengan hasil Satpam.

## Register (aja/saja, gak/tidak, kamu/lu)
- Naskah memakai gak, udah, kamu ("gak pedas", "udah kamu minta izinnya").
- Slide 6 judul: "Itu saja cukup." Memakai "saja" sementara pilihan register naskah informal (gak/udah). Campuran saja vs gak/udah. Usul: "Itu aja cukup." atau kalimat lengkap yang sekaligus membereskan temuan alat, mis. "Tiga hari itu sudah cukup." perlu disesuaikan ke "udah" ("Tiga hari itu udah cukup.").
- Berkas brand/pasangan-bahasa.md tidak ada di brand/; rujukan register diambil dari brief ("kamu, sopan, membumi, bahasa UMKM") dan pola v2 yang lolos (gak/udah).

## Status temuan Kritikus
- Masalah berat 3 (slide 5, klaim 3 vs 7 tanpa sumber): TERSELESAIKAN. "Menurutku, tiga postingan lebih enak dijalani daripada tujuh." berbingkai opini eksplisit; caption juga "menurutku". Tidak ada angka atau sumber yang dikarang.
- Masalah berat 2 (penutup tidak dijanjikan cover / melonggarkan janji): TERSELESAIKAN sebagian. Judul penutup "Senin, Rabu, Jumat. Itu saja cukup." tidak lagi melonggarkan "seminggu cukup 3 jenis". Tapi baris itu yang kena cek-bahasa dan "saja" tidak sejajar register.
- Cover "Buat mulai," dibuang: "Seminggu cukup 3 jenis konten" = 5 kata, langsung ke inti. Lolos cek 4.

## Cek SOP
1. Anti-slop: tidak ada pola baru selain temuan alat di atas. Ritme "3" wajar untuk topik kalender.
2. Fakta/harga/promo/klaim: tidak ada angka statistik, harga, promo, produk Auto Aja, atau klaim kompetitor. Tidak ada klaim publik, tidak ada URL yang perlu dibuka. Tidak ada klaim tanpa sumber (opini ditandai "Menurutku"/"menurutku"). Lolos. Catatan N2 dari putaran 2 masih berlaku: "Posting tiap hari itu capek" di caption adalah generalisasi pengantar; lebih aman "bisa bikin capek". Tidak menahan.
3. brief.md: kamu, sopan, membumi, tanpa jualan, tanpa harga. Tidak ada larangan yang kena. Fokus tips social media management sesuai.
4. Hook slide 1: 5 kata, langsung ke inti. Lolos.
5. Penutup: ajakan "Tulis satu tips kecil untuk Senin ini." spesifik ke konten ini, nyambung ke tips edukasi (slide 2) dan hari Senin (slide 5). Lolos. Catatan: penutup masih mengulang tiga hari dari slide 5; hasil barunya hanya ajakan Senin. Cukup, tidak menahan.

## Janji cover
- Janji: "3 jenis konten" + "Lengkap dengan hari-harinya, tinggal tiru."
- Dibayar: slide 2-4 (tiga jenis), slide 5 (Senin, Rabu, Jumat). Penutup tidak melonggarkan janji dan memberi langkah baru. Terbayar.

## Slide: tipe dan jangkar
1 cover (judul), 2 poin (judul), 3 poin ikon (judul), 4 banding (judul memuat "susah vs gampang dijawab", dua label sisi; Desainer wajib memasang "vs"/panah terlihat), 5 kalender (tiga baris hari), 6 penutup (judul + panel). Semua punya jangkar. Slide 5 kotak harus berhuruf hari (kritik putaran 1, urusan visual).

## Tes baca keras
Dibaca slide 1-6 + caption: wajar kecuali penutup "Senin, Rabu, Jumat. Itu saja cukup." yang terdengar sedikit seperti telegram/slogan, sejalan dengan temuan alat. Kalimat lain wajar ("Menurutku, tiga postingan lebih enak dijalani daripada tujuh." terdengar seperti orang bicara).

## Tumpang tindih sosmed/terbit/
Terbit 12/11 "Satu pertanyaan pembeli, jadi tiga postingan" (T-08, sama akun) memakai tema "tiga postingan"; v3 beda isi (kalender 3 jenis: edukasi, bukti asli, ajak ngobrol dengan hari) tetapi kedekatan tema ada. Aman karena sudut berbeda dan jarak 4 hari; Sari boleh pertimbangkan. Tidak ada tumpang tindih kalender/3 jenis di terbit lain. Tidak menahan.

## Yang harus dikembalikan ke Penulis
1. Cek 1 (cek-bahasa, exit 1): slide 6 judul "Senin, Rabu, Jumat. Itu saja cukup." (dan juga satu kalimat "Contoh kalender seminggu"/"Jenis 1: edukasi" yang ikut terhitung 4 kalimat <=3 kata). Lengkapi jadi kalimat utuh bernada mengajak, dengan register udah/aja, lalu jalankan ulang alat sampai 0 temuan.
2. Register: "saja" pada slide 6, sejajarkan dengan gak/udah.
3. Setelah revisi, hitung SHA256 baru dan periksa ulang.

Kalimat yang menahan: 1 (slide 6 judul). Di bawah setengah, tidak perlu tulis ulang menyeluruh.
