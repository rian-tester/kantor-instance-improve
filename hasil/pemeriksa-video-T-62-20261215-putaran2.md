# Pemeriksa video T-62 (Nemesis System), putaran 2, 08/12/2026

Verdict: **BELUM LOLOS**. Masih ada 1 masalah berat (B1 di adegan 4), dan kerapian baru dapat skor 3. Aspek lain sudah 4 atau lebih.
Detailnya ada di JSON: `hasil/kritik-T-62-pemeriksa-video-putaran-2.json`

## Cakupan
File yang aku periksa: `hasil/kontak-T-62-20261215-v2.png`, strip `-v2-adegan45.png` (f600-720/10) dan `-v2-adegan7.png` (f980-1180/12), pembanding `-v1.png`, kode `video/src/T62.tsx` (B2_MULAI=140, a4 rate 1), naskah beku v3 JSON, dan task T-62 (cek pengecualian R5).
Ini belum aku cek:
- MP4-nya gak aku putar (gak ada Bash).
- Audio.
- "Retreating" terbaca atau tidak.
- Kedip slot di adegan 7. Kedipnya 12 frame, sama persis dengan jarak strip, jadi kena aliasing dan gak kelihatan.

Soal waktu tile: kalau dicocokkan dengan jadwal di kode, tile sepertinya diambil di tengah interval, kira-kira (n-0,5)×1,5 dtk. Ini dugaanku, bukan data. Acuan utamaku tetap frame dari strip.

## Skor
| Aspek | v1 | v2 | Alasan singkat |
|---|---|---|---|
| Hook | 4 | 5 | Judul tampil sejak frame 0, panel klip sudah lebar penuh 862, slot diketik "membunuhmu" |
| Payoff bergerak nyata | 3 | 4 | Klip a4/a5 sekarang lebar penuh. Tapi a4 cuma tampil ±1,7 dtk, dan awal a5 mengulang shot hook |
| Ritme/gerak | 4 | 4 | Awal adegan 7 sudah terisi dalam ±0,5 dtk dan pialanya menyala berurutan. Ekor f1112-1160 di strip masih kelihatan diam |
| Tipografi & kebacaan HP | 4 | 4 | Label 30 px krem 80%, hanging indent jalan. Masalah baru: angka "1" jatuh sendirian di baris kode 3 |
| Kejujuran label/kredit | 5 | 5 | Kredit dan label lengkap, "Power 17" gak disorot |
| Kesesuaian naskah beku | 4 | 4 | Teks dari JSON. Pengecualian R5 sudah dicatat di task |
| Kerapian layout | 2 | **3** | Adegan 1-3 dan 5-7 sudah terisi. Adegan 4 masih kosong besar (lihat B1) |

## Cek ulang temuan putaran 1
- **B1 ruang kosong: masih terbuka, sekarang tinggal di adegan 4.**
  - Sudah tertutup di adegan 1 (tile 1-2), 2 (tile 4-6), 3 (tile 8-10), 5 (strip f670-720), 6 (tile 18-22) dan 7 (strip f1004+, tile 23-26).
  - Adegan 4 masih bolong:
    - t0-86 (tile 11-12): wadah panel 549 px kosong dan Mozg belum muncul, jadi ada pita kosong ±720-870 px selama ±2,9 dtk.
    - Setelah panel pudar t138 (strip f600-650, tile 14-15): balon 2 sendirian di wadah 549 px, kosong ±470 px. Di v1 cuma ±255-290 px.
- **B2 klip kecil: tertutup soal ukuran.** Panel 862×485 sudah dipakai di adegan 1, 4 dan 5 (tile 1, 13, 16-17). Ada dua catatan, lihat R7 dan R8.
- **R1 ekor adegan 7: tertutup di kode, belum terbukti di layar.** Pudar, kedip, dash berjalan dan denyut piala sudah ada. Kartu Ugrat terlihat meredup (f1088 ke f1100). Kedipnya belum bisa dilihat karena aliasing.
- **R2 kode terbungkus: baris 1 tertutup** (tile 19-22 menjorok). Muncul masalah baru, R6.
- **R3 balon 2 dan VO: sebagian, kompromi diterima.** Balon 2 diketik f597-605, sebelum VO "bukannya kamu udah kubunuh?" (f615-656). Tapi balon 2 diredupkan 35% dan balon 1 menyala kuning saat VO (strip f610-650), jadi gak memblokir.
- **R4 label abu: tertutup** (30 px, krem 80%).
- **R5 label contoh di adegan 4/5: tertutup** (dicatat di task T-62 baris 25).
- **K1 "Retreating": masih terbuka.** Still f560/f590 belum ada.
- **K2: sebagian.** Strip sudah ada, audio belum didengar.

## Animasi masuk: wajar atau tidak
- **Tile 7 (awal adegan 3, kartu kosong): wajar.** Tabel masuk di t30, baris mulai t40. Kartu kosong cuma ±0,4 dtk, dan bingkainya sudah mengisi ruang.
- **Tile 3 (awal adegan 2): wajar.**
- **Awal adegan 4: tidak wajar.** Kosongnya bukan cuma waktu masuk. Wadah panel kosong ±2,9 dtk (t0-86) dan setinggi 37-45% layar. Ini pola keluhan owner di T-49.

## Masalah dan perbaikan
**B1 (berat), tata letak adegan 4.** Pisahkan balon 2 dari wadah panel:
- Urutannya jadi judul, Grukh, balon 1, Mozg, balon 2 (slot ±90 px), panel klip, kredit, label.
- Panel tampil sepanjang adegan. Dari t0 bekukan frame 0, klip jalan di t90, lalu bekukan frame terakhir sampai pan. Hapus `panelO` yang memudarkan panel.
- Supaya muat di atas caption (top ±1580):
  - Kolom gap 18 jadi 12.
  - Tinggi balon 1 ikut isi, jangan dipatok 132.
  - Kalau perlu, panel jadi 800×450 (tetap 16:9).
- Render still f470, f520, f625 dan f650. Target: isi sampai y≥1450 dan gak menabrak caption.

**R6 (ringan).** Baris 3 kode jadi `... musuh.pangkat +=` lalu `1` sendirian. Pecah manual setelah `"bunuh_pemain":` (teks JSON tetap), atau kurangi padding Editor.

**R7 (ringan).** Klip a5 mulai di 58,0 dtk asli, sambungan langsung dari a1, jadi shot-nya sama dengan hook dan nyaris diam di f670-710. Geser mulainya ke dekat transisi kartu "Killed You" (cek 59,0-59,5), lalu tahan frame terakhir.

**R8 (ringan).** Ekor klip a4 kepotong fade di t132-138, padahal klip baru selesai t149. Ini ikut tertutup kalau B1 dibereskan.

**R9 (ringan).** Komentar kode di baris 29 dan 381-382 gak cocok dengan kode sekarang (masih tertulis 0,6x, t90-188). Samakan.

**K1, K2.** Perlu still f560/f590, strip adegan 7 f1100-1170 tiap 3-5 frame, dan audio didengar Sari atau owner.

Yang jangan diubah: adegan 1-3 dan 5-7, hook, kredit, label kejujuran, dan penutup. Putaran 3 cukup fokus ke adegan 4 dan R6.
