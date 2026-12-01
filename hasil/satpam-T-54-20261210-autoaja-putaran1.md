# Satpam T-54-20261210 autoaja, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261210-autoaja-final.json
SHA256: 0eff4d23531847f117df8fb00f74b00a3089d831dbf3df42b62aa9ce6afcd150
Lembar sumber: hasil/sumber-T-54-20261210-autoaja.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261210-autoaja-final.json` keluar `[]` (0 temuan).

## Putusan: BELUM LOLOS
Satu perbaikan wajib di G4 (contoh "suka dan komentar" gak ada di sumber). G1–G3 aman.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]`. |
| 2 | Struktur | Ya | teks[0] "autoaja.agency" di 4 gambar. G4 teks[4] dan `sumber` sama: "Sumber: Meta for Business, Instagram". G1–G3 `sumber` kosong, tanpa label. Caption 4 baris urut, maks 3 kalimat, 4 tagar, diakhiri pertanyaan. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Caption-mu kedengaran kayak pengumuman?" 4. G2 "“Jualan online harus punya kamera bagus”" 6. G3 "Pembeli komplain? Cek ini sebelum balas" 6. G4 "Insight Instagram itu apa, sih?" 5. |
| 3b | Janji judul dibayar penutup | Ya | G1 penutup "Baca keras caption terakhirmu. Udah kayak ngobrol belum?" G2 "Lap dulu lensa HP-mu sebelum foto berikutnya." G3 empat butir + "Tempel daftar ini di dekat meja kasir." G4 "Udah pernah buka insight postingan terakhirmu?" |
| 4 | Sumber dibuka ulang dengan WebFetch | Sebagian | Inti definisi didukung, contoh "suka dan komentar" tidak (W1). |
| 5 | Gambar tanpa sumber bebas angka/klaim algoritma | Ya | G1 saran gaya tulis. G2 pendapat "Gak harus" + syarat "asal lensanya bersih". G3 urutan saran. Gak ada angka atau klaim jangkauan. |
| 6 | Harga/promo/klaim produk; register | Ya | Gak ada saja/tidak/sudah/Anda/lu. "Gak", "udah", "kamu" konsisten. |
| 7 | Tes baca keras | Ya, satu catatan | C1. |
| 8 | Pilihan gambar pertanyaan | Tidak berlaku | Gak ada gambar pertanyaan. |
| 9 | Tidak mengulang 2/12 dan 3–8/12 | Ya | G1 (caption kayak ngobrol) beda dari 4/12 pagi (jeda baris) dan 8/12 siang (template). G4 (insight) beda dari 3/12 pagi (engagement) dan 8/12 pagi (reach vs impresi): ini soal tempat lihat datanya, bukan istilah angkanya. Kalau W1 dijalankan, kemiripan dengan contoh "like, komentar" 3/12 pagi juga ikut hilang. |
| 10 | Panjang isi + penutup | Ya | G1 29, G2 26, G3 24, G4 31 (sedikit lewat). |

## Sumber S1 (https://www.facebook.com/business/instagram/getting-started, dibuka ulang 1/12/2026)
Kutipan yang ketemu:
- "Track your account performance using real-time data and learn what's working well with your audience."
- "Performance Insights on Instagram help you understand the impact of your organic posts and ads."
- "Get stats like engagement, interactions, impressions and more."
- Kata "likes" atau "comments" TIDAK ada di halaman.

Penilaian (keraguan Penulis no. 3):
- "Insight itu data performa akun dan postinganmu" didukung ("account performance", "impact of your organic posts").
- "misalnya jumlah interaksi seperti suka dan komentar": bagian "jumlah interaksi" didukung ("interactions"), tapi "seperti suka dan komentar" itu tambahan Penulis yang gak tertulis di sumber. Benar secara umum, tapi slide berlabel Meta for Business, jadi pembaca menganggap Meta yang bilang. Klaim tanpa sumber terbaca = belum kebukti. Lihat W1.
- "konten mana yang paling direspons pengikut" = parafrase "what's working well with your audience". "Audience" lebih luas dari pengikut. Lihat C2.

## Tes baca keras
- C1. G1 "Baca keras caption terakhirmu." Kedengarannya terjemahan "read aloud". Orang bilangnya "Coba bacakan caption terakhirmu." atau "Baca keras-keras caption terakhirmu."
- G2, G3, G4 kedengarannya kayak orang ngomong.

## Perbaikan WAJIB
W1. (cek 4, sumber) G4 "Insight itu data performa akun dan postinganmu, misalnya jumlah interaksi seperti suka dan komentar." Buang "seperti suka dan komentar" atau ganti dengan contoh yang memang ada di sumber. Bentuk aman: "Insight itu data performa akun dan postinganmu, misalnya jumlah interaksi dengan postinganmu." Jangan ganti ke "reach dan impresi", itu udah 8/12 pagi. Jalankan cek-bahasa lagi setelah revisi.

## Catatan (gak wajib)
C1. "Baca keras" (lihat Tes baca keras).
C2. G4 dan caption 4 "paling direspons pengikut": sumber bilang "audience". Lebih aman "paling direspons orang" atau "paling direspons pembeli".
C3. G3 "Tempel daftar ini di dekat meja kasir." Banyak UMKM online gak punya meja kasir. Pertimbangkan "di dekat tempat kamu biasa balas chat".
