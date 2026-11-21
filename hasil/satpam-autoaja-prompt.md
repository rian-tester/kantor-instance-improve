# Cek Satpam: naskah autoaja prompt (tes posting)

Naskah: /home/kantor/kantor/hasil/naskah-autoaja-prompt-final.json
SHA256 (dihitung ulang, cocok): 66b7042a2aef0a74b9abcb92283859eda4abd98d9c0458d180d6210d89b3f5d6
cek-bahasa.py --json (dijalankan ulang Satpam): `[]`, temuan 0.
Tanggal cek: 2026-11-08. Acuan: hasil/satpam-autoaja-tips-ulang-2.md, .claude/skills/anti-slop-indo/SKILL.md

## Putusan: LOLOS dengan catatan
Syarat: (a) owner memutuskan pengecualian "minimal satu fakta bersumber" (naskah saran praktis, tanpa angka/URL/harga), (b) perbaikan wajib-kecil di slide 3 (kelebihan kata) dibereskan Penulis dan dicek ulang sebelum render.

## Hasil per poin (ya/tidak + bukti)
1. Klaim data/fitur/mutlak: TIDAK ADA angka, harga, superlatif, "pasti/selalu". "Coba" melunakkan khasiat. Satu catatan: slide 1 "kamu tulis ke Gemini atau GPT" = klaim fitur ringan (keduanya bisa bikin gambar dari teks) tanpa sumber. Aman bila diubah jadi "ke AI seperti Gemini atau GPT" atau dicek owner. Tidak memblokir.
2. Janji cover vs penutup (satu pertanyaan): YA. Slide 1 "satu pertanyaan di akhir"; slide 6 punya satu pertanyaan: "unsur apa yang paling sering kamu lupa tulis?". Jawaban utama cover ("lima unsur") dilunasi di slide 2-5 dan dirangkum di slide 6. Catatan: slide 6 sebagian besar mengulang daftar (judul = lima unsur), hasil barunya hanya pertanyaan refleksi. Cukup untuk tes, bukan ideal.
3. Label contoh: YA. Slide 3 "(contoh)" x2 + "Contoh ilustrasi, bukan hasil asli."; slide 4 dan 5 juga berlabel.
4. Jumlah kata isi (hitung Satpam, tanpa brand/nomor/label contoh):
   - S1 judul 8 kata (hook lolos, maks 8), isi 20. Lolos.
   - S2 isi 19 (+ subjudul 5 = 24). Batas bawah; lolos bila subjudul dihitung. Judul "Ada 5 unsur" dan subjudul "Lima unsur dalam satu prompt" berulang, dan angka "5"/"lima" campur.
   - S3 isi 33 (7 + 26). GAGAL, di atas 30.
   - S4 isi 26. Lolos.
   - S5 isi 29. Lolos.
   - S6 isi 24 (judul + 9 + 15). Lolos.
5. Tes baca keras: lolos, kecuali "Tulislah" (S5) terdengar kaku untuk register "kamu"; ditulis "Tulis". Tidak ada terjemahan/laporan/istilah gelap ("prompt" dijelaskan di S1).
6. Register: "kamu/-mu" konsisten (tulisanmu, produkmu, kamu lupa). Tidak ada Anda, lu, campur gak/tidak, aja/saja. Lolos.
7. Kalimat mutiara S5 "…fotografer yang belum pernah melihat produkmu": perumpamaan, kena pola 8 anti-slop secara teknis. Nilainya: konkret, bisa dipraktikkan, dan bukan aforisme klise ("minyak baru"). Saran: BOLEH dipertahankan, diputuskan owner. Tidak jadi alasan gagal.
8. Anti-slop-indo: tidak ada pembuka pasaran, terjemahan harfiah, "di era digital", "Anda", emoji. Ajakan penutup "Jawab di komentar" masih generik tapi ada jangkar ("unsur apa yang paling sering kamu lupa"), lolos. Caption "Simpan sebagai pengingat" agak template, tidak memblokir. Kena <setengah kalimat: tidak perlu tulis ulang total.
9. Produk/harga Auto Aja: tidak ada. Lolos.
10. Slide tipe/jangkar: S3 judul "Prompt biasa dan prompt jelas" + label sisi cukup, lebih jelas bila ada "vs". S4/S5 judul "Unsur 1 sampai 3 / 4 dan 5" berjangkar nomor unsur.

## Perbaikan konkret (Penulis yang menulis, Satpam tidak mengubah naskah)
A. WAJIB-KECIL, S3 kelebihan kata (33 jadi 29). Ganti baris prompt jelas:
   "Prompt jelas (contoh): Buatkan foto toples kaca berisi keripik singkong cokelat keemasan, cahaya jendela pagi, di atas meja kayu, dari sudut miring."
   Sekaligus judul S3 jadi "Prompt biasa vs prompt jelas".
B. S5 konsistensi dengan S3: ganti "Unsur 5, sudut: dari depan, atau sedikit dari atas." jadi "Unsur 5, sudut: dari depan, atau miring dari atas." (S3 memakai "miring"). Ganti "Tulislah seolah kamu…" jadi "Tulis seolah kamu menjelaskan ke fotografer yang belum pernah melihat produkmu." (kata tetap 11 jadi 10, S5 tetap 28).
C. S2 hapus kembaran: buang "Ada 5 unsur" atau "Lima unsur dalam satu prompt" (pilih satu; kalau buang yang kedua, isi S2 19 kata, tambah "foto produk" sehingga: "…supaya petunjuk untuk foto produkmu lengkap." = 21).
D. Opsional S1: "kamu tulis ke AI seperti Gemini atau GPT".

## Keputusan owner (bukan alasan gagal)
1. Pengecualian "minimal satu fakta bersumber" untuk naskah saran praktis ini: setuju/tidak.
2. Perumpamaan "fotografer yang belum pernah melihat produkmu": pertahankan/ganti.

Setelah A-C, Satpam periksa ulang versi baru dan jalankan cek-bahasa lagi sebelum render. Satpam tidak mengubah naskah.
