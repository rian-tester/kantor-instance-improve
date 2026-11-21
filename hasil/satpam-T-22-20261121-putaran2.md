# Cek Satpam T-22 putaran 2 (late30_studio, tayang 21/11/2026)

Verdict: BELUM LOLOS (1 masalah kecil, satu kalimat di slide 6). Selebihnya beres.

Naskah: hasil/naskah-T-22-20261121-v2.json
Diperiksa: 2026-11-17. SHA256 tidak ditulis karena belum lolos.

## Alat
- python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-22-20261121-v2.json: [] (0 temuan). Nol temuan bukan tanda lolos, hasil baca manual di bawah.

## Yang diperiksa (bagian yang berubah)
- Slide 1: "Game 2D-mu mulai dari satu baris ketikan" (7 kata) + "Tips repo KAPLAY: ketik di terminal, lalu buka browser." Lolos. Janji dibayar slide 3 (satu baris), 4 (browser), 5 (edit file). Tidak menjanjikan "cukup" atau "game jalan".
- Slide 4: kalimat Chrome/Firefox sudah hilang, sisa "localhost itu alamat komputer kamu sendiri." Lolos.
- Slide 5: "Di file inilah kamu mulai menulis game-mu." Tes baca keras lolos.
- Caption: ajakan spesifik "Follow late30_studio buat tips repo game dev berikutnya, dan repost kalau ada temanmu yang mau bikin game 2D." Lolos. Kalimat template owner tidak ada di caption, tidak masalah. KAPLAYGROUND dan "lebih dari 90 contoh" cocok README (diverifikasi putaran 1).
- Register: kamu, tanpa gak/lu/Anda. Tidak ada campuran. Klise AI: tidak ada selain kalimat owner (lihat bawah).

## Wajib diperbaiki

### P1. Slide 6: baris spesifik dari Satpam belum masuk
- Isi slide 6 sekarang: "README menyebut ada lebih dari 90 contoh." + "Follow atau repost postingan ini biar yang lain tau juga!"
- Kalimat owner (aturan tetap T-08) boleh dipertahankan. Tapi catatan Sari bilang baris spesifik juga ada di slide, dan di JSON slide 6 baris itu tidak ada. Tanpanya, penutup slide cuma ajakan template (pola 2) dan tidak nyambung ke brand/konten.
- Pengganti siap pakai (urutan teks slide 6, kalimat owner tetap ada):
  1. "late30_studio"
  2. "Belum mau pasang apa-apa? Coba kodenya langsung di KAPLAYGROUND."
  3. "README menyebut ada lebih dari 90 contoh. Follow late30_studio buat tips repo game dev berikutnya, dan repost kalau ada temanmu yang mau bikin game 2D."
  4. "Follow atau repost postingan ini biar yang lain tau juga!"
  5. "README KAPLAY, 17 Nov 2026"
  6. "6/6"
- Kalau teks terlalu padat di desain: boleh ringkas baris 3 jadi "README menyebut ada lebih dari 90 contoh. Follow late30_studio buat tips repo game dev berikutnya." Asal kata late30_studio + tips repo tetap ada.

## Lembar cek
| Cek | Ya/Tidak | Bukti |
|---|---|---|
| cek-bahasa alat | Ya | [] |
| Hook maks 8 kata, berhenti scroll | Ya | slide 1 |
| Janji cover dibayar | Ya | slide 3-5 |
| Klaim bersumber | Ya | tidak berubah dari putaran 1 |
| Penutup spesifik, nyambung brand | Tidak | slide 6 hanya kalimat owner, P1 |
| Tes baca keras | Ya | slide 5, 4 sudah wajar |
| Klise | Hanya kalimat owner | dipertahankan sesuai aturan T-08 |

Berikutnya: Sari tambah baris spesifik ke slide 6, simpan sebagai v3, kirim ke Satpam. Satpam jalankan ulang cek-bahasa dan hitung SHA256 kalau lolos.
