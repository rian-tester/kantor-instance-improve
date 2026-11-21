---
name: riwayat-kantor
description: Cara nyusun riwayat kantor (modifikasi yang diterapkan owner dan hasilnya) dari jejak file dan git. Pakai tiap owner bilang "catat aja", "catat riwayat", atau minta log perubahan instance.
---

# Riwayat kantor

Dipegang Builder. Tujuan: satu berkas urut waktu soal apa yang diubah, kenapa, dan hasilnya. Bukan kerjaan Laras (Keuangan) dan gak butuh agen baru.

## Langkah
1. Bikin task baru `T-XX-riwayat-kantor-YYYYMMDD` (1 task per eksekusi).
2. Cari titik terakhir: buka berkas terbaru di `hasil/riwayat-kantor/`, lihat tanggal terakhir yang dicatat. Kalau belum ada berkas, mulai dari awal.
3. Kumpulin bahan sejak titik itu:
   - `git log --format="%h %ad %s" --date=short` dan `git log --stat` (perintah satu-satu, tanpa pipa)
   - `catatan/builder.md`, `catatan/sari.md`, `catatan/laras.md`, `catatan/dimas.md`
   - `catatan/update.log` (versi Kit), `ORGANISASI.md`, `peran/` dan `peran/nonaktif/`
   - `task/T-*.md` (judul, status, "Udah"), `hasil/ringkasan-*`
   - Git cuma nangkep yang di-commit. Perubahan yang belum di-commit ketemu lewat catatan dan task.
4. Tulis ke `hasil/riwayat-kantor/riwayat-YYYYMMDD.md`. Baru lagi tiap sesi: berkas baru isinya cuma bagian sejak titik terakhir, plus daftar "masih terbuka".
5. Per entri: tanggal, apa yang diubah, hasilnya, sumbernya (nama berkas atau commit).
6. Bagian tanpa bukti ditulis **[tidak tercatat]**. Jangan ngarang alasan, angka, atau status. Status yang belum dicek ulang ditulis tanggal terakhir dicek.
7. Tulis 1-3 baris di `catatan/builder.md`, task jadi `beres`.

## Aturan
- Cuma baca dan tulis di `hasil/` dan `task/`. Jangan ngubah kantor demi riwayat.
- Jangan cetak isi `.rahasia/` atau token (URL remote git bisa memuat token: jangan disalin).
- Bahasa Indonesia santai, singkat, tabel boleh.
- Riwayat chat owner dengan manajer yang gak masuk catatan gak bisa dibaca; minta owner isi bagian itu.
