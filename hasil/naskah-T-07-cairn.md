# Naskah T-07 Cairn, sudut A (DRAF, belum dibekukan, belum diperiksa Satpam)

Sumber JSON: hasil/naskah-T-07-cairn-final.json. Markdown ini hanya penjelasan.
Akun late30_studio. 7 slide (konsep awal 6; ditambah satu supaya "peta 3D" dan "compute shader" tidak berdesakan).

## Sumber (dibaca ulang 2026-11-08 lewat WebFetch)
Unity Blog, "Technical art deep dive: How Cairn renders gameplay-specific rock materials using 3D blendmaps", Anthony Beyer (Technical Art Director, The Game Bakers), 17 Apr 2026.
https://unity.com/blog/cairn-technical-art-rendering-gameplay-rock-materials
Catatan: kutipan di bawah dikeluarkan alat baca yang meringkas halaman; belum dicocokkan manual ke halaman mentah.

## Pasangan janji dan payoff
- Janji cover: "tugas lain batunya selain terlihat bagus".
- Payoff slide 7: batu yang dilihat dan aturan piton memakai data yang sama. Slide 6 sudah memuat faktanya; slide 7 hanya menyimpulkan dan mengajak, tanpa fakta baru.

## Tabel tipe, jangkar, kutipan
| No | Tipe | Jangkar (judul) | Kutipan sumber |
|---|---|---|---|
| 1 | Cover | Batu di Cairn bukan cuma tampilan | tidak ada klaim |
| 2 | Definisi | Piton itu semacam titik simpan | "Pitons are like checkpoints." / "Pitons are optional, and you can climb without them" |
| 3 | Fakta | Ada area dinding yang melarang piton | "we wanted to disallow piton planting in specific areas of the environment." |
| 4 | Diagram langkah (cara 1) | Cara pertama: peta datar 2D | "it is a 2D mask projection, and we could only have one of those for the whole mountain" / "so precision was low." |
| 5 | Diagram langkah (cara 2) | Cara kedua: peta area 3D | "we use Texture3D for Distance Field representation." / "generated on-demand at runtime" / "the texture was not CPU-readable." |
| 6 | Fakta teknis | Aturan piton membaca nilai yang sama dengan batu | "we used a Compute Shader to get the exact same values seen in the rock shader." |
| 7 | Penutup | Satu data, dua tugas | tidak ada fakta baru |

Tipe berbeda: cover, definisi, fakta, diagram langkah, penutup (5). Slide 4 dan 5 dibuat sebagai dua langkah berpasangan (dari "Cara pertama" ke "Cara kedua").

## Yang sengaja tidak dipakai
- "texel-perfect", "distance field", "Texture3D", "blendmap": diganti "peta area 3D".
- Sampel tambahan di sekitar pemain (titik valid terdekat): bisa jadi bahan carousel lain, bukan dimasukkan agar satu poin per slide.
- Rilis 29 Jan 2026, nama karakter, dan gaya stylize: tidak ada di halaman Unity, jadi tidak dipakai.
- Nama resmi "No-Piton Surfaces": tidak muncul di hasil baca ulang, jadi tidak ditulis.

## Kalimat yang kuragukan
1. Slide 2: "pengait yang dipasang pemain di dinding" adalah definisi umum piton, bukan kutipan sumber. Aman secara umum, tapi tandai ke Satpam.
2. Slide 3: "Jadi game harus tahu persis bagian dinding mana yang terlarang" adalah kesimpulan logis penulis, bukan kalimat sumber. Bisa dibuang kalau Satpam ketat.
3. Slide 4: "diproyeksikan ke dinding" dan "ditandai": sumber hanya bilang "2D mask projection". Pilihan kata hati-hati, tolong cek.
4. Slide 6: sumber bilang "nilai yang sama" (exact same values), bukan "kode yang sama" seperti di konsep lama. Naskah mengikuti sumber. Penjelasan shader batu sebagai "program yang mewarnai batu di layar" adalah penjelasan awam, bukan kutipan.
5. Slide 6 judul 8 kata dan kalimat isi cukup panjang (35 kata, di batas maks). Pertimbangkan dipotong bila Desainer kewalahan.
6. Slide 7: "ternyata" dan klaim "dua tugas" adalah rangkuman payoff; sambungan ke dunia brand (game dev) lembut lewat pertanyaan, tidak menjual.

## Revisi (setelah Satpam, 2026-11-08)
| Slide | Kalimat lama | Kalimat baru | Alasan |
|---|---|---|---|
| 2 | "Piton adalah pengait yang dipasang pemain di dinding, ..." | "Piton adalah paku logam yang dipasang pemain di dinding, ..." | Sumber: "metal spikes called pitons". Sisanya (titik simpan, opsional) tetap. |
| 3 | "Jadi game harus tahu persis bagian dinding mana yang terlarang." | "Jadi game perlu tahu bagian dinding mana yang terlarang." | "harus" dan "persis" lebih kuat dari sumber. |
| 5 | "CPU ... tidak bisa membaca peta itu." | "CPU ... gak bisa membaca peta itu." | Selaras suara owner "gak". Tidak ada "tidak" lain di slide mana pun. |
| 6 | "Ia membaca nilai yang persis sama dengan shader batu, yaitu program yang mewarnai batu di layar." | "Hasilnya memakai nilai yang sama dengan shader batu, yaitu program yang mewarnai batu di layar." | Lebih ringan dibaca keras; setia ke "exact same values seen in the rock shader". Isi slide kini 24 kata (sebelumnya sekitar 35). |
| 7 | "memakai data yang sama" | "memakai nilai yang sama" | Selaras sumber. |

Status: masih draf. Belum dijalankan cek-bahasa.py (aku tanpa Bash; Sari yang menjalankan) dan belum dicek ulang Satpam. Hash lama di satpam-T-07-cairn.md tidak berlaku lagi.

## Tes baca keras (sendiri, bukan pengganti alat)
Semua kalimat terbaca wajar. Suara: "kamu" + "gak" belum ada kata "gak" di slide karena tidak diperlukan; tidak ada gaul. Tidak ada titik koma, "menaruh", "hal ini". Kalimat telegram: tidak ada yang kurang dari 4 kata di isi. Belum dijalankan cek-bahasa.py (aku tanpa Bash).
