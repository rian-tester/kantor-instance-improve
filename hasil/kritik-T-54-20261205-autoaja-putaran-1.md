# Kritik T-54-20261205 autoaja, putaran 1

Kritikus (sesi terpisah dari Desainer). Cakupan: diam, 4 gambar mandiri. Tidak setara Ale penuh.
JSON lengkap (skor, alasan, pertanyaan/bukti wajib, sha256): hasil/kritik-T-54-20261205-autoaja-putaran-1.json

Dibuka dengan Read: slide-01..04, hp-01..04, strip-01..04, kontak.png, grid.png, qc.json, naskah final (9fb2e0a9…), catatan desain, Satpam putaran 2, lembar sumber, sistem desain + selera autoaja, kitab-bahasa ATURAN + pasangan, kritik T-52 autoaja putaran 2.
Tanpa Bash: cek-bahasa `[]` dan cek-naskah lolos diambil dari prompt Sari. Sari wajib jalankan `node alat/cek-kritik.mjs`.

## Putusan: BELUM LOLOS

| Aspek | Skor | Inti alasan |
|---|---|---|
| hierarki | 4 | Satu judul 96 per gambar, emas di kata inti; pendukung tunduk |
| kebaca_hp | 4 | Semua terbaca di 412 px; G3/G4 padat, label sumber 28 px kecil |
| ritme | 3 | Empat susunan beda, penutup mengajak; dibatasi cover_janji G4 |
| konsistensi | 4 | Pelat, garis, margin, font, suara stabil |
| orisinal | 4 | Kurung tujuh kartu (G1) dan bingkai emas sama di grid feed (G3) spesifik; wajah emoji G4 paling stok |
| brand | 4 | Logo asli, navy+emas+ikon garis, dunia sosmed toko UMKM di keempatnya |
| gerak | 1 | Diam, strip identik |
| craft | 3 | Detail rapi, teks = naskah; dibatasi bahasa_alami G3 |

Kunci wajib bernilai tidak: **cover_janji (G4)**, **bahasa_alami (G3)**.

## Masalah berat

### Gambar 3, NASKAH (ke Penulis/Sari)
"Dalam desain merek, warna juga bisa dipakai sebagai ciri yang konsisten, biar merek tetap akrab di mata yang lihat." terbaca seperti terjemahan: "juga" tanpa rujukan (sisa "similarly"), "dipakai sebagai ciri yang konsisten" calque, "di mata yang lihat" kurang "orang".
Usul: "Di desain merek, warna memang bisa jadi ciri tetap, biar merek tetap akrab di mata orang yang lihat." Caption 3 disamakan, Satpam cocokkan ke C1, cek-bahasa, SHA baru, cek-naskah. Tata letak tetap.

### Gambar 4, NASKAH + DESAIN
Judul "Minggu lalu santai, / minggu ini / kaku banget?" tidak menyebut apa yang santai/kaku; wajah senyum vs datar menguatkan bacaan "mood", bukan gaya balasan ke pembeli. Dua wajah juga tidak terbaca sebagai akun yang sama.
- Naskah: masukkan subjek, mis. "Minggu lalu nyapa santai, / minggu ini / kaku banget?" atau "Balasanmu minggu lalu santai, / minggu ini kaku?" (96 px, emas hanya "santai" dan "kaku").
- Desain: ganti wajah dengan dua gelembung balasan tanpa teks dari avatar toko yang sama (avatar 96 px ikon toko garis putih identik; gelembung kiri bulat 200x110 garis bergelombang, kanan siku 200x110 garis lurus), panah tukar emas di tengah, tetap di x540-1008 y72-260.

## Masalah tidak berat
- G4 desain: emas ikut koma "santai," → span emas hanya "santai". Koma setelah "“kak”" ikut bold → koma di luar span, redup regular.
- G3 desain: label sumber 28 px di bawah batas 36 px sistem → 32-36 px redup, tetap satu baris; geser kotak ~10 px kalau perlu.
- G2 desain: ikon terbit vs terbenam nyaris kembar di kontak → terbenam pakai matahari terpotong garis cakrawala lebih tinggi + panah turun masuk bawah garis. Ukuran, warna, jarak lima cakram tetap sama (netral, tidak menyarankan jam). Netralitas sekarang sudah benar.
- G3 naskah: 54 kata; boleh pindahkan "misalnya buat latar atau garis tepi" ke caption, target ≤45.
- G4 naskah (opsional): kalimat 1 pakai versi caption "Kalau sapaan dan gaya tulisanmu ganti-ganti…" supaya kata santai berkurang satu.

## Yang sudah benar
- G1: hook masalah, kurung emas tujuh kartu = seminggu sekali duduk, penutup membayar.
- G2: lima cakram sama besar/warna/jarak, garis lurus, tanpa emas di ilustrasi; kalimat pilihan satu baris; tidak ada kesan saran jam.
- G3: emas di judul dibuang, emas hanya bingkai grid = satu warna utama. Sumber satu baris, fakta didukung C1.
- Teks render sama dengan naskah beku di keempat gambar.
