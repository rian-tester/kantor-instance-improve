# Cek ulang Satpam T-08 (autoaja.agency, tips catat 3 angka), tayang 10/11

Naskah: hasil/naskah-T-08-20261110-final.json
SHA256: 1ffda0b49e65b00ee463ec2acabd9e4b30d45fd9d9622b89bccf154b2ff7dfd0
Cek bahasa mesin: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-08-20261110-final.json` = [] (0 temuan, exit bersih). Nol temuan bukan izin; tes baca keras di bawah.
Sumber web: tidak ada klaim publik/angka/program/produk, jadi tidak ada URL untuk WebFetch. Saran praktis tanpa klaim data diizinkan owner (aturan task T-08). Google Sheets/QRIS disebut sebagai alat umum, bukan klaim produk Auto Aja.
Acuan dibaca: brand/brief.md, brand/fakta.md, kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md (brand/pasangan-bahasa.md belum ada).

## VERDICT: BELUM LOLOS (sisa 3 butir kecil, tambal tertarget oleh Penulis, bukan tulis ulang)

## 7 perbaikan sebelumnya
| Butir | Status | Bukti |
|---|---|---|
| A1 klaim "sering" | BERES | Slide 2: "Bisa jadi bukan karena sepi, tapi karena gak kelihatan ke mana uangnya pergi." Satu kalimat lengkap, lunak. |
| A2 ajakan template | BERES | Simpan/bagikan/komen dibuang. Slide 6 tinggal satu pertanyaan spesifik topik. Caption tanpa ajakan template. |
| A3 logika sisa | SEBAGIAN | Judul "Sisa hari ini" beres. Kalimat cara cocokkan masih sulit dibaca keras: lihat D1. |
| B1 register | BERES | Satu pasangan: gak, aja, kamu. Tidak ada "tidak"/"saja"/"lu" di JSON. Caption "sebentar aja". |
| B2 nada perintah | BERES | "Coba jumlahkan", "Bisa dicocokkan", "bisa dicatat", caption "Bisa pakai". |
| B3 istilah janggal | BERES | "gaji atau upah orang yang bantu jualan", "uang tunai", QRIS dijelaskan di slide 3. |
| C1-C3 cover/penutup/paragraf | SEBAGIAN | Cover berjanji "kelihatan ke mana uangmu pergi", slide 6 melunasi. Slide 6 terpecah jadi pesan + pertanyaan. Tapi cara baca di slide 6 belum nyambung dengan slide 4: lihat D2, D3. |

## Daftar cek
| # | Cek | Hasil | Bukti |
|---|---|---|---|
| 1 | Pola anti-slop | YA (bersih) | Tidak ada ajakan template, klaim data, atau kalimat potongan. |
| 2 | Harga/promo/klaim ada di fakta.md | YA | Tidak ada harga, promo, produk, atau klaim Auto Aja. |
| 3 | Gaya brief & larangan | YA | kamu, sopan, membumi; tidak ada larangan brief dilanggar. |
| 4 | Hook maks 8 kata, langsung ke inti | YA | Slide 1 "Uang jualan ke mana? Catat 3 angka." = 7 kata, menyebut topik dan jumlah angka. |
| 5 | Ajakan penutup spesifik | YA | Slide 6 "Dari tiga angka tadi, mana yang paling sering kelupaan kamu catat?" hanya masuk akal untuk konten ini. |
| 6 | Cover vs penutup | SEBAGIAN | Janji terlunasi di niat, tapi mekanisme baca belum jalan: D2, D3. |
| 7 | Tipe/jangkar slide | YA | Cover, masalah, 3 slide angka "Hal N dari 3", penutup. Bukan paragraf. Catatan Desainer: pastikan jangkar "dari 3" (bukan "dari 4" seperti arah-autoaja-edukasi.md). |

## Temuan tersisa (Penulis yang merevisi)
D1. Slide 5: "Bisa dicocokkan dengan selisih uang pagi tadi dan malam ini, di laci maupun rekening." Tes baca keras: teman akan tanya "selisih apa dengan apa?" dan "maupun" terdengar formal di samping "gak". Logikanya benar (sisa = uang malam dikurangi uang pagi), tapi kalimatnya padat dan membuat pembaca menghitung sendiri. Usul: "Coba cocokkan: uang di laci dan rekening malam ini, dikurangi uang pagi tadi, harusnya sama dengan sisa ini." Jangan tambah fakta atau angka.
D2. Slide 6: "Baris yang paling besar atau paling sering muncul itu jawabannya." "Baris" belum pernah muncul. Slide 4 hanya menyebut jenis pengeluaran (belanja bahan, ongkos, gaji) dan tidak bilang dicatat per jenis. Pembaca bisa mencatat satu total saja, lalu tidak ada baris untuk dibandingkan. Usul: slide 4 tambah "Catat per jenis, jadi satu baris tiap jenis." (atau ganti "baris" di slide 6 jadi "jenis pengeluaran").
D3. Slide 6: "paling sering muncul" tidak bisa dilihat dari catatan semalam saja (butuh beberapa hari), padahal judulnya "Besok pagi". Dan "itu jawabannya: ke situ uangmu pergi" terdengar pasti. Usul: "Jenis pengeluaran yang paling besar bisa jadi jawabannya: ke situ uangmu pergi." (buang "sering", lunakkan dengan "bisa jadi", selaras dengan slide 2).

## Tes baca keras (kutipan)
- Lolos terdengar wajar: slide 1, 2, 3, 4, caption.
- Janggal: slide 5 (D1), slide 6 "Baris ... itu jawabannya" (D2, D3).

## Catatan
- Brand tersambung hanya lewat nada akun dan label autoaja.agency, tanpa produk. Dianggap cukup untuk fokus engagement owner (brief 2026-11-08).
- Jangan menambah fakta baru saat merevisi. Setelah revisi, jalankan ulang cek-bahasa dan hitung ulang SHA256 sebelum desain.
