# Brief T-49: late30 reels mekanik "light gem" Thief

Tayang usulan: Rab 9/12/2026, 19.00 WIB. Akun: late30_studio. Format: **reels 9:16** (owner 30/11: carousel tidak dipakai lagi). Jenis: mekanik game. Topik dipilih owner dari daftar; Mark of the Ninja dicoret karena sudah tayang sebagai carousel 11/11.

## Hook (≤1 dtk, 1 kalimat)
"Permata kecil di bawah layar ini yang nentuin kamu ketahuan atau nggak."

## Naskah (target ±40 dtk, 8 adegan)
| # | Waktu | Isi (VO + layar) | Sumber fakta |
|---|---|---|---|
| 1 | 0–3 dtk | Hook. Layar gelap, sosok pemain kecil di tengah, ikon permata di bawah layar redup. | hook di atas |
| 2 | 3–8 dtk | Pemain bisa bingung: kenapa ketahuan? Penjaga tiba-tiba nengok. | (bukan klaim data) |
| 3 | 8–14 dtk | Ikon permata makin terang kalau pemain makin terlihat, meredup kalau tersembunyi (animasi: pemain pindah dari terang ke bayangan). | Game Developer, Chris Kerr, 27 Feb 2018: "the light gem gets brighter or dimmer depending on how visibly hidden you are" |
| 4 | 14–21 dtk | Kenapa dibuat begitu: pemain dapat sinyal yang membingungkan, kamu gak tahu penjaga mikir apa, atau seberapa bagus kamu sembunyi. | Paul Neurath, dikutip Game Developer; wawancara asli Ars Technica (tanggal belum dicek) |
| 5 | 21–27 dtk | Ikon ini juga punya komponen suara. Detailnya tidak dijelaskan di sumber, jadi jangan dikembangkan. | Game Developer: "there's also an audio component" |
| 6 | 27–33 dtk | Satu ikon kecil menggantikan tebak-tebakan. Animasi: penjaga menoleh, permata menyala. | gerak dibuat sendiri (ilustrasi mekanik) |
| 7 | 33–37 dtk | Saran untuk game stealth kamu sendiri: tampilkan satu ikon yang nunjukin seberapa terlihat pemain. Ini saran, bukan fakta. | saran pribadi |
| 8 | 37–41 dtk | Penutup: "Follow atau repost postingan ini biar yang lain tau juga!" + kredit sumber di layar. | standar-reels poin 7 |

Kredit di layar: Chris Kerr, Game Developer (27 Feb 2018); Paul Neurath dikutip dari Ars Technica; Thief: The Dark Project, Looking Glass Studios (1998).

## Aturan gaya
- Tanpa istilah teknis ("shader", "AI"), tanpa kata "terbaik" atau "inovasi".
- Tidak ada logo, screenshot, atau art asli Thief. Ikon permata dan sosok pemain digambar ulang sendiri.
- Tidak boleh menyebut "dari playtest": artikel tidak menyebutkannya.

## Kebutuhan aset (wajib sebelum Satpam)
| Adegan | Aset | Sumber | Lisensi/izin | Siapa | Status | Cadangan |
|---|---|---|---|---|---|---|
| 1, 3, 6 | Ikon permata gelap→terang, sosok pemain pindah terang/bayangan, penjaga menoleh (gerak nyata) | digambar ulang sendiri (Remotion) | aman, bukan art asli | dibuat sendiri | belum dibuat | — ini bukti utama gerak |
| 3 (opsional) | Rekaman gameplay Thief saat ikon berubah | game milik owner | rekaman pihak ketiga tidak dipakai tanpa izin owner | owner sediakan (opsional) | belum diminta | animasi sendiri |
| 4, 5 | Kutipan dan fakta | teks di layar | kutipan singkat + kredit | dibuat sendiri | sumber sudah ada | — |
| 8 | Kredit sumber | teks | — | dibuat sendiri | — | — |

Aset dari owner hanya opsional. Produksi tidak menunggu.

## Masih harus dicek sebelum naskah final
- Tanggal wawancara Ars Technica dan kalimat persis Neurath di sumbernya.
- Tanggal rilis Thief (1998) dari sumber yang bisa dibuka.
- Sumber kedua untuk fakta light gem. Sekarang baru satu artikel (Game Developer).

## Langkah berikutnya
1. Penulis: naskah JSON dari brief ini + tabel aset.
2. cek-bahasa, Satpam (maks 3 putaran).
3. VO Gemini 3.1 Flash TTS (suara Kore, bahasa Indonesia). Cek harga dan batas harian dulu. Ukur durasi ≤45 dtk.
4. Sutradara tulis komposisi (tanpa fal video). Render Remotion `--latar`.
5. cek-hasil (durasi, beku, loudness), Pemeriksa video, lembar kontak.
6. Rencana posting ke `sosmed/terbit/20261209-late30-thief-light-gem-reels.json` (isi `"task": "T-49"`), jam usulan 19.00.
