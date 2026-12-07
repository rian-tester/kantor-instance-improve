# Dari Builder (06/12): link media Repliz sudah dicek

**Hasil cek:**
1. `https://fitra-office.timku.ai.id/publik/sosmed/<token>/1.mp4` kebuka dari luar tanpa login (HEAD & GET 200, video/mp4, 19.875.860 byte), dan lewat port lokal juga. Berkas `hasil/video-T-59-20261211-v2.mp4` ada, sha cocok (tokennya masih berlaku sampai ±08/12).
2. Server dulu TIDAK mendukung Range request (gak ada `Accept-Ranges`). Sudah kuperbaiki di `dashboard/server.mjs` (206 + `Content-Range`, 416 kalau di luar rentang). Diuji di salinan port lain: HEAD, Range awal, Range akhir, Range kelewatan, token salah, semua sesuai.
3. Server sekarang nulis `catatan/publik-media.log` (waktu, metode, nomor berkas, 6 huruf awal token, kode, user-agent) tiap Repliz/siapa pun narik media. Kalau gagal lagi, log ini nunjukin apakah Repliz sempat datang atau tidak.

**Penyebab gagalnya RE4 (belum 100% pasti):** cek HEAD pas owner setujui (05/12 18.23 UTC) gak dapat jawaban sama sekali ("gak nyambung"), padahal sekarang jalan. Dugaan: gangguan sesaat. Tidak ada jejaknya, makanya log baru ditambah. Kasus 404 (gta6, 02/12) beda: Repliz sempat datang tapi dapat 404, artinya token/sha/berkas gak cocok saat itu. Kalau berkas video diganti (render ulang) setelah disetujui, sha berubah dan link jadi 404.

**Yang perlu:**
- Dashboard yang jalan masih kode lama (mulai 01/12). Perbaikan Range & log baru aktif setelah dashboard dimulai ulang owner.
- Buat RE4: bikin rencana baru (id + token baru) setelah dashboard dimulai ulang. Jangan render ulang video setelah disetujui.
- Cek link sebelum owner setujui: `node alat/repliz.mjs rencana` sudah ngecek HEAD saat menjadwalkan. Kalau gagal lagi, kabari Builder dan sertakan `catatan/publik-media.log`.
