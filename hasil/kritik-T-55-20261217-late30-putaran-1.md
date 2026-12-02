# Kritik T-55 late30 17/12/2026, putaran 1

Kritikus, sesi terpisah dari Desainer, 1/12/2026. Cakupan: DIAM (tidak setara Ale penuh). JSON: hasil/kritik-T-55-20261217-late30-putaran-1.json.
Render yang dibuka: hasil/carousel-T-55-20261217-late30/ slide-01..04, hp-01..04, strip-01..04, kontak, grid (hash dari qc.json). Naskah 86405a34 (cek-bahasa 0 menurut Satpam putaran 2).
Pembanding yang dibuka: kontak 2/12 (T-52 v2), 3/12, 7/12 v2, 18/12, 19/12 (v1), 20/12 putaran2.

## Putusan: BELUM LOLOS
Satu masalah berat desain di G2. Naskah tidak perlu diubah.

| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Satu judul 96 per gambar, satu kata warna; "enam frame" menempel ke enam sel. Kurung G1 tanpa angka baru bermakna setelah kalimat Godot. |
| kebaca_hp | 4 | hp-01..04: isi ~12 px, penutup ~15 px, sumber satu baris terbaca. G1/G2 paling padat (47/46 kata) tapi berjarak. |
| ritme | 4 | Empat tipe, empat alas, empat posisi lockup, tiap gambar membayar janjinya. Lintas hari: slot pertanyaan 17-19/12 pakai kit sama. |
| konsistensi | 4 | Token, area aman 72, font, wordmark stabil; suara kamu/gak/udah. |
| orisinal | 4 | Metafora spesifik (sprite sheet berlipat, thumbnail Content Browser, kotak seleksi bergagang, lagu jadi level). Catatan kit "layar gelap + karakter kecil + busur putus-putus" lintas hari. |
| brand | 4 | Lockup asli + wordmark di keempatnya, dunia game dev jelas, tanpa footer tetap late30. |
| gerak | 1 | Strip identik, gerak false. |
| craft | 3 | QC 0, teks = naskah, bahasa wajar. Tapi ilustrasi G2 yang menjawab judul tidak menunjukkan "tiga file Kayu". |

## Masalah berat
1. **G2 (desain).** Papan tekstur krem bergaris abu terbaca seperti kertas bergaris di kontak/hp. Bola material abu terbaca seperti marmer/planet, pil nama kosong terbaca seperti bar loading. Premis "namanya sama-sama Kayu" tidak kelihatan.
   Perbaikan: pakai satu rasa kayu di tiga pratinjau. Papan diisi kuning #FFC93C, celah gelap 6 px, serat dan mata kayu #11131A 45% (4 px). Bola juga kuning dengan serat lengkung gelap 40% dan sorot krem. Muka depan balok kawat kuning 35%. Pil nama krem 70% dan identik, tanpa teks. Bingkai pink tetap. Jangan menambah kata.

## Masalah tidak berat
- G3: ujung tombak tertutup ledakan. Gambar mata tombak segitiga 30x22 di ujung (x~548), kecilkan ledakan ke r~34 dan geser pusatnya ke x~522.
- G1: kurung per sel tanpa angka. Opsional: satu penggaris 3 ruas di atas dan 2 ruas di kiri (takik 4x14). Lipatan sudut memotong sel 3, kecilkan ke 28 px atau geser sheet.
- G4: karakter ~17 px di hp. Naikkan skala 4 ke 6 dan hapus busur putus-putus. Kit ini sudah dipakai 18/12 G4, 19/12 G2 dan G4, 20/12 G1. Pesan ke Sari: 19/12 v2 jangan mengulang kit ini.
- G2 (naskah, tidak wajib): topik penamaan aset dekat dengan 2/12 ("Kursi_Kayu"). Satpam sudah menilai tidak kembar. Catat sebagai topik terpakai.
- G4 (naskah, opsional): "Tulis judul game-nya, terus lagu itu muncul di bagian mana?" agak loncat. Alternatifnya "Game apa, dan lagunya muncul di bagian mana?" (lewat Satpam lagi).

## Jawaban titik dari Sari
- G1 kurung tanpa angka: maknanya bisa dipahami karena jumlah kurung sama dengan kolom/baris dan kalimat Godot ada tepat di bawahnya. Tidak berat.
- G2 papan kayu mirip dokumen bergaris: ya, di kontak dan hp. Ini masalah berat, karena elemen itulah jawaban judulnya.
- G3 hitbox lebih lebar dari badan: terbaca jelas lewat kurung jarak. Ujung tombak yang tertutup cuma catatan kecil.
- G4 pemutar audio jadi tangga level: idenya terbaca dan segar. Karakternya terlalu kecil, dan kit busurnya berulang lintas hari.
- Jumlah kata 30-47: masih terbaca di HP, G1 dan G2 di batas atas.
