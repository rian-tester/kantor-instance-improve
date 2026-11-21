# Satpam T-07 Cairn (late30_studio, 7 slide)

Naskah: hasil/naskah-T-07-cairn-final.json
Keputusan: BELUM LOLOS, balik ke Penulis untuk revisi kecil (1 kalimat wajib, 2 kalimat saran). Setelah itu cek ulang cepat.
Cek bahasa mesin (`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-07-cairn-final.json`): keluaran `[]`, nol temuan, tidak diblok pagar.

## Sumber (dibuka via WebFetch, 2026-11-08)
https://unity.com/blog/cairn-technical-art-rendering-gameplay-rock-materials (Anthony Beyer, 17 Apr 2026). Halaman terbaca, dua kali fetch, kutipan konsisten.
Kutipan yang cocok:
- "Pitons are like checkpoints." / "Pitons are optional, and you can climb without them" -> slide 2 (titik simpan, opsional): COCOK.
- "To increase difficulty on some walls and force 'free solo' routes, we wanted to disallow piton planting" -> slide 3 (rute lebih sulit): COCOK.
- "it is a 2D mask projection, and we could only have one of those for the whole mountain, so precision was low." -> slide 4: COCOK.
- "generated on-demand at runtime", "not CPU-readable" -> slide 5: COCOK.
- "we used a Compute Shader to get the exact same values seen in the rock shader" dan "both sharing the exact same code" -> slide 6: COCOK.

## Masalah per slide
| Slide | Cek | Temuan | Putusan |
|---|---|---|---|
| 2 | 2 (klaim) | "Piton adalah pengait yang dipasang pemain di dinding": sumber menyebut piton sebagai "metal spikes called pitons", bukan pengait. "Pengait" itu definisi tambahan Penulis dan kurang tepat. | WAJIB DIPERBAIKI. Usulan: "Piton adalah paku logam yang dipasang pemain di dinding, fungsinya seperti titik simpan." (sesuai sumber). Sisanya ("Memasangnya boleh dilewati...") aman. |
| 3 | 2 | "Jadi game harus tahu persis bagian dinding mana yang terlarang": kesimpulan Penulis. Sumber mendukung arah logikanya (sistem menanyai compute shader apakah piton boleh dipasang di titik itu), tapi "persis" dan "harus" lebih kuat dari sumber. | Saran, tidak menghalangi: "Jadi game perlu tahu bagian dinding mana yang terlarang." (buang "persis"). Kalimat pertama aman, "supaya rute lebih sulit" didukung sumber. |
| 4 | 2 | "peta datar 2D yang diproyeksikan ke dinding": sesuai "2D mask projection". "ditandai": sumber memang bilang mask dilukis (TexturePainter), jadi aman. "presisinya rendah" cocok. | Lolos. Boleh dipertahankan. |
| 5 | 2, 5 | "peta area 3D yang dibuat saat game berjalan" cocok ("generated on-demand at runtime"); "CPU tidak bisa membaca" cocok. "CPU (otak utama komputer)" penjelasan awam wajar. | Lolos. |
| 6 | 2, 5 | "nilai yang persis sama" cocok kutipan "exact same values". Penjelasan "shader batu = program yang mewarnai batu di layar" penjelasan awam yang akurat, boleh sebagai penjelasan istilah, bukan klaim sumber. Panjang ±35 kata: batas maksimal, tapi terbaca wajar; tidak ditahan. Kalimat "Ia membaca nilai yang persis sama dengan..." agak berat saat dibaca keras. | Lolos dengan catatan. Saran baca keras: "Solusinya compute shader, program kecil di GPU (kartu grafis). Hasilnya sama dengan shader batu, yaitu program yang mewarnai batu di layar." Opsional. |
| 7 | 2, 3 | Tidak ada fakta baru. Payoff "memakai data yang sama" sesuai slide 6 ("exact same code/values"). Ajakan "bagian dinding mana yang akan kamu larang untuk piton?" spesifik ke konten. | Lolos. Catatan kecil: "data yang sama" sedikit lebih longgar dari "nilai yang sama"; ganti ke "nilai yang sama" kalau mau selaras. |

## Cover dan payoff (cek 2 dan 3)
- Hook slide 1: "Batu di Cairn bukan cuma tampilan" = 6 kata, langsung ke inti, memancing "terus fungsinya apa?". Lolos.
- Janji: "tugas lain batunya selain terlihat bagus". Payoff slide 6 dan 7: batu juga jadi dasar aturan pemasangan piton. Terlunasi, tanpa fakta baru di penutup. Lolos.
- Catatan kecil: "Geser, kamu akan tahu ..." terdengar sedikit instruksi; janjinya tetap jelas. Tidak menghalangi.

## Suara dan bahasa (cek 4, 5, 6)
- "kamu" konsisten (slide 1, 2, 7). Tidak ada "gak" di slide; tidak dibutuhkan, dan tidak ada "tidak"/"gak" campur dalam satu naskah? Ada "tidak" di slide 2 ("tanpa piton" tidak relevan), tapi slide 5 memakai "tidak bisa membaca peta itu". Itu satu-satunya "tidak" negasi; di suara owner ("gak") ini campuran. Saran: "CPU ... gak bisa membaca peta itu." Catatan kecil, tapi ini pilihan register yang diminta manajer, jadi sebaiknya diselaraskan.
- Gaul ganda per kalimat: tidak ada.
- Tes baca keras: kalimat bikin bertanya "maksudnya?": slide 6 kalimat kedua (lihat atas). Tidak ada terjemahan harfiah atau telegram.
- Anti-slop: tidak ada pola terlarang ("tau gak sih", "yuk", "ternyata" hanya satu kali di slide 7 dan fungsional).

## Caption (cek 7)
Memuat sumber dan batas bukti ("hanya satu artikel... ditulis oleh pembuat gamenya sendiri"). Tidak ada klaim stylize, nama karakter, "terbaik", atau jelek-jelekin. Lolos.

## Ringkasan revisi untuk Penulis
1. WAJIB: slide 2, ganti "pengait" jadi "paku logam".
2. Selaraskan register: slide 5 "tidak bisa" -> "gak bisa" (suara owner "kamu" + "gak").
3. Saran: slide 3 buang "persis"; slide 6 perpendek kalimat kedua; slide 7 "data" -> "nilai".

SHA256: belum dicatat (naskah belum lolos). Hash draf saat ini (bukan tanda lolos): 63c0bcb7debe52be0a692d58a3e6cdc4c0871fa84e315faab0064b5c196f8b9e. Hitung ulang dan jalankan ulang cek-bahasa setelah revisi.
