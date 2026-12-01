# Brief T-49: late30 reels mekanik "suara jadi lingkaran" (Mark of the Ninja)

Tayang usulan: Rab 9/12/2026, 19.00 WIB. Akun: late30_studio. Format: reels (9:16). Jenis: **mekanik game** (slot 9/12 setelah 4 repo berturut-turut, rasio 1:4 dari SOP).
Sumber topik: `hasil/ide-late30-game-menarik.md` K4 (skor 25/25, sumber paling kuat).

## Hook dan janji
- **Hook (≤1 dtk, 7 kata):** "Kenapa game stealth ini menggambar suaramu?"
- **Janji:** tiap suara yang kamu buat tampil sebagai lingkaran yang melebar, dan lingkaran itu sama dengan jarak musuh bisa mendengarnya.

## Naskah (target ±40 dtk, 8 adegan)
| # | Waktu | Isi | Sumber fakta |
|---|---|---|---|
| 1 | 0–3 dtk | Hook. Layar gelap, titik pemain di tengah. | hook di atas |
| 2 | 3–8 dtk | Masalah: kamu ngendap, tiba-tiba musuh nengok. Kenapa ketahuan? | (bukan klaim data) |
| 3 | 8–14 dtk | Tester game ini juga bingung kenapa ketahuan. Fitur ini lahir dari keluhan itu. | C2 (Matt Miller, Game Informer, 15 Okt 2012) |
| 4 | 14–22 dtk | Lingkaran biru melebar tiap ada suara: langkah kecil, lari besar, tembak paling besar. Terlihat jelas sejauh mana suara terdengar. | C1 (Leigh Alexander, Game Developer, 2 Agu 2012) |
| 5 | 22–30 dtk | Tujuannya bikin sistem sembunyi kelihatan, supaya stealth tidak menakutkan. Kutipan: "clarity was the point" (Anderson). | C1 |
| 6 | 30–35 dtk | Awalnya efek suara biasa, lalu dibuat cocok persis dengan radius suara. | C2 |
| 7 | 35–38 dtk | Penutup "kenapa" (satu kalimat): kejelasan aturan yang bikin stealth terasa adil. Tanpa ngarang alasan lain. | C1 |
| 8 | 38–42 dtk | Ajakan: "Follow atau repost postingan ini biar yang lain tau juga!" + kredit sumber. | standar-reels poin 7 |

Catatan naskah: tanpa istilah teknis ("shader", "AI"). Jangan bilang "terbaik" atau "inovasi". Kalimat kutipan dicek ulang ke sumber asli sebelum Satpam (lihat Masih belum tuntas).

## Kebutuhan aset (wajib sebelum Satpam)
| Adegan | Aset | Sumber | Lisensi/izin | Siapa | Status | Cadangan |
|---|---|---|---|---|---|---|
| 1, 4, 5 | Animasi lingkaran biru melebar + titik pemain + musuh (gerak nyata) | Dibuat sendiri (Remotion) | Aman | dibuat sendiri | belum dibuat | — (ini bukti utama gerak) |
| 4 | Rekaman gameplay asli saat musuh mendengar langkah | Game Mark of the Ninja, milik owner | Rekaman media pihak ketiga tidak dipakai tanpa izin owner | owner sediakan (opsional) | belum diminta | animasi sendiri di baris atas |
| 2, 3 | Tidak ada aset gambar; teks kartu di layar | — | — | dibuat sendiri | — | — |
| 8 | Kredit sumber (Game Developer, Game Informer, Klei Entertainment) | teks | — | dibuat sendiri | — | — |

Aset dari owner hanya opsional. Produksi tidak menunggu.

## Masih belum tuntas (wajib sebelum naskah final)
- Kutipan "clarity was the point" (C1) dan kalimat tester (C2): cek ulang kalimat persis di halaman sumber sebelum final.
- Postmortem Game Developer Feb 2013 belum dibuka (tidak dipakai).
- Tanggal rilis dari Wikipedia (XBLA 7 Sep 2012, Windows 16 Okt 2012): sekunder, cek ke sumber Klei/Game Developer kalau sempat.
- Pedoman bahasa late30 (aja/saja, gak/tidak, kamu/lu) dipakai "kamu" + "gak" seperti ide awal; belum dikonfirmasi owner.

## Langkah berikutnya
1. Penulis: naskah JSON + tabel aset dari brief ini; cek-bahasa; Satpam (maks 3 putaran).
2. VO Gemini 3.1 Flash TTS (suara Kore, bahasa Indonesia), cek harga dan batas harian dulu; transkrip, ukur durasi ≤45 dtk.
3. Sutradara tulis komposisi (tanpa fal video). Render Remotion `--latar`.
4. cek-hasil (durasi, beku, loudness), Pemeriksa video, lembar kontak.
5. Rencana posting ke `sosmed/terbit/20261209-late30-mark-of-the-ninja-reels.json` (isi `"task": "T-49"`), jam usulan 19.00.
