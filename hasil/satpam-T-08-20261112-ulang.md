# Cek ulang Satpam T-08, autoaja.agency, tayang 12/11/2026 (putaran 2 dari 3)

Naskah: hasil/naskah-T-08-20261112-final.json (+ hasil/naskah-T-08-20261112-autoaja-final.md)
Alat: python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-08-20261112-final.json -> [] (0 temuan).

## VERDICT: LOLOS
SHA256 hasil/naskah-T-08-20261112-final.json: 46981aa35638b98adfd63e836f9156a6dde1b6e68b029b7eca3fe47d07a06623
Bila Desainer mengubah kalimat, versi baru wajib diperiksa ulang.

## Perbaikan putaran 1 (ya/tidak + bukti)
| # | Temuan putaran 1 | Masuk? | Bukti |
|---|---|---|---|
| 1 | Caption kalimat 1 dilunakkan | Ya | "Pertanyaan yang sama berulang dari pembeli bisa jadi bahan konten." (tanpa "itu tanda") |
| 2 | Slide 6 beda dari cover, satu ajakan | Ya | Cover: "Biar kamu gak perlu cari ide baru tiap hari." Slide 6: "Coba catat satu pertanyaan dari chat hari ini, lalu pakai untuk tiga hari ke depan." (langkah baru, bukan ulangan). "mungkin udah ada" melunakkan asumsi. Pertanyaan komen hanya di caption. |
| 3 | Kata ganti konsisten "kamu" | Ya | Tidak ada "tokomu"/"dirimu"/"Anda". "chat kamu" (slide 6, caption), "rekam kamu" (slide 5). Pilihan gak/aja/cuma/udah/mau konsisten, tidak ada "tidak/saja/sudah/ingin". |
| 4 | Slide 4-5 nada mengajak | Ya | Slide 4 "Coba pecah jawaban yang sama...", slide 5 "Bisa rekam kamu menjawab di story...". |

## Daftar cek
1. Anti-slop: tidak ada pola klise (tanpa pembuka pasaran, terjemahan harfiah, emoji). Daftar tiga wajar sesuai topik. Ya aman.
2. Harga/promo/produk/klaim: tidak ada. Tanpa angka data. Hanya saran praktis (diizinkan task T-08 baris 26). Tidak ada sumber publik yang perlu dibuka, jadi tidak ada WebFetch.
3. Brief: kamu, santai, tanpa klaim terbaik, tanpa jelekin kompetitor. Ya.
4. Hook maks 8 kata: "Satu pertanyaan pembeli, jadi tiga postingan." = 6 kata. Ya.
5. Ajakan penutup spesifik: slide 6 "catat satu pertanyaan dari chat hari ini" + caption minta komen pertanyaan terbanyak. Spesifik, tanpa follow/share template. Ya.

## Janji cover vs isi
Cover janji tiga postingan dari satu pertanyaan tanpa cari ide baru. Slide 3-5 melunasi (foto, carousel, story). Penutup memberi hasil baru (langkah hari ini) dan fakta terkuat "tiga hari" sudah dijanjikan di cover. Terbayar.

## Tipe & jangkar
Cover, masalah, langkah x3 (label "Postingan N dari 3" + judul), penutup. Tidak ada slide angka/banding. Teks pendek, tidak ada paragraf panjang.

## Tes baca keras
Terdengar seperti orang bicara. Satu catatan kecil, tidak menggagalkan: slide 5 "Bisa rekam kamu menjawab di story" sedikit kaku; versi lebih luwes "Bisa rekam dirimu sendiri menjawab" akan mengembalikan "-mu" yang dibuang demi konsistensi, jadi dibiarkan. Istilah carousel/story dikenal target pembaca.
