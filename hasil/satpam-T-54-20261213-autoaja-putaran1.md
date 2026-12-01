# Satpam T-54-20261213 autoaja, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Naskah tidak diubah Satpam.
Naskah: hasil/naskah-T-54-20261213-autoaja-final.json
SHA256: e6a8fc4de0c8acb3038cb1b3adf29c5435b9e0ba363498bdd1adc1c5e6611cc4
Lembar sumber: hasil/sumber-T-54-20261213-autoaja.md
Dibaca: hasil/brief-T-54-penulis.md, hasil/brief-T-54-satpam.md, kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md,
.claude/skills/anti-slop-indo/SKILL.md, brand/brief.md, brand/selera-autoaja.md, brand/sistem-desain-autoaja.md (suara),
hasil/naskah-T-52-20261202-autoaja-final.json, naskah T-54 autoaja 3–8/12 dan 14–16/12.

## Putusan: BELUM LOLOS

Alasan utama: cek-bahasa keluar exit 1 (1 temuan), dan gambar 3 mengulang inti gambar 3 tanggal 7/12.
Lebih dari setengah kalimat kena: tidak. Cukup revisi, gak perlu tulis ulang.

## cek-bahasa

`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261213-autoaja-final.json` → exit 1, 1 temuan:
- aturan 1, "9 kalimat ≤3 kata": "Pasang sorotan / Cara pesan / Daftar produk / Info pengiriman / Tanya jawab" (lalu 4 pilihan gambar 2: "Aku sendiri", "Anak atau saudara", "Karyawan", "Belum ada").

Catatan sistem (buat Sari): 8 dari 9 temuan ini elemen daftar/pilihan yang memang diminta bersih oleh brief Penulis
no. 8. Alat menghitungnya sebagai kalimat buntung. Naskah 7/12 yang sudah ada kena hal yang sama
("Stok / Ongkir / Ukuran"). Ini bentrok aturan, bukan cuma salah Penulis. Selama alat belum diubah, temuan tetap = belum lolos.

## Tabel cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Tidak | Lihat atas. |
| 2 | Struktur (wordmark, judul, isi, penutup, label terakhir; `sumber` = label; caption 4 baris) | Ya | G1 teks[0] "autoaja.agency", label terakhir "Sumber: Wikipedia, Instagram (Stories)" = field `sumber`. G2–G4 `sumber` kosong, tanpa label. Caption 4 baris, urut, tiap baris ≤3 kalimat + 5 hashtag. |
| 3 | Judul ≤8 kata, bukan instruksi polos | Ya | G1 "Pembeli nanya hal sama terus? Pasang sorotan" (7), G2 "Siapa yang pegang sosmed tokomu?" (5), G3 "Tetangga bilang enak, kamu ikut beli?" (6), G4 "Udah posting, ternyata stoknya habis?" (5). Semua dibuka masalah/pertanyaan. |
| 3b | Penutup spesifik | Ya, satu catatan | G1 "Sorotan mana yang belum ada di profilmu?", G4 "Produk mana yang paling sering kehabisan di tokomu?" spesifik. G2 "Kalau dipegang berdua, ceritain cara bagi tugasnya." cuma ngajak yang pegang berdua; yang pilih "Aku sendiri" gak diajak (opsional). |
| 4 | Sumber dibuka ulang, cocok | Ya (G1) | Lihat bagian Sumber. |
| 5 | Gambar tanpa sumber bebas angka/statistik/sebab-akibat pasti/algoritma/jam posting | Ya | G2 pertanyaan, G3 analogi ("kerjanya mirip"), G4 saran. Tidak ada angka atau klaim jangkauan. |
| 6 | Tanpa harga/promo/klaim produk/terbaik; register kamu/gak/udah | Ya, satu catatan | Tidak ada "Anda/saja/tidak/sudah/lu". Caption 3 "Tetangga bilang enak, kita ikut penasaran." pakai "kita", slide G3 pakai "kamu ikut beli?" (campuran kecil, opsional). |
| 7 | Tes baca keras | Tidak | G1 "Coba isi dengan empat ini:" (lihat wajib 2). |
| 8 | Pilihan G2 elemen bersih | Ya | "Aku sendiri" / "Anak atau saudara" / "Karyawan" / "Belum ada" tanpa koma. |
| 9 | Tidak mengulang 2/12 atau tanggal lain | Tidak (G3) | G3 penutup "Minta izin pembeli dulu sebelum screenshot chatnya diunggah." = inti gambar 3 tanggal 7/12 ("Mau pajang chat pujian pembeli? Izin dulu"). G1 sorotan "Cara pesan" bersinggungan dengan 3/12 G2 (cara pesan di bio) dan 7/12 G2 (cara pesan di postingan), tapi wadahnya beda (sorotan), jadi diterima. |

