# Satpam T-34 reels autoaja (tayang 4/12/2026), putaran 2

Verdict: **LOLOS** (dengan syarat produksi di bawah). Satpam tidak mengedit naskah.

## Naskah beku (SHA256, 27/11/2026)
- hasil/naskah-T-34-20261204-v2.json  55058ceabd3f6c2d95c81f1efb862c711ddd7ca456a3bd3af5e0ae24b00df750
- hasil/naskah-T-34-20261204-v2-vo.txt  df18c241e8fbe7ad831c135f92eafe4feefae95c50b0dff50196ebe9a2c69727
- (info) hasil/naskah-T-34-20261204-v2.md  4ccfbc3ed7f3f6631811f49941cdbcd39e373fb4eacdd588426eb05c258dafe2
Kalau Desainer/Sutradara mengubah kalimat, periksa ulang versi baru.

## Sumber (WebFetch ulang detikFinance, 27/11/2026)
- "Saya cari orang yang punya mesin potokopi. Saya suruh dia jualan di situ." Ya, persis di artikel.
- Jabatan: artikel menulis "Founder and Chairman CT Corp", kata "pendiri" tidak muncul. "Pendiri CT Corp" = terjemahan wajar dari Founder. Ya, boleh.
- Tambahan dicek: "di bawah tangga kampus" ada ("saat dirinya di bangku kuliah ... jasa fotokopi di bawah tangga kampus"). "Tapi saya nggak punya modal." ada, mendukung "tanpa mesin". Ya.
- Catatan: WebFetch merangkum lewat model kecil; kutipan ini konsisten dengan pembukaan putaran 1.

## 10 perbaikan putaran 1
1. Hook 8 kata + penanda: "Cerita CT: Rp2,5 per fotokopi Rp25, tanpa mesin" = 8 kata. Ya.
2. Siapa CT: VO baris 1 "Cerita Chairul Tanjung", layar slide 1 "Chairul Tanjung (CT), pendiri CT Corp". Ya.
3. "ingatan" diganti: caption "cerita CT sendiri yang dimuat detikFinance", layar slide 2 "katanya sendiri". Ya.
4. 10% dinyatakan sebelum kalkulator: slide 3 "Rp2,5 dari Rp25 = 10%" + "Hitungan sendiri"; VO baris 4. Ya.
5. Langkah adegan 6: VO "tawarkan tenagamu jualan dan bagi hasil", dicatat sebagai saran Penulis, bukan ucapan CT (.md batas). Ya.
6. Label sumber slide 5 dipisah dari blok SIMULASI (urutan: cerita, sumber, lalu SIMULASI buku catatan, dengan garis pemisah di Visual). Ya. Syarat produksi: garis pemisah harus benar-benar tampil.
7. VO 4, 5, 7 dirapikan: angka dipecah (baris 4 dan 5 VO), "angka penghitung lembarnya" masih ada tapi dengan "counter mesin" dulu, "biar jelas" menggantikan telegram. Ya.
8. Rekaman layar dibuang, diganti kartu kutipan Remotion. Lihat catatan payoff gerak.
9. Foto CT hanya di adegan 1 (slide 7 "Tanpa foto CT"). Ya. Persetujuan owner untuk potret belum tercatat, lihat syarat.
10. Titik koma di .md dibuang, durasi 45 dtk selaras. Ya (cek bahasa .md tidak lagi mengeluh titik koma).

## Cek bahasa (alat/cek-bahasa.py)
- v2.json: 1 temuan, "13 kalimat ≤3 kata" (label layar: "Rp25 per fotokopi", "Hitungan sendiri", "SIMULASI", "Bagian 10% = Rp250", "Catat tiap hari"). Exit 1. Dimaklumi karena label angka/visual menempel pada elemen, bukan kalimat bicara (sama seperti T-19/T-25), per putusan Sari.
- v2-vo.txt: 0 temuan.
- v2.md: 1 temuan "14 kalimat ≤3 kata" dari nomor daftar "1. 2. 3. ...". False positive.
- Tidak ada temuan lain, tidak ada titik koma.

## Tes baca keras VO
Wajar didengar: semua baris. Baris 4 "Dua koma lima dari dua puluh lima itu sepuluh persen." jelas. Baris 5 terpecah rapi. Baris 7-8 tidak ketus. Baris 2 "CT cari pemilik mesin dan suruh dia jualan" agak ringkas tapi dipahami. Tidak ada kalimat yang perlu diperbaiki. Catatan: adegan 6 VO ±22 kata untuk 12 dtk, adegan 7 ±10 kata untuk 4 dtk; ukur saat VO fal, pangkas kalau lewat 45 dtk.

## Register
Kamu/jatahmu/tenagamu konsisten. "nganggur" informal tapi sejalan nada brief. Caption: "tidak disebut" vs penutup baku "tau", dibiarkan karena penutup wajib persis. Prioritas rendah.

## Payoff gerak (standar reels poin 2)
Terpenuhi: kalkulator diketik per tombol (adegan 4), buku catatan terisi baris demi baris (adegan 5), uang terbelah (adegan 3), checklist dicentang (adegan 6). Kartu kutipan memang bukan bukti utama, tapi tidak dibutuhkan lagi. Saran konkret (bukan blok): tampilkan kalkulator dan buku di layar cukup lama (min 3 dtk tiap hasil) agar gerak terbaca; kartu kutipan adegan 2 diketik per kata, jangan statis.

## Syarat sebelum render/terbit
1. Persetujuan owner untuk foto CT (potret pejabat, olahan duotone/halftone tanpa distorsi) dicatat di "Keputusan kamu" task. Tanpa itu pakai cadangan siluet/tipografi "CT".
2. Hook tampil di frame awal, tanpa logo.
3. Jaga agar foto tidak dibuat seolah CT muda (foto 2026, cerita era kuliah).
4. Pemeriksaan owner tetap jalan sebelum terbit.

## Cek 1 anti-slop / 5 penutup
Tidak ada pola baru. Penutup persis "Follow atau repost postingan ini biar yang lain tau juga!" di VO, layar, caption; tidak menambah angka. Ya.
