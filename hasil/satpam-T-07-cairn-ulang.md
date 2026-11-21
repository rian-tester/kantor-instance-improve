# Satpam T-07 Cairn, cek ulang cepat (late30_studio, 7 slide)

Naskah: hasil/naskah-T-07-cairn-final.json
Keputusan: LOLOS dengan catatan kecil (tidak menghalangi).
Cek bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-07-cairn-final.json` -> `[]`, nol temuan, tidak diblok pagar.
SHA256: de01994c3d3572049e352d85dc72d4c7ed3f53b2ed969ae85564db3b6aeac4ab

Sumber: Unity Blog, Anthony Beyer, 17 Apr 2026. Kutipan sudah dicocokkan di laporan sebelumnya (hasil/satpam-T-07-cairn.md); revisi ini hanya dicek terhadap kutipan itu. Penulis mencatat kutipan awalnya dari alat baca; pencocokan Satpam sebelumnya lewat WebFetch dua kali.

## Yang berubah
| Slide | Kalimat | Sumber | Putusan |
|---|---|---|---|
| 2 | "Piton adalah paku logam yang dipasang pemain di dinding" / "Memasangnya boleh dilewati" | "metal spikes called pitons"; "Pitons are optional, and you can climb without them" | Cocok |
| 3 | "Tim Cairn ingin melarang pemasangan piton di area tertentu supaya rute lebih sulit" / "game perlu tahu bagian dinding mana yang terlarang" | "we wanted to disallow piton planting in specific areas"; "increase difficulty ... force free solo routes". Kalimat kedua kesimpulan logis, kini sudah dilunakkan (tanpa "harus"/"persis"). | Cocok |
| 5 | "CPU (otak utama komputer) gak bisa membaca peta itu" | "not CPU-readable"; penjelasan CPU awam dan akurat | Cocok, register "gak" selaras |
| 6 | "memakai nilai yang sama dengan shader batu, yaitu program yang mewarnai batu di layar" | "exact same values seen in the rock shader"; penjelasan shader = penjelasan awam, bukan klaim sumber | Cocok |
| 7 | "memakai nilai yang sama" + ajakan "Kalau kamu bikin game panjat, bagian dinding mana yang akan kamu larang untuk piton?" | Selaras slide 6, tanpa fakta baru. Ajakan spesifik ke konten piton, bukan template. | Cocok |

## Catatan kecil (bukan penghalang)
- Slide 6: judul "Aturan piton membaca nilai yang sama dengan batu" dan kalimat isi "memakai nilai yang sama dengan shader batu" tumpang tindih. Terbaca wajar, tidak ditahan.
- Slide 1 "Geser, kamu akan tahu tugas lain batunya selain terlihat bagus." sedikit seperti instruksi; tidak berubah dari versi yang sudah diperiksa.

## Tes baca keras (slide 2, 3, 5, 6, 7)
Semua terbaca seperti orang bicara. Tidak ada "tidak" di naskah mana pun (hanya "gak" di slide 5), jadi tidak ada campuran. Gaul maksimal satu per kalimat (hanya "gak", "bikin"). Tidak ada kalimat telegram, terjemahan harfiah, atau istilah tanpa penjelasan (CPU, GPU, compute shader, shader sudah dijelaskan).

## Tidak berubah
Slide 1, slide 4, dan caption sama dengan versi yang sudah lolos di cek sebelumnya (caption memuat sumber dan batas bukti).
