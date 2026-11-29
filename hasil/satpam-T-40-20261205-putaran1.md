# Cek Satpam T-40 (late30_studio reels coyote time), putaran 1, 28/11/2026

Verdict: **BELUM LOLOS**. Perbaikan kecil (3 butir wajib), isi fakta dan struktur sudah kuat. Satu putaran lagi cukup. Naskah belum beku, SHA256 belum ditulis.

## (1) Fakta vs sumber (WebFetch ulang 28/11)
- BlizzardWatch (13 Mar 2020, tweet @MaddyThorson, embed): thread dibuka "A short thread on a few Celeste game-feel things :) I don't think we invented any of these." dan tweet 1: "1- Coyote time. You can still jump for a short time after leaving a ledge." Kedua kutipan cocok. Catatan: kalimat "I don't think we invented any of these" ada di tweet pembuka thread (soal semua hal game-feel), bukan khusus coyote time. Caption "tidak mengira timnya menemukan teknik seperti ini" masih jujur. Atribusi "Dikutip BlizzardWatch" benar. Artikel yang sama menulis "Named for Looney Tunes character Wile E. Coyote", jadi asal nama didukung.
- Kottke.org (9 Jan 2025): definisi "jump input still registers even after the character has already moved past a ledge" cocok adegan 2. Asal nama: "named after Wile E. Coyote's ability to run in midair" cocok adegan 3; naskah malah lebih hati-hati ("konon"). Tidak ada angka frame.
- Game Developer (Alex Wawro, 19 Mar 2018): Scheurle bilang desainer platformer seperti Rayman menyisipkan "Coyote Time" yang "gives players some wiggle room at the edge of platforms". Cocok adegan 5. Catatan: artikel ini tidak menyebut kata "GDC" di bagian yang terbaca; label "talk GDC 2018" mengikuti arahan, lihat butir 2.
- GameRant: URL tidak dibuka oleh Satpam dan tidak ada URL/kutipan/tanggal akses di naskah. **Belum terverifikasi**, tapi masuk label layar adegan 3 ("Sumber: Kottke.org, BlizzardWatch, GameRant"). Lihat butir 1.
- Tidak ada angka frame di VO/layar/caption/JSON (dicek). Tidak ada klaim Celeste menemukan coyote time (justru dikutip sebaliknya). Tidak ada "semua game" atau "terbaik". Pengembang Celeste: Thorson memang pembuat Celeste, aman.

## (2) Klip dan payoff
- Klip Celeste hanya b-roll berlabel "Contoh gameplay Celeste" di adegan 1 dan 4; caption eksplisit bilang klip bukan rekaman momen coyote time. Jujur, ya. Diagram semua berlabel "Ilustrasi, bukan rekaman Celeste" (adegan 2, 3, 5, 6, 7 ada di layar JSON). Ya.
- Penilaian jujur payoff gerak nyata: klip asli TIDAK membuktikan mekanik, jadi syarat 2 standar ("membuktikan janji hook") secara harfiah tidak terpenuhi oleh klip. Yang memenuhi adalah jalur cadangan standar "mekanik game": visual digambar sendiri DENGAN gerak mekaniknya (karakter lewat tepi, tombol menyala, timer turun, dua jalur berdampingan), bukan ikon statis. Dengan keputusan owner 28/11 yang dicatat naskah, ini diterima dengan syarat: jangan pernah diklaim di layar/caption bahwa klip memperlihatkan coyote time. Syarat itu sudah terpenuhi. Risiko hak cipta klip ada pada owner (sudah dicatat).
- Risiko kecil: hook adegan 1 (kalimat tentang lompat setelah tepi) duduk di atas klip Celeste. Label "Contoh gameplay Celeste" sudah menahan salah paham; pertahankan label itu terlihat sejak frame pertama.

## (3) Standar reels
- Hook 8 kata ("Kamu lompat sesudah lewat tepi, dan game membiarkannya."), konkret, judul di frame pertama sesuai Catatan Sutradara. Ya. Catatan: JSON mencatat 0,06-3,36 dtk (3,3 dtk, di atas ±2,5). VO JSON masih kosong, jadi ini perkiraan; ukur ulang dari audio jadi, jangan dijadikan temuan sebelum audio ada.
- Hal yang dikerjakan di layar: kutipan diketik (4), timer berjalan (6), prompt diketik (7). Ya.
- Tabel Kebutuhan aset lengkap 7 kolom, 8 adegan, status dan cadangan terisi. Ya.
- Penutup persis "Follow atau repost postingan ini biar yang lain tau juga!" di VO, JSON caption 8, layar 8 (uppercase), caption. Ya.
- Kredit "Klip: @74R45 (YouTube), game Celeste" ada di layar adegan 1, 4, 8 dan kolom Kredit. Ya.

