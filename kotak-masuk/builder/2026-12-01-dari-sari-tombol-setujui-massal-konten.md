# Titipan dari Sari ke Builder: tombol setujui massal di halaman Konten

Tanggal: 01/12/2026. Atas permintaan owner (Fitransyah).

## Masalah
Eksperimen jam posting T-52 (60 hari, 4 gambar per hari per akun) menghasilkan 112 rencana posting hanya untuk 3–16/12
(sosmed/terbit/<tgl>-<akun>-img1..4.json, task T-54). Owner harus menyetujui satu-satu di halaman Konten, dan eksperimen
masih berlanjut sampai 30/1/2027 (ratusan rencana lagi).

## Permintaan
Tombol di halaman Konten untuk menyetujui banyak rencana sekali klik, mis.:
- "Setujui semua rencana hari ini" (per tanggal tayang), dan/atau
- "Setujui set ini" (4 gambar satu akun satu hari), dan/atau
- pilih banyak lalu "Setujui yang dipilih".

## Syarat
- Owner tetap yang menyetujui (klik sendiri). Agen tidak boleh menyetujui atas nama owner (PAGAR no. 3).
- Jam usulan tiap rencana dipakai apa adanya (jam acak = variabel eksperimen). Tombol massal tidak boleh mengubah jam.
- Pratinjau tetap bisa dilihat sebelum menyetujui (mis. daftar judul + gambar kecil per set, atau tetap bisa buka tiap rencana).
- Tiap persetujuan tetap menulis `Jawaban owner:` ke task asal ("task": "T-54") seperti sekarang, supaya Sari dibangunkan dan mencatat.
- Rencana yang gagal dijadwalkan tidak boleh membatalkan sisanya (laporkan per rencana).
- Jangan menyetujui rencana yang berstatus selain "Nunggu kamu setujuin".

## Konteks
Detail eksperimen: hasil/eksperimen-jam-posting-protokol-20261201.md. Task: task/T-54-produksi-gambar-eksperimen-hari-2-15-20261201.md (nunggu-kamu).
Kalau dashboard sebenarnya sudah punya fitur ini, tolong kabari Sari dan owner letak tombolnya.
