# Satpam T-14 putaran 2 (late30_studio, tayang 15/11/2026)

**Verdict: BELUM LOLOS (tinggal tambalan kecil).** Balik ke Penulis. Satpam tidak menulis ulang. Kalimat yang kena jauh di bawah separuh, jadi ditambal.

## Berkas
- Naskah: hasil/naskah-T-14-20261115-v2.json
- SHA256: 5377be688dccc1aa58a0188919c1a30f9d2c16366d09fe16887218f8808ce467
- Catatan Penulis: hasil/naskah-T-14-20261115-v2.md
- Putaran 1: hasil/satpam-T-14-20261115.md
- cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-14-20261115-v2.json` hasilnya `[]` (dijalankan ulang Satpam, nol temuan).
- Sumber dibuka ulang via WebFetch 14/11/2026: https://unity.com/blog/unite-seoul-keynote-2026-recap (terbit 21/7/2026, terbaca) dan https://learn.microsoft.com/en-us/dotnet/core/introduction (untuk definisi .NET).
- Berkas riset hasil/2026-11-12-riset-late30-konten-20261113.md tidak jadi dasar klaim; klaim dicocokkan langsung ke halaman.

## Status temuan putaran 1
| Temuan | Status | Bukti |
|---|---|---|
| F1 cover melebihi sumber | BERES | Slide 1 "Unity 7 gak bawa bahasa baru, kata Unity" (8 kata). Sumber: kutipan CEO "no new language to learn". Atribusi "kata Unity" ada. |
| F2 rencana ditulis fakta | BERES | Slide 3 "Menurut Unity ... akan memakai", slide 4 "Menurut Unity, nantinya hanya yang perlu", slide 6 "Menurut Unity". |
| F3 istilah .NET | SEBAGIAN | Dijelaskan di slide 3, tapi sumber penjelasan tidak dicatat (lihat G3). |
| F4 penutup | SEBAGIAN | Sekarang memberi hasil baru (status: pernyataan, bukan bukti). Tapi ada dua masalah baru (G1, G2) dan sambungan ke brand belum ada (G4). |
| F5 tipe dan jangkar | BERES | Tipe dan jangkar per slide ada di catatan MD; label sisi/panah slide 4 dan garis waktu slide 6 sudah ada di teks JSON. Desainer memetakan. |
| F6 kalimat janggal | BERES | Caption, slide 2, judul slide 4 sudah kalimat penuh. "Kamu gak mulai dari nol" dibuang. |
| F7 caption rencana/pernyataan | BERES | Caption: "pernyataan dan rencana Unity di blognya ... jadwal Preview Desember bisa berubah". |

## Verifikasi sumber dan atribusi (CEO vs Joe Valenzuela)
| Klaim naskah | Temuan di sumber | Status |
|---|---|---|
| Slide 2 "direct continuation of Unity 6" | Kutipan langsung Matthew Bromberg (CEO dan President): "Unity 7 is a direct continuation of Unity 6." | Cocok. "Kata CEO Unity" benar. |
| Slide 2 "no new language to learn" | Kutipan langsung Bromberg: "No breaking changes, no new language to learn, none of the traditional upgrade headaches." | Cocok, atribusi CEO benar. |
| Slide 3 C# 14, .NET 10 | Kalimat narasi artikel (bukan kutipan): "This brings full access to the modern .NET ecosystem — CoreCLR, .NET 10, and C# 14 ...". Merangkum bagian Joe Valenzuela. | Cocok. Slide hanya bilang "Menurut Unity", tidak memasang kutipan ke orang. Benar. |
| Slide 4 reload | Narasi artikel, bukan kutipan: "Instead of reloading an entire domain on every change, Unity will reload only what's necessary ..." | Cocok untuk "Menurut Unity, hanya yang perlu". |
| Slide 5 tanpa breaking changes | Kutipan Bromberg "No breaking changes". | Cocok. |
| Slide 6 Preview Desember, rilis Q1 | Narasi artikel: "The Unity 7 Preview launches in December, with full release targeted for Q1 next year and some features arriving earlier in beta." | Cocok. "Menurut Unity" benar (bukan kutipan). |
| Slide 6 jadwal bisa berubah | Penafian artikel: "actual results and availability could differ materially and are subject to change without notice". Penafian, tanpa pembicara. | Cocok. |

Temuan atribusi di catatan Penulis (MD), bukan di slide:
- A1. MD baris "Slide 3: Joe Valenzuela (engineering Unity): "This brings full access ..."" dan "Slide 4: Valenzuela: "Unity will reload only what's necessary"" menulisnya seperti kutipan Valenzuela. Halaman tidak memuat kutipan langsung dari Valenzuela; keduanya narasi artikel yang merangkum bagiannya. Jabatannya juga tidak disebut spesifik di halaman.
- A2. MD "Slide 6: Bromberg: "The Unity 7 Preview launches in December ..."" juga narasi artikel, bukan kutipan Bromberg.
- Slide dan caption sudah benar (tidak menyebut Valenzuela, tidak memberi tanda kutip pada narasi). Yang diperbaiki hanya MD (lembar sumber), supaya Desainer atau revisi berikutnya tidak memasang kutipan salah orang.

## Temuan baru (cek putaran 2)

### G1. Slide 7 dan caption: "belum hasil uji / bukan hasil uji" menyesatkan (cek 2, pagar sumber) — WAJIB
- Slide 7: "itu pernyataan Unity, belum hasil uji." Caption: "bukan hasil uji."
- Sumber memuat klaim uji: Unity menyatakan telah menguji kompatibilitas CoreCLR dengan 68 paket Asset Store paling populer. Kalimat "belum hasil uji" terbaca seolah Unity belum menguji apa pun, dan itu tidak didukung sumber.
- Perbaikan (arah, Penulis yang pilih): jelaskan siapa yang belum menguji, misal "belum kami uji sendiri" atau "belum ada uji independen". Jangan menambah fakta 68 paket bila tidak perlu; cukup jangan menyiratkan Unity tak menguji.

### G2. Slide 7: "Bahasa tetap C#" dilabeli pernyataan Unity (cek 2) — WAJIB
- Slide 7: "Bahasa tetap C#, tanpa breaking changes: itu pernyataan Unity". Sumber hanya bilang "no new language to learn" dan C# 14. "Bahasa tetap C#" adalah kesimpulan Penulis (diakui di catatan), tapi dilabeli pernyataan Unity.
- Perbaikan: pakai padanan yang disebut sumber, misal "tanpa bahasa baru dan tanpa breaking changes". Penulis sendiri sudah menawarkan ini.

### G3. Penjelasan ".NET" belum bersumber (cek 2, aturan sumber) — WAJIB (catat sumber, teks boleh tetap)
- Slide 3: ".NET itu kumpulan pustaka dan alat pendamping C#." Halaman Unity tidak menjelaskan .NET (dikonfirmasi). Catatan Penulis hanya bilang itu penjelasan Penulis.
- Satpam cek Microsoft Learn: .NET adalah platform pengembangan yang memuat runtime, pustaka, kompiler, dan alat; mendukung beberapa bahasa dengan C# yang paling populer. Jadi "pustaka dan alat" benar tapi menghilangkan runtime, dan "pendamping C#" longgar.
- Perbaikan: catat URL Microsoft Learn + tanggal akses 14/11/2026 di lembar sumber/catatan, dan rapatkan frasa, misal ".NET itu platform berisi runtime, pustaka, dan alat untuk menjalankan C#." Label di slide tetap satu (Unity blog); sumber tambahan cukup di lembar sumber.

### G4. Penutup belum nyambung ke brand; slide 7 tanpa label late30_studio (pagar penutup, cek 5) — PERBAIKAN
- Slide 2 sampai 6 diawali "late30_studio", slide 7 tidak. Penutup memberi hasil baru dan pertanyaan spesifik ("Kamu pakai Unity versi berapa?"), tapi tidak ada sambungan lembut ke brand.
- Perbaikan: tambah label/handle late30_studio di slide 7 seperti slide lain. Janji "kami kabari saat Preview keluar" tetap butuh persetujuan owner; tanpa janji pun boleh.

### G5. Penjelasan istilah dan "semua dimuat ulang" (cek 2) — PERBAIKAN kecil
- Slide 4 kotak kiri "Sekarang: semua dimuat ulang". Sumber: "reloading an entire domain on every change". "Semua" lebih longgar dari "seluruh domain", dan halaman tidak menjelaskan domain reload. Usul: "Sekarang: seluruh domain dimuat ulang" bila dijelaskan, atau "Sekarang: dimuat ulang menyeluruh" . Definisi "reload" dan "breaking changes" di slide 4/5 adalah penjelasan umum Penulis, dikategorikan wajar (bukan klaim produk), tapi catat di lembar sumber bahwa itu penjelasan Penulis.

## Daftar SOP
1. Pola anti-slop: tidak ditemukan pola baru. Pola 6 (kesimpulan moral) sudah hilang dari penutup. cek-bahasa `[]`.
2. Klaim vs fakta.md: tidak ada klaim produk fitra-social. Klaim publik bersumber, terverifikasi kecuali G1, G2, G3.
3. Gaya brief: "kamu" + "gak" konsisten, "hanya" konsisten, tidak ada campuran lu/aja-saja yang bertabrakan.
4. Hook maks 8 kata: lolos (8 kata, langsung ke inti, isi sesuai sumber).
5. Penutup: spesifik ke konten, memberi hasil baru; belum nyambung ke brand (G4), ada G1 dan G2.

## Janji cover dan pembayaran
- Cover: "Unity 7 gak bawa bahasa baru, kata Unity" + "Empat rencana Unity 7, dan kapan Preview-nya keluar."
- Dibayar: slide 2 (bahasa baru), slide 3 (C# 14, .NET 10), slide 4 (reload), slide 5 (breaking changes) dan slide 6 (Preview Desember). Terbayar secara jumlah dan isi. Penutup memberi hasil baru (status pernyataan vs bukti), setelah G1 dan G2 dibereskan.

## Tes baca keras
Dibaca keras slide 1 sampai 7 dan caption. Terdengar seperti orang bicara, kecuali:
- Slide 7 "belum hasil uji" (ganjil dan menyesatkan, G1). Versi perbaikan: "belum kami uji sendiri".
- Slide 2 memuat dua kutipan Inggris dalam satu kalimat; masih terbaca, tidak dikenai temuan.

## Setelah revisi
Penulis kirim naskah v3 (slide 7, caption, slide 3 catatan sumber, MD atribusi A1/A2). Satpam jalankan ulang cek-bahasa, buka ulang sumber untuk kalimat yang berubah, catat SHA256 baru sebelum desain.
