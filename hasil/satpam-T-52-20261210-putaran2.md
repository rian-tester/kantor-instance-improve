# Satpam T-52 reels autoaja (tayang Kam 10/12/2026), putaran 2

Verdict: **LOLOS DENGAN CATATAN**. Semua perbaikan wajib P1–P5 masuk, begitu juga saran P6 dan pangkas langkah 1–4. VO, .json, dan .md sinkron, caption juga. Kutipan tidak berubah dan sudah kucocokkan ulang ke sumber. Catatan di bawah tidak menahan render, tapi durasi harus diukur dari VO fal sebelum dikunci. Satpam tidak mengedit naskah.

## Naskah yang diperiksa (sha256sum, 01/12/2026)
- hasil/naskah-T-52-20261210.json  8ac4fd5fa232e6042cbebd1ccfc5d7c87d5ed4b5a64c7ac307780b9e69bc80d6 (sumber teks layar)
- hasil/naskah-T-52-20261210-vo.txt  9c48e226adfa671ee8b30aa9877336c2c96c10d315e2f8bf600728249a6e8e32
- hasil/naskah-T-52-20261210.md  07aeeb45f2448ce1f6753c88464d68475b5b32dec3b2b7b20af89bd8633e10df

Cek bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-52-20261210.json` dijalankan Satpam pada .json v2, hasilnya `[]` (0 temuan, exit 0).

## 1. Perbaikan putaran 1: diterapkan?
| Butir | Ya/tidak | Bukti di v2 |
|---|---|---|
| P1 sinkron .md ↔ .json | ya | Adegan 1 "Patokannya sekitar 70% info yang kamu mau", adegan 5 "SIMULASI: contoh di atas hanya rekaan", adegan 6 "SIMULASI: contoh warung kopi, bukan data nyata", adegan 8 "Simpan postingan ini buat nanti". Tabel .md sama persis dengan array `teks` .json di 8 adegan. Perkiraan durasi sudah diperbarui. |
| P2 | ya | VO "Jadi bisa diputuskan hari ini."; layar adegan 6 dan stempel di kolom Visual: "Bisa diputuskan hari ini". |
| P3 | ya | VO "Tapi utang besar atau sewa tahunan susah dibatalkan. Saran kami, tunggu info lebih lengkap." Atribusi sekarang terdengar di VO. |
| P4 | ya | VO dan layar adegan 2: "...sekitar tujuh puluh persen / 70% info yang kamu mau". |
| P5 | ya | Caption: "dalam banyak kasus kamu mungkin sudah kelamaan" (sumber: "in most cases, you’re probably being slow"). |
| P6 (saran "dibatalkan") | ya | VO adegan 3 dan 7, layar adegan 3, 6, 7, dan caption dua tempat. Kata "dibalikkan" sudah tidak ada lagi di tiga berkas. Kutipan Inggris tidak diubah. |
| Pangkas 1 ("Simpan buat nanti." keluar VO) | ya | Tidak ada di -vo.txt. Tetap ada di layar adegan 8 dan caption. |
| Pangkas 2 | ya | "Ini dari surat Jeff Bezos, Amazon, dua ribu enam belas." |
| Pangkas 3 | ya | "Lima dari tujuh info sudah ada, sekitar tujuh puluh persen." |
| Pangkas 4 | ya | "Kalau sepi, tinggal dicoret dari menu. Jadi bisa diputuskan hari ini." |
| Pangkas 5 | belum dipakai (benar) | Disiapkan di Status .md sebagai cadangan kalau VO fal >45 dtk. |
| Kartu kutipan buatan sendiri, bukan rekaman Amazon | ya | Kolom Visual adegan 2 dan tabel aset: tanpa logo Amazon, label "aboutamazon.com, 2016 Letter to Shareholders". |
| Label sumber sekali | ya | Adegan 2 dan 3: label ada satu kali di `teks` (item terakhir). Kolom `sumber` isinya sama dan .md menegaskan "Render sekali saja". Sutradara tetap wajib mematuhinya. |

## 2. Sinkron tiga berkas
- VO per adegan di tabel .md sama kata per kata dengan -vo.txt (11 kalimat). Ya.
- Caption .md = caption .json, kata per kata. Bedanya hanya di format: hashtag di .md ada di baris sendiri, di .json menyambung di string yang sama. Isinya tidak berbeda. Ya.
- Teks layar .md = .json di 8 adegan. Ya.

## 3. Fakta dan kutipan (WebFetch dibuka Satpam, 01/12/2026)
https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders, terbit April 17, 2017:
- "Second, most decisions should probably be made with somewhere around 70% of the information you wish you had." Cocok dengan layar adegan 2 (tanpa "Second,").
- "If you wait for 90%, in most cases, you’re probably being slow." Cocok dengan caption, terjemahannya sekarang setia (P5).
- "Many decisions are reversible, two-way doors." Cocok dengan layar adegan 3.
Kutipan Inggris tidak berubah dari v1. Tafsiran warung berlabel SIMULASI (adegan 4–6), batas berlabel "Saran kami" (layar 7 dan VO). Fakta produk, harga, dan promo autoaja tidak ada.

## 4. Bahasa dan tes baca keras VO
Register: "kamu" konsisten. Tidak ada "gak/tidak", "aja/saja", "Anda", atau "lu". "tau" hanya muncul di penutup baku. "bikin" (layar 5) wajar untuk brief autoaja.
Kalau dibacakan ke teman:
- "Keputusan yang kamu tunda bisa diambil hari ini, pakai patokan tujuh puluh persen." Wajar.
- "Ini dari surat Jeff Bezos, Amazon, dua ribu enam belas." Agak padat seperti label, tapi tetap terdengar seperti orang bicara. Diterima.
- "Kebanyakan keputusan sebaiknya diambil dengan sekitar tujuh puluh persen info yang kamu mau." Wajar, sudah bukan rasa terjemahan.
- "Dia juga bilang, banyak keputusan bisa dibatalkan." Wajar.
- "Contoh simulasi: warung kopi mau tambah roti bakar?" Wajar.
- "Lima dari tujuh info sudah ada, sekitar tujuh puluh persen." Jelas.
- "Kalau sepi, tinggal dicoret dari menu. Jadi bisa diputuskan hari ini." Subjek "roti bakar" dibuang, tapi tetap jelas karena konteksnya satu kalimat sebelumnya. Tidak ketus lagi.
- "Tapi utang besar atau sewa tahunan susah dibatalkan. Saran kami, tunggu info lebih lengkap." "tunggu" diberi bingkai "saran kami", jadi tidak ketus. Diterima.
- Penutup baku sesuai formula owner.
Kalimat yang janggal: 0 yang wajib diubah.

## 5. Durasi
`wc -w` -vo.txt = 96 kata. Kalibrasi kantor: T-41 100 kata = 48,12 dtk (2,08 kata/dtk) dan T-38 104 kata = 49,24 dtk (2,11 kata/dtk). Perkiraan T-52 v2 **±45,4–46,2 dtk**, pas di batas atau sedikit lewat. Adegan 8: VO 10 kata ≈4,8 dtk, ditahan sampai genap ≥5 dtk (sudah tertulis di Visual).
**Catatan 1 (wajib saat produksi):** ukur VO fal. Kalau >45 dtk, pakai pangkas 5 ("Contoh simulasi:" → "Contoh:", label SIMULASI tetap di layar adegan 4), lalu sinkronkan .md dan -vo.txt dan kirim ke Satpam untuk cek singkat. Kalau masih lewat, tempo VO dinaikkan sedikit lewat setelan TTS, bukan dengan memotong kutipan atau label jujur.

## 6. Standar reels dan pagar
- Hook layar 8 kata, langsung ke inti, tanpa logo. Janji ("bisa diambil hari ini, patokan 70%") dibayar di adegan 5–6, batasnya di adegan 7. Ya.
- Ada yang dikerjakan di layar (centang, bar 0→71%, coretan, stempel). Ya. Butir payoff bergerak dipenuhi lewat preseden T-38/T-41, keputusan Sari, dan harus dicatat di task.
- Tabel aset 7 kolom lengkap, cadangan ada, aset dari owner tidak ada. Ya.
- Video tanpa fal, fal hanya untuk suara. Ya.
- Tag Bezos: riset hasil/riset-akun-resmi-bezos-20261201.md memberi skor 3 untuk @jeffbezos (tidak dikonfirmasi situs resmi, centang biru tidak terlihat). Caption menulis "Jeff Bezos" tanpa @, sesuai saran riset No. 4 dan SOP 28/11 ("ragu → jangan tag"). Ya. Kalau nanti owner mengecek profilnya di app dan mau tag, itu keputusan owner, bukan perubahan naskah.
- Tanpa harga, produk, atau janji untung. Ya.

## Catatan (tidak menahan render)
1. Durasi: lihat bagian 5.
2. .md sudah basi di dua tempat (isinya tidak terpengaruh): (a) baris Status masih menulis "belum Satpam putaran 2" dan "perlu dijalankan ulang". Cek bahasa v2 sekarang sudah `[]` dan putaran 2 ini sudah selesai. (b) "Belum terverifikasi" butir Tag Bezos masih menulis "Belum diriset", padahal risetnya sudah ada (skor 3 → tanpa @). Perbarui saat revisi berikutnya. Kalau .md diedit, SHA di atas tidak berlaku lagi untuk .md saja. .json dan -vo.txt tetap jadi acuan.
3. Foto Bezos (adegan 1): hanya boleh kalau lisensinya bebas, kreditnya tampil di layar dan caption, dan owner setuju. Persetujuan itu belum tercatat. Cadangannya tipografi.
4. Pertanyaan spesifik "Keputusan apa yang kamu tunda minggu ini?" hanya ada di layar dan caption, tidak di VO. Diterima karena durasi.
5. Kalau Desainer atau Sutradara mengubah kalimat, versi barunya diperiksa Satpam dulu sebelum render.
