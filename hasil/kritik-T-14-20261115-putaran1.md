# Kritik T-14 late30_studio (Unity 7), putaran 1

Kritikus terpisah dari Desainer. Cakupan: DIAM (tujuh aspek dinilai, gerak dicatat 1; hasil ini tidak setara Ale penuh).
Dibuka semua: slide-01..07, hp-01..07, strip-01..07, kontak.png, grid.png, qc.json. Dibaca juga: naskah v3 (JSON), satpam putaran 2 dan 3 (verifikasi sumber), sistem-desain-late30, selera-late30.
Catatan: alat Bash tidak tersedia di sesi ini, jadi cek-bahasa.py dan cek-kritik.mjs tidak saya jalankan. Sari yang menjalankan.

## VERDICT: BELUM LOLOS

Skor: hierarki 3, kebaca_hp 4, ritme 3, konsistensi 4, orisinal 3, brand 3, gerak 1, craft 3.
Mesin nol (qc total_temuan 0, tanpa galat) dan fakta cocok sumber, tetapi itu cuma pagar. Masalah berat: motif node/kabel di empat slide, banding slide 2 tanpa penanda, tiga slide berkerangka kembar, bahasa bernada laporan.

## Skor dan alasan

| Aspek | Skor | Alasan |
|---|---|---|
| hierarki | 3 | Judul 96 px jelas di tiap slide, tapi (a) slide 2 membandingkan dua jendela kode dengan tanda "=" tanpa label "Unity 6" / "Unity 7": banding tanpa penanda, maksimal 3 menurut kalibrasi Kit 7. (b) Slide 3 dua chip (kuning "C# 14", pink ".NET 10") sama berat berebut fokus, dan panel 4 baris di bawahnya tidak berlabel. (c) Slide 4: 9 kotak merah vs 1 kotak kuning mengesankan rasio 9:1 yang tidak ada di sumber. (d) Slide 6 mengulang fakta yang sama tiga kali (judul, paragraf, legenda). |
| kebaca_hp | 4 | Cover lolos grid (judul 96 px terbaca di grid.png, kontak.png). Semua isi di hp-01..07 terbaca tanpa zoom. Catatan kecil: isi 32 px reguler selebar penuh (slide 3, 4, 6, 7) terasa rapat di 412 px, dan label sumber abu 28 px redup di alas gelap. |
| ritme | 3 | Ada >=4 tipe (cover, fakta kuning, banding, krem, timeline, penutup), tapi slide 3, 4, 6 satu kerangka: alas gelap + judul + paragraf + panel berbingkai + teks. Slide 3 dan 6 hampir kembar. Penutup slide 7 lebih mirip catatan peringatan daripada payoff yang naik dari cover; tidak ada momen skala yang berubah (semua judul 96 px, semua panel sejenis). |
| konsistensi | 4 | Wordmark, nomor n/7, margin 72 px, kisi titik, label sumber kiri bawah konsisten. Jarak tidak: judul ke panel 150 px di slide 3 tapi 35 px dari judul ke paragraf di slide 7; posisi panel naik-turun (y 430, 500, 650). Suara "gak/kamu" stabil, tapi "ditargetkan", "tanpa pemberitahuan" lebih formal. |
| orisinal | 3 | Ikon cover (kode, layers, refresh, shield-check) dan panel UI dengan batang abu-abu terasa ikon generik/mockup stok, bukan dunia Unity atau game. Motif jendela-node berkepala merah/kuning ada di slide 1, 2, 4, 6; kabel/pin/diamond di slide 1, 4, 6. Anti-pola sistem: maksimal dua slide. Slide 7 dua kotak putus-putus + garis hanya pengisi. |
| brand | 3 | Wordmark ada di semua slide, lockup kubus kawat besar di cover dan penutup; footer ditutup pun terbaca late30 (lockup). Tetapi aturan brand dilanggar (motif lebih dari dua slide) dan dunia 3D/game dev nyaris tidak hadir di visual; terasa "post tool berita" bukan late30 yang gamer-teknis. Dibatasi 3 oleh motif_maks_dua. |
| gerak | 1 | qc.json: gerak false di ketujuh slide; strip-01..07 enam bingkai identik. Tidak ada gerak. |
| craft | 3 | Fakta dan atribusi cocok sumber (Satpam: kutipan Bromberg, "entire domain", Preview Desember/Q1). Tapi bahasa: "Menurut Unity" muncul di slide 3, 4, 5, 6 (rumus laporan), "ditargetkan kuartal pertama tahun depan", "bisa berubah tanpa pemberitahuan" (bahasa legal), kalimat penutup "Tanpa bahasa baru dan tanpa breaking changes: itu pernyataan Unity" kaku. "Domain" (slide 4) tidak dijelaskan. Detail: ".NET" yatim di ujung baris (slide 3 "C# 14. .NET / itu platform"), ikon dilarang slide 5 terpotong aneh (kotak bergaris putih, terbaca seperti glyph rusak), ruang kosong 150-180 px di slide 3, 5, 7. |

