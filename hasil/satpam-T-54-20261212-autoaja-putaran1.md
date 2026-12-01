# Satpam T-54-20261212 autoaja, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261212-autoaja-final.json
SHA256: 219b0c1284fd39683ac0d813ac27a6377cf7d9d4b3d24d5fe70aacd6ae48b2eb
Lembar sumber: hasil/sumber-T-54-20261212-autoaja.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261212-autoaja-final.json` keluar `[]` (0 temuan).

## Putusan: LOLOS DENGAN CATATAN
Gak ada perbaikan wajib. Ada catatan buat Penulis dan satu syarat buat Desainer (C1: "Menurut kami" gak boleh dipotong).

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]`. |
| 2 | Struktur | Ya | teks[0] "autoaja.agency" di 4 gambar. G1 teks[4] dan `sumber` sama: "Sumber: Meta for Business, Instagram". G2–G4 `sumber` kosong. Caption 4 baris urut, maks 3 kalimat, 3–4 tagar, diakhiri pertanyaan. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Akun profesional Instagram itu apa?" 5. G2 "Komentar kritik langsung kamu hapus?" 5. G3 "Pembeli masih nanya “belakangnya kayak gimana?”" 6. G4 "“Hashtag makin banyak, makin bagus”" 5. |
| 3b | Janji judul dibayar penutup | Ya | G1 "Akun tokomu udah profesional, atau masih akun pribadi?" G2 "Biasanya kamu balas kritik pakai kalimat apa?" G3 "Mulai dari produk terlaris di tokomu." G4 "Coba cek postingan terakhirmu: tagar mana yang beneran nyambung?" |
| 4 | Sumber dibuka ulang dengan WebFetch | Ya (G1) | Lihat bagian Sumber. |
| 5 | Gambar tanpa sumber bebas angka/klaim algoritma | Ya | G2 "bisa mengira" (kemungkinan, bukan pasti). G3 saran foto. G4 ditandai pendapat "Menurut kami", tanpa angka, tanpa jangkauan/algoritma. |
| 6 | Harga/promo/klaim produk; register | Ya | Gak ada saja/tidak/sudah/Anda/lu. "gak", "udah", "kamu" konsisten. |
| 7 | Tes baca keras | Ya, dua catatan | C2, C3. |
| 8 | Pilihan gambar pertanyaan | Tidak berlaku | Gak ada gambar pertanyaan. |
| 9 | Tidak mengulang 2/12 dan 3–8/12 | Ya, satu catatan | G3 (tiga sudut) beda dari 6/12 malam (checklist foto) dan 9/12 pagi. G4 lihat C4. |
| 10 | Panjang isi + penutup | Ya | G1 29, G2 28, G3 24, G4 29. |

## Sumber G1
S1 https://www.facebook.com/business/help/502981923235522 (dibuka ulang 1/12/2026): yang terbaca cuma judul halaman, "Set up a professional Instagram account to access business or creator tools and controls | Meta Business Help Center". Isi halaman gak ikut.
S2 https://www.facebook.com/business/instagram/getting-started (dibuka ulang 1/12/2026), kutipan:
- "Sign up or convert to an Instagram Business account to unlock exclusive features like Professional Dashboard,"
- "Switch to professional account."
- "Track your account performance using real-time data and learn what's working well with your audience."
- Kata "creator account" gak ada di halaman ini.

Penilaian (keraguan Penulis no. 2): cukup.
- "Akun profesional itu jenis akun Instagram buat bisnis atau kreator": judul S1 itu teks resmi Meta yang terbaca utuh, dan isinya persis klaim ini ("professional Instagram account ... business or creator tools"). Judul halaman dihitung sebagai kalimat sumber, bukan ringkasan perantara. Cuma isinya aja yang gak kebaca, dan klaim slide gak lebih jauh dari judulnya.
- "alat tambahan, misalnya dasbor profesional untuk memantau akun": S2 ("Professional Dashboard", "Track your account performance") + "Switch to professional account" di halaman yang sama.
- Batas: S2 mengaitkan Professional Dashboard ke akun Business, belum tentu semua akun kreator. Slide nulis "misalnya" dan pembacanya toko, jadi gak menyesatkan. Cukup dicatat di sini.

## Gambar 4, mitos hashtag tanpa sumber (keraguan Penulis no. 4)
Aman sebagai pendapat. Alasannya: "Menurut kami" ditaruh di awal, gak ada angka, gak ada kata jangkauan/reach/algoritma, dan alasannya "lebih masuk akal", bukan "lebih banyak dilihat". Satu-satunya risiko: tipe MITOS + "gak juga" bisa kebaca sebagai bantahan fakta kalau "Menurut kami" hilang. Jadi syaratnya C1.
Info tambahan buat lembar sumber (bukan untuk slide): Wikipedia "Instagram" bagian Algorithm and design changes memuat kutipan Instagram "When developing content, we recommend focusing on your business objective or goal rather than hashtags", konteksnya soal jangkauan. Penulis benar gak memakainya, karena itu masuk klaim algoritma.

## Perbaikan WAJIB
Tidak ada.

## Catatan
C1. (syarat Desainer) G4 "Menurut kami, gak juga." harus tampil utuh di gambar. Kalau Desainer memotong jadi "Gak juga." atau mengubah kalimat, gambar ini dicek ulang. Jangan nambah apa pun soal jangkauan/algoritma di caption 4.
C2. (baca keras/logika) G2 "Orang lain yang baca bisa mengira tokomu menutupi sesuatu." Komentarnya udah dihapus, jadi siapa yang baca? Maksudnya orang yang sempat baca sebelum dihapus. Lebih jelas: "Orang yang sempat baca bisa mengira tokomu menutupi sesuatu."
C3. G3 "Pembeli bisa lihat bentuk dan ukurannya": foto tiga sudut bantu lihat bentuk, tapi ukuran belum tentu kelihatan tanpa pembanding. Lebih aman "bentuknya dari semua sisi".
C4. G4 (hashtag) dekat dengan 6/12 pagi (hashtag = papan petunjuk, "pilih yang nunjuk ke jualanmu"). Sudut 12/12 itu jumlah, jadi diterima. Tapi isi dan penutup "tagar mana yang beneran nyambung?" balik lagi ke soal relevansi kayak 6/12. Kalau Penulis mau, penutup bisa ngajak hitung jumlah tagar di postingan terakhir, biar sudut "jumlah" lebih kerasa.
