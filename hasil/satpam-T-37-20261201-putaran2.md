# Cek Satpam T-37 (late30_studio reels OpenGame), putaran 2, 28/11/2026

Verdict: **LOLOS**. Naskah v2 beku.

## (a) Perbaikan putaran 1
1. Hook: VO, layar, caption JSON 1, .md "Satu prompt, lalu AI membangun game ini." / "SATU PROMPT, LALU AI MEMBANGUN GAME INI". Ya. "Satu kalimat" tidak ada lagi; .md juga menjelaskan alasannya.
2. Adegan 4: "Versi kamu: prompt, deskripsi game yang kamu tulis." / layar "prompt = deskripsi game yang kamu tulis". Ya, tanpa "satu kalimat".
3. Adegan 6: "Jadi awasi, dan coba di folder baru." Layar "Coba di folder baru, awasi prosesnya". Tidak ada klaim aman. Tabel aset "ikon folder baru (hanya ikon, bukan klaim pengaman)". Caption "awasi dan coba di folder baru". Ya.
4. Adegan 5: "kunci API untuk model AI dari OpenAI atau penyedia yang kompatibel", layar memuat OPENAI_API_KEY. Ya.
5. Jumlah kata: `wc -w` vo.txt = 103, sama dengan .md (7+13+12+15+16+15+14+10 = 102 per kelompok di .md? dihitung ulang: lihat catatan kecil di bawah) dan judul JSON/task. Ya.
6. Label jalur B: ada di blok `jalurB_cadangan` JSON (layar adegan 1, 7, 8), hook B "sebuah game" tanpa "game ini". Ya.

Catatan kecil (tidak menggagalkan): penjumlahan per kelompok di .md (7+13+12+15+16+15+14+10) = 102, bukan 103. Angka resmi tetap 103 dari `wc -w`; rincian per kelompok sebaiknya dibetulkan kalau naskah dibuka lagi, tapi tidak mengubah fakta dan tidak perlu putaran baru.

## (b) Klaim
Tidak ada klaim baru. Semua fakta sama dengan yang diverifikasi putaran 1 (lisensi, 3,2k bintang, Node 20+, 5 perintah, --yolo, OPENAI_API_KEY, 6 demo Hajimi). "Biaya ikut penyedia" hanya di layar adegan 5 dan caption, tanpa angka, turunan dari "bring your own keys", tetap jujur. Menghapusnya dari VO tidak menyesatkan.

## (c) Bahasa
`python3 alat/cek-bahasa.py hasil/naskah-T-37-20261201-v2-vo.txt`: 0 temuan (dijalankan ulang). Mode `--json --naskah` untuk berkas JSON reels ini menolak ("Input belum valid: brand, caption dan slide final wajib valid", exit 2) karena skemanya khusus carousel, bukan temuan bahasa; cek bahasa dipakai pada vo.txt, identik dengan teks naskah JSON. Tes baca keras: lancar. "Satu dari enam demo dari satu prompt" agak berulang, tidak gagal. 103 kata, target 41-44 dtk, batas keras 46 dtk; ukur dari audio jadi.

## (d) Jalur A/B
Jelas di .md dan JSON. Tabel Kebutuhan aset 8 adegan, 7 kolom plus cadangan, utuh. Kredit utuh. Penutup persis "Follow atau repost postingan ini biar yang lain tau juga!" di VO, layar, caption. Klip BELUM ADA: bila memakai jalur B, bukti gerak nyata tak terpenuhi, owner/Sari wajib tahu sebelum render.

## (e) Konsistensi
JSON naskah = vo.txt (identik), gabungan caption 1-8 = naskah, caption 8 = layar 8 = adegan 8.

## SHA256 naskah beku (v2)
- hasil/naskah-T-37-20261201-v2.md: fdc419ed6a2fb2693ded56da9f4be59897630a55a8829916d970b7757f383ced
- hasil/naskah-T-37-20261201-v2.json: 6949e8c9ad6f9fe1478f9815bb195dda4283f65ccc3066713798d467c67a9f5b
- hasil/naskah-T-37-20261201-v2-vo.txt: 39e7224b71ed6f5114671bdf5ad680b2addc3367c487ce5252a61f96397b0c80
