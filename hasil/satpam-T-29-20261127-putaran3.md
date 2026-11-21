# Satpam T-29 (late30_studio), putaran 3

Verdik: LOLOS. Naskah beku. Satpam tidak mengubah naskah.

## Hash naskah beku (sha256)
- hasil/naskah-T-29-20261127.json: 8b92dd8c27e5e37fa1783099d200b732649ff047b8fbf87be343e388b2b9b0f4
- hasil/naskah-T-29-20261127.md: 8404959fb4c7f2312ea192c34e8c3b2d41c7e523c51669f4c6f1433897e8c678
- hasil/naskah-T-29-20261127-vo.txt: ea8f6034c65169389e5c2361c428a0a3b4118e673d17684535ea15ef19fbef45

## Cek
| Cek | Hasil | Bukti |
|---|---|---|
| Sinkron 3 berkas | YA | VO tiap adegan di tabel md = kalimat caption json = vo.txt = json "naskah". Layar md = json "layar" (8 adegan, teks sama). Header md "117 kata" = wc vo.txt 117. voDurasi 42 di json = header md ~38-44 dtk. |
| Klaim baru tanpa sumber | TIDAK ADA | Fakta game tetap berlabel "Menurut IGN" (adegan 2 dan 6) atau terlihat di klip. Empat trik berlabel "versi kami" / "pembacaan late30, bukan klaim Rockstar". "Rumah rapi" (adegan 4) = hadiah yang sudah ada di tabel aset. |
| Istilah dijelaskan di layar | YA | Adegan 2: kartu "fixer-upper = rumah yang butuh dibenahi" (juga dijelaskan di VO). Adegan 6: "Deadline = batas waktu". |
| Anti-slop | BERSIH | python3 alat/cek-bahasa.py vo.txt: 0 temuan. Register gak/kamu konsisten. Tes baca keras: hook 14 kata dan adegan lain terbaca wajar. |
| Panjang VO | TIDAK MENAHAN | 117 kata, jauh di bawah ambang 130. Durasi final diukur dari audio jadi. |

## Catatan untuk Sutradara
- Caption berwaktu di json masih perkiraan; samakan dengan audio jadi. Hook (14 kata dalam 4,1 dtk) terdekat dengan ritme cepat, beri ruang bila audio lebih panjang.
- Isi frame klip IGN dicek saat render. Halaman YouTube belum terbaca lewat WebFetch (belum terverifikasi lewat web), transkrip lokal cocok (putaran 1).
