# Desain T-55 autoaja, 18/12/2026 (hari 17), 4 gambar mandiri

Desainer, 01/12/2026. Aturan: hasil/brief-T-54-desainer.md, ditimpa hasil/brief-T-55-penggantian.md. Catatan Satpam: hasil/satpam-T-55-20261218-autoaja-putaran2.md.

## Berkas
- Naskah beku: hasil/naskah-T-55-20261218-autoaja-final.json, SHA256 `4cbbb97f1503c1e20b4c47a17d7b8fb41d62877d57933917f04c9711e08e0eb0`
  (beda dari hash di laporan Satpam putaran 2 `6dba6a76…ea39` karena Sari membetulkan atribusi caption 3 sesudahnya; teks gambar tidak berubah).
- Cek bahasa sebelum menggambar: `python3 alat/cek-bahasa.py --json --naskah …` → `[]`, 0 temuan.
- HTML: carousel/karya/T-55-20261218-autoaja/index.html, SHA256 `ee9ecaa4c8e8ba1f10548464ef786e6ea37a00a31050d3ef7b673b9976677c18`
- Render final: hasil/carousel-T-55-20261218-autoaja/ (qc.json SHA256 `56239bc06b47e15dd51a744327965e9813d488035ebb96f5f4f727a26029f4d3`)
- Render per putaran: hasil/carousel-T-55-20261218-autoaja-putaran1/, hasil/carousel-T-55-20261218-autoaja-putaran2/

## Konsep
"Waktu sedikit, pakai yang pas." Tiap gambar menggambar satu cara kecil memakai waktu atau tempat yang sudah ada:
jam pasir yang hampir habis lalu panah balas (G1), jam alarm dengan irisan 10 menit di samping cangkir kopi (G2), satu postingan
yang muncul di dua profil (G3), kartu kecil yang diselipkan di kardus kiriman (G4). Seri sama dengan T-52/T-54: navy, judul putih
tebal, garis emas 140x8, ikon garis, pelat logo asli 320x96 + wordmark teks[0] span transparan. Emas cuma untuk kata kunci judul dan
solusi di ilustrasi. Skala 96 / 48 / 36 / 28 (label sumber), satu keluarga Liberation Sans lokal.

## Tipe, jangkar, motif per gambar
| G | Tipe | Jangkar | Motif/ilustrasi | Susunan |
|---|---|---|---|---|
| 1 | mitos | "“Harus posting / tiap hari”" 96, kutip emas gantung | jam pasir (pasir atas tinggal sedikit) + panah balas emas di pita navy2 tembus tepi bawah (data-bleed, dekorasi) | semua teks di atas (judul, isi, penutup berbilah), adegan penuh lebar di kaki |
| 2 | checklist | "Pagi cuma punya / 10 menit buat / sosmed toko?" 96, emas "10 menit" | jam alarm dengan irisan emas 10 menit, jarum pendek ke arah jam 7 pagi, cangkir kopi beruap; urutan = titik bertaut garis | judul, pengantar, dua kolom: urutan bertitik kiri / jam + kopi kanan, penutup berbilah |
| 3 | fakta | "Satu postingan bisa / tampil di dua akun?" 96, emas "dua akun?" | dua profil berdampingan dengan avatar beda, kotak postingan emas di posisi sama di keduanya, busur titik emas menautkan | judul, isi lebar, baris bawah: dua profil kiri / kotak navy2 penutup kanan, label sumber di kaki |
| 4 | tips | "Pembeli posting / barangmu, / tapi tokomu / gak ditandai?" 96, emas "gak ditandai?" | kardus kiriman terbuka, kartu kecil bertepi emas menyembul (tanpa teks) | kardus mengisi celah kanan judul yang bergerigi, isi lebar, panel emas penutup |

Pembagian motif (maks 2): bilah emas = G1, G2; bidang navy2 = G1 (pita), G3 (kotak); panel emas = G4; titik bertaut = G2; busur emas = G3. Benda tidak berulang antargambar.

## Cek terhadap catatan Satpam
- G4: kardus kiriman + kartu. Tanpa kantong, nota, struk, gelembung chat, foto produk. Beda dari 20/12 G4 (paket berlabel bulat diantar ke pintu): di sini kardus terbuka tampak depan, kartu di dalam, tanpa pintu/panah.
- G3/G4: tidak ada ikon "@" dan tidak ada layar tag. "@tokomu" hanya muncul sebagai teks naskah di isi G4.
- G1: komposisi beda dari 14/12 G1 (panel kotak masuk di atas, kutipan rendah), 16/12 G3 (kutipan atas + dua kolom nota/kantong), 20/12 G3 (rak tinggi kolom kiri + teks kanan). Di sini teks penuh lebar di atas dan adegan di pita bawah yang tembus tepi.
- G2: tanpa buku catatan, tanpa deret kartu seminggu (5/12 G1), tanpa kotak centang dan pintu harmonika (14/12 G4). Pakai jam alarm + kopi sesuai saran Satpam, butir sebagai titik bertaut (urutan).

## Putaran kritik diri
1. Render putaran1 (mesin 0 temuan). Mata: G1 panah balas terlalu jauh di kanan, adegan terasa terpisah dari jam pasir → digeser 100 px ke kiri. G2 jarum pendek menunjuk jam 4 (sore), bertentangan dengan "pagi" → diarahkan ke sekitar jam 7.
2. Render putaran2 (mesin 0 temuan). Mata: G4 kutipan pecah dan "ya.”" menggantung di awal baris → "@tokomu ya.”" dikunci satu baris (span nowrap, tanpa mengubah kata).
3. Render final (mesin 0 temuan). Dicek kontak, slide-01..04, hp-02, hp-03, hp-04, grid, strip-01: tidak ada teks kepotong/numpuk, judul tanpa baris terakhir satu kata, label sumber G3 satu baris 28 px terbaca di HP.

## Hasil mesin
- Render final: `{"jumlah_slide":4,"total_temuan":0,"gerak":0}`
- qc-ringkas: 4 slide, 0 temuan, gerak 0/4; kata per slide 39 / 43 / 47 / 41 (termasuk wordmark, judul, butir, label).
- cek-naskah: `lolos: true`, naskah/HTML/QC hash seperti di atas.

## Catatan jujur
- Hasil diam. Strip waktu statis; tidak mengaku lolos aspek gerak.
- Isi + penutup tiap gambar 33–34 kata (dari naskah beku, toleransi Satpam 31–35), sedikit di atas patokan sekitar 30 kata. Tidak diubah.
- G4 menyisakan ruang kosong sekitar 120 px antara isi dan panel emas; kardus terbatas oleh celah judul. Diterima, tapi Kritikus boleh menilai.
- G1 panah balas bisa dibaca umum sebagai "kembali", bukan khusus "balas". Didukung isi "balas komentar dan chat", tanpa gelembung chat sesuai larangan.
- Palet dan font tetap PERKIRAAN sistem (belum dikonfirmasi owner), sama dengan seri T-52/T-54.
- Belum dinilai Kritikus. Tidak diposting.
