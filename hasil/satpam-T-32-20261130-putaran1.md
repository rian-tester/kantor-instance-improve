# Satpam T-32 reels autoaja (tayang 30/11/2026), putaran 1

Verdict: **BELUM LOLOS** (satu perbaikan wajib, sisanya lolos). Satpam tidak mengedit naskah. Setelah perbaikan kecil di bawah, cukup cek ulang satu baris, tanpa tulis ulang.

## Perbaikan wajib (1)
Cek 2 (klaim tanpa sumber), slide 6 baris 3 "Gandeng mitra saat butuh pabrik" (juga .md "Dasar pelajaran": "mitra saat butuh pabrik/modal"; visual menyambung ke titik 1977).
- Sumber (grup resmi dan GNFI, dibuka ulang) hanya bilang: 1977 Martina Berto berdiri bersama mitra (termasuk pendiri Kalbe), pabrik sendiri baru 1981. Tidak ada sumber yang bilang mitra digandeng karena butuh pabrik atau modal. Itu motif yang ditambahkan Penulis, belum terbukti.
- Perbaikan konkret: ganti jadi "Gandeng mitra untuk membangun merek" (atau "Gandeng mitra sejak awal merek berdiri"). Sesuaikan "Dasar pelajaran" di .md. VO kalimat 7 ("menggandeng mitra") aman, tidak perlu diubah.

## Verifikasi sumber (WebFetch ulang, 28/11/2026)
- Usaha mulai 1970 di garasi orang tua, Menteng: grup resmi "commenced her business at her parent's garage, in Menteng" (ya). detikFinance 4/11/2022: "salon kecantikan kecil berukuran 4x6 meter pada 1970", "modal seadanya", garasi kediaman Yakob Handana di Menteng (ya).
- Belajar kecantikan di AS: detik "melanjutkan sekolah di Academy of Beauty Culture di Bloomington, Indiana" (ya, dari detik). Catatan: situs grup TIDAK memuat ini. Label sumber slide 2 sudah menyebut detikFinance, jadi aman. Jangan tambah "Martha Tilaar Group" di slide 2 untuk bagian ini.
- 1972 Martha Griya Salon: grup resmi (ya). 1977 PT Martina Berto dan Sariayu: grup resmi (ya) dan GNFI (ya). 1981 pabrik sendiri di Pulogadung: grup resmi dan GNFI (ya).
- Wafat Rabu 14 Oktober 2026, usia 89: iNews/RCTI+ "pada Rabu, 14 Oktober 2026, pukul 06.22 WIB" dan "umur 89 tahun" (ya). Katadata tidak dibuka ulang (iNews sudah cukup mendukung, Katadata dicatat sebagai pendamping).
- Ukuran garasi: detik 4x6, GNFI "6x4 meter". Sama ukuran, beda urutan. Layar "4x6 meter" dan caption "sekitar 4x6 meter" aman. Satu hal kecil: situs grup menyebut "garage" di linimasa dan "rumah" di pendahuluan, tidak menyebut ukuran. Tidak mengubah verdict.
- Foto: Commons memuat "Domain publik di Indonesia, Pasal 43 UU 28/2014", pembuat Kemenristek/BRIN, 15/9/2017, 960x640 (ya). Berkas video/public/t32/martha-tilaar.jpg ada (SHA256 71cdfdf93fb47a1dd0112d0b9cbc131a7d6c3cb4b1d34e505876e169fdab5efd), jadi status "belum kucek berkasnya ada" di tabel aset kini terpenuhi. Kredit "Foto: Kemenristekdikti/BRIN, 2017, Wikimedia Commons" tampil, hanya adegan 1 (ya).

## Daftar cek
1. Anti-slop: tidak ada pola. Ya.
2. Fakta: lolos kecuali satu perbaikan wajib di atas. Tanpa Pusako Minang, ISO 9001, Rp1 juta, penyebab wafat, harga/promo. Ya.
3. Gaya/register: konsisten baku-santai tanpa campuran kamu/lu, "tau" hanya di penutup (wajib persis). Ya.
4. Hook: "Salonnya cuma 4x6 meter, di garasi." = 6 kata, di frame awal tanpa logo. Janji hook (siapa dan lanjutannya) dibayar adegan 1-4. Ya.
5. Penutup persis "Follow atau repost postingan ini biar yang lain tau juga!" di VO, layar, caption. Ya.

