# Satpam T-14 putaran 3 (late30_studio, tayang 15/11/2026)

**Verdict: LOLOS.** Serahkan ke manajer sosmed (Sari) dengan catatan "lolos". Naskah dibekukan.

## Berkas dan SHA256 (beku)
- Naskah final: /home/kantor/kantor/hasil/naskah-T-14-20261115-v3.json
- SHA256: 3021f1fe3e4b17fed25981503fa84ed6280088f37e85a540b68dda6f4498dd5f
- Catatan Penulis: hasil/naskah-T-14-20261115-v3.md
- Putaran sebelumnya: hasil/satpam-T-14-20261115-putaran2.md
- cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-14-20261115-v3.json` hasilnya `[]` (dijalankan ulang Satpam, 14/11/2026, nol temuan).
- Perubahan teks apa pun setelah ini (termasuk oleh Desainer) harus diperiksa ulang, dan SHA256 di atas jadi tidak berlaku.

## Sumber dibuka ulang (WebFetch, 14/11/2026)
- Unity blog, terbit 21/7/2026, terbaca: https://unity.com/blog/unite-seoul-keynote-2026-recap
- Microsoft Learn, Introduction to .NET, terbaca: https://learn.microsoft.com/en-us/dotnet/core/introduction

## Tambalan putaran 2
| Temuan | Status | Bukti |
|---|---|---|
| A1 (MD kutipan Valenzuela) | BERES | MD slide 3 dan 4: "narasi artikel (bukan kutipan langsung)", jabatan spesifik dibuang. Halaman memang memuat kalimat itu di bagian Valenzuela tanpa tanda kutip pribadi. |
| A2 (MD slide 6 Bromberg) | BERES | MD: "narasi artikel (bukan kutipan Bromberg atau siapa pun)". |
| G1 "belum hasil uji" | BERES | Slide 7: "belum kami uji sendiri". Caption: "belum kami uji sendiri". Klaim 68 paket Asset Store ("Unity has already tested compatibility with the 68 most popular Asset Store packages") ada di sumber dan dicatat di "Batas bukti" MD. Tidak ada lagi yang menyiratkan Unity tak menguji. |
| G2 "Bahasa tetap C#" | BERES | Slide 7: "Tanpa bahasa baru dan tanpa breaking changes: itu pernyataan Unity". Cocok kutipan Bromberg "No breaking changes, no new language to learn". |
| G3 definisi .NET | BERES | Slide 3: ".NET itu platform berisi runtime, pustaka, kompiler, dan alat." Microsoft Learn, bagian Components: runtime, libraries, compiler, SDK and other tools. URL dan tanggal akses dicatat di MD. Label slide tetap satu (Unity blog). |
| G4 sambungan brand | BERES | Slide 7 diawali "late30_studio" seperti slide 2-6. Tidak ada janji ke brand (butuh persetujuan owner), dan itu boleh. |
| G5 "semua" jadi "seluruh domain" | BERES | Slide 4: "Sekarang: seluruh domain dimuat ulang" cocok "an entire domain". Penjelasan reload dan breaking changes dicatat sebagai penjelasan Penulis. |

## Cocokkan kalimat berubah ke sumber
| Kalimat | Sumber | Status |
|---|---|---|
| Slide 2 "direct continuation of Unity 6", "no new language to learn", "Kata CEO Unity" | Kutipan Matthew Bromberg, CEO dan President | Cocok |
| Slide 3 "Menurut Unity ... .NET 10 dan C# 14" | "full access to the modern .NET ecosystem — CoreCLR, .NET 10, and C# 14" (narasi) | Cocok, atribusi ke Unity benar |
| Slide 4 "hanya yang perlu dimuat ulang" | "Unity will reload only what's necessary" | Cocok |
| Slide 5 "Menurut Unity, Unity 7 gak membawanya" | Kutipan Bromberg "No breaking changes" | Cocok |
| Slide 6 Preview Desember, rilis Q1, bisa berubah | "Preview launches in December, with full release targeted for Q1 next year"; penafian "subject to change without notice" | Cocok (lihat catatan kecil) |
| Slide 7 dan caption "belum kami uji sendiri" | Klaim uji 68 paket oleh Unity, bukan uji kami | Jujur dan tidak menyesatkan |

## Daftar SOP
1. Pola anti-slop: tidak ada. cek-bahasa `[]`.
2. Klaim vs fakta.md: tidak ada klaim produk fitra-social; klaim publik bersumber dan terverifikasi.
3. Gaya brief: "kamu" dan "gak" konsisten; tidak ada campuran lu/aku, aja/saja, tidak/gak yang bertabrakan.
4. Hook slide 1: "Unity 7 gak bawa bahasa baru, kata Unity" = 8 kata, langsung ke inti, atribusi ada. Lolos.
5. Penutup: spesifik ("Kamu pakai Unity versi berapa?"), memberi hasil baru (status: pernyataan vs bukti, tunggu Preview), ada label brand.

## Janji cover dan pembayaran
- Cover: "Unity 7 gak bawa bahasa baru, kata Unity" + "Empat rencana Unity 7, dan kapan Preview-nya keluar."
- Dibayar slide 2 (bahasa baru), 3 (C# 14, .NET 10), 4 (reload), 5 (breaking changes), 6 (Preview Desember). Penutup melunasi dengan hasil baru, bukan mengulang.

## Tes baca keras
Dibaca slide 1 sampai 7 dan caption: terdengar seperti orang bicara. Tidak ada terjemahan kaku atau istilah tanpa penjelasan (.NET, reload, breaking changes dijelaskan; "domain" dipakai mengikuti sumber dan terbaca dari konteks kalimat).

## Catatan kecil (tidak menggagalkan)
- Slide 6 "Fitur dan jadwal bisa berubah": penafian sumber menyebut "actual results and availability", jadi "fitur" sedikit lebih luas tapi searah dan tidak menyesatkan. Boleh dibiarkan; kalau mau paling ketat, ganti "Hasil dan jadwal".
- Judul slide 2 dan 5 tanpa kata atribusi, tapi isi slide langsung mengatribusikan ("Kata CEO Unity", "Menurut Unity") dan cover juga. Desainer jangan memisahkan judul dari isi.
- Desainer: slide 4 harus ada panah dan label sisi, slide 6 garis waktu dua titik, slide 3 dua lencana, sesuai peta di MD.
