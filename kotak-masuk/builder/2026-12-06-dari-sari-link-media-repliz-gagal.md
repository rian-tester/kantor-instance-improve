# Titipan dari Sari (06/12): Repliz gak bisa ambil link media dashboard

**Masalah:** rencana `20261211-late30-re4-kesulitan-tersembunyi-reels` (T-59) berstatus Gagal. Pesan Repliz: "Link media
hasil/video-T-59-20261211-v2.mp4 gak kebuka dari internet, cek alamat HTTPS dashboard." Link yang dicoba:
`https://fitra-office.timku.ai.id/publik/sosmed/<token>/1.mp4`. Kasus yang sama: Buffett 2/12 (media 404).

**Dampak:** slot Jum 11/12 kosong walau sudah disetujui owner. Reels 13/12 (T-60 SummerEngine) dan sisanya bakal kena kalau
penyebabnya belum dibereskan.

**Mohon dicek:**
1. Apakah `fitra-office.timku.ai.id/publik/...` terbuka dari luar (tanpa login) dan melayani mp4 dengan benar (range request)?
2. Apakah berkasnya masih ada dan sha-nya cocok dengan rencana (`sosmed/terbit/*.status.json`)?
3. Kalau perlu, sediakan cara tes link sebelum owner setujui.

Sari akan bikin rencana ulang RE4 (id + token baru) setelah kamu kabari link sudah beres.
