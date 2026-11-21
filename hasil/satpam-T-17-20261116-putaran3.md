# Cek Satpam T-17 putaran 3 (late30_studio, tayang 17/11/2026)

Verdict: LOLOS (P1 beres, tidak ada masalah baru). Syarat sebelum desain: owner konfirmasi sudut.

Naskah: hasil/naskah-T-17-20261116-v3.json
SHA256: 0b787704bc1f11777c1298835bc113c6cdbcd0640820011568c67fb0bb8d2de2
Diperiksa: 2026-11-16

## Alat
- python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-17-20261116-v3.json: [] (0 temuan), dijalankan ulang oleh Satpam.

## P1 (slide 4)
- Judul v2: "Ada dua jalan keluar". Judul v3: "Dua cara utama untuk lolos dari ketahuan". Isi: "Kamu bisa mengelabui musuh (bluffing) atau langsung bertarung."
- Sumber dibuka ulang via WebFetch 2026-11-16: "You should be able to calm down a spotted situation, and usually, the way to do that is through bluffing or combat." Laurine Deschamps (IO Interactive) di Inven Global, dikutip Wccftech, 30 Apr 2026. Cocok.
- "Utama" mewakili "usually", jadi tidak terbaca "hanya dua cara". "Lolos dari ketahuan" = parafrase wajar dari "calm down a spotted situation". Beres.
- Tes baca keras slide 4: terdengar wajar.

## Diff v2 ke v3
Hanya slide 4 judul yang berubah. Slide 1-3, 5, 6 dan caption sama dengan v2 (yang sudah cocok sumber di putaran 2). Register tetap kamu + gak, tidak ada campuran. Hook slide 1 5 kata. Penutup slide 6 melunasi janji cover, pertanyaan checkpoint vs bertarung spesifik. Tidak ada klaim produk/harga. Catatan lama: caption memakai "kami" (brand belum mengatur), boleh.

## Lembar cek
| Cek | Ya/Tidak | Bukti |
|---|---|---|
| Pola anti-slop / cek-bahasa | Ya | [] |
| Klaim bersumber, URL dibaca | Ya | slide 4 cocok "usually ... bluffing or combat" |
| Register brand | Ya | kamu + gak konsisten |
| Hook maks 8 kata | Ya | 5 kata |
| Penutup melunasi janji | Ya | slide 6 |
| Tes baca keras | Ya | slide 4 |

Berikutnya: manajer sosmed minta owner konfirmasi sudut, lalu desain. Kalau Desainer mengubah kalimat, kirim ke Satpam lagi.