## Payoff bergerak dan aset
- Garis waktu terisi (adegan 2-5), denah 4x6 digambar lalu zoom out ke pabrik (adegan 1, 4), buku catatan tulisan tangan animasi (adegan 6-7). Gerak nyata terpenuhi lewat animasi sendiri; bukti pihak ketiga hanya foto. Ilustrasi ikon ditandai bukan fakta. Ya.
- Tabel Kebutuhan aset lengkap (7 kolom, per adegan, cadangan ada). Ya.
- Syarat: persetujuan owner memakai foto beliau belum tercatat di task. Tanpa itu pakai cadangan siluet/tipografi "MT".

## Pesan autoaja dan kesopanan
- "Semua harus mulai dari diri kita": tampil sebagai "Pesan autoaja", tanpa kutip, tanpa nama beliau, dan buku catatan berlabel "Pelajaran dari kisahnya / Bukan ucapan beliau". Ya.
- Tiga pelajaran tidak membawa klaim baru, kecuali baris 3 di atas. "Ruang yang ada" dan "dari jasa ke produk" sejalan dengan fakta 1970 dan 1977.
- Pantas untuk penghormatan? Ya, dengan syarat: label "Pesan autoaja" harus tampil bersamaan dengan kalimatnya (bukan menyusul), halaman bersih tanpa foto beliau, nada tenang tanpa musik riang dan tanpa efek ketuk. Risiko kecil: kalimatnya mirip kutipan Popmama (SheCAN! 2015), jadi penonton bisa mengira itu ucapan beliau. Penanda VO dan layar sudah cukup menahan itu; jangan dilonggarkan. Ajakan follow langsung setelah pesan agak terasa jualan, jadi beri jeda hening 0,5 dtk sebelum adegan 8 (saran produksi, bukan perubahan kalimat).

## Cek bahasa dan tes baca keras
- cek-bahasa.py --json pada naskah JSON: 1 temuan "11 kalimat ≤3 kata" (label layar: "Martha Tilaar", "1970", "Modal seadanya", "1972", dan sejenisnya). Exit 1. Dimaklumi sebagai label menempel pada elemen visual (putusan Sari, sama seperti T-34). Hasil Sari: vo 0 temuan (alat menolak JSON di vo.txt; hasil dari Sari tidak kuulang di mode JSON). .md: 1 temuan, sama sifatnya (potongan tabel "Benar." dan "Itu sintesis autoaja."), false positive.
- Tes baca keras VO (9 kalimat, hitungan 101 kata): terdengar seperti orang bicara. Kalimat 2 agak panjang tapi lancar ("tahun seribu sembilan ratus tujuh puluh" terdengar wajar untuk VO). Kalimat 5 padat tapi jelas. Tidak ada kalimat yang perlu dibenahi.
- Durasi: 101 kata untuk maksimal 45 dtk (±2,3 kata/dtk) pas-pasan. Adegan 1 memuat 23 kata dalam 7 dtk (±3,3 kata/dtk), terlalu cepat. Ukur VO fal; kalau lewat 45 dtk atau adegan 1 sesak, pangkas "naik bertahap, dan" di kalimat 7 seperti rencana Penulis. Kalau masih sesak, lebarkan adegan 1 ke 8 dtk dengan memendekkan jeda adegan 5.

## Status berkas (info, belum beku)
- hasil/naskah-T-32-20261130.json  64af2caf4cd034d086da28f733b74e3d4c4580181a47b769da39e6e2f1f5705d
- hasil/naskah-T-32-20261130-vo.txt  450d1912a179067a632349a0c4bbd25370e474e0083776bc7bdd7d09ffb05437
SHA256 beku dicatat setelah perbaikan dan putaran 2. Kalau Desainer/Sutradara mengubah kalimat, periksa ulang.
