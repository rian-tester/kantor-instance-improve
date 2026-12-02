# Kritik T-55 23/12/2026 late30_studio, putaran 1

Kritikus, sesi terpisah dari Desainer. Render yang dinilai: hasil/carousel-T-55-20261223-late30/ (bukan folder -putaran1/2/3).
Yang dibuka: slide-01..04, hp-01..04, strip-01..04, kontak, grid, qc.json. Naskah a316186e, desain, Satpam putaran 1, lembar sumber, selera late30.
Pembanding: kontak 17/12-v2, 18/12, 19/12-v2, 20/12, 21/12-v2, 22/12, dan slide-01 22/12.
Cakupan: DIAM (gerak 1, bukan Ale penuh).

## Putusan: BELUM LOLOS

| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Satu judul 96 per gambar, pendukung tunduk. Lilitan judul G1 rapi. Banding PC G3 terbaca tanpa caption. 'satu scene' krem di pink cuma sekitar 3,1:1. |
| kebaca_hp | 4 | hp-01..04 terbaca tanpa zoom. G3 paling padat tapi masih lega. Sumber satu baris. |
| ritme | 4 | Empat komposisi (melilit, klasik, ilustrasi duluan, dua kolom) dan empat tipe. G3 memakai pemecah langganan ke-5 di seri. |
| konsistensi | 4 | Margin 72, skala 96/40/32/28, token, wordmark, dan suara stabil. Kaki G1 kosong. |
| orisinal | 3 | Bos pink bertanduk + layar berbingkai G1 kembaran 22/12 G1. Penutup gulung G4 (rolling door) tidak nyambung dengan teater. |
| brand | 4 | Wordmark + lockup di keempatnya, dunia game di semua gambar, rasa Graph jalan. |
| gerak | 1 | Statis. Strip identik, gerak false. |
| craft | 3 | Pagar teks_sesuai_naskah = tidak (naskah belum lolos Satpam). Render sendiri rapi dan qc 0. |

Pertanyaan wajib: semua ya, kecuali **teks_sesuai_naskah = tidak**.

## Masalah berat
1. **Naskah/proses (ke Sari):** naskah a316186e belum lolos Satpam. Pengganti putaran 1 dipasang tanpa putaran 2. Perbaikan: Satpam putaran 2 pada a316186e (+ cek-bahasa, cek-naskah). Kalau lolos tanpa ubah kata, render tidak perlu diulang untuk kunci ini.
2. **G1 desain (ke Desainer):** bos piksel pink bertanduk bermata kuning di layar berbingkai, alas gelap bertitik, hampir kembar dengan 22/12 G1, padahal harinya berurutan dan slotnya sama. Perbaikan: ganti bos dengan siluet/warna lain (tengkorak ksatria krem #F5F2EA sekitar 150 x 170 dengan mata pink, atau kepala naga kuning terpotong tepi atas + bar HP pink). Layar jadi bidang #1E2130 tanpa kontur yang tembus tepi kanan (x 652-1080, y 275-590). Bendera, gelembung, garis debug, dan kata tetap.

## Masalah tidak berat
- G4: penutup gulung abu terbaca rolling door toko, padahal teks dan Satpam bicara teater. Langit level satu biru tua terbaca senja. Ganti dengan tirai #C41835 berlipat (atas turun sekitar 60%, bawah tersibak), lis panggung krem 8 px, dan langit siang #F5F2EA/#FFE79A + matahari #FFC93C berkontur.
- G4: 'satu scene' krem di pink sekitar 3,1:1 (opsional: pelat #11131A padding 8 x 16 radius 12).
- G2: lajur datar abstrak untuk pemula, dan busur pantul ( ) di sisi koin bisa terbaca gelombang suara. Opsional: kotak putus-putus krem 140 x 60 di lajur pada playhead. Busur diganti garis jatuh atau dibuang.
- G3: 'ilustrasi duluan' kelima kali di seri, dan bayangan sprite kerabat 17/12-v2 G1. Folder ini boleh, hari berikutnya pakai pemecah lain.
- G1: bendera cukup terbaca (dibantu ikon butir 1). Kaki kosong sekitar 150 px, jadi naikkan blok sekitar 40 px atau turunkan penutup.
- Lembar sumber belum memuat catatan 1 Satpam (kutipan S3 'varies based on the computer', batas S3, S5 masih 'babak lama ditutup'). Dokumen saja.

Yang dijawab dari pertanyaan Sari: judul 4 baris G1 tidak berebut dengan layar. Bendera terbaca titik mulai dengan bantuan butir 1. 'bos' jelas monster game. G3 9 vs 5 terbaca jejak frame, bukan kerumunan, karena cuma satu sprite yang terang. Jarak penutup ke sumber sekitar 65 px cukup. Isi 41 kata padat tapi terbaca di HP.

render_sha256 disalin dari qc.json folder final. Setelah render berubah, kritik ini gugur dan perlu putaran 2.
