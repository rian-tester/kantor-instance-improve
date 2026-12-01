# Satpam T-54-20261211 autoaja, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261211-autoaja-final.json
SHA256: f27b16e36018f4d78dd255c3d1166d897494d2587fc1ebcb62b8a99842a6c1ff
Lembar sumber: hasil/sumber-T-54-20261211-autoaja.md
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261211-autoaja-final.json` keluar `[]` (0 temuan).

## Putusan: BELUM LOLOS
Tiga perbaikan wajib: angka "tiga" di G2 (W1), langkah aplikasi dari berita 2022 di G2 (W2), dan G1 yang isinya sama dengan 3/12 siang (W3). G3 dan G4 aman.

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]`. |
| 2 | Struktur | Ya | teks[0] "autoaja.agency" di 4 gambar. G2 teks[4] dan `sumber` sama: "Sumber: Engadget, 7 Juni 2022". G1, G3, G4 `sumber` kosong. Caption 4 baris urut, maks 3 kalimat, 4 tagar, diakhiri pertanyaan. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Bio Instagram itu papan nama tokomu" 6 (pernyataan analogi, wajar untuk jenis ANALOGI). G2 "Postingan pentingmu udah tenggelam di profil?" 6. G3 "Produk paling sering ditanya, jarang diposting?" 6. G4 "Nomor WA di profil udah gak aktif?" 7 (penajaman diterima Sari). |
| 3b | Janji judul dibayar penutup | Ya | G2 penutup kasih langkah. G3 minta nama produk. G4 "Malam ini, coba ketuk sendiri link dan nomor di profilmu." langkah nyata. |
| 4 | Sumber dibuka ulang dengan WebFetch | Sebagian | Fitur pin didukung untuk 2022; angka "tiga" dan langkah UI belum bisa dipastikan masih berlaku (W1, W2). |
| 5 | Gambar tanpa sumber bebas angka/klaim algoritma | Ya | G1 kiasan. G3 pertanyaan. G4 "Pembeli yang udah niat pesan jadi mentok" itu akibat yang jelas dari nomor mati, bukan statistik atau klaim algoritma. |
| 6 | Harga/promo/klaim produk; register | Ya | Gak ada saja/tidak/sudah/Anda/lu. Ejaan "tahu" konsisten di seluruh naskah (G1 "kasih tahu", caption "orang tahu", "siapa tahu"). |
| 7 | Tes baca keras | Ya | Semua kedengaran kayak orang ngomong. |
| 8 | Pilihan gambar pertanyaan | Tidak berlaku | G3 tanpa pilihan. |
| 9 | Tidak mengulang 2/12 dan 3–8/12 | Tidak (G1) | Lihat W3. G4 beda dari 7/12 siang (cara pesan di postingan): di sini soal nomor/link yang mati. G3 lihat C1. |
| 10 | Panjang isi + penutup | Ya | G1 30, G2 29, G3 22, G4 29. |

## Sumber S1 (https://www.engadget.com/instagram-grid-pinning-now-available-180201676.html, dibuka ulang 1/12/2026)
Kutipan yang ketemu:
- Tanggal dan penulis: "June 7, 2022", Igor Bonifacic.
- "Instagram's grid pinning feature is now rolling out to all users"
- "It's possible to showcase up to three pieces of content in this way."
- "To start pinning, tap on the three dots icon above an individual post and then select "pin to your profile.""

Usaha cek versi sekarang (1/12/2026): about.instagram.com/blog/announcements/pin-posts-to-profile → 404. Wikipedia "Instagram" (dibaca sampai karakter 200.000) gak nyebut fitur pin. Pencarian DuckDuckGo diblokir captcha, Bing gak kasih hasil Instagram. Help Instagram butuh JavaScript (sudah dicatat Penulis).

Penilaian (keraguan Penulis no. 1): angka "sampai tiga" cuma kebukti untuk Juni 2022, dari berita, bukan halaman resmi. Gak bisa dipastikan masih berlaku Desember 2026. Sesuai pagar: belum kebukti, jadi kalimat wajib dilemahkan (W1). Keberadaan fitur pin sendiri tetap didukung sumber, dengan label bertanggal yang jujur.

## Perbaikan WAJIB
W1. (cek 4, angka tanpa sumber berlaku) G2 "Di Instagram, kamu bisa menyematkan (pin) sampai tiga postingan di bagian atas profil." dan caption 2 "Kamu bisa menyematkan (pin) sampai tiga postingan di bagian atas profil". Buang angkanya. Bentuk aman: "Di Instagram, kamu bisa menyematkan (pin) postingan pilihan di bagian atas profil." Jangan ganti ke "beberapa" atau angka lain. Bentuk "waktu fitur ini dirilis tahun 2022, batasnya tiga" juga jujur, tapi kepanjangan buat satu gambar dan bikin pembaca nanya "sekarang berapa?", jadi gak disarankan. Label "Sumber: Engadget, 7 Juni 2022" tetap.
W2. (cek 4, langkah aplikasi dari sumber 2022) G2 penutup "Caranya: buka postingan, lalu ketuk titik tiga di atasnya." dan caption 2 "Caranya, buka postingan lalu ketuk titik tiga di atasnya." Langkah tampilan aplikasi dari berita 4 tahun lalu bisa udah berubah. Pilih satu:
   - Sari/owner cek langsung di aplikasi Instagram sekarang, lalu catat di lembar sumber: tanggal cek, siapa, dan langkah yang benar-benar dilihat (nama tombolnya di aplikasi bahasa Indonesia). Kalau cocok, kalimatnya boleh tetap; atau
   - ganti penutup dengan langkah yang gak bergantung tampilan aplikasi, mis. ajakan milih postingan mana yang mau disematkan (caption 2 udah punya pertanyaan itu).
W3. (cek 9, ngulang 3/12) G1 isinya sama dengan 3/12 siang. 3/12 siang: "Orang buka profilmu, langsung tahu kamu jual apa?" + "Jualan apa" di bio. 11/12 pagi: bio "kasih tahu orang yang mampir: ini toko apa dan jual apa" + penutup "Udah jelas tokomu jual apa?". Kiasan papan nama baru, tapi pesan dan pertanyaan penutupnya sama. Kata "orang yang mampir" + toko juga udah dipakai di 3/12 sore (feed = etalase). Arah: pertahankan analogi papan nama (jenis ANALOGI tetap), tapi kasih bayaran yang beda dari "jelas jual apa". Contoh arah tanpa fakta baru: papan nama dibaca sekilas sambil lewat, jadi bio yang kepanjangan atau berbelit gak kebaca; penutupnya ngajak cek apakah bio kebaca dalam sekali lirik. Caption 1 ikut diganti.

## Catatan (gak wajib)
C1. G3 dan caption 3 "siapa tahu bisa jadi bahan postingan berikutnya" mirip 4/12 siang (pertanyaan pembeli jadi bahan konten). Sudut G3 (produk yang ditanya tapi jarang diposting) masih beda, jadi diterima. Kalau mau lebih jauh, caption 3 gak usah ngulang "bahan postingan".
C2. G4 "Sama juga kalau ... cara pesannya gak ditulis" nyerempet 7/12 siang. Cuma satu anak kalimat, gak masalah.
