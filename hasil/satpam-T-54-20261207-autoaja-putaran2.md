# Satpam T-54-20261207 autoaja, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Naskah dibaca utuh (4 gambar + caption), bukan cuma bagian yang diperbaiki.
Naskah: hasil/naskah-T-54-20261207-autoaja-final.json
SHA256: 8bc76b37cf4df7872b81613b6e62b14f0e90d01b962b89bdff57ac76b0a42463
Lembar sumber: hasil/sumber-T-54-20261207-autoaja.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261207-autoaja-final.json` keluar `[]` (JSON valid, 0 temuan).

## Putusan: LOLOS
Ketiga perbaikan wajib putaran 1 sudah beres. Isi baru G1 itu pendapat lunak, bukan klaim. Sudut G4 sudah beda dari 4/12. Sumber S1 dibuka ulang dan mendukung. Tidak ada masalah baru yang menahan.

## Perbaikan wajib putaran 1

| No | Status | Kalimat baru |
|---|---|---|
| W1 (alat, 5 kalimat ≤3 kata) | Beres | G1 "Gak harus viral." dibuang. Judul G3 sekarang "Mau pajang chat pujian pembeli? Udah minta izin?" (8 kata, dua-duanya pertanyaan). Pilihan G4 jadi satu kalimat tanya: "Lewat DM (pesan langsung) Instagram, WhatsApp, atau kolom komentar?" Ini sesuai ralat cek 8. Hasil alat: 0 temuan. |
| W2 (G1 sama dengan 4/12 malam) | Beres | "Viral itu susah ditebak kapan datangnya, jadi anggap aja bonus. Yang bisa kamu rencanakan itu konten rutin, misalnya foto barang yang baru masuk." Penutup "Konten rutin apa yang cocok buat tokomu?" Sudut "angka besar ≠ jualan" dari 4/12 sudah gak ada. |
| W3 (G4 sama dengan 4/12 siang) | Beres | Judul "Pembeli paling sering pesan lewat mana?". Isi "Coba ingat pesanan yang masuk minggu ini." Penutup "Jawab di komentar, ya. Kalau jawabannya WhatsApp, link chat-nya udah ada di bio?" Sekarang yang ditanya jalur pesan, bukan isi pertanyaan pembeli, dan nyambung ke G2. |

Saran putaran 1 yang diambil: S1 (G3 "tutup nama dan nomornya di gambar") dan S2 (penutup G4 gak lagi mirip 9/12 malam "Tulis jamnya di komentar, sekalian sebut jenis usahamu").

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | Keluaran `[]`. |
| 2 | Struktur | Ya | G2 label "Sumber: WhatsApp Help, Click to chat" jadi elemen terakhir dan sama persis dengan field `sumber`. G1, G3, G4 `sumber` "". Caption 4 baris urut. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "“Konten harus viral biar jualan jalan”" (6, kutipan mitos). G2 "Pembeli tertarik, tapi gak tau cara pesan" (7). G3 "Mau pajang chat pujian pembeli? Udah minta izin?" (8, pas batas). G4 "Pembeli paling sering pesan lewat mana?" (6). |
| 3a | Janji judul dibayar isi | Ya | G1: mitos dibantah lewat "anggap aja bonus" plus hal yang bisa diatur sendiri (konten rutin). G3: judul nanya izin, isi kasih caranya ("Tanya pembelinya dulu"; kalau belum mau, "tutup nama dan nomornya di gambar"). G4: pertanyaan polling dijawab pembaca, dan penutupnya kasih langkah lanjut. |
| 3b | Penutup spesifik | Ya | G1 "Konten rutin apa yang cocok buat tokomu?" G2 "Postingan terakhirmu udah nyebut cara pesan?" G3 "Minggu ini, coba minta izin ke satu pembeli langgananmu." G4 lihat W3. |
| 3c | Isi + penutup sekitar 20–30 kata | Ya | G1 29, G2 32, G3 27, G4 29. |
| 4 | Sumber dibuka ulang (WebFetch 1/12/2026) | Ya | Lihat di bawah. |
| 5 | Gambar tanpa sumber bebas angka/klaim algoritma/jam | Ya | G1 lihat bagian "Isi baru G1". G3 saran izin. G4 cuma nyebut "link chat" tanpa klaim cara kerjanya. |
| 6 | Tanpa harga/promo/klaim produk; register | Ya | "gak", "udah", "tau", "aja", "nyimpen", "-mu". Tidak ada saja/tidak/sudah/Anda/lu. |
| 7 | Tes baca keras | Ya | Kalimat yang berubah dibaca keras: "Viral itu susah ditebak kapan datangnya, jadi anggap aja bonus." wajar, kayak orang ngomong. "Yang bisa kamu rencanakan itu konten rutin, misalnya foto barang yang baru masuk." wajar. "Coba ingat pesanan yang masuk minggu ini." wajar. "Kalau jawabannya WhatsApp, link chat-nya udah ada di bio?" wajar. |
| 8 | Pilihan gambar pertanyaan = satu kalimat tanya utuh | Ya | "Lewat DM (pesan langsung) Instagram, WhatsApp, atau kolom komentar?" satu elemen, satu kalimat tanya. "DM" juga dijelasin. |
| 9 | Tidak mengulang tanggal lain | Ya, dengan catatan | Lihat "Isi baru G1" dan catatan. |

## Isi baru G1: pendapat atau klaim?
"Viral itu susah ditebak kapan datangnya, jadi anggap aja bonus." Ini pendapat lunak. Gak ada angka, gak klaim cara kerja algoritma, gak janji sebab-akibat ("susah ditebak", bukan "gak mungkin direncanakan"). Penutupnya juga gak klaim konten rutin bikin jualan naik, cuma nanya konten rutin apa yang cocok. Boleh tanpa sumber.

Dekat dengan 5/12 G1 dan 8/12 G3? Temanya satu keluarga (rutin/konsisten), tapi yang dibahas beda:
- 5/12 G1 (checklist): CARA nyiapin konten seminggu dalam sekali duduk ("Tulis satu ide buat tiap hari", "Kumpulkan foto...").
- 7/12 G1 (mitos): APA yang bisa direncanakan sebagai ganti ngejar viral (konten rutin, mis. "foto barang yang baru masuk").
- 8/12 G3 (analogi): KAPAN posting, jadwal tetap kayak jam buka toko ("pilih hari dan jam yang sanggup kamu jaga").
Penutup ketiganya juga beda ("ide pertamamu apa?", "Konten rutin apa...?", "mau di hari apa?"). Cukup beda, gak ditahan. Tapi kalau tiga-tiganya tayang dalam 4 hari, kesannya "rutin" terus diulang. Lihat catatan buat Sari.

## G4: "kolom komentar" lalu "Jawab di komentar", bikin bingung?
Gak. Pilihan itu ngomongin jalur pesan PEMBELI ("Pembeli paling sering pesan lewat mana?"), sedangkan "Jawab di komentar, ya." ngajak PEMBACA (penjual) jawab di postingan ini. Subjeknya beda dan dua elemennya terpisah. Waktu dibaca keras, gak ada yang kedengaran kayak "jawab lewat kolom komentar = pilih opsi komentar". Kalau Sari mau benar-benar bersih, alternatifnya "Tulis jawabanmu di komentar, ya." (gak wajib).

## Sumber (dibuka ulang 1/12/2026)
- S1 https://faq.whatsapp.com/5913398998672934. Judul halaman: "How to use click to chat | WhatsApp Help Center". Ketemu: "WhatsApp's click to chat feature allows you to begin a chat with someone without having their phone number saved..." / "Use https://wa.me/<number> where the <number> is a full phone number in international format." Mendukung G2 "Dengan link wa.me (link chat WhatsApp), pembeli bisa mulai chat tanpa nyimpen nomormu dulu." dan caption 2.

## Perbaikan WAJIB
Tidak ada.

## Saran (gak wajib)
S1. G4 "Jawab di komentar, ya." bisa jadi "Tulis jawabanmu di komentar, ya." biar makin jelas yang diajak itu pembaca.

## Catatan buat Sari (bukan penghalang)
- Kelompok "rutin/konsisten" ada di 5/12 G1, 7/12 G1, dan 8/12 G3. Isinya beda (cara, apa, kapan), tapi kalau jadwal bisa diatur, jangan tayang berurutan.
- 7/12 G2 "Postingan terakhirmu udah nyebut cara pesan?" muncul sehari setelah 6/12 G3 "Ajakan di postinganmu udah pakai kata kerja ...?". Sudutnya beda, tapi bentuk penutupnya mirip.
