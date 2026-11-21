# Cek Satpam T-24 (autoaja.agency, tayang 24/11), putaran 1

Putusan: **BELUM LOLOS** (4 temuan wajib, 3 catatan opsional). Tidak ada hash karena belum dibekukan.

Naskah dicek: hasil/naskah-T-24-20261124.json
Alat bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-24-20261124.json` keluar `[]` (0 temuan). Nol temuan alat tidak menutup temuan tes baca keras di bawah. brand/pasangan-bahasa.md tidak ada (belum ada pasangan pembeli), dipakai kitab-bahasa/pasangan.md netral.

## Verifikasi sumber (WebFetch, 17/11/2026)
| Klaim | Sumber | Hasil |
|---|---|---|
| "Tidak dikenakan biaya." | bkpm.go.id standar pelayanan NIB, ditandai Kamis 22 Agustus 2024 (footer hak cipta 2026) | Cocok (slide 2, caption) |
| Syarat dasar: kesesuaian tata ruang/pemanfaatan ruang + persetujuan lingkungan | halaman yang sama | Cocok (slide 4). Sumber memakai "termasuk", jadi jangan tulis "dua syarat" |
| Setelah syarat terpenuhi OSS menerbitkan NIB otomatis | halaman yang sama | Cocok (slide 4) |
| NIB "identitas resmi untuk memulai atau menjalankan usaha di Indonesia" | oss.go.id | Cocok (slide 3) |
| "Kamu mengurusnya lewat situs oss.go.id" | oss.go.id | Hanya sebagian: halaman bilang "pengurusannya mudah", tanpa langkah. Pengurusan lewat "sistem OSS" didukung halaman BKPM. Aman bila dilunakkan (T3) |
| "Untuk izin lain, coba cek aturan biayanya di sana" (slide 5) | oss.go.id | **Tidak didukung**: halaman OSS tidak menyebut biaya sama sekali (lihat T2) |

Hedge tanggal: cukup. Label slide 2 dan 4 memuat 22 Agu 2024, caption memuat "aturan bisa berubah, cek di oss.go.id". Syaratnya "NIB gratis" di penutup dilunakkan jadi "penerbitan NIB" (T2) supaya tidak melebihi sumber.

## Temuan wajib (balik ke Penulis)

### T1. Cover: sub-baris instruksi polos dan membocorkan jawaban (cek Pagar carousel, hook)
Kalimat kena, slide 1: "Jawabannya di slide 2, syarat dasarnya di slide 4."
Alasan: itu petunjuk navigasi, bukan manfaat. Jawaban utama sudah dibocorkan ke slide 2 sehingga penutup tinggal mengulang. Juga tidak menjawab "dapat apa kalau geser".
Pengganti siap pakai, slide 1 baris 3: **"Plus syarat dasar yang perlu kamu cek sebelum NIB terbit."**
(Judul "NIB itu bayar atau gratis?" = 5 kata, lolos cek 4. Jangan ubah.)

### T2. Klaim melebihi sumber: "NIB gratis" dan "cek biayanya di sana" (cek 2, aturan sumber)
- Slide 6: "Jadi NIB gratis." Sumber hanya bilang penerbitan NIB di OSS tidak dikenakan biaya.
- Slide 5: "Untuk izin lain, coba cek aturan biayanya di sana." Halaman OSS tidak menyebut biaya, jadi "di sana" menjanjikan sesuatu yang tidak terbukti. Slide 5 baris 3 juga cuma satu langkah, padahal tipe `cara`.
Pengganti slide 5 baris 3 (teks isi): **"Buka oss.go.id dan mulai dari panduan di sana. Yang gratis itu penerbitan NIB. Biaya izin lain belum dibahas di sini, jadi cek dulu ke sumber resminya."**
Pengganti slide 6 baris 2: lihat T4.

### T3. Slide 3: "Kamu mengurusnya lewat situs oss.go.id" belum bersumber penuh (cek 2)
Pengganti slide 3 baris 3: **"NIB adalah identitas resmi untuk memulai atau menjalankan usaha di Indonesia. Kamu bisa mulai dari situs oss.go.id."** (label tetap "oss.go.id, diakses 17 Nov 2026").

### T4. Penutup hanya mengulang, ajakan komentar klise (cek 5, payoff, anti-slop pola 2)
Kalimat kena, slide 6: "Jadi NIB gratis. Kamu sudah punya belum?" dan "Tulis jawabanmu di komentar."
Alasan: "gratis" sudah dijawab slide 2, tidak ada hasil baru. "Tulis jawabanmu di komentar" bisa ditempel ke konten apa pun (anti-slop pola 2). Pertanyaan harus spesifik ke konten ini.
Pengganti slide 6 (3 baris + baris follow tetap, urutan: judul, isi, ajakan owner):
- Judul: **"Jadi penerbitan NIB gratis. Tinggal syarat dasarnya."**
- Isi: **"Usahamu sudah punya NIB, atau masih ragu di syarat dasarnya? Tulis di komentar."**
- Ajakan: "Follow atau repost postingan ini biar yang lain tau juga!" (aturan tetap owner T-08, tidak dinilai, tetap baris terakhir)
Payoff: janji cover (jawaban + syarat dasar) dilunasi dan pembaca diajak menilai posisinya sendiri. Tidak menambah fakta.

## Tes baca keras dan register
| Kalimat | Masalah | Pengganti |
|---|---|---|
| Slide 2 judul "Penerbitan NIB gak dikenakan biaya" | "gak" bercampur "dikenakan" baku, kaku seperti laporan | **"Penerbitan NIB gak ada biayanya"** |
| Slide 2 isi "...penerbitan NIB di sistem OSS gak dikenakan biaya." | idem | **"Menurut standar pelayanan resmi, penerbitan NIB di sistem OSS gak ada biayanya."** |
| Slide 4 baris 1 "Kegiatan usahamu sesuai dengan pemanfaatan ruang" | istilah "pemanfaatan ruang" tidak dijelaskan (kitab aturan 4) | **"Kegiatan usahamu sesuai dengan tata ruang (pemanfaatan ruang)"** |
Cover, slide 3, 5, 6 terdengar wajar. Register: "kamu" + "gak" konsisten, tidak ada "tidak" atau "aja/saja". "sudah" dipakai konsisten (bukan "udah"), tidak dihitung campuran. Caption: "dikenakan biaya" ikut diganti jadi "gak ada biayanya" supaya sama dengan slide.

## Catatan tidak menghalangi
1. Slide 4 baris 3 ("NIB terbit otomatis") adalah hasil, bukan syarat; boleh tetap, jangan ditulis sebagai syarat ketiga.
2. "persetujuan lingkungan" tidak dijelaskan; tidak ada sumber terbaca untuk penjelasannya, jadi dibiarkan daripada menambah fakta.
3. Slide 3 dan 5 sama-sama menyebut oss.go.id; boleh, asal slide 5 sudah memuat T2.
Klise AI: tidak ada pola pembuka pasaran atau kiasan lain di luar ajakan komentar (T4). Kalimat telegram: tidak ada selain judul slide yang boleh pendek.

## Cek per nomor daftar
1 kena (ajakan komentar template, slide 6); 2 kena (slide 5 baris 3, slide 3 baris 3, "NIB gratis" slide 6); 3 kena sebagian (register "gak dikenakan"); 4 lolos (5 kata); 5 kena (penutup mengulang). Kalimat kena kurang dari setengah, jadi ditambal, bukan tulis ulang.

Pagar carousel: berhenti scroll ya (pertanyaan bayar/gratis dekat dengan kekhawatiran UMKM); manfaat geser lemah (T1); payoff gagal (T4); tipe slide ada dan berbeda; slide angka dan banding tidak ada. Setelah revisi, jalankan ulang cek-bahasa dan kirim JSON baru untuk putaran 2.
