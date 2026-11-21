# Cek ulang Satpam T-07 (late30_studio, sudut A)

Tanggal: 2026-11-08
Verdict: BELUM LOLOS (revisi kecil, 4 butir wajib). Bukan tulis ulang (kalimat kena jauh di bawah setengah). Jangan masuk desain.

Berkas diperiksa: hasil/naskah-T-07-final.json, SHA256 versi yang diperiksa 96bcbc86b5a662ad7bcd92ff2a76dd2de70e83ac56b5eb7b0b92d85dfc2af670 (catatan versi, BUKAN tanda lolos, belum dibekukan).
Cek bahasa mesin: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-07-final.json` -> keluaran `[]`, nol temuan, tidak diblok pagar.
S1 dibuka ulang dengan WebFetch (2 kali, 8 Nov 2026). WebFetch memakai model ringkas dan memotong kutipan di 125 karakter, jadi kutipan di bawah sebagian terpotong.

## Masalah lama: status
Beres: "kecil" dibuang; "Banyak game" diganti hybrid bersumber; menu grafis dibuang; "harga/komputasi/adegan" dibuang; judul slide 5 menyebut yang dibandingkan + "vs"; caption memuat batas bukti; payoff memakai fakta hybrid yang dijanjikan cover; satu pertanyaan lengkap; label sumber satu baris.

## 1. Klaim vs S1
| Slide | Klaim | Kutipan S1 | Status |
|---|---|---|---|
| 1 | "Game 3D bisa digambar dari segitiga" | "With rasterization, objects on the screen are created from a mesh of virtual triangles, or polygons" | Didukung dengan "bisa" (segitiga dikaitkan S1 dengan rasterization, bukan ray tracing). Boleh. |
| 2 | "Di game, objek 3D dibentuk dari segitiga berbagai bentuk dan ukuran." "Kumpulan ... mesh" | "...mesh of virtual triangles, or polygons of different shapes and sizes." Kalimat itu TIDAK menyebut game; konteksnya "real-time computer graphics". Game hanya disebut di kalimat hybrid ("in games or other applications"). | Setengah. "Di game" bukan dari kalimat ini. Usul: tulis "Di grafik real-time seperti game" atau buang "Di game". |
| 3 | rasterization menampilkan objek 3D di layar 2D; segitiga jadi piksel | "Rasterization is a technique used to display three-dimensional objects on a two-dimensional screen." "Computers convert the triangles of the 3D models into pixels, or dots, on a 2D screen." | Didukung. |
| 4 | ray tracing menelusuri jalur cahaya dari kamera ... ke sumber cahaya | "...by tracing the path of light from the view camera" (terpotong; versi sebelumnya: kembali "back to the light sources") | Didukung. "kamera di game" = tambahan Penulis untuk "view camera", wajar tapi bukan kata S1. |
| 4 | "Pantulan dan bayangan pun tampak realistis" | "best utilized for rendering physically accurate reflections, refractions, and shadows"; "can realistically simulate the lighting" | Didukung. "pun" lihat butir bahasa. |
| 5 | rasterization tetap berat, kurang berat dari ray tracing; ray tracing lebih berat | "while still computationally intensive, it is less so compared to Ray Tracing." | Didukung. |
| 5 | "cara hybrid yang memakai keduanya sekaligus" | "uses rasterization and ray tracing concurrently to render scenes in games or other applications" | Didukung ("sekaligus" = concurrently). |
| 6 | "Menurut NVIDIA, gabungan keduanya bisa menghasilkan kualitas tinggi dengan frame rate bagus" | "Used together, they are very effective at attaining high quality with good frame rates." | Didukung. Atribusi "Menurut NVIDIA" benar dan perlu, karena NVIDIA penjual GPU (klaim vendor). Boleh dipertahankan. "yaitu jumlah gambar per detik" glosa umum, wajar. |
| 6 judul | "gambarnya bagus dan tetap lancar" | "high quality with good frame rates" | "bagus" ok. "tetap lancar" = tafsir: "good frame rates" bukan "lancar", dan "tetap" menyiratkan bandingan yang tidak ada di kalimat itu. Kena. Usul: "gambarnya bagus dan frame rate-nya baik" atau yang setara tanpa "tetap". |

Sisa kemungkinan: S1 satu halaman vendor tanpa tanggal terbit; caption sudah menyebut ini.

## 2. Pagar carousel
- Janji cover: "Lalu cahayanya? Kamu bakal tahu dua cara menggambarnya dan kenapa keduanya dipakai bareng." Payoff slide 6: hybrid = kualitas tinggi + frame rate bagus. Melunasi bagian "kenapa dipakai bareng" dengan hasil baru (slide 5 hanya memperkenalkan hybrid). Ya.
- GAP logika: cover membingkai "cahayanya" lalu "dua cara menggambarnya", tapi slide 3 (rasterization) kini hanya bicara segitiga jadi piksel, tanpa cahaya (kalimat shading dibuang). Pembaca bisa bertanya "jadi rasterization menggambar cahaya gimana?". S1 mendukung shading ("changing color based on how lights in the scene hit"), jadi bisa ditambah satu klausa bersumber, atau ubah "cahayanya" di cover jadi "gambarnya". Kena (bukan gagal fatal, tapi janji dan isi belum sepenuhnya sejalan).
- Berhenti scroll: cukup. Hook 6 kata, langsung ke inti. Agak datar sebagai pernyataan, tapi sub-janji hasil ada.
- Manfaat menggeser: ya (dua cara + kenapa dipakai bareng), bukan instruksi polos.
- Panjang slide 6: isi 27 kata (17 + 10), judul 8 kata. Dalam batas ±30.
- Penutup nyambung ke brand: pertanyaan tentang game kamu dan ray tracing, spesifik ke konten, bukan template. Ya.
- Tipe/jangkar: ada tiap slide. Slide 5 banding: judul + "vs" + label sisi. Ya. Tidak ada slide angka.
- Label sumber: satu baris per slide fakta, ya. Slide 1 tanpa sumber (cover), wajar.

## 3. Register dan suara (kamu + gak, maks satu ekspresi gaul per kalimat)
- KENA, aturan 3 kitab: Slide 1: "Lalu cahayanya? Kamu bakal tahu dua cara menggambarnya dan kenapa keduanya dipakai bareng." memuat dua ekspresi santai dalam satu kalimat: "bakal" dan "bareng". Usul Penulis: pakai "akan tahu"/"dipakai bersamaan" atau pertahankan satu saja.
- Judul slide 6 "Dipakai bareng, ..." satu ekspresi, ok (kata "bareng" muncul di cover dan judul 6 sebagai pasangan, wajar).
- "kamu" dipakai konsisten (slide 1, 6). "gak" tidak muncul, tidak ada "tidak": tidak ada campuran. Tidak ada aja/saja, lu, Anda.
- Slide 2-5 bersuara rapi, cover/penutup sedikit lebih santai. Masih dalam satu register santai-rapi, tidak mencolok. Tidak ada kutipan campuran lain.
- Larangan brief: aman (tidak ada klaim terbaik, kompetitor, bajakan, harga). Sesuai fakta.md (akun konten, tanpa harga).

## 4. Tes baca keras
- Slide 1: wajar kecuali "bakal ... bareng" di atas.
- Slide 2: wajar.
- Slide 3: "Cara pertama, rasterization, menampilkan objek 3D di layar 2D." Terdengar seperti definisi buku tapi dapat dipahami; piksel sudah dijelaskan. Judul "Layarnya sendiri cuma 2D" nyambung. Ok.
- Slide 4: "Pantulan dan bayangan pun tampak realistis." Janggal/sastra, kata "pun" tidak dipakai orang ngobrol. Usul: "Pantulan dan bayangannya tampak realistis." Juga "dari kamera di game" membuat sebagian pembaca bertanya "kamera apa?"; usul: "dari kamera virtual di game" atau "dari sudut pandang pemain" hanya jika didukung (S1: "view camera", jadi "kamera virtual" lebih aman).
- Slide 5: wajar. "Ada juga cara hybrid" cukup dijelaskan oleh frasa "memakai keduanya sekaligus".
- Slide 6: "gabungan keduanya" cukup jelas karena slide 5 menyebut hybrid; boleh. Lebih jelas bila "gabungan rasterization dan ray tracing" kalau muat.

## 5. Anti-slop-indo
- Pola 1, 2, 4, 7, 8: tidak ada. Pola 3 (terjemahan/laporan): "Menurut NVIDIA" adalah atribusi singkat sesuai pasangan.md, bukan "X menulis bahwa". Ok.
- Pola 5 (nada campur): lihat butir 3 (dua ekspresi santai satu kalimat).
- Pola 6 (ritme): slide 2-4 masih berpola dua kalimat sejenis, tapi panjangnya bervariasi; tidak kena.
- Pola 9: tidak ada klaim tanpa sumber yang tersisa, kecuali "di game" slide 2 (setengah) dan "tetap lancar" slide 6 (tafsir).
- Kalimat kena: sekitar 4-5 dari sekitar 18; di bawah setengah, jadi ditambal oleh Penulis.

## 6. Caption
Memuat sumber, tanggal baca, dan batas bukti ("tanpa tanggal terbit dan hanya satu halaman yang dibaca"). Ya. Saran opsional: sebut bahwa kutipan frame rate berasal dari NVIDIA sendiri.

## Daftar perbaikan untuk Penulis (Penulis yang menulis)
1. Slide 1 sub: dua ekspresi santai dalam satu kalimat ("bakal", "bareng"). Sisakan satu.
2. Cover vs slide 3: janji "cahayanya" belum dijawab oleh sisi rasterization. Tambah satu klausa bersumber (shading, S1 "changing color based on how lights in the scene hit") atau longgarkan kata "cahayanya" di cover.
3. Slide 6 judul: "tetap lancar" tidak sama dengan "good frame rates". Ganti tanpa "tetap".
4. Slide 4: buang "pun"; pertimbangkan "kamera virtual".
5. Slide 2 (opsional tapi sebaiknya): "Di game" tidak ada di kalimat mesh S1; tulis "Di grafik real-time seperti game" atau buang.
6. Setelah revisi: jalankan cek-bahasa lagi (harus nol), kirim ulang untuk cek; SHA256 akan dihitung dari versi yang lolos.

## Lembar ya/tidak
- Cover berhenti scroll: ya. Manfaat menggeser jelas: ya. Penutup melunasi janji dengan hasil baru: ya (dengan catatan butir 2). Satu fakta bersumber terbaca: ya (S1 dibuka, kutipan dicocokkan). Klaim tanpa sumber: 2 setengah-didukung (slide 2 "Di game", slide 6 "tetap lancar"). Register konsisten: tidak (slide 1). Cek bahasa mesin: nol temuan. Batas bukti di caption: ya. SHA256 final: belum, naskah belum lolos.