## Masalah per slide

| Slide | Berat | Masalah | Perbaikan |
|---|---|---|---|
| 1 | tidak | Ikon cover generik (kode/layers/refresh/shield), tidak ada petunjuk "Unity" atau game. Hook "gak bawa bahasa baru" berupa ketiadaan, tegangan rendah. Empat node + kabel menghabiskan 55% tinggi di atas judul. | Beri node pertama label mono kecil (`C#`, `.NET`, `reload`, `no breaking`) atau ganti satu ikon dengan simbol cube Unity-bentuk; kecilkan panel ke ~420 px, naikkan judul. Pertimbangkan "Unity 7 gak bawa bahasa baru" dengan "7" jadi chip besar. |
| 2 | ya | Dua jendela kode dengan "=" tanpa label; garis kutipan di bawahnya cuma batang kosong dengan tanda kutip pink (pengisi). Judul mengulang cover. | Beri label mono "Unity 6" kiri, "Unity 7" kanan; ganti batang kutipan dengan teks "no new language to learn" nyata atau hapus panel kutipan; naikkan judul jadi sudut baru (mis. "Kodemu tetap C#"). |
| 3 | tidak | Dua chip sama berat; panel empat baris ikon tak berlabel (play, bar, >>, crosshair) tidak menerangkan runtime/pustaka/kompiler/alat; celah 150 px judul-panel dan 180 px di bawah paragraf; ".NET" yatim di akhir baris. | Beri satu label pendek di tiap baris (runtime, pustaka, kompiler, alat) atau hapus panel; satu chip saja (kuning); pakai `&nbsp;` agar ".NET itu" satu baris; ratakan jarak 48 px. |
| 4 | ya | Grid 9 vs 1 = jumlah karangan tanpa data (anti-pola "banding proporsional tanpa data"); "domain" tak dijelaskan; kotak kiri dan kanan berbeda tinggi isi tapi sama tinggi node (ok). Label sumber 50 px dari node, rapat. | Ganti dengan satu kotak "seluruh domain" vs satu kotak sama ukuran "yang berubah saja" tanpa hitungan, atau tulis "domain = semua kode proyek". Beri 48 px jarak ke sumber. |
| 5 | tidak | Ilustrasi larangan: kotak di dalam lingkaran dicoret terbaca ambigu, tepinya terpotong putih; teks 32 px mengambang jauh dari ilustrasi; ruang kosong bawah 130 px. Bidang krem tanpa isi lain terasa kosong. | Ganti ikon dengan simbol "proyek lama" yang jelas (folder/ikon .cs) di bawah tanda coret, atau ubah jadi cek hijau-kuning; pangkas jarak ilustrasi-teks jadi 48 px. |
| 6 | ya | Fakta sama diulang tiga kali (judul, paragraf, legenda). Timeline dua simpul tanpa label di tempatnya; legenda dipisah 60 px dan merah #FF3B5C di 38 px kontras ok tapi ramai. Mirip kerangka slide 3. | Hapus paragraf atau legenda; tulis "Desember" dan "Q1" langsung di bawah simpul timeline (mono 28); jadikan "bisa berubah" satu baris kecil. Ubah kerangka (mis. timeline lebar penuh di atas, judul di bawah). |
| 7 | tidak | Penutup terasa disclaimer, bukan payoff. Dua kotak putus-putus + garis di bidang krem tidak bermakna; celah kosong 130 px sebelum lockup; jarak judul ke paragraf cuma 35 px, paragraf-CTA padat. CTA kuning 40 px kecil terhadap lockup. | Pakai bidang krem untuk ringkasan empat rencana dalam empat baris pendek (centang kuning/pink bergambar) sebagai payoff janji cover "empat rencana"; CTA 48 px; jarak judul-paragraf 48 px. |

## Pertanyaan wajib

