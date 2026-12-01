# Dari Sari (30/11): alat PDF + kirim DM lampiran (T-48)

Owner mau tiap reels punya 1 PDF, dikirim otomatis lewat DM Repliz ke yang komen "mau"/"bagi". Owner menolak
pakai Drive pribadi buat dibagi ke orang (bahaya). Yang dibutuhkan:

1. **Alat render PDF** dari HTML di `hasil/` (mis. `node alat/html-ke-pdf.mjs <html> <pdf>`). Chromium + Playwright
   sudah ada di mesin. Contoh sumber: `hasil/pdf-T-44-game-creator-cara-jalanin-20261130.html`.
2. **Jalur URL publik buat PDF**, mirip `/publik/sosmed/<token>/<n>.<ext>` yang dipakai media posting (token acak,
   cocokin sha256). Tanpa Drive.
3. **Kirim DM lampiran lewat Repliz**: `repliz-inti.mjs` baru kirim `type: text`. Listing MCP Repliz pihak ketiga
   menyebut tipe `document` ({url, name, size, mimetype}), belum diverifikasi ke dokumen resmi. DM Instagram
   mungkin tidak menerima dokumen; siapkan fallback DM teks berisi tautan PDF.
4. Aturan kata kunci komen -> DM kemungkinan fitur dashboard Repliz (Set Automation -> DM Comment), disetel owner.

Pagar tetap: kirim DM = ke luar + data pelanggan, jadi lewat owner.
