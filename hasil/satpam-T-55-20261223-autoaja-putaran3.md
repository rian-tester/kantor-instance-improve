# Satpam T-55, autoaja 23/12/2026 (hari 22), putaran 3 (terakhir)

Diperiksa 02/12/2026 oleh Satpam (sesi terpisah dari Penulis). Cakupan putaran 3 cuma bagian yang berubah sejak putaran 2: W1 (G4 + caption 4), W2 (G1 judul + isi), dan lembar sumber. Aturan: brief-T-54-satpam.md + brief-T-55-penggantian.md (yang terakhir menang; batas Satpam 3 putaran).

## Putusan: LOLOS DENGAN CATATAN

Naskah lolos. Isinya sama persis byte per byte dengan berkas uji Satpam putaran 2, dan cek-bahasa memberi `[]`. Satu catatan wajib ada di **lembar sumber saja** (bukan slide, bukan caption). Catatan gambar 4 masih memakai contoh kue dan kalimat trailer yang lama. Teks pengganti persisnya ada di bawah. Ini harus dipasang sebelum Desainer membaca lembar sumber, karena lembar sumber yang sekarang masih menyuruh pakai contoh "kue".

## Berkas yang diperiksa
- Naskah: `hasil/naskah-T-55-20261223-autoaja-final.json`
- SHA256: `a64a1cfa13d8f1c551ea5c72f94d34d53430a21dad27ae76d3bbc6fd5183f945` (sama dengan yang disebut Sari)
- Pembanding putaran 2: SHA256 `b00897d52076eef1578d244c62ee0aaa8ddab068d5ce300e20cbf179a4bf3355` (tercatat di satpam putaran 2; salinan berkas putaran 2 gak disimpan terpisah)
- `cmp` naskah final dengan berkas uji Satpam putaran 2 (`/tmp/claude-1001/-home-kantor-kantor/240637ea-4a17-58ac-9ce2-5c4bc2e51267/scratchpad/uji-T-55-20261223-autoaja-p2.json`) gak menemukan beda, jadi isinya identik byte per byte.
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261223-autoaja-final.json` menghasilkan `[]`, 0 temuan (dijalankan ulang Satpam, hasilnya sama dengan punya Sari).
- Lembar sumber: `hasil/sumber-T-55-20261223-autoaja.md`

## Cocokkan W1 dan W2

| Perbaikan | Elemen | Teks di naskah | Cocok persis? |
|---|---|---|---|
| W1 | Slide 4 judul | "Trailer film pamer adegan seru, awal videomu gimana?" | Ya (8 kata) |
| W1 | Slide 4 isi | "Detik pertama video tokomu bisa jadi trailer. Tunjukin momen paling seru dulu, misalnya sepatu pelanggan yang udah bersih, baru cara nyucinya." | Ya |
| W1 | Slide 4 penutup | "Momen apa dari usahamu yang pantas jadi adegan pembuka?" | Ya (tetap) |
| W1 | Caption 4 | "Trailer film pamer potongan adegan seru supaya orang penasaran sama filmnya. Di detik pertama video tokomu, coba tunjukin momen paling seru dulu, misalnya sepatu pelanggan yang udah bersih, baru cara nyucinya. Momen apa dari usahamu yang pantas jadi adegan pembuka? #UMKM #TipsSosmed #VideoJualan #UMKMIndonesia #autoaja" | Ya |
| W1 | `sumber` G4 | "" | Ya (kosong, tanpa label) |
| W2 | Slide 1 judul | "Ada pembeli yang ngasih tips bagus di komentar?" | Ya (8 kata) |
| W2 | Slide 1 isi | "Sematkan (pin) komentar itu supaya nempel paling atas di kolom komentar, biar pembeli yang mampir belakangan langsung lihat tipsnya." | Ya |
| W2 | Slide 1 penutup, caption 1, label, `sumber` | Tetap ("Sumber: The Next Web, 7 Juli 2020" = field `sumber`) | Ya |
| Lain | G2, G3, caption 2-3 | Gak berubah dari putaran 2 | Ya (identik dengan berkas uji) |

## Tabel cek (yang berubah)

| # | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur label/`sumber` | Ya | G1 label = `sumber`. G4 tanpa label, `sumber` kosong |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 8 kata (kejadian, pertanyaan). G4 8 kata (pertanyaan) |
| 4 | Penutup melunasi janji judul | Ya | G4 "awal videomu gimana?" dilunasi "Momen apa ... adegan pembuka?". G1 "tips bagus di komentar?" dilunasi "Komentar mana ... nempel paling atas?" |
| 5 | Klaim bersumber | Ya | G1 cuma memakai "komentar yang disematkan tampil paling atas" (S2, sudah dibuka ulang putaran 2, gak ada sumber baru). G4 tanpa angka, tanpa algoritma, tanpa klaim urutan trailer |
| 6 | Register kamu/gak/udah | Ya | "udah", "nyucinya", "tunjukin". Gak ada saja/tidak/sudah/Anda/lu |
| 7 | Tanpa foto produk/gelembung chat, gak kembar hari lain | Ya | Kue sudah diganti sepatu (jasa). "Tenggelam" sudah hilang dari G1, jadi gak kembar lagi dengan 11/12 G2 |
| 8 | Tes baca keras | Ya | Lihat di bawah |
| 9 | Lembar sumber sesuai naskah | **Tidak** | Lihat Catatan wajib L1 |

## Baca keras (kalimat baru)
- "Ada pembeli yang ngasih tips bagus di komentar?" Kedengaran seperti orang nanya ke teman. Aman.
- "Sematkan (pin) komentar itu supaya nempel paling atas di kolom komentar, biar pembeli yang mampir belakangan langsung lihat tipsnya." Satu napas panjang, tapi alurnya jelas. Aman.
- "Trailer film pamer adegan seru, awal videomu gimana?" Aman.
- "Detik pertama video tokomu bisa jadi trailer. Tunjukin momen paling seru dulu, misalnya sepatu pelanggan yang udah bersih, baru cara nyucinya." Aman. Analogi momen seru dan trailer sekarang nyambung.
- Caption 4 "Trailer film pamer potongan adegan seru supaya orang penasaran sama filmnya." Aman. Gak ada lagi klaim "biasanya ... duluan".

## Catatan wajib (lembar sumber saja, bukan slide, bukan caption)

**L1. `hasil/sumber-T-55-20261223-autoaja.md`, baris "Catatan gambar 4" belum diperbarui sesuai W1 putaran 2.**
Yang masih kena (kutipan dari lembar sumber):
- "(tunjukin hasil jadi dulu, proses menyusul)"
- "\"Trailer biasanya memamerkan adegan paling seru duluan\" adalah pengamatan umum soal film, bukan klaim fakta bersumber."
- "Contoh \"kue yang udah dipotong\" cuma teks; Desainer jangan memakai foto produk."

Ganti satu baris "Catatan gambar 4 ..." itu dengan teks ini persis:

> Catatan gambar 4 (ANALOGI, diganti total 2/12 sesuai K1, dirapikan 2/12 sesuai W1 Satpam putaran 2): sekarang "pembuka video toko = trailer film" (tunjukin momen paling seru dulu, baru prosesnya). Bukan soal komentar, bukan toko fisik, tanpa angka, tanpa klaim algoritma atau sebab-akibat pasti ("bisa"). "Trailer film pamer potongan adegan seru supaya orang penasaran sama filmnya" adalah pengetahuan umum soal film, bukan klaim fakta bersumber; naskah gak mengklaim urutan adegan di trailer. Sudut ini belum dipakai di autoaja 2-31/12 (dicek dari judul tabel 2-16/12 dan naskah final 17-24/12 serta tema 26/12, 29/12, 31/12). Contoh "sepatu pelanggan yang udah bersih" (usaha jasa cuci sepatu, contoh dari Penulis) cuma teks; Desainer jangan memakai foto produk makanan atau tirai/panggung, pakai ikon pita film atau tombol play plus sepatu bergaris sederhana.

## Catatan tidak wajib (lembar sumber saja)
- C1. Baris 3 lembar sumber: "direvisi 2/12/2026 setelah Satpam putaran 1 (W1, W2 versi B, C1, K1)". Usulan: "direvisi 2/12/2026 setelah Satpam putaran 1 (W1, W2 versi B, C1, K1) dan putaran 2 (W1, W2)".
- C2. Kolom batas S2: "(contoh: komentar pembeli yang ngasih tips pakai barang)". Naskah sekarang "pembeli yang ngasih tips bagus di komentar". Usulan: "(contoh: komentar pembeli yang ngasih tips bagus)". Gak mengubah klaim.
- C3 (Desainer, dari putaran 2, tetap berlaku). G1 pakai ikon pin dan daftar komentar datar, jangan gelembung chat. G4 tanpa tirai atau panggung, karena late30 23/12 G4 memakai teater.

## Penutup
Ini putaran Satpam terakhir. Naskah gak perlu diubah lagi. Kalau Sari memasang L1 persis, lembar sumber gak perlu dicek ulang Satpam. Kalau Desainer mengubah kalimat apa pun di slide, versi barunya wajib dicek cek-bahasa dan dicek ulang sebelum render.
