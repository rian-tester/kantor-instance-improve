# Satpam T-25 (reels autoaja, tayang 22/11/2026), putaran 2

Naskah diperiksa: hasil/naskah-T-25-20261122-v2.md, .json, -vo.txt
SHA256 .json v2 (dihitung ulang, cocok dengan yang dikirim): 06bfad3e9f3d6de26f76edd415f7bc59bd83ca519e9a8047f6c55ef8fc1fa66f
Tanggal cek: 20/11/2026

## VERDICT: LOLOS (naskah). Syarat produksi: rekaman layar pajak.go.id harus ada sebelum render.
Tidak ada klaim tanpa sumber, tidak ada harga/janji untung/jualan.

## 1. Tujuh perbaikan putaran 1

| # | Perbaikan | Status | Bukti |
|---|---|---|---|
| 1 | Teks layar jadi kalimat lengkap, cek-bahasa nol temuan | Diterapkan | JSON slide 1-7 persis seperti usulan. `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-25-20261122-v2.json` dijalankan ulang oleh Satpam: keluaran `[]`, nol temuan |
| 2 | Slide 3 "orang pribadi yang punya usaha" | Diterapkan | VO baris 3: "Aturan ini untuk orang pribadi yang punya usaha dan memakai pajak final..." |
| 3 | Aset rekaman layar wajib, lisensi "milik owner" | Diterapkan | Tabel aset baris 1 (wajib, Sari cari, tanpa rekaman "belum siap produksi"); baris 2 lisensi "milik owner" |
| 4 | Hook VO diringkas | Diterapkan | "Omzet lima ratus juta pertama tidak kena pajak." = 8 kata; teks layar 7 kata |
| 5 | Slide 7 dipecah, "Aturan ini" tidak ganda | Diterapkan | 7a "Ketentuan ini masih berlaku..." dan 7b "Syaratnya, omzetmu setahun tidak lewat..." |
| 6 | Register cuma/buat/sehingga | Diterapkan | Sekarang "hanya", "untuk", "jadi". Tidak ada "cuma", "buat", "sehingga" |
| 7 | Caption suami-istri digabung, catatan teks PP belum dibaca | Diterapkan | Caption: "Omzet suami dan istri dihitung digabung (DJP)."; lembar sumber memuat "Belum terverifikasi di teks primer" |

## 2. Kalimat baru bermasalah?
Tidak ada yang menggagalkan. Tes baca keras: 9 kalimat VO terdengar seperti orang bicara; tidak ada terjemahan/laporan/istilah tanpa penjelasan ("omzet" dijelaskan di slide 2, "pajak final" sekali di slide 3, PPh tidak diucapkan). "tau"/"biar" di penutup adalah kalimat wajib standar-reels.
Catatan non-blokir (rekomendasi, boleh diabaikan):
- N1. Caption "Omzet suami dan istri dihitung digabung (DJP)" berdiri tepat setelah kalimat batas Rp4,8 miliar. Sumber node/119950: penggabungan itu untuk "penentuan batas omzet" (suami, istri, seluruh perseroan perorangan). Sudah cocok posisinya, tapi lebih presisi: "Untuk batas Rp4,8 miliar, omzet suami dan istri digabung (DJP)." Sebelum diposting, Sari boleh memakai ini.
- N2. Adegan 8 menjanjikan "kembali ke angka 500 juta dengan arti baru" hanya secara visual (VO penutup hanya ajakan). Cover sudah dibayar adegan 4-6; payoff penutup diterima karena standar-reels mengizinkan ajakan standar. Pastikan visualnya benar-benar ada.

## 3. Fakta vs sumber (WebFetch ulang, 20/11/2026)
- node/119950: "tetap mendapatkan fasilitas tidak dikenai PPh atau bebas pajak" untuk omzet Rp500 juta pertama, hanya WP orang pribadi; "tidak dapat menggunakan tarif PPh Final 0,5%" bila omzet melebihi Rp4,8 miliar; PP 20/2026 "ditetapkan dan berlaku pada tanggal 22 April 2026", mengubah PP 55/2022; penggabungan omzet suami, istri, dan perseroan perorangan untuk batas omzet. Cocok dengan slide 1, 3, 7 dan caption.
- node/120646 (terbit 29/09/2026, opini pegawai DJP, bukan aturan): "Omzet Rp700 juta - Rp500 juta = Rp200 juta"; "PPh final = 0,5% x Rp200 juta = Rp1 juta". Cocok dengan slide 4-6; naskah sudah menyebutnya contoh.
- Teks primer PP 20/2026 dan PP 55/2022 tetap belum terverifikasi (putaran 1: bpk.go.id 403, JDIH hanya metadata). Dua halaman resmi DJP mendukung semua klaim; keterbatasan tercatat di lembar sumber. Diterima.

## 4. Standar reels (brand/standar-reels.md)
| Cek | Ya/Tidak | Bukti |
|---|---|---|
| Hook 1 kalimat, angka konkret, tanpa intro | Ya | Slide 1, 7 kata teks layar, 8 kata VO |
| Payoff bergerak nyata, bukan gambar sendiri saja | Ya, bersyarat | Rekaman layar pajak.go.id jadi aset wajib; rencana jelas (Sari rekam node/119950, 5-10 dtk, tanggal akses dicatat); cadangan hanya pelengkap. Status "belum ada" diterima. Jangan render sebelum rekaman ada |
| Ada yang dikerjakan di layar | Ya | Adegan 4-6, kalkulator 700 - 500 = 200 x 0,5% = 1 juta |
| Tabel Kebutuhan aset | Ya | Lengkap, 3 baris |
| Sumber sekali, istilah dijelaskan sekali | Ya | Plakat "Sumber: DJP, 2026" hanya di slide 7 |
| Penutup wajib | Ya | Slide 8 kalimat persis |
| Tanpa fal | Ya | Disebut di naskah |
| Durasi | Wajar | VO 9 kalimat, kira-kira 96 kata, perkiraan 38-42 dtk (dibaca kira-kira 140-150 kata/menit, wajar). Per-adegan 1-2,5 detik dinilai Pemeriksa video |

## 5. Anti-slop, register, klaim
Tidak ada pola anti-slop. Register konsisten: kamu, tidak, hanya, untuk, jadi. Tidak ada campuran aja/saja atau gak/tidak. Tidak ada harga, untung, atau jualan.

## Perbaikan yang masih diminta
Tidak ada yang memblokir. Opsional: N1 (caption lebih presisi). Syarat proses: rekaman layar pajak.go.id (aset wajib) harus selesai sebelum render; kalau gagal direkam, naskah balik ke Satpam, jangan diganti kartu kutipan saja.
Kirim ke manajer sosmed dengan catatan "lolos".
