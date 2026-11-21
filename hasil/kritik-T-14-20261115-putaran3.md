# Kritik T-14 late30_studio v3, putaran 3 (terakhir)

Kritikus terpisah dari Desainer. Cakupan: DIAM (gerak dicatat 1; bukan setara Ale penuh).
Dibuka: slide-01..07, hp-01..07, kontak.png, grid.png, strip-01.png, qc.json. Naskah beku v3 dan kritik putaran 2 dibaca. Strip 02-07 tidak dibuka (qc.json: gerak false semua, strip = still yang sama). Bash tidak dipakai: `cek-bahasa.py` dan `cek-kritik.mjs` tidak saya jalankan, Sari wajib menjalankannya.

## PUTUSAN: BELUM LOLOS

Skor: hierarki 3, kebaca_hp 4, ritme 4, konsistensi 4, orisinal 4, brand 4, gerak 1, craft 3.

Slide 6 membaik (legenda kini satu baris, kotak kosong slide 7 hilang). Tapi masalah berat utama putaran 2 belum diperbaiki: slide 2 masih dua jendela kode tanpa penanda "Unity 6" / "Unity 7". Kit 7: banding tanpa penanda membatasi hierarki maksimal 3. Craft tetap 3 karena naskah beku masih berbunyi seperti laporan. Putaran habis, jadi gagal.

## Alasan skor

| Aspek | Skor | Alasan |
|---|---|---|
| hierarki | 3 | Slide 2: jendela kiri redup bergaris putus dan jendela kanan menyala dihubungkan panah, tanpa label apa pun. Pembaca tidak tahu mana Unity 6 dan mana 7, dan panah "lama menuju baru" malah bertabrakan dengan judul "Gak ada bahasa baru". Slide 6: legenda mono 28 px menempel di atas judul 96 px, mengulang judul dan tidak menempel ke simpul timeline; jarak judul ke paragraf rapat (~45 px). Slide 1, 3, 4, 5, 7 satu fokus jelas. |
| kebaca_hp | 4 | Cover terbaca di grid.png dan hp-01. hp-02..07 terbaca tanpa zoom. Catatan kecil: legenda slide 6 mepet lebar penuh dan abu sumber redup di alas gelap; paragraf slide 6 tiga baris rapat. |
| ritme | 4 | Enam tipe: cover kubus, banding kuning, tumpukan lapisan, dua kartu, krem larangan, timeline, penutup gelap/krem. Cover menjanjikan "Empat rencana... dan kapan Preview-nya keluar"; slide 7 membayar dengan empat ikon yang sama dan "masih janji". Slide 3 dan 4 serta 6 masih alas gelap + judul + ilustrasi + paragraf. |
| konsistensi | 4 | Wordmark, n/7, margin 72 px, kisi titik, sumber kiri bawah stabil; gak/kamu konsisten. Detail: jarak judul ke ilustrasi berbeda tiap slide; slide 6 ilustrasi di atas judul, urutan terbalik dari yang lain. |
| orisinal | 4 | Kubus isometrik menuju kubus emas bercahaya adalah metafora sendiri, bukan template. Catatan: ikon kode/layers/refresh/shield terasa set ikon stok; ilustrasi slide 2 (garis kode warna) generik. Motif ikon hanya slide 1 dan 7. |
| brand | 4 | Wordmark + lockup kubus kawat di cover (slide 1) dan penutup (slide 7, besar); dunia kubus/game-dev terasa. Terbaca late30 tanpa footer. Slide 3 dan 5 kurang dunia game (ikon umum). |
| gerak | 1 | qc.json: `gerak:false` di tujuh slide, strip-01 enam frame identik. Tidak ada gerak. |
| craft | 3 | Teks render qc.json sama naskah v3, mesin nol, sumber satu baris slide 2-6. Tapi bahasa: "Menurut Unity" muncul empat kali (slide 3, 4, 5, 6), "ditargetkan kuartal pertama tahun depan" dan "tanpa pemberitahuan" terdengar kaku/laporan. Visual: legenda slide 6 berwarna-warni dengan koma di tengah baris terasa seperti catatan kaki; slide 7 empat ikon tanpa label, bergantung pada ingatan cover; slide 3 tumpukan empat lapisan tidak berlabel sehingga tidak terhubung ke "runtime, pustaka, kompiler, alat". |

## Masalah per slide

| Slide | Berat | Masalah | Perbaikan |
|---|---|---|---|
| 1 | tidak | Empat ikon di atas kubus tanpa label; "empat rencana" belum langsung terbaca sebagai daftar. | Bila Penulis setuju, label mono 28 px di bawah kubus. Atau biarkan; payoff di slide 7 sudah ada. |
| 2 | ya | Dua jendela dengan panah tanpa label "Unity 6"/"Unity 7"; kiri redup berputus-putus, kanan menyala. Panah menyiratkan perubahan, judul bilang tidak ada yang baru. | Label mono 28 px "Unity 6" di atas kiri dan "Unity 7" di atas kanan (butuh izin Penulis), atau ganti panah dengan tanda "=" dan label "kode sama". Jika naskah beku: satu jendela besar saja tanpa panah. |
| 3 | tidak | Tumpukan empat lapisan tak berlabel; jarak judul ke ilustrasi ~60 px. | Label tiap lapisan (runtime, pustaka, kompiler, alat) mono 28 px di kanan, atau terima sebagai dekorasi. |
| 4 | tidak | Baik. Dua kartu berlabel jelas. Ilustrasi kartu kanan agak kosong. | Catatan saja. |
| 5 | tidak | Bersih, satu fokus. | Tidak ada. |
| 6 | sedang | Legenda satu baris di atas judul mengulang judul dan tidak menempel ke simpul; paragraf rapat ke judul. | Pindah "Desember" di bawah simpul kuning, "Q1" di bawah simpul pink; "jadwal bisa berubah" sebagai baris kecil terpisah. Beri jarak 32 px judul ke paragraf. |
| 7 | tidak | Payoff jelas dan lockup besar. Ikon empat tanpa label. | Catatan saja. |

