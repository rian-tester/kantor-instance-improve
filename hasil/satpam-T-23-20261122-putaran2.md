# Cek Satpam T-23 (autoaja.agency, tayang 22/11), putaran 2

Putusan: **LOLOS**

Naskah: hasil/naskah-T-23-20261122-v2.json
SHA256: a9e58de7ad3ab0342f087a8b417671985163bc839e452210ffdf0bcb4e6b3e4e
Alat bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-23-20261122-v2.json` keluar `[]` (0 temuan, exit bersih).
Sumber: kutipan CNBC Indonesia (6 Jan 2026) sudah dibuka ulang di putaran 1 (17/11). Kalimat sumber di slide 2, 3, 4 sekarang memakai kata sumber, jadi tidak dibuka ulang.

## Status per temuan putaran 1
| Temuan | Status | Bukti |
|---|---|---|
| F1 cover "ada di mana-mana" | Beres | Cover: "Cuci motor banyak yang buka, cuci helm jarang?" (8 kata). Caption: "Banyak UMKM memilih buka cuci motor, tapi cuci helm jarang digarap." |
| F2 judul slide 2 | Beres | "Dipakai hampir tiap hari, jarang dibersihkan rutin" cocok dengan sumber |
| F3 banding slide 3 | Beres | Judul "Yang dilirik UMKM: cuci motor vs cuci helm", dua sisi berlabel, satu label sumber |
| F4 label slide 5 | Beres | Label CNBC dihapus, `sumber` kosong. Isi murni saran Penulis, tidak mengaku bersumber |
| F5 penutup | Beres | "Jasa apa di sekitarmu yang orang malas mengerjakan? Tulis di komentar, lalu coba kira-kira modal awalnya seperti tadi." Langkah baru, tanpa fakta baru, tanpa aforisme |
| F6 ajakan | Diterima dengan catatan | "Follow atau repost postingan ini biar yang lain tau juga!" dipertahankan karena aturan tetap owner (T-08). Baris spesifik komentar sudah ada sebelumnya di slide 6 dan caption. Ini pengecualian aturan owner, bukan lolos pola #2 |
| F7 caption | Beres | Dipecah jadi dua kalimat, terdengar seperti orang bicara |

## Tes baca keras
Terdengar wajar. Satu catatan kecil, tidak menggagalkan: "yang orang malas mengerjakan" sedikit kaku. Pilihan lebih lisan kalau Penulis/Desainer mau: "yang orang malas kerjakan?". Kalau diubah, jalankan cek-bahasa lagi dan hash baru berlaku.

## Pagar singkat
- Cover berhenti scroll dan janji (alasan, perkiraan modal, cara mulai) terbayar slide 2, 4, 5. Penutup memberi langkah baru.
- Tidak ada klaim penghasilan, harga, atau promo autoaja.
- Register: kamu/-mu konsisten, tidak ada "tidak" atau "Anda". "biar" dan "tau" hanya di kalimat tetap owner dan slide 5 ("biar hasilnya"), tidak mencampur kamu/lu.
- Klise: tidak ada aforisme/kesimpulan moral tersisa. Satu-satunya pola template adalah kalimat tetap owner.
- Slide 4 angka menempel pada judul "Rp2–5 juta" dengan keterangan perkiraan.

Boleh lanjut ke Desainer. Kalau Desainer mengubah kalimat, kirim ulang untuk dicek sebelum render.
