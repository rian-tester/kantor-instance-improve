# Cek ulang 2 Satpam T-08 (late30_studio, tayang 11/11): BELUM LOLOS (1 perbaikan kecil, tertarget)

Tanggal cek: 2026-11-10. Naskah tidak diubah. Hanya bagian yang berubah dari versi final yang sudah LOLOS (hasil/satpam-T-08-20261111-ulang.md).
Naskah: hasil/naskah-T-08-20261111-final-v2.json, SHA256 e56588195e0741da5e7f584f93c9dc1b57131dc419fff3def51f2147e71fc954
Pendamping: hasil/naskah-T-08-20261111-final-v2.md
Cek bahasa: python3 alat/cek-bahasa.py --json --naskah ...-final-v2.json, keluaran [] (nol temuan).
Sumber tidak dibuka ulang: klaim dan kutipan sumber tidak berubah dari versi yang sudah dicek (tidak ada klaim baru).

## Bagian yang berubah

1. Slide 2 judul dan caption, "biru" jadi "kuning": GAGAL.
   - Kalimat: slide 2 "Cincin kuning melebar tiap ada suara" (label sumber "Game Developer, 2 Agu 2012" ada di slide yang sama).
   - Kalimat: caption "Cincin kuning di Mark of the Ninja sempat gak nyambung sama suara aslinya."
   - Sumber yang dibaca Penulis dan sudah dicocokkan Satpam: "a spreading blue ring". Jadi sumber yang dilabelkan menyebut biru, naskah menulis kuning.
   - Caption menempelkan warna itu ke game aslinya ("di Mark of the Ninja"), dan slide 2 menaruhnya tepat di atas label sumber. Pembaca akan menganggap warna kuning itu fakta dari artikel/game. Tidak ada sumber yang mendukung kuning, dan satu-satunya sumber yang menyebut warna bilang biru. Itu klaim publik tanpa sumber yang bahkan bertentangan dengan sumber. Catatan Penulis di .md ("kuning sesuai arahan karena visual kuning") menjelaskan alasan desain, tapi tidak mengubah apa yang terbaca di slide dan caption. Tidak ada tanda kutip di naskah, tapi label sumber yang menempel sudah cukup menyesatkan.
   - Perbaikan tertarget (pilih satu, Penulis yang menulis, Satpam tidak menulis ulang):
     a. Buang warna dari kata-kata: slide 2 judul "Cincin melebar tiap ada suara"; caption "Cincin di Mark of the Ninja sempat gak nyambung sama suara aslinya." Warna kuning tetap boleh ada di visual sebagai pilihan desain.
     b. Atau kembali ke "biru" (sesuai sumber), dengan visual cincin ikut biru.
   - Kalau opsi a dipilih: "cincin" tetap konsisten (lihat di bawah).

2. Slide 5 isi "Menurut artikelnya, yang dikejar justru kejelasan.": LOLOS.
   - Didukung "clarity was the point" (Game Developer, slide 5 berlabel sumber itu). Atribusi "menurut artikelnya" jujur, tidak menambah klaim. Terdengar natural dibaca keras. Lebih baik dari versi sebelumnya yang memuat kutipan English.
   - Catatan kecil non-blok: judul slide 5 "Yang dikejar tim: kejelasan" mengatribusikan ke "tim", isi mengatribusikan ke "artikelnya". Masih sejalan.

3. Slide 6 sub "jadi pemain bisa langsung bergerak duluan.": LOLOS (non-blok).
   - Dasarnya "proactive play right away" (Game Developer); "bergerak duluan" itu padanan natural dan tidak lebih kuat dari sumber. Bahasa lebih manusiawi dari "main lebih proaktif".
   - Catatan lama masih berlaku: slide 6 tidak punya label sumber (non-blok, disarankan tambah "Game Developer, 2 Agu 2012").

## Konsistensi "cincin"
Semua slide dan caption memakai "cincin" (slide 1 janji, 2, 3, 4, 6, caption). Tidak ada "lingkaran". Konsisten. Penulis juga sudah mencatat jujur beda warna di .md, tapi catatan itu tidak sampai ke pembaca.

## Verdict
BELUM LOLOS, hanya karena butir 1 (warna "kuning" di slide 2 dan caption). Balikkan ke Penulis dengan perbaikan a atau b di atas. Setelah itu cukup cek ulang dua kalimat tadi, dan jalankan lagi cek-bahasa. Butir 2 dan 3 tidak perlu diubah.
