# Cek Satpam T-23 (autoaja.agency, tayang 22/11), putaran 1

Putusan: **BELUM LOLOS** (perbaikan kecil, kurang dari setengah kalimat kena; Penulis merevisi, bukan tulis ulang)

Naskah dicek: hasil/naskah-T-23-20261122.json
SHA256 (versi yang dicek, BUKAN dibekukan): 66b6b78092dc7134fce746c133b6f86b1c7b916fa4a284108c666b5df83d393a
Alat bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-23-20261122.json` keluar `[]` (0 temuan). Nol temuan bukan izin; temuan manual di bawah.

## Verifikasi sumber (WebFetch, 17/11/2026)
Sumber: CNBC Indonesia, "30 Peluang Usaha Modal Kecil Persaingan Rendah", Dany Gibran, 6 Jan 2026 17.25 WIB. Halaman terbuka.
| Klaim di naskah | Kutipan sumber | Hasil |
|---|---|---|
| Slide 4 modal Rp2-5 juta: mesin steam kecil, cairan pembersih, rak pengering | modal Rp2-5 juta untuk "mesin steam kecil, cairan pembersih, rak pengering" | Cocok. Slide dan caption sudah berlabel perkiraan/penulis artikel. Benar |
| Slide 2 dipakai hampir tiap hari, jarang dibersihkan rutin karena merepotkan | "jarang dibersihkan secara rutin karena prosesnya merepotkan", dipakai hampir setiap hari | Isi slide cocok; judul slide melebihi sumber (lihat F2) |
| Slide 3 cuci motor | "Banyak pelaku UMKM lebih tertarik membuka cuci motor" | Sumber bilang "tertarik membuka", naskah bilang "lebih sering dipilih". Bergeser (F3) |
| Slide 3 dianggap remeh | "Usaha jasa cuci helm masih sering dianggap remeh" | Cocok, tapi kata "usaha" hilang (F3) |
| Slide 5 | Sumber hanya: keluhan bau/busa rusak "dapat diatasi dengan SOP yang jelas" | "Tiga helm", tetangga, ojek, komunitas = saran Penulis, bukan sumber. Label CNBC salah tempat (F4) |

Tidak ada janji penghasilan/omzet/untung (Rp150-300 ribu per hari tidak dipakai). Tidak ada harga/promo autoaja. Bagus.

## Temuan dan perbaikan siap pakai
**F1. Cover "ada di mana-mana" (cek 2, 9).** Kutipan: "Cuci motor ada di mana-mana, cuci helm jarang?" dan caption "Cuci motor ada di mana-mana". Sumber tidak bilang cuci motor ada di mana-mana; itu hiperbola tanpa sumber. Hook 8 kata (lolos cek 4).
- Cover baris 1: "Cuci motor banyak yang buka, cuci helm jarang?" (8 kata)
- Caption kalimat 1: "Banyak UMKM memilih buka cuci motor, tapi cuci helm jarang digarap."

**F2. Judul slide 2 melebihi sumber.** Kutipan: "Helm dipakai tiap hari, jarang dicuci". Sumber "hampir setiap hari" dan "jarang dibersihkan rutin".
- Judul: "Dipakai hampir tiap hari, jarang dibersihkan rutin"

**F3. Slide 3 banding: judul tidak bilang apa yang dibandingkan, dan kata bergeser (cek 2; pagar banding).** Kutipan: "Cuci motor vs cuci helm", "Cuci motor: lebih sering dipilih pelaku UMKM", "Cuci helm: masih sering dianggap remeh".
- Judul: "Yang dilirik UMKM: cuci motor vs cuci helm"
- Sisi 1: "Cuci motor: banyak pelaku UMKM tertarik membuka"
- Sisi 2: "Usaha cuci helm: masih sering dianggap remeh"
- Label sumber tetap satu: "CNBC Indonesia, 6 Jan 2026"

**F4. Slide 5 melabeli saran sendiri sebagai CNBC (cek 2, pagar sumber).** Kutipan: "Coba cuci helm tetangga, ojek langganan, atau teman komunitas motor. Catat langkahnya biar hasilnya sama tiap kali." + label "CNBC Indonesia, 6 Jan 2026". Itu menyiratkan artikel menyarankan "tiga helm". Pilih pengganti ini (bagian yang bersumber memakai "menurut", saran tanpa label):
- Judul: "Mulai dari tiga helm dulu" (boleh tetap)
- Teks: "Coba cuci helm tetangga atau ojek langganan dulu. Catat langkah cucinya supaya hasilnya sama tiap kali. Menurut CNBC Indonesia, keluhan bau atau busa rusak bisa diatasi dengan langkah kerja yang jelas."
- Label sumber: "CNBC Indonesia, 6 Jan 2026" (kini sah, hanya untuk kalimat terakhir). Kalau Penulis tidak mau memuat kalimat sumber, hapus label dan jangan beri label apa pun. Kata "SOP" dihindari karena istilah belum dijelaskan (ATURAN poin 4).

**F5. Penutup tidak melunasi, hanya mengulang (cek 5; pagar payoff).** Kutipan: "Jasa yang dianggap remeh bisa jadi celah". Itu kesimpulan moral/aforisme (anti-slop #6, #8) dan klaim peluang yang tidak ada di sumber (riset sendiri menyebutnya opini kantor, dan "persaingan rendah" sengaja dibuang). Cover menjanjikan alasan, perkiraan modal, cara mulai; penutup tidak memberi hasil baru dan tidak menutup lewat fakta terkuat (modal).
- Judul: "Coba hitung jasa di sekitarmu"
- Teks 1: "Jasa apa di sekitarmu yang orang malas mengerjakan? Tulis di komentar, lalu coba kira-kira modal awalnya seperti tadi."
(Pembaca mendapat langkah baru: memakai kerangka alasan, modal, cara mulai untuk ide miliknya. Tanpa fakta baru.)

**F6. Ajakan template (cek 5; anti-slop #2, #7; register).** Kutipan: "Tulis di komentar." (boleh, sudah spesifik di F5) dan "Follow atau repost postingan ini biar yang lain tau juga!". Generik, tanda seru, "tau" lebih kasual dari baris lain.
- Pengganti: "Simpan kalau mau dicek lagi, atau kirim ke temanmu yang lagi cari ide usaha."

**F7. Caption kalimat 2 terdengar seperti laporan (tes baca keras).** Kutipan: "Menurut CNBC Indonesia (6 Januari 2026), modal awalnya diperkirakan Rp2–5 juta, itu angka perkiraan penulis artikel dan belum tentu cocok di kotamu." Satu kalimat disambung koma ("..., itu angka ...").
- Pengganti: "Modal awalnya sekitar Rp2–5 juta menurut CNBC Indonesia (6 Januari 2026). Itu perkiraan penulis artikelnya, jadi belum tentu cocok di kotamu."
- Caption kalimat terakhir diselaraskan dengan penutup: "Jasa apa di sekitarmu yang orang malas mengerjakan?"

## Pagar carousel (ya/tidak)
- Cover berhenti scroll? Ya, cukup (kontras motor vs helm, janji tiga hal). Tapi perbaiki F1.
- Janji cover dibayar? Sebagian. Alasan: slide 2-3 ya. Modal: slide 4 ya. Cara mulai: slide 5 ya. Penutup: TIDAK (F5).
- Manfaat menggeser jelas? Ya ("alasan, perkiraan modal, cara mulainya").
- Minimal satu fakta bersumber yang benar dibaca? Ya (Rp2-5 juta dan "dianggap remeh", dibuka ulang hari ini).
- Janji penghasilan? Tidak ada. "Celah" di slide 6 dihapus lewat F5 supaya tidak terbaca sebagai peluang untung.
- Angka menempel pada elemen visual? Ya, "Rp2-5 juta" jadi judul slide 4 dengan keterangan perkiraan.
- Banding punya judul + sisi? Sisi ada (dua baris berlabel), judul perlu F3.
- Tipe slide: cover, isi, banding, angka, cara, penutup. Bukan paragraf, ya.
- Register kamu + gak: "kamu/-mu" konsisten, tidak ada "tidak" atau "Anda", "gak" tidak muncul sehingga aman. Campuran baku dan kasual ("tau", "biar") di slide 5-6 dan telah ditangani F4/F6.
- Klise AI: pola #2 dan #6/#8 di slide 6. Slide 1-5 bersih.
- Hook slide 1 maks 8 kata: Ya (8).
- Kalimat telegram: slide 3 baris sisi (kalimat berupa potongan) sudah diperbaiki di F3.

## Cek per nomor daftar
1 kena (F5, F6); 2 kena (F1-F4); 3 lolos (tidak ada klaim produk/harga, tidak ada kata terlarang); 4 lolos (8 kata); 5 kena (F5/F6).

Setelah revisi: jalankan lagi cek-bahasa, buka ulang sumber hanya jika kalimat sumber diubah, lalu kirim ke Satpam putaran 2. Hash baru dicatat saat LOLOS.
