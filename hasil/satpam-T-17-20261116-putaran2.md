# Cek Satpam T-17 putaran 2 (late30_studio, tayang 17/11/2026)

Verdict: BELUM LOLOS (satu perbaikan kecil di slide 4, sisanya beres). Penulis yang merevisi, Satpam tidak menulis ulang.

Naskah: hasil/naskah-T-17-20261116-v2.json
SHA256: b942d727b79255b808696dd571bc5543b7ca98f11102365493596f9047eecca9
Diperiksa: 2026-11-16

## Alat dan bahan
- python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-17-20261116-v2.json: [] (0 temuan). Dijalankan ulang oleh Satpam.
- skill/carousel.md tidak ada, dipakai pagar peran Satpam (sesuai catatan Sari).
- cek-naskah.py belum relevan (belum ada render).
- Sudut belum dikonfirmasi owner, perlu sebelum desain.

## Cek sumber (WebFetch dibuka ulang 2026-11-16)
https://wccftech.com/007-first-light-hitman-combat-stealth-system/ terbaca. Alessio Palumbo, 30 Apr 2026. Pembicara Laurine Deschamps (Global Brand Manager IO Interactive, wawancara Inven Global).

| Slide | Klaim | Sumber | Hasil |
|---|---|---|---|
| 2 | HITMAN masuk mode tempur sama saja gagal | "in HITMAN, entering combat mode was essentially a failure state" | Cocok |
| 3 | Tim tidak mau stealth lambat; prinsip ketahuan gak berarti game selesai | "We didn't want stealth to become too slow or boring. So, we established a principle that being spotted should not mean the end of the game." | Cocok, beratribusi ("Tim", "prinsip mereka") |
| 4 | "Ada dua jalan keluar": mengelabui (bluffing) atau bertarung | "the way to do that is through bluffing or combat" (ada "usually" sebelumnya) | Perlu lemahkan, lihat P1 |
| 5 | Retas gadget mematikan kamera/lewati penjaga; flash mine dan gadget tempur lain menjatuhkan musuh | "hack gadgets to disable cameras or bypass guards"; "gadgets like flash mines or missile pens to take down enemies directly" | Cocok. "flash mine" tidak dijelaskan sumber, dibiarkan sesuai arahan |
| 6 | Kalau musuh cepat dikalahkan, bisa balik ke stealth | "if you take down the enemies quickly enough, you can return to a stealth state" | Cocok, beratribusi developer |
| caption | Pernyataan developer, satu artikel, belum dicoba, URL + tanggal | | Jujur, cocok |

Klaim produk/harga/promo: tidak ada. Larangan brand: tidak kena.

## Status temuan putaran 1
- B1 slide 2: beres. Definisi "sudah ketahuan" dibuang; "Mode tempur: saat kamu harus bertarung langsung." tidak menambah klaim fakta.
- B2 slide 3: beres. Beratribusi ke tim, prinsip bukan dinyatakan sebagai fakta game.
- B3 slide 4: sebagian. "meredakan situasi" dan "biasanya" hilang, tapi lihat P1.
- B4 slide 6: beres. Opini dibuang.
- B5 slide 6: beres. "Kata developernya, kalau musuh cepat dikalahkan, kamu bisa balik ke stealth."
- B6 register: beres. "kamu" dan "gak" konsisten, "yaitu" hilang. Tidak ada campuran tidak/gak, lu/kamu. Catatan kecil: caption "kami" (brand belum mengatur kami/kita), boleh.
- B7 istilah: beres. "missile pen" dihapus, "stealth" dijelaskan di slide 3 saat pertama muncul. "flash mine" boleh tanpa penjelasan karena sumber juga tidak menjelaskan.
- S1 s/d S4: S1 dan S3 terpenuhi (slide 3 beri alasan baru, cover menyebut 007 First Light). Jangkar visual kini tertulis di .md untuk semua slide.

## Perbaikan yang masih harus dilakukan
P1. Slide 4 judul "Ada dua jalan keluar". Sumber: "usually, the way to do that is through bluffing or combat". Dengan "usually" dibuang dan judul "dua jalan keluar", klaim terbaca lengkap (hanya dua cara), lebih kuat dari sumber. Perbaikan satu baris, pilih salah satu:
- Judul: "Dua cara utama untuk lolos dari ketahuan"
- atau tetap "Ada dua jalan keluar" dan isi: "Biasanya kamu bisa mengelabui musuh (bluffing) atau langsung bertarung." ("biasanya" ada di sumber sebagai "usually", jadi sekarang bersumber; ini meralat saran B3 yang menyuruh membuangnya).
Setelah itu .md "Perubahan dari draf" B3 ikut disesuaikan.

## Cek cover dan penutup
- Hook slide 1 "Ketahuan musuh, kamu belum kalah" 5 kata, langsung ke inti; sub-judul beratribusi ("Kata developernya") dan menyebut 007 First Light. Ya.
- Janji cover (balik sembunyi) dibayar slide 6 ("balik ke stealth" kalau musuh cepat dikalahkan). Ya.
- Penutup: pertanyaan spesifik ke konten (checkpoint vs lanjut bertarung), nyambung ke dunia game. Ya. Catatan: slide 6 sebagian mengulang cover; hasil barunya ada syarat "cepat dikalahkan" dan slide 3-5 yang memberi alasan, jadi cukup.
- Slide angka: tidak ada. Slide banding (5): judul "Gadget stealth vs gadget tempur" ada vs dan label sisi. Ya.
- Satu label sumber per slide fakta, batas ada di caption. Ya.

## Tes baca keras (v2)
Terbaca seperti orang bicara. Tidak ada kalimat terjemahan atau laporan. Satu catatan: slide 4 judul "jalan keluar" (lihat P1), bukan soal bunyi.

## Ringkasan lembar cek
| Cek | Ya/Tidak | Bukti |
|---|---|---|
| Pola anti-slop | Ya (bersih) | tidak ada temuan |
| Klaim bersumber, URL dibaca | Sebagian | slide 4 (P1); lainnya cocok |
| Gaya brief/larangan/register | Ya | kamu + gak konsisten |
| Hook maks 8 kata | Ya | 5 kata |
| Penutup spesifik dan melunasi janji | Ya | slide 6 |
| Alat cek-bahasa | Lulus | [] |
| Tes baca keras | Ya | |

Setelah P1: Penulis revisi, hitung ulang SHA256 dan cek-bahasa. Jika hanya P1 yang berubah, Satpam cukup cek slide 4 lalu loloskan; setelah itu minta owner konfirmasi sudut sebelum desain.
