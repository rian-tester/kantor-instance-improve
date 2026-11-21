# Cek ulang 3 Satpam T-12-20261113 (late30_studio, Alien: Isolation)

Verdict: LOLOS (hanya bagian yang berubah: S4 dan S5).

Naskah: hasil/naskah-T-12-20261113-final-v2.json
SHA256 diperiksa: 5f7591a256eddde4c47fde62d9a6c6b53a95e2827741a9d09fae24758737f4bd (saya hitung ulang, cocok)
cek-bahasa.py --json --naskah ...: [] (saya jalankan ulang, kosong)

## Diff terhadap versi lolos (final.json)
Dibandingkan langsung isi kedua JSON: judul, brand, caption, sumber, S1-S3, S6 identik. Yang beda hanya teks isi S4 dan S5 (judul S4/S5 sama).

## S4
Baru: "Alien memakai inderanya sendiri. Makin lama kamu kelihatan di area pandangnya, makin gampang dia menyadarimu. Suara keras juga jadi musuhmu."
- Kutipan: "The longer you stay in a given view cone, the signal from that visual sensor becomes stronger." -> "makin gampang dia menyadarimu" adalah parafrase wajar dari sinyal yang menguat; lebih dekat ke sumber daripada "tanda keberadaanmu" yang lama. Tidak ada klaim baru. "area pandang" = view cone, jelas tanpa istilah asing.
- "Loud sounds are very much the players enemy" -> "Suara keras juga jadi musuhmu". Setia.
- Tes baca keras: terdengar seperti orang bicara. Tidak ada temuan.

## S5
Baru: "Yang alien tangkap lewat inderanya lama-lama memudar. Akhirnya dia bisa lupa apa yang tadi dia tangkap."
- Kutipan: "each sensor detection has a rate of decay and the alien will eventually forget a specific sensory reading." -> memudar = decay, "akhirnya bisa lupa" = eventually forget. Setia, tidak ada klaim baru.
- Tes baca keras: wajar, tidak ada nuansa terjemahan atau bahasa laporan. Catatan kecil (tidak memblok): "tangkap" muncul dua kali; boleh diganti "apa yang tadi dia deteksi" tapi tidak wajib.

## Konsistensi
- S6 "gak lama kelihatan, gak berisik, dan ingat alien bisa lupa" tetap terikat S4 (lama kelihatan, suara keras) dan S5 (lupa). Janji cover S1 tetap dibayar.
- Caption tidak berubah dan tidak bertentangan dengan S4/S5.
- Anti-slop: tidak ada pola yang kena. Tidak ada kata mutlak.

## Batas yang tetap berlaku
- Sumber tunggal (Game Developer, Thompson, 20 Mei 2020). Kutipan S4/S5 saya cocokkan dengan kutipan verifikasi Sari yang diberikan di tugas, tidak saya buka ulang lewat WebFetch putaran ini; klaim yang dipakai sudah tercakup kutipan itu.
- S6 tanpa label sumber (sama seperti versi lolos).
- Belum disetujui owner; jangan dikirim ke luar sebelum itu.
