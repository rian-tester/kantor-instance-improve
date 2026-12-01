# Kritik T-52 late30, putaran 1 (Kritikus terpisah)

Putusan: **BELUM LOLOS**. Cakupan: diam (gerak 1, tidak setara Ale penuh).
JSON: hasil/kritik-T-52-20261202-late30-putaran-1.json (berisi skor, alasan, pertanyaan wajib, bukti, sha256).

Dibuka: slide-01..04, hp-01..04, strip-01..04, kontak, grid. Dibaca: naskah final, catatan desain, qc.json, sistem-desain-late30, late30-logo, selera-late30, brief.

## Skor
| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Satu judul 96 px di tiap gambar. Gambar 3 punya tiga blok tebal; 'Cube.027' di gambar 2 terlalu kecil |
| kebaca_hp | 3 | Isi 32 px dan sumber 28 px masih terbaca, tapi gambar 3 46 kata dan gambar 1 41 kata (patokan 30) |
| ritme | 3 | Gambar 2 dan 3 hampir kembar; hook gambar 2 berupa instruksi polos |
| konsistensi | 4 | Margin, skala, palet, dan suara stabil; sumber pakai sans, bukan mono |
| orisinal | 3 | Batang abu-abu skeleton di 2 dan 3 terasa placeholder; owner pernah menolak ilustrasi buatan sendiri saja |
| brand | 4 | Lockup asli di keempat gambar, rasa Graph kena, gambar 4 paling kuat |
| gerak | 1 | Statis |
| craft | 3 | Naskah resmi gagal cek-naskah (temuan mesin), tanda baca masuk chip |

Gerbang yang gagal: cover_stop_scroll (gambar 2) dan teks_sesuai_naskah (naskah belum lolos cek-naskah).

## Jawaban pertanyaan khusus
- Isi gambar 1 dan 3 memakai 32 px (≥28), sumber 28 px. Keduanya terbaca di HP tanpa zoom (sekitar 12 dan 11 px di layar 412), tapi gambar 3 padat.
- Label sumber: satu baris, kontras cukup (redup di alas gelap). Tidak seperti catatan kaki makalah. Hurufnya sans, bukan mono seperti di sistem.
- Kontras: tidak ada masalah yang terlihat. Merah tua di balon krem dan chip kuning dengan teks gelap aman.
- Ilustrasi: gambar 1 (mesh) dan 4 (kartu pilihan) menjelaskan isinya. Gambar 2 hanya setengah menjelaskan karena 'penuh' tidak terlihat. Gambar 3 node kosong, lebih mirip hiasan.
- Logo: lockup asli, gelap di alas gelap, terang dengan kuning berkontur di krem. Sesuai aturan.
- Satu akun tapi tidak kembar: gambar 1 dan 4 jelas beda. Gambar 2 dan 3 terlalu mirip.
- Hook: gambar 1, 3, 4 cukup. Gambar 2 lemah.

## Masalah per gambar
**Gambar 1 (polygon)**
- [berat, semua gambar] Naskah resmi gagal cek-naskah karena field sumber ≠ teks[4]. Sari/Satpam samakan field, pindahkan tanggal/versi ke caption, beri hash baru, lalu render ulang.
- Urutan bola 8 sisi ke 16 sisi tanpa label. Tambah label mono 28 px ('low poly' / 'lebih halus, lebih berat') lewat naskah. Lockup cuma di kaki gelap.

**Gambar 2 (rename)**
- [berat] Hook instruksi polos. Jadikan 'Cube.027' jangkar (chip 60-72 px) di tengah 6-8 baris outliner rapat supaya 'penuh' terasa. Bedakan komposisinya dari gambar 3 (misalnya panel tinggi di kanan).
- Koma/titik masuk chip ('"Pintu_Depan",', '"Kursi_Kayu".'). Taruh di luar chip. Header panel kosong: isi atau hapus.

**Gambar 3 (coding)**
- [berat] Padat, 46 kata dan enam blok. Pangkas ke ≤30 kata (kalimat tim pindah ke caption), batasi lebar isi sekitar 760 px. Beri label pendek di kepala node lewat naskah supaya visual scripting kebaca. Tipiskan coretan 'wajib' ke 6-8 px.
- Tiga blok tebal berebut. Turunkan penutup ke 40 px regular dan perjelas 'bagian'.

**Gambar 4 (Unity/Unreal)**
- Pil 'atau' menimpa tepi kartu Unreal. Lebarkan celah ke 80-96 px. Bidang krem kanan lockup kosong sekitar 450 px, jadi seimbangkan.

Catatan: cek-bahasa = [] hanya dari laporan Desainer dan tidak aku jalankan sendiri. Halaman sumber juga tidak aku buka.