## (4) Bahasa
- `python3 alat/cek-bahasa.py hasil/naskah-T-40-20261205-vo.txt`: 0 temuan (dijalankan Satpam). `wc -w` = 99, cocok .md/JSON. Estimasi 41-44 dtk wajar (sebanding T-37: 104 kata).
- Register: kamu, tanpa campur gaul; "tau" hanya di penutup baku. Campuran English (coyote time, timer, platform, prompt) wajar untuk late30 dan tidak berlebihan. Istilah dijelaskan: coyote time di adegan 2, tepi pijakan = tepi platform di layar, timer = penghitung waktu di layar adegan 6.
- Tes baca keras: adegan 1-5 lancar. Kalimat janggal: **"Di tanah, isi ulang."** (adegan 6, isi ulang apa? terdengar terpotong). "Ruang salah" (adegan 5) terjemahan dari "wiggle room", masih bisa dimengerti karena langsung dijelaskan "tombol telat sedikit", dibiarkan.
- Anti-slop: tidak ada pola yang kena (tanpa pembuka klise, tanpa "di era", tanpa daftar tiga basa-basi).

## (5) Saran "versi kamu"
Timer dan prompt diberi label "Saran late30" di layar adegan 7 dan caption ("saran late30, hasilnya perlu kamu coba sendiri"), tanpa klaim data. Ya. Kekurangan: layar adegan 6 (JSON) tidak punya label saran, hanya "VO: Versi kamu" (kolom Sumber .md menulis "Saran late30" tetapi itu tidak tampil). Lihat butir 3.

## (6) Konsistensi
Gabungan caption 1-8 JSON = naskah = vo.txt (identik). Caption 8 = layar 8 = adegan 8. Layar JSON 1-8 cocok kolom Layar .md, dengan selisih tanda baca saja. Tidak ada angka lain yang bentrok.

## Perbaikan wajib (Penulis, jangan ditambal Satpam)
1. Adegan 3, label layar dan kolom Sumber: "Sumber: Kottke.org, BlizzardWatch, GameRant" → "Sumber: Kottke.org, BlizzardWatch". Alasan: GameRant tidak terbaca/tidak punya URL+kutipan+tanggal akses di naskah; dua sumber terbaca sudah cukup. Samakan di .md (baris adegan 3, tabel aset adegan 3, bagian Fakta), JSON layar 3. (Atau kalau mau tetap, catat URL, kutipan, tanggal akses, dan Satpam baca.)
2. Adegan 5, label layar: "Game Developer, 19 Mar 2018 (talk GDC 2018, Jennifer Scheurle)" → "Game Developer, 19 Mar 2018 (Jennifer Scheurle, talk GDC)" hanya bila "GDC" tertulis di artikel; Satpam tidak menemukannya di cuplikan terbaca. Kalau tidak bisa dikonfirmasi: "Game Developer, 19 Mar 2018 (talk Jennifer Scheurle)". Hapus "GDC 2018" dari layar dan Fakta jika tidak terkonfirmasi.
3. Adegan 6, VO "Di tanah, isi ulang." → "Di tanah, timer diisi ulang." (VO jadi 101 kata, kira-kira 44 dtk, masih di bawah 46; update .md, JSON naskah+caption 6, vo.txt, dan hitungan 8+13+15+14+10+15+16+10 → total 101 dengan cek ulang). Tambah di layar adegan 6: "Saran late30" (mis. baris "Saran late30, bukan data").

## Saran ringan (tidak memblokir)
- Layar adegan 7 "mulai dari singkat, lalu uji rasanya" → "mulai dari timer singkat, lalu uji rasanya" (singkat apa).
- Ukur hook dari audio jadi; kalau lebih dari ±2,5 dtk, pertimbangkan potong satu kata saat Penulis revisi.
- Setelah revisi: jalankan lagi cek-bahasa pada vo.txt baru, Satpam putaran 2 cukup periksa butir 1-3 dan hitung ulang SHA256.