| Kunci | Jawaban | Bukti |
|---|---|---|
| logo | true | Slide 1 lockup late30 + wordmark mono; slide 7 lockup krem besar. |
| dunia_brand | false | Cover dan penutup memuat lockup, tetapi dunia 3D/game dev tidak ada di visual; ikon generik (slide 1) dan placeholder batang (slide 7). |
| brand_tanpa_footer | true | Lockup kubus kawat slide 1 dan 7 terbaca late30 tanpa label sumber. |
| cover_grid | true | grid.png: judul 3 baris 96 px terbaca; sub kecil tapi tidak kunci. |
| cover_stop_scroll | false | Rekap berita: "gak bawa bahasa baru" adalah ketiadaan, ilustrasi ikon stok; tak ada ketegangan atau gambar yang menghentikan jempol. |
| cover_janji | true | "Empat rencana Unity 7, dan kapan Preview-nya keluar." |
| fakta_bersumber | true | Slide 2 kutipan Bromberg, satpam-putaran 2/3 cocok; sumber 21/7/2026. |
| jangkar_tiap_slide | true | Judul 96 px memuat kalimat inti slide 2-7. |
| penutup_payoff_brand | false | Slide 7 mengulang peringatan slide 2/5/6; tidak merangkum empat rencana yang dijanjikan; brand ok. |
| empat_tipe | true | cover, fakta kuning, poin, banding, krem, timeline, penutup. |
| suara_konsisten | true | "gak/kamu" stabil; catatan formalitas di craft. |
| motif_maks_dua | false | Node berkepala: slide 1, 2, 4, 6; kabel/pin: 1, 4, 6. Batas sistem: 2 slide. |
| bahasa_alami | false | "Menurut Unity" slide 3, 4, 5, 6; "ditargetkan kuartal pertama"; "bisa berubah tanpa pemberitahuan". |
| cek_bahasa_nol | false | Tidak bisa saya jalankan (tanpa Bash); tidak ada bukti nol di tangan saya. Sari wajib menjalankan `python3 alat/cek-bahasa.py` pada final. |
| angka_banding_jelas | false | Slide 2 "=" tanpa label; slide 4 9 vs 1 kotak tanpa data. |
| teks_sesuai_naskah | true | teks_render qc.json tiap slide sama dengan naskah v3 (dicek per slide 1-7). |
| sumber_satu_baris | true | "Unity blog, 21/7/2026" satu baris 28 px, slide 2-6. |
| post_brand | false | Rasa catatan berita tool; tanpa dunia game/3D. |

## Prioritas revisi untuk Desainer (putaran 2)
1. Kurangi motif node/kabel jadi maksimal dua slide (pertahankan slide 1 dan 4; ganti slide 2, 6 dengan gaya lain).
2. Beri label di banding slide 2 (Unity 6 / Unity 7); hapus 9 vs 1 di slide 4.
3. Pecah kerangka kembar slide 3/4/6: satu slide jadi tipografi besar saja, satu timeline lebar.
4. Slide 7: jadikan payoff (empat rencana + status "janji") dan buang kotak pengisi.
5. Tambah dunia game/3D di cover; naskah tidak boleh diubah, perubahan lewat Penulis bila perlu ("Menurut Unity" diulang empat kali).
6. Perbaiki ".NET" yatim slide 3, jarak 48 px konsisten.

## render_sha256 (dari qc.json yang saya buka)
grid.png cea16fc735100d62dcc89010ae85621b9237d2bf1a2337ccfcebeb1b9379c08b; kontak.png 560ee0e615bd393837454568cada5d3ceb88d7155be0b36909343a40b943ac79; slide-01 de7a676b7f5167f3daae920f4ed0b2435ad28672cce4b7175ebec25c07297e7c; slide-02 b86f21870ce2deaa8024a0b102d658009875f248a3770dafaef711e7ac44919f; slide-03 0c4e1e5976a85e061a84a64ad74cbb84635485e0ce1d5011405453b877d68fe0; slide-04 4a6c69edb2a2f84b9746b7fd9442a2ca041961f34ca3c2075b950dce0e640567; slide-05 583303e42c369235d7f91902e9926b1572ba853f7719520019e5112351b3f799; slide-06 114781aa361b34d40d0a0cd221d460f0779a80ed0847cc3c852c7b453c7af7c0; slide-07 dd468b9ef5489e273022ec487141d351557b250fbabf563d22daeded1c2753ea (hp-/strip- sesuai qc.json yang sama).

## JSON
```json
{"putaran":1,"cakupan":"diam","gambar_dibuka":["slide-01.png","slide-02.png","slide-03.png","slide-04.png","slide-05.png","slide-06.png","slide-07.png","hp-01.png","hp-02.png","hp-03.png","hp-04.png","hp-05.png","hp-06.png","hp-07.png","strip-01.png","strip-02.png","strip-03.png","strip-04.png","strip-05.png","strip-06.png","strip-07.png","kontak.png","grid.png"],"skor":{"hierarki":3,"kebaca_hp":4,"ritme":3,"konsistensi":4,"orisinal":3,"brand":3,"gerak":1,"craft":3},"lolos":false}
```
