# Panduan setel Repliz: komen "mau"/"bagi" → DM tautan PDF (1/12/2026)

Sumber: docs.repliz.com (tutorial/automation/dm-comment, before-start, plans, webhook; api/guides/automation-config; api/automation/create-automation). Dibaca 1/12/2026. Bagian "Story/Chat/Limit/Pause" di panduan konfigurasi API hanya dari ringkasan, jadi detailnya cek lagi kalau perlu.

## Intinya
- Repliz tidak kirim file. Yang dikirim = **tautan** ke PDF di URL kita (jalur publik dashboard kantor, T-50).
- Paling andal: tipe **Opening** (pesan dengan tombol). Link dikirim di pesan terakhir sebagai **tombol URL** (maks 3 tombol).
- Semua paket bisa pakai DM otomatis di dashboard. API Automation baru butuh Gold, tapi kita tidak perlu API: **owner setel lewat dashboard**.
- Hanya Facebook dan Instagram. Akun kita (@late30_studio, @autoaja.agency) Instagram, cocok.

## Langkah di dashboard (per post, direkomendasikan)
1. Buka repliz.com → **Live Content** → pilih akun → cari reels yang sudah tayang (tab Feed) → klik **Automation** di bawah post. (Per post = hanya post itu. Kalau post punya automation sendiri, automation level akun diabaikan.)
2. Di grup **On comments**, nyalakan **DM the commenter**.
3. **Send** → pilih **Keyword**.
4. Tambah dua baris kata kunci: `mau` dan `bagi`. Huruf besar/kecil tidak dibedakan. Pencocokan default = komentar yang *mengandung* kata itu (jangan nyalakan "must match the whole text" supaya "mau dong" tetap kena).
5. Tiap baris pilih **Opening**, isi tiga tahap:
   - **First message** (teks + satu tombol), mis. teks: "Halo {name}! Ini PDF cara jalanin game-creator. Tekan tombol di bawah ya." tombol: "Ambil PDF".
   - **Second message**: lewati dulu (opsional).
   - **Message with the links**: teks pendek + tombol URL ke PDF (tautan dari T-50).
6. **Which comments**: Every comment (karena kata kunci sudah menyaring), **Delay**: Right away atau 10 detik. **Answer the same person**: biarkan default atau batasi 1 per orang.
7. Opsional: nyalakan **Count link clicks** (link jadi rplz.link, klik tampil di Report → Link Clicks), supaya kita tahu berapa orang ambil PDF.
8. **Save**. Kalau muncul "Some actions aren't finished", periksa dulu, baru Confirm.
9. Dianjurkan juga **Reply to comments** (balasan publik), mis. "Cek DM-mu ya!" supaya penonton tahu.

## Balas komen + DM sama-sama otomatis (permintaan owner 1/12)
Dua automation di jendela Set Automation yang sama, keduanya jalan di server Repliz (tanpa draf dan tanpa tombol kirim dari kantor):
1. **On comments → Reply to comments** (balasan publik di bawah komentar), mis. "Sip {name}, PDF-nya sudah masuk DM ya!". Syarat tayang: kata kunci yang sama (`mau`, `bagi`) supaya komentar biasa tidak ikut dibalas. Tipe Text/Keyword/AI dan field persisnya belum kubaca satu per satu dari halaman reply-comment, jadi ikuti tampilan dashboard dan cek hasilnya di tes.
2. **On comments → DM the commenter** (langkah di atas).
Balas DM masuk (orang yang membalas DM): **Answer DMs** (Reply DM) disetel sama, mis. satu pesan default yang mengulang tautan PDF. Hati-hati: teks otomatis jangan menjawab harga, promo, refund, atau komplain; itu tetap ranah owner (aturan balas-dm-komen).
Alur lama kantor (`repliz.mjs masuk` + draf aman) tidak dipakai untuk kasus PDF ini; automation Repliz yang jalan.

## Catatan penting
- Meta membatasi 1 pesan bisnis ke commenter sampai orang itu membalas. Tombol di Opening dihitung sebagai balasan, makanya Opening paling andal. Teks biasa dengan URL: dokumen tidak menjamin.
- Automation hanya untuk komentar BARU setelah disimpan. Setel segera setelah reels tayang.
- Frasa dengan spasi di kata kunci belum jelas didukung. Pakai satu kata (`mau`, `bagi`).
- Tes dulu: komen "mau" dari akun lain (komentar akun sendiri diabaikan), cek DM masuk dan tombol buka PDF di HP.
- Tautan PDF harus hidup selama komentar masih masuk (T-50: masa berlaku 30 hari direkomendasikan) dan VPS harus nyala.
- Setiap DM tercatat di Report. Jangan simpan atau minta data pribadi di DM tanpa izin (pagar: data pelanggan). Jangan nyalakan "Ask email/phone" tanpa keputusan owner.
- Jendela waktu 24 jam Meta berlaku untuk pengingat; angka "7 hari" tidak disebut sebagai jendela DM di dokumen.

## Via API (tidak dipakai sekarang)
POST /public/automation (Gold+) dengan contentId, accountId, config (modul message: type keyword, values[{keyword, type: opening, opening}]). Satu post satu automation (409 kalau sudah ada). Kantor belum punya alatnya, dan membuat automation = pagar. Dashboard cukup.
