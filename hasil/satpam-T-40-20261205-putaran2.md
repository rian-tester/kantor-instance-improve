# Cek Satpam T-40 (late30_studio reels coyote time), putaran 2, 28/11/2026

Verdict: **LOLOS**. Naskah v2 beku. Semua 3 perbaikan wajib putaran 1 dan saran ringan diterapkan benar.

## (a) Perbaikan putaran 1
1. GameRant: ya, dibuang. Grep v2 .md/.json/vo.txt, kata "GameRant" hanya muncul di catatan perubahan dan daftar "Tidak dipakai" (bukan klaim). Layar adegan 3 (md dan JSON) "Sumber: Kottke.org, BlizzardWatch". Tabel aset adegan 3 dan Fakta: Kottke.org/BlizzardWatch. Caption tidak menyebut GameRant. Kedua sumber sudah dibaca Satpam di putaran 1 (28/11), isi tidak berubah.
2. Adegan 5: ya. Layar "Game Developer, 19 Mar 2018 (Jennifer Scheurle)". "GDC" dan "talk" tidak muncul di layar/JSON/caption. Label tepat dan tidak menambah klaim: artikel Alex Wawro memang meliput Scheurle (putaran 1), dan nama itu hanya atribusi sumber. Penulis mencatat keraguan jujur di Fakta.
3. Adegan 6: ya. VO "Di tanah, timer diisi ulang." (md, JSON caption 6, naskah, vo.txt). Layar adegan 6 memuat "Saran late30, bukan data" dan "timer = penghitung waktu".
4. Saran ringan: layar adegan 7 sekarang "Saran late30: mulai dari timer singkat, lalu uji rasanya". Ya.

## (b) Klaim, klip, penutup
- Tidak ada klaim baru tak bersumber, tidak ada angka frame (grep, nihil), tidak ada klaim Celeste menemukan coyote time, tidak ada "semua game"/"terbaik". Asal nama tetap "konon".
- Klip Celeste hanya b-roll berlabel "Contoh gameplay Celeste" (adegan 1, 4); caption menyatakan bukan rekaman momen coyote time. Diagram (2, 3, 5, 6, 7) berlabel "Ilustrasi, bukan rekaman Celeste". Ya.
- Kredit "Klip: @74R45 (YouTube), game Celeste" di layar 1, 4, 8 dan bagian Kredit. Ya.
- Penutup persis "Follow atau repost postingan ini biar yang lain tau juga!" di VO, caption 8, layar 8 (uppercase), caption postingan. Ya.

## (c) Bahasa dan durasi
- `wc -w` vo.txt = 100 (cocok klaim Penulis; hitungan per adegan 8+13+15+14+10+14+16+10).
- `python3 alat/cek-bahasa.py hasil/naskah-T-40-20261205-v2-vo.txt`: 0 temuan (dijalankan Satpam). Catatan: `--json --naskah` pada JSON reels ditolak alat (exit 2, "brand, caption dan slide final wajib valid") karena alat itu untuk format carousel; bukan temuan bahasa. Cek bahasa reels memakai vo.txt sesuai praktik T-37.
- Tes baca keras: lancar. "Di tanah, timer diisi ulang. Lepas dari tanah, timer jalan." terdengar wajar dan sudah dijelaskan di layar. "Ruang salah" tetap dimengerti lewat kalimat sesudahnya. Register kamu, tanpa campur gaul.
- Durasi: 100 kata, voDurasi JSON 44 dtk, target 41-44, batas keras 46. Hook JSON 3,3 dtk (di atas +-2,5); itu perkiraan, ukur dari audio jadi. Bukan pemblokir.

## (d) Konsistensi
Gabungan caption 1-8 JSON = naskah JSON = vo.txt = kolom VO .md. Caption 8 = layar 8 = adegan 8. Layar JSON 1-8 cocok kolom Layar .md.

## Naskah beku (SHA256)
- /home/kantor/kantor/hasil/naskah-T-40-20261205-v2.md  9375d1befc6232ad8dd841ce34f1bb771a19a0f36fb34e9e5cfa7467c4347a37
- /home/kantor/kantor/hasil/naskah-T-40-20261205-v2.json  1d1fcd9dc903054d7f013c05fcd9203ed4689a6c20883e9ee500c85e41230462
- /home/kantor/kantor/hasil/naskah-T-40-20261205-v2-vo.txt  32ca31b18fb04dff14cea45429dcd854e2105023eae1b83fe91bfde5f661b99a

Perubahan kalimat apa pun setelah ini wajib diperiksa ulang.
