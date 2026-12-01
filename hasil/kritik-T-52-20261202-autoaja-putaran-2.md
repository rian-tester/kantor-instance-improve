# Kritik T-52-20261202 autoaja, putaran 2 (render v2)

Kritikus (sesi terpisah dari Desainer). Cakupan: diam, 4 gambar mandiri. Tidak setara Ale penuh.
JSON lengkap (skor, alasan, pertanyaan/bukti wajib, sha256 v2): hasil/kritik-T-52-20261202-autoaja-putaran-2.json

Dibuka dengan Read: slide-01..04, hp-01..04, strip-01..04, kontak.png, grid.png, qc.json, naskah final, catatan desain (bagian v2), kritik putaran 1.
Tidak bisa menjalankan alat (tanpa Bash): cek-bahasa dan cek-naskah diambil dari catatan desain. Sari wajib jalankan ulang, plus `node alat/cek-kritik.mjs`.

## Putusan: BELUM LOLOS

| Aspek | Skor | Inti alasan |
|---|---|---|
| hierarki | 4 | Gambar 2 "Jangan" emas, gambar 4 dua baris seimbang, pelat 320x96 tidak lagi menyaingi judul |
| kebaca_hp | 4 | Semua terbaca di 412 px; gambar 2 isi 6 baris tanpa yatim |
| ritme | 3 | 4 susunan beda, payoff jalan; tapi gambar 1 masih instruksi polos (cover_stop_scroll tidak) |
| konsistensi | 4 | Isi redup seragam, token stabil; gambar 3 dua tepi kiri 72/124 catatan kecil |
| orisinal | 3 | Jajak pendapat dan kartu lama->baru lebih baik; dibatasi cover_stop_scroll |
| brand | 4 | Logo asli, navy+emas+ikon garis, dunia sosmed UMKM |
| gerak | 1 | Diam, strip identik |
| craft | 3 | Kutip, lantai, bahasa beres; fakta_bersumber masih tidak; koma di tombol pilihan gambar 4 |

Kunci wajib bernilai tidak: cover_stop_scroll, fakta_bersumber. (jangkar_tiap_slide sekarang ya.)

## Cek masalah putaran 1
- G2 berat, penanda kesalahan: BERES ("Jangan posting tanpa ajakan", emas di "Jangan").
- G4 berat, judul timpang: BERES (96 px, "Kendala terbesar" / "kelola sosmed toko?").
- G3 kutip lurus: BERES. Kutip pembuka di x~78, "K" di x124. Gantung relatif ke kolom x124 diterima: kutip sejajar tepi pelat dan kotak (x72), rata optis tetap jalan.
- G3 ruang kosong kiri atas: BERES (kartu lama putus-putus -> panah -> kartu baru).
- G4 trio cakram stok: BERES, jadi jajak pendapat (catatan koma di bawah).
- G2 kolom sempit: SEBAGIAN. 6 baris, bukan 5, tapi "ajakan:" tidak yatim dan kosong pindah ke kanan atas. Diterima.
- G1 dua garis lantai: BERES (satu garis y~798). Bahasa G1: BERES.
- Warna isi seragam redup: BERES. Pelat 320x96: BERES, judul jadi fokus pertama di kontak.png.

## Masalah tersisa

### Berat (naskah, ke Penulis/Sari)
Dua kunci ini sudah tidak di putaran 1, tapi aku belum kasih perbaikan konkret. Jadi Desainer gak salah; sekarang perbaikannya ada.
1. **Gambar 1, cover_stop_scroll.** "Foto produk pakai cahaya jendela" masih instruksi polos. Judul perlu bentuk masalah yang dibayar ilustrasi, mis. "Foto produk kekuningan? Matikan lampunya." atau "Warna produk beda di foto? Pindah ke jendela." 96 px, emas di bagian solusi. Bekukan ulang, cek-bahasa + cek-naskah.
2. **fakta_bersumber.** Sumber kosong di keempat gambar; "Warna produk di foto jadi lebih mirip aslinya." tanpa sumber. Penulis baca satu panduan foto produk yang benar-benar mendukung (jangan ngarang), isi `sumber` gambar 1, label satu baris 28-30 px redup di atas penutup (adegan naik ~40 px, meja y~758). Atau Sari putuskan tertulis bahwa postingan tips tanpa klaim data dibebaskan dari kunci ini. Tanpa salah satu, kuncinya tetap tidak.

### Tidak berat
3. **Gambar 4, koma di tombol pilihan.** "Waktu," / "ide," / "atau foto?" bawa koma, huruf kecil, dan "atau" ke tombol jajak pendapat, jadi kelihatan seperti kalimat yang dipotong. Naskah: "Waktu" / "Ide" / "Foto" + "Kamu paling mentok di mana?" ("Waktu, ide, atau foto?" tetap di caption). Tata letak tetap.
4. **Gambar 3, arah ilustrasi.** Kartu lama putus-putus -> kartu baru utuh bisa terbaca "buang yang lama", jadi malah mendukung mitosnya. Kartu kanan pakai bentuk isi yang sama dengan kartu kiri dan tambah gelembung tanya emas kecil (pertanyaan pembeli), atau pakai panah melingkar balik ke kartu yang sama.
5. **Gambar 2, kutip di awal baris.** "“chat" dan "“simpan" di x460 bikin huruf masuk ~24 px. Gantung kutip pembuka (-0.45em) supaya huruf rata x460. Kosong kanan atas ~548x160 boleh dibiarkan.
6. **Gambar 3, padding kotak.** Teks di x124 (padding 52), panel gambar 2 dan 4 padding 40. Catatan kecil, boleh dibiarkan.

## Catatan
- Isi gambar 2 enam baris: diterima.
- Pelat 320x96 menyimpang dari pelajaran T-21 (400x120) atas keputusan Sari; dari sisi kritik ini perbaikan.
- Tata letak udah hampir layak. Yang menahan sekarang naskah (hook gambar 1, sumber), bukan desain. Tinggal putaran 3; kalau gagal, tetap gagal.
