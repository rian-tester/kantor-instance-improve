# Standar reels (benchmark: T-19 video-to-game)

Ditetapkan owner 20/11/2026: reels video-to-game (late30, tayang 19/11) dianggap **sangat berhasil** dan jadi benchmark standar SEMUA reels, late30 maupun autoaja. Berlaku untuk tiap naskah/produksi reels, dibaca Sari sebelum nulis brief ke Penulis dan Sutradara.

Angka keberhasilan: dari owner (±130 views, 4 save di Instagram). Belum terverifikasi di Repliz (cuma statistik akun, per postingan butuh Gold). Sampel baru satu video, jadi ini benchmark pilihan owner, bukan bukti. Kalau owner kirim Insights, catat angka aslinya di sini.

## Apa yang dibikin T-19 (fakta dari hasil/video-T-19-20261118-catatan.md)
- Hook 1 kalimat utuh yang menjanjikan hasil nyata ("video gameplay jadi game yang bisa dimainkan"), tanpa logo/intro.
- 8 adegan, ±44 detik, 1080x1920, 30 fps, nol cut keras, nol frame beku.
- **Gerak nyata dari sumbernya**: GIF/poster game dari repo (hero.gif, poster galeri) jadi payoff di adegan 6 dan penutup. Penonton melihat hasilnya, bukan cuma baca teks.
- **Terminal yang diketik per karakter**, perintah persis dari README.
- Satu dunia visual (sistem Graph late30): tiap adegan satu node, pindah adegan = kamera pan sepanjang kabel, bukan fade.
- Jujur soal biaya (API key berbayar) dan jelasin istilah sekali (terminal, prompt, skill).
- Kredit lisensi tampil. Penutup ajakan follow/repost. Suara VO fal, video tanpa fal, loudness ±-14 LUFS.

Dugaan penyebab (belum diuji, jangan dianggap pasti): janji hasil yang konkret di hook + bukti gerak nyata di payoff + langkah yang bisa ditiru.

## Wajib di tiap reels baru
1. **Hook**: 1 kalimat utuh berisi hasil/angka konkret, ≤1 detik, tanpa intro/logo.
2. **Payoff bergerak nyata**: minimal satu adegan menampilkan gerak/hasil asli (GIF/video/rekaman layar) yang membuktikan janji hook. Ilustrasi yang digambar sendiri boleh melengkapi, TIDAK boleh jadi satu-satunya bukti.
3. **Interaktif**: ada sesuatu yang "dikerjakan" di layar (ketikan terminal, klik tombol, angka berjalan, hasil muncul satu-satu), bukan slide yang berganti.
4. Satu dunia, kamera yang jalan; transisi bermakna; baru ada hal baru tiap 1–2,5 detik; tanpa frame beku >1 dtk.
5. Langkah/angka bersumber asli (README/sumber resmi). Biaya/syarat ditulis jujur. Istilah dijelaskan sekali.
6. Kredit/lisensi aset pihak lain tampil sesuai lisensinya.
7. Penutup ajakan "Follow atau repost postingan ini biar yang lain tau juga!"
   - Pengecualian (owner 30/11, T-51): reels yang punya PDF pendamping boleh pakai penutup CTA komen, mis. "Mau PDF cara jalaninnya? Komen mau atau bagi, nanti masuk DM. Follow biar gak ketinggalan!". Janji DM hanya boleh tayang kalau jalur kirimnya sudah jalan (lihat T-48, T-50), kalau belum, kabari owner dulu.
8. Video tanpa fal. Suara fal boleh (cek harga dan batas harian).
9. Cek akhir: cek-hasil (durasi, beku, loudness), Pemeriksa video terpisah, dan lembar kontak 360 px.

## Kebutuhan aset: WAJIB dilampirkan di tiap naskah reels
Tiap naskah reels harus punya bagian **"Kebutuhan aset"** (di `.md` naskah, dan diringkas di task) sebelum Satpam. Isinya tabel per adegan:

| Adegan | Aset yang dibutuhkan (video/GIF/rekaman) | Sumber | Lisensi/izin | Siapa | Status | Cadangan kalau gak ada |
|---|---|---|---|---|---|---|

- **Siapa** = `owner sediakan`, `Sari cari` (repo/README, situs resmi, domain publik), atau `dibuat sendiri` (Remotion).
- Jangan jadikan owner penghalang: kalau aset gak ada, pakai cadangan dan catat, produksi jalan terus.
- Cari sendiri dulu (repo MIT, demo resmi, rekaman layar sumber resmi). Aset pihak lain: lisensi dicek, kredit disiapkan, owner menyetujui pemakaian pihak ketiga (seperti T-19).
- Ringkasan "aset yang masih dibutuhkan dari owner" masuk ke "Keputusan kamu" task, dengan contoh yang jelas (mis. "rekaman layar Blender 10 detik saat prompt diketik, MP4").

### Ide aset per jenis reels
- **late30 tips repo**: GIF/video demo dari README/galeri repo (cek lisensi), rekaman layar owner menjalankan langkahnya, hasil akhir (game/scene/model) bergerak.
- **late30 mekanik game**: cuplikan gameplay sendiri atau rekaman layar owner; kalau tidak ada, visual digambar sendiri DENGAN gerak mekaniknya (bukan ikon statis).
- **autoaja tips UMKM**: rekaman layar situs/formulir resmi (pajak.go.id, OSS, dsb.) sebagai bukti sumber, simulasi hitungan/nota/kalkulator/chat yang "dikerjakan" di layar, rekaman owner (tangan menulis, kasir, warung) kalau ada.
- Maskot autoaja (`masuk/autoaja-aset/`) boleh jadi pemandu, bukan penggantinya bukti.

## Cara Sari menerapkan (tiap bikin reels)
1. Baca berkas ini sebelum brief ke Penulis. Masukkan poin 1–3 dan tabel "Kebutuhan aset" ke prompt Penulis dan Sutradara.
2. Naskah tanpa tabel aset = belum boleh ke Satpam.
3. Tulis di task: aset apa yang ada, apa yang diminta ke owner, apa cadangannya.
4. Setelah tayang: catat angka asli (reach, views, save) di berkas ini supaya benchmark-nya makin nyata, jangan ngarang.
