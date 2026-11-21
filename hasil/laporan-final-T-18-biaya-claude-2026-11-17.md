LAPORAN FINAL T-18: PEMAKAIAN & BIAYA CLAUDE (17/11/2026)
Dibuat oleh Laras (Accounting). Status T-18: BERES (disetujui owner 17/11 09.29, tayang Rab 18/11 19.00 WIB).

PENTING
- Biaya di bawah ESTIMASI (token x harga resmi), BUKAN tagihan. Yang berlaku angka di halaman billing Claude owner.
- Asumsi: semua agen Claude Sonnet 5.5 (keterangan owner; statistik tidak mencatat model per agen).
- Tidak ada pemakaian fal di T-18.

1. RINGKASAN
- Karya: 1 carousel autoaja.agency "pembiayaan UMi" (tips UMKM), akun uji jangkauan T-16.
- Agen: 10 panggilan, 75 pesan AI, sekitar 122.400 token keluar.
- Estimasi biaya agen: sekitar US$2,67 (tulis cache 5 menit) sampai sekitar US$3,38 (tulis cache 1 jam).
- Dibanding T-17 (agen 137.801 token keluar): sekitar 11% lebih hemat.

2. HARGA YANG DIPAKAI (Claude Sonnet 5.5, per juta token)
Sumber: https://platform.claude.com/docs/en/about-claude/pricing (dibaca 17/11/2026)
- Input baru US$2
- Tulis cache US$2,50 (5 menit) atau US$4 (1 jam)
- Baca cache US$0,10
- Output US$10
Transkrip sesi tidak membedakan tulis cache 5 menit/1 jam, jadi biaya berupa rentang.

3. TOKEN & BIAYA AGEN T-18
Sumber: node statistik/ukur.mjs --hari 2026-11-17 --lihat (foto sebelum T-19 mulai, bagian agen).
- Input baru: 150 token = US$0,0003
- Baca cache: sekitar 2,49 juta = US$0,25
- Tulis cache: sekitar 477.600 = US$1,19 (5 menit) / US$1,91 (1 jam)
- Output: sekitar 122.400 = US$1,22
- TOTAL: sekitar US$2,67 sampai US$3,38
Angka token dibulatkan dari output pengukur, biaya bisa meleset beberapa sen.

4. AGEN (siapa dipanggil, berapa)
| Agen | Dipanggil | Pesan AI | Token keluar | Tugas |
| Desainer | 3 | 38 | ±47.400 | desain HTML bebas per slide, v1 sampai v3 |
| Kritikus | 3 | 21 | ±41.800 | nilai hasil desain 3 putaran (rubrik 1-5) |
| Pemeriksa (Satpam) | 2 | 9 | ±18.600 | cek naskah, putaran 1 belum lolos, putaran 2 lolos |
| Penulis | 2 | 7 | ±14.600 | naskah v1 dan v2 |
Desainer + Kritikus = sekitar 73% token keluar agen. Kritikus tetap BELUM LOLOS di 3 putaran (batas habis, v3 diserahkan apa adanya).

5. PROSES T-18 (urut)
1. Detak 03.00: task dibuat. Topik awal template balasan chat, lalu owner ganti arah: tips UMKM unik (bukan repo).
2. Riset pembiayaan UMi (Ultra Mikro): sumber DJPb Kemenkeu 1 Mei 2025 dan 8 Jul 2026 (WebSearch/WebFetch), disimpan hasil/2026-11-17-riset-umkm-pembiayaan-umi-T18.md. Bunga/tenor/KUR sengaja tidak dipakai (tidak ada di sumber resmi).
3. Penulis v1, Satpam putaran 1 (9 perbaikan), Penulis v2, cek-bahasa nol temuan, Satpam putaran 2 lolos (hasil/naskah-T-18-20261118-v2.json).
4. Desainer v1-v3 dan Kritikus 3 putaran. QC render nol temuan, cek-naskah lolos.
5. Rencana posting sosmed/terbit/20261118-autoaja-pembiayaan-umi.json dicek dengan repliz.mjs rencana ("Nunggu kamu setujuin", tanpa tanda gagal).
6. Owner setujui di halaman Konten 17/11 09.29, terjadwal Rab 18/11 19.00 WIB.

6. ALAT KANTOR YANG DIPAKAI
Alat kantor (tanpa AI, tanpa biaya): python3 alat/cek-bahasa.py, python3 alat/cek-naskah.py, node alat/cek-kritik.mjs (menolak, putusan memang belum lolos), node alat/qc-ringkas.mjs (baca hasil QC render carousel), node alat/repliz.mjs rencana (cek rencana posting).
Alat Claude Code (data per hari, bukan per task): Read 285, Bash 211, Edit 88, Write 61, Glob 22, Agent 17, Grep 13, WebFetch 12, AskUserQuestion 6, ToolSearch 5, WebSearch 3 (total hari ini, bagian T-18 dan T-19 bercampur; pengukur tidak memisah per task).

7. API / LAYANAN EKSTERNAL
- Claude (Anthropic): Sonnet 5.5, dibayar lewat Claude credit (owner mengizinkan lanjut credit setelah jatah langganan habis, 17/11). Ini satu-satunya biaya T-18.
- Situs DJPb Kemenkeu: dibaca lewat WebFetch (gratis).
- Repliz: hanya cek rencana posting. Penjadwalan dilakukan owner di dashboard Konten, tidak ada biaya yang dicatat.
- fal: TIDAK dipakai.

8. YANG BELUM / KETERBATASAN
- Biaya obrolan dengan owner dan detak tidak termasuk (statistik tidak memisah per task).
- Sebagian pemakaian hari ini mungkin masih kena jatah langganan, bukan credit (waktu jatah habis tidak tercatat). Jadi angka ini batas atas bila semuanya credit.
- Catatan T-18: font dan emas #E8A33D masih perkiraan; ukuran 44 px dan angka cover 200 px belum tertulis di brand/sistem-desain-autoaja.md.
- Belum dicatat ke buku kas (bukan tagihan resmi).
