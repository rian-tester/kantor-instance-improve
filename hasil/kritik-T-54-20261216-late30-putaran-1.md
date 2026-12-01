# Kritik T-54 late30 16/12/2026, putaran 1

Kritikus, sesi terpisah dari Desainer, 01/12/2026. Render: `hasil/carousel-T-54-20261216-late30/` (qc.json eea47a65). Naskah 0a65af7a.
Dibuka: slide-01..04, hp-01..04, strip-01..04, kontak, grid. Pembanding seri: kontak 8/12, 9/12-v2, 10/12, 11/12, 12/12-v2, 13/12, 14/12, 15/12.

## Putusan: LOLOS cakupan diam
Tujuh aspek 4, gerak 1, tanpa masalah berat. Ini bukan lolos standar Ale penuh karena gerak 1.
Catatan non-berat boleh diperbaiki sebelum jadwal. Kalau render berubah, kritik ini tidak berlaku lagi dan perlu putaran 2.

## Skor
| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Satu jangkar judul 96 per gambar, pendukung 40/32/28 tunduk. G1 legenda dan ilustrasi memakai penanda bentuk yang sama. G4: judul dan kalimat 40 bold menanyakan hal yang sama, dan urutan diagram terbalik dari urutan teks. |
| kebaca_hp | 4 | Semua teks terbaca di hp tanpa zoom. Isinya 41–45 kata, tapi dipecah jadi legenda atau baris pendek. Keempat judul terbaca di kontak dan grid. |
| ritme | 4 | Empat susunan dan empat posisi lockup berbeda, alasnya krem-gelap-gelap-kuning. Tiap judul dibayar di gambar yang sama. Catatan seri: format "X atau Y, pilih satu" sudah lima kali sejak 8/12. |
| konsistensi | 4 | Margin, wordmark, skala, token, dan suara stabil. Ada tiga penyimpangan kecil: tracking judul G4 -3, sumber G3 rata kanan, dan lebar penutup G2/G3 beda dari G1. |
| orisinal | 4 | G1–G3 punya diagram yang benar-benar menjelaskan isi (permata + gizmo, rumah bolong + normal, dinding snap). G4 pakai ikon generik dan kartu node + radio yang mirip 15/12 G3. |
| brand | 4 | Wordmark dan lockup ada di keempat gambar, palet benar, dan dunia 3D/editor ada di semua gambar. Motif Graph (node + kabel) muncul di G4. Kalau footer ditutup, gambarnya tetap dikenali sebagai late30. |
| gerak | 1 | Statis. Strip identik, qc gerak false 4/4. |
| craft | 4 | QC 0. teks_render sama dengan naskah, dicek kata per kata. Fakta cocok dengan S1, S2, S4. Bahasa wajar. Catatan: patahan penutup G2/G3, tracking G4, dua penunjuk dan dinding nyaris tangen di G3, serta "terbalik/kebalik" di G2. |

## Masalah berat
Tidak ada, baik dari sisi desain maupun naskah.

## Masalah tidak berat: DESAIN (ke Desainer)
1. **G2, penutup**: patahannya "Cek arah normal di bagian yang / bolong." Perbaikan: max-width 936, satu kalimat per baris ("Cek arah normal di bagian yang bolong." / "Ketemu face yang kebalik?"), sama seperti G1.
2. **G3, penutup**: patahannya "pakai / grid." Perbaikan sama: "Coba susun satu ruangan pakai grid." / "Celahnya masih ada?". Label sumber sekarang rata kanan, padahal sistem minta kiri bawah. Pilihannya: taruh sumber di x 72 tepat di atas lockup (jarak 24 px), atau tukar posisi jadi sumber kiri dan lockup kanan.
3. **G3, ilustrasi**: hapus panah putih di kanan atas karena kursor sudah cukup. Geser dinding pink 40–60 px ke kanan bawah supaya celahnya dengan ujung dinding abu kelihatan jelas (sekarang nyaris tangen di sekitar x 740, y 690–710). Ganti juga bidang kuning putus-putus dengan jejak dinding tipis setinggi dinding, dengan titik kuning hanya di dua ujung.
4. **G4, judul**: tracking -3 di baris 2. Perbaikan: judul 88 px (line-height 96), tracking -0,5 di dua baris. Patahan dan kata tetap sama.
5. **G4, diagram (opsional)**: urutannya alasan -> pilihan, sedangkan teks membaca pilihan dulu baru alasan. Samakan urutannya atau balik diagram. Supaya beda dari 15/12 G3, ganti lingkaran radio dengan dua slot kubus kawat kecil.

## Masalah tidak berat: NASKAH (ke Sari/Penulis)
6. **G2**: ada "terbalik" lalu "kebalik" dua kali dalam satu post, dan "back-face culling" cuma dijelaskan lewat anak kalimat. Satpam sudah meloloskan. Untuk naskah berikutnya, pakai satu bentuk kata saja per post. Tidak wajib diubah sekarang.
7. **G4 dan seri**: "Blender atau Maya" disebut dua kali (sudah dicatat Satpam). Format pertanyaan pilihan muncul di 8/12, 9/12, 11/12, 15/12, dan 16/12. Saran: maksimal dua per minggu per akun. Judul tidak diusulkan dicoret, sesuai keputusan Sari.
8. **G1 dan seri**: topik anatomi mesh dekat dengan 9/12 G1. Topik mesh berikutnya sebaiknya diberi jarak minimal dua minggu.

## Catatan proses
cek-bahasa `[]` dan cek-naskah lolos diambil dari prompt Sari dan lembar Satpam. Aku tanpa Bash, jadi tidak menjalankannya sendiri. Halaman sumber asli juga tidak aku buka; yang aku cocokkan adalah kutipan di lembar sumber.
