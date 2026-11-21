# Kritik T-07 putaran 2 (late30_studio, carousel penuh, 6 slide)

Kritikus terpisah dari Desainer. Semua 20 gambar dibuka (slide, hp, strip, kontak, grid). JSON: `hasil/kritik-T-07-putaran-2.json` (hash dari qc.json render terbaru). Tidak punya Bash: `cek-kritik` belum dijalankan. Sari jalankan `node alat/cek-kritik.mjs hasil/kritik-T-07-putaran-2.json hasil/carousel-T-07`.

## Skor (lama -> baru)
hierarki 4 -> 4, kebaca_hp 4 -> 4, ritme 3 -> 4, konsistensi 4 -> 4, orisinal 3 -> 3, brand 3 -> 4, gerak 1 -> 1, craft 3 -> 3.

## Masalah putaran 1, beres atau belum
- Cover mockup UI: sebagian beres. Ada bola merah shaded dengan highlight, bayangan dan matahari kuning bercahaya; 'Lalu cahayanya?' terjawab visual. Tapi bola kecil (sekitar 215 px) dan tata letak masih jendela UI. Stop-scroll saya jawab ya dengan catatan lemah-sedang.
- Penutup tanpa dunia 3D: beres. Bola dengan bayangan dan pantulan di kanan lockup; tanpa footer tetap ketahuan late30.
- Motif segitiga: beres. Hanya slide 2 (mesh) dan slide 3 (blok piksel). Mesh slide 2 juga sudah terang.
- Bahasa slide 3 dan 5: beres, wajar dibaca keras. Catatan kecil 'lebih berat dari' (lazimnya 'daripada'). Teks PNG sama dengan naskah final (SHA 9de68af8...61a1, cek-bahasa nol per satpam-ulang-3).
- Slide 4 diagram: belum. Panah masih berhenti sebelum matahari, lantai polos, tidak ada objek atau bayangan.
- Slide 6 janda 'per detik.': belum.
- Slide 3 ilustrasi lebih besar dari judul: belum.
- Ilustrasi placeholder generik, tanpa tangkapan Unreal owner: belum (orisinal tetap 3).

## Gerak
Strip 01..06: enam frame identik, qc.json gerak false 6/6. Skor 1.

## Putusan
BELUM LOLOS. Lolos penuh butuh semua skor >= 4: gerak 1 (statis), orisinal 3 dan craft 3 masih menahan.

Perbaikan terpenting:
1. Desainer: slide 6 janda 'per detik.' dan slide 4 (panah ke matahari, objek/bayangan di lantai). Keduanya sudah diminta, itu yang menahan craft.
2. Desainer: slide 3 kecilkan bingkai; cover besarkan bola.
3. Sari ke owner: izin tangkapan editor Unreal untuk slide 2/3 (dorong orisinal), atau terima ilustrasi buatan sendiri.
4. Penulis/Satpam: tidak ada yang wajib; ganti 'dari' jadi 'daripada' hanya opsional.

Keputusan owner: gerak 1 sendiri menahan standar Ale penuh. Pilihan: (a) buat versi bergerak ringan, atau (b) terima carousel statis sebagai standar, lalu nilai cakupan "diam" (tujuh aspek) yang tidak boleh disebut setara Ale penuh. Putaran 3 terakhir; yang gagal tetap gagal.