## Sumber (dibuka Satpam dengan WebFetch, 1/12/2026)

S1 https://en.wikipedia.org/wiki/Instagram, bagian Features and tools > Instagram Stories (2017). Kutipan utuh yang ketemu:
- "On December 5, 2017, Instagram introduced "Story Highlights", also known as "Permanent Stories", which are similar to Instagram Stories, but don't expire."
- "They appear as circles below the profile picture and biography and are accessible from the desktop website as well."
- Konteks tambahan (Desember 2024): "Story Highlights—curated collections of Stories saved by users—rather than standard Stories that disappear after 24 hours."

Penilaian keraguan Penulis no. 2: kutipan "don't expire" sekarang utuh dan mendukung "story yang gak hilang". "lingkaran di bawah bio"
didukung "circles below the profile picture and biography". Didukung. Penulis cukup mengganti ringkasan alat di lembar sumber
dengan kutipan utuh di atas (wajib 4). Empat isi sorotan itu saran, bukan klaim sumber, dan sudah dicatat begitu. "Sorotan" =
nama menu Instagram versi Indonesia untuk Highlights, ini pengamatan antarmuka, bukan klaim fakta yang butuh sumber.

help.instagram.com/813938898787367: Penulis catat gagal (cuma "Help Center"). Tidak dipakai, benar.

## Keraguan yang diputus

- (7) Panjang gambar checklist G1: isi 19 + daftar 8 + penutup 7 = 34 kata, di atas patokan 20–30. Gak wajib dipangkas sendiri,
  tapi perbaikan wajib 2 jangan menambah kata. Kalau mau hemat: kalimat definisi bisa dipendekkan, misalnya buang "sebagai lingkaran"
  (tapi itu bagian yang bersumber, jadi pilih buang yang lain kalau mau menjaganya).
- (6) Tidak ada nama atau jam contoh di tanggal ini.

## Perbaikan WAJIB

1. cek-bahasa harus 0 temuan. Dua jalan, Sari yang pilih:
   a) Penulis memanjangkan elemen daftar/pilihan jadi frasa utuh ≥4 kata tanpa menambah fakta (arah: "Cara pesan lewat chat",
      "Aku pegang sendiri", "Belum ada yang pegang") dan memperpanjang "Pasang sorotan" di judul (arah: "Coba pasang sorotan"),
      sampai sisa kalimat ≤3 kata di bawah 3; atau
   b) Sari minta Builder mengubah alat supaya elemen pilihan/daftar dibaca terpisah (mis. field `pilihan` seperti saran
      satpam-T-52 putaran 4), lalu cek-bahasa dijalankan ulang. Tanpa salah satu ini, tetap belum lolos.
2. G1 isi: "Coba isi dengan empat ini:" kalimatnya kepotong (empat apa?). Arah: "Coba isi dengan empat sorotan ini:".
3. G3 penutup: "Minta izin pembeli dulu sebelum screenshot chatnya diunggah." mengulang gambar 7/12. Ganti penutup yang nyambung
   ke analogi tetangga (mis. pertanyaan soal cerita pembeli yang paling meyakinkan). Pengingat izin boleh tetap di caption 3
   (udah ada di sana), jadi kejujurannya gak hilang.
4. Lembar sumber S1: ganti "(diringkas alat, kutipan panjang dibatasi)" dengan kutipan utuh "...which are similar to Instagram
   Stories, but don't expire." dan tanggal 5/12/2017.

## Opsional
- Judul G1 "hal sama" → "hal yang sama" (lebih kayak ngomong, masih 8 kata).
- Caption 3 "kita ikut penasaran" → bentuk "kamu" biar seragam dengan slide.
- G2 penutup bisa ngajak semua pemilih, bukan cuma yang berdua.
- Untuk Sari: tema 9/12 sore "Simpan jawaban yang sering ditanya pembeli" dan 11/12 malam "Cara pesan gak ada di profil" belum
  ditulis. Jangan pakai sudut sorotan di sana, biar gak ngulang G1 ini.

Setelah revisi: jalankan cek-bahasa ulang, catat SHA256 baru, kirim balik ke Satpam.