## Catatan terpisah buat owner (naskah beku, bukan perubahan)
- "Menurut Unity" empat kali di slide 3-6 terasa berulang. Usul: pertahankan di slide 3 saja, slide 4-6 cukup "kata Unity" atau hilangkan karena sumber sudah di kiri bawah.
- "Rilis penuh ditargetkan kuartal pertama tahun depan" lebih enak dibaca keras: "Rilis penuh dijadwalkan kuartal pertama tahun depan".
- "tanpa pemberitahuan" kaku; "tanpa kabar dulu" lebih wajar.

## Pertanyaan wajib

| Kunci | Jawaban | Bukti |
|---|---|---|
| logo | true | Slide 1 wordmark late30 + kubus; slide 7 lockup besar. |
| dunia_brand | true | Slide 1 kubus isometrik; slide 7 lockup kubus kawat. |
| brand_tanpa_footer | true | Lockup slide 1 dan 7 terbaca late30. |
| cover_grid | true | grid.png: judul "Unity 7 gak bawa bahasa baru" terbaca. |
| cover_stop_scroll | true | Kubus pink menuju kubus emas bercahaya jadi fokus; tegangan sedang. |
| cover_janji | true | "Empat rencana Unity 7, dan kapan Preview-nya keluar." |
| fakta_bersumber | true | Slide 2 kutipan "direct continuation of Unity 6", Unity blog 21/7/2026, sesuai naskah/Satpam; tidak saya buka ulang sumbernya. |
| jangkar_tiap_slide | true | Judul tiap slide membawa kalimat utama; slide 6 legenda berebut ringan tapi judul menang. |
| penutup_payoff_brand | true | Slide 7: "masih janji", empat ikon cover diulang, lockup besar. |
| empat_tipe | true | Enam tipe. |
| suara_konsisten | true | gak/kamu stabil. |
| motif_maks_dua | true | Ikon set hanya slide 1 dan 7. |
| bahasa_alami | false | "Menurut Unity" 4x (slide 3-6); "ditargetkan kuartal pertama tahun depan" slide 6; "tanpa pemberitahuan". Naskah beku, usulan saja. |
| cek_bahasa_nol | false | Tidak saya jalankan; Sari wajib jalankan `python3 alat/cek-bahasa.py`. |
| angka_banding_jelas | false | Slide 2: dua jendela dengan panah tanpa penanda versi. |
| teks_sesuai_naskah | true | teks_render qc.json slide 1-7 sama dengan naskah v3; PNG sesuai. |
| sumber_satu_baris | true | "Unity blog, 21/7/2026" satu baris slide 2-6 (qc.json baris:1). |
| post_brand | true | Terbaca post late30, bukan makalah. |

## JSON
```json
{"putaran":3,"cakupan":"diam","gambar_dibuka":["slide-01.png","slide-02.png","slide-03.png","slide-04.png","slide-05.png","slide-06.png","slide-07.png","hp-01.png","hp-02.png","hp-03.png","hp-04.png","hp-05.png","hp-06.png","hp-07.png","strip-01.png","kontak.png","grid.png"],"skor":{"hierarki":3,"kebaca_hp":4,"ritme":4,"konsistensi":4,"orisinal":4,"brand":4,"gerak":1,"craft":3},"lolos":false,"render_sha256":{"grid.png":"2c46fea324809e3ef93856047e8d070198376d44c93ce98803a15d151d03ae61","kontak.png":"b2dd64109afad7c042f8b2cb400e15a2bcd8e8153cc5e8959302d14489b384ea","slide-01.png":"675040ef073dda8e654262661db685de90b88e784a1050372e779a35e7239709","slide-02.png":"21bec95b6f476a3a996e0352245cad216400358c078e48e7360c113db44f7804","slide-03.png":"11f4cbb701a53b38e73639551a7035398fd25110fd3435e302d26a7f8b8ea63b","slide-04.png":"ca0e50d2f28183e05969feea4fcc3158bb340624c6b3016f9fa187c81582e62a","slide-05.png":"e0caff22a2d2dd1cf834e232af7d2ab9091cc42d910bc0784051a8c585f4a242","slide-06.png":"313adee6dc3f25124f2cc60fd46b54670face293642e74d37ed7c461d357d154","slide-07.png":"1f05063d4e1fb12205f1700a83bd187c83eb064eaf03920f95436d54313ad5b5","hp-01.png":"db5761eef3a782d0f65d2b7cee69c96de21e13ecc8b2ba301374d7fb38f24a7b","hp-02.png":"925b6864eab823afd72e439d0379386bc7a292b7cdcbc6a14d81658726ef67b3","hp-03.png":"5ac2add2b3425159c654a526c582a70db6b06f93071d1545e1150432f8d64661","hp-04.png":"a07b20596a706b0092bb79115fe33cd6edef75a363d0cf2ebcd6765952694a94","hp-05.png":"5d6214fb6f2b803138fe6927d5858d446acca96d27d61dd02513049bdc0556c4","hp-06.png":"cdabb4269ea8a81c7d1db00cce595b3bfe5e6485bc17d7db7e88261ca4afb2bd","hp-07.png":"e970dca12a94b59b6c2b400d35c2977ecb3f577c4b8c03d89db576ad3771c207","strip-01.png":"61b458e7ac3f59026e2be60498bbe550c2a79afdf5804796e480b562955b993b"}}
```
