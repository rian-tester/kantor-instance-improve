# Cek Satpam T-18 (autoaja.agency, tayang 18/11), putaran 2

Putusan: **LOLOS**

Naskah dicek: hasil/naskah-T-18-20261118-v2.json
SHA256: 5a470c50f14811d6876ea270edac01b6e2f60bff48c00c9514b65d7412cc448d
Naskah dibekukan: Desainer hanya memakai versi dengan hash ini. Kalau kalimat berubah, periksa ulang sebelum render.

Alat bahasa: `python3 alat/cek-bahasa.py hasil/naskah-T-18-20261118-v2.json --json --naskah` keluar `[]` (0 temuan).

## Verifikasi sumber (WebFetch, 17/11/2026, dibuka ulang)
| Klaim | Sumber | Hasil |
|---|---|---|
| Plafon "hingga Rp20 juta per debitur"; tanpa agunan; syarat administrasi; survei kelayakan usaha; usaha "telah berjalan minimal 6 bulan" | Artikel DJPb KPPN Pelaihari, 1 Mei 2025 | Cocok (slide 1, 2, 3 baris 1) |
| "Kebutuhan modal maksimal Rp 20 juta", "Belum bankable", "Memiliki KTP elektronik", "Tidak sedang menerima kredit program pemerintah lainnya" | Halaman PIP/DJPb, 8 Jul 2026 | Cocok (slide 3 baris 2 sampai 4) |
| Penyalur "LKBB seperti koperasi, perusahaan pembiayaan" | Artikel 1 Mei 2025 | Cocok. Slide 4 kini hanya berlabel artikel ini (benar) |
| pip.kemenkeu.go.id dan Dinas Koperasi dan UMKM setempat | Artikel 1 Mei 2025 | Cocok. Situs PIP sendiri tidak dibuka, hanya rujukan |

Tidak ada klaim baru, harga, atau promo autoaja. Daftar "jangan dipakai" (bunga, tenor, KUR, Rp10 juta, "pasti cair") tidak muncul.

## Perbaikan putaran 1 (F1 sampai F9)
| # | Hasil | Bukti |
|---|---|---|
| F1 judul slide 4 melebihi sumber | Beres | Slide 4: "Penyalurnya lembaga bukan bank", label satu sumber 1 Mei 2025 |
| F2 hook 11 kata | Beres | Cover: "Modal sampai Rp20 juta tanpa agunan, bukan bank?" = 8 kata |
| F3 penutup generik | Beres | Slide 6: "Dari empat syarat tadi, mana yang sudah kamu punya?" + "Tulis di komentar, simpan buat dicek ke lembaga penyalur." Follow sebagai baris terakhir (keputusan owner, tidak dinilai) |
| F4 slide 3 paragraf | Beres | Tipe `daftar`, 4 baris pendek, tiap baris maks 8 kata. Penomoran dihapus oleh owner; empat baris tetap terbaca sebagai daftar |
| F5 register campur | Beres | "Gak" konsisten (caption, slide 3, "kamu", "buat"); tidak ada "tidak" atau "saja/aja". Catatan: "mengajukan", "menyalurkan" tetap baku tapi itu istilah program, wajar |
| F6 nada perintah slide 5 | Beres | "Kamu bisa buka ..., tanya ..., atau datang ke ..." |
| F7 istilah | Beres | "UMi singkatan dari Ultra Mikro"; "plafon", "LKBB", "usaha produktif" dibuang; "penyalur" dijelaskan di slide 4 |
| F8 fragmen dan "ternyata" | Beres | Slide 2 "Tanpa agunan, tapi tetap ada ..."; caption "Pembiayaan usaha gak selalu lewat bank." |
| F9 kutipan dan tipe | Beres | .md memuat kolom kutipan + tanggal akses 17/11/2026; JSON punya tipe cover, isi, daftar, isi, cara, penutup (5 tipe berbeda) |

## Pagar carousel
- Cover berhenti scroll? Ya. Angka Rp20 juta + kontras "bukan bank?" + janji "syarat dan cara cek".
- Janji cover dibayar? Ya: "tanpa agunan, bukan bank" di slide 2 dan 4; syarat di slide 3; cara cek di slide 5. Penutup melunasi lewat pertanyaan balik ke empat syarat (hasil baru: pembaca menilai dirinya sendiri) dan langkah simpan/cek ke penyalur, lalu nyambung lembut ke brand lewat follow.
- Tipe dan jangkar tiap slide: ada, bukan paragraf. Slide angka: "Rp20 juta" menempel pada judul slide 2 dan cover; "6 bulan" menempel pada baris 1 slide 3. Tidak ada slide banding.
- Label sumber: satu per slide fakta. Slide 3 dua tanggal karena memang dua sumber (benar).
- Tes baca keras: terdengar seperti orang bicara. Cover, slide 2, 4, 5, 6 wajar. Slide 5 "Syarat terbaru, coba cek langsung ke lembaga penyalurnya." agak potongan tapi masih wajar diucapkan.

## Catatan tidak menghalangi
1. Slide 3, 6, dan caption menyebut "empat syarat". Sumber memuat syarat lain (perorangan/kelompok, bersedia menerima pendampingan). Tidak menyesatkan karena judul slide 3 hanya "Syarat yang perlu kamu cocokkan" dan caption + slide 5 menyuruh cek syarat terbaru ke penyalur. Jangan menambah kata "semua" atau "hanya" di desain.
2. "Belum punya akses pembiayaan bank" adalah tafsir "belum bankable" (kutipan halaman B hanya "Belum bankable"). Tafsir ini ada di catatan riset, wajar, dan tidak diubah.
3. Slide 4 sebagian mengulang cover ("bukan bank"). Dibiarkan: memberi contoh penyalur (koperasi, perusahaan pembiayaan).
4. Slide 6 memuat tiga baris. Pastikan desain tetap terbaca di HP; ajakan follow tetap baris terakhir.

Cek per nomor daftar: 1 bersih; 2 lolos; 3 lolos; 4 lolos (8 kata); 5 lolos (spesifik ke konten ini).
