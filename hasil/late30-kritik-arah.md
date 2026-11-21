# Kritik tiga arah visual late30_studio (T-02/T-07, langkah 5 sistem-desain-brand)

Kritikus terpisah dari Desainer. Tidak ada file desain yang diubah.

## Yang saya buka dan yang belum
- Dibuka per arah (1, 2, 3): slide-01..03.png, hp-01..03.png, kontak.png, grid.png, qc.json. Juga brief, logo, acuan, naskah-T-07-final.json, tiga catatan arah Desainer, PERAN kritikus.
- BELUM dibuka: strip-01..03.png (tiap arah). qc.json menandai `gerak: false` di semua slide, jadi aspek gerak = 1 untuk ketiganya. Bukan penilaian kerja, hanya fakta tidak ada gerak.
- Baru 3 dari 6 slide yang ada (cover, banding 5/6, penutup 6/6). Slide 2, 3, 4 belum dirender. Skor ritme, konsistensi, dan orisinal hanya dugaan dari 3 slide. Kontras saya hitung kasar dari warna palet, bukan diukur alat.
- cek-bahasa dan cek-naskah tidak saya jalankan (tool saya hanya baca/tulis). Yang saya lakukan: bandingkan teks di PNG dengan naskah-T-07-final.json.
- Cakupan: diam. Hasil ini bukan setara standar Ale penuh.

## Cek teks terhadap naskah final
Slide 1, 5, 6 di ketiga arah sama kata demi kata dengan slide 1, 5, 6 naskah final (judul, isi, label sumber, nomor 1/6, 5/6, 6/6). Tidak ada kata berubah.
Catatan arah 2: teks dikapitalkan lewat CSS, tetapi qc.json `teks_render` sudah mencatat versi kapital ("GAME 3D\nBISA DIGAMBAR..."). Jika cek-naskah membandingkan huruf besar/kecil persis, arah 2 bisa gagal padahal sumber HTML benar. Satpam/Sari perlu menjalankan cek-naskah pada arah 2 sebelum dipilih.
Cover (slide 1) di naskah memang tanpa label sumber, jadi tidak dianggap kurang.

## Skor ringkas (cakupan diam, 3 slide)
| Aspek | Arah 1 Graph | Arah 2 Berita | Arah 3 Terminal |
|---|---|---|---|
| hierarki | 4 | 3 | 3 |
| kebaca_hp | 3 | 3 | 3 |
| ritme | 3 | 3 | 3 |
| konsistensi | 4 | 4 | 4 |
| orisinal | 3 | 3 | 3 |
| brand | 3 | 3 | 3 |
| gerak | 1 | 1 | 1 |
| craft | 4 | 3 | 2 |
Tidak ada arah yang lolos standar penuh (gerak 1 saja sudah cukup menggagalkan; ini wajar untuk tahap fondasi statis).

## Pertanyaan wajib per arah
| Pertanyaan | Arah 1 | Arah 2 | Arah 3 |
|---|---|---|---|
| Logo di cover DAN penutup | ya | ya | ya |
| Dunia brand di cover DAN penutup | ya (node, mesh segitiga) | tipis (hanya logo kubus) | ya (terminal, kisi, blok piksel selaras wordmark) |
| Brand tanpa footer | ya | ya | ya |
| Cover lolos uji grid | ya | ya, paling kuat | ya |
| Satu jangkar per slide | ya | ya, kecuali cover (lihat bawah) | ya, tapi batang di slide 5 berebut |
| Isi teks terbaca di HP | ya (30-32 px) | ya | ya, mono lebih padat |
| Label sumber terbaca di HP | tidak (22 px, sekitar 8 px di HP 412) | tidak | tidak |
| Motif maksimal 2 slide | tidak (kabel/pin di slide 1, 5, 6) | tidak (slab warna di 1, 2, 3; garis kuning di 1 dan 6) | tidak (bayangan keras di 1, 5, 6) |
| 4+ tipe untuk 6 slide | bisa, paling mudah | bisa tapi kurang visual | bisa, sebagian |
| Angka/banding tidak karangan | ya | ya | TIDAK (batang 58% vs 100%) |

## Arah 1, Graph (editor node)
Slide 1 (cover): Kekuatan: judul 96 px "Game 3D bisa digambar dari segitiga" jelas jadi jangkar. Dua node kecil di atas (lockup dan mesh segitiga) cocok dengan kata "segitiga", jadi cover bercerita, bukan hanya warna. Di grid terbaca. Kelemahan: kepala node dengan dua kotak hitam kecil terbaca sebagai tombol jendela aplikasi, bukan pin Blueprint. Kenal-tidaknya "ini editor node" hanya dari kabel. Mesh segitiga masih placeholder buatan sendiri.
Slide 5 (banding): Judul "Rasterization vs ray tracing: mana yang lebih berat?" jelas dan ada "vs" kuning. Node ray tracing lebih tinggi dari rasterization, dengan sekitar 180 px kosong di bagian bawah; tinggi beda tanpa alasan isi, dan menyiratkan "lebih besar = lebih berat" tanpa angka. Jawaban "ray tracing lebih berat" tidak punya jangkar sendiri, setara dengan node sebelahnya. Kabel menuju node "hybrid" bermakna: dua cara bertemu jadi satu. Ini metafora isi yang paling tepat dari ketiga arah.
Slide 6 (penutup): Rantai judul, isi, lockup membayar janji cover ("dipakai bareng"). Wordmark kembali. Isi lima baris cukup padat tapi terbaca. Kemiripan kerangka dengan cover (kotak bertingkat, dibalik) wajar tapi belum jelas variasinya.
Perbaikan penting:
1. Kabel/pin cuma di cover dan slide banding. Penutup dan slide poin disambung dengan kotak bergaris saja. Naikkan label sumber dari 22 ke minimal 28 px.
2. Samakan tinggi dua node di slide 5, atau pakai tinggi sesuai isi. Beri jawaban satu jangkar, misalnya kata "lebih berat" berwarna kuning di node ray tracing. Ganti dua kotak hitam di kepala node dengan simbol pin bulat/persegi kecil kuning supaya tidak mirip tombol jendela.

## Arah 2, Berita (kartu kapital tebal)
Slide 1 (cover): Warna pink penuh dan kapital tebal paling dekat dengan reels owner (kotak solid merah/pink, huruf besar, kuning untuk satu kata). Paling kuat di grid. Masalah: lockup berukuran sekitar 880 px lebar dan 190 px tinggi di atas, lebih besar dari judul 80 px; dua fokus berebut sampai warna pink menang. Strip pink kosong di bawah (sekitar y 1230-1350) dan garis kuning terbaca seperti sisa potongan, bukan elemen sengaja. Dunia brand hanya logo.
Slide 5 (banding): Judul krem dengan "VS" di kotak gelap jelas. Dua slab pink dan kuning dengan teks gelap tebal, kontras bagus (kira-kira 5,3:1 untuk gelap di pink). Kelemahan: tiap slab kosong sepertiga bawah; teks tebal 32 px di semua kalimat membuat kalimat tidak punya hierarki dengan label di atasnya. Tidak ada elemen visual yang menjelaskan isi.
Slide 6 (penutup): Judul kapital di pink, "pernah coba menyalakannya?" kuning sebagai ajakan komentar, lockup besar dengan garis kuning. Payoff dan brand jelas. Dari tiga penutup, ini yang paling punya ajakan.
Kontras: cream di pink (#F5F2EA di #FF3B5C) kira-kira 3,1 sampai 3,2:1, sesuai angka Desainer. Hanya lolos sebagai huruf besar (80 px tebal, ambang 3:1) dan tanpa margin. Di HP terbaca, tapi lemah. Kapital via CSS: aman secara tampilan, tapi untuk judul panjang ("RASTERIZATION VS RAY TRACING: MANA YANG LEBIH BERAT?") kapital semua memperlambat baca dibanding huruf campur; risiko cek-naskah, lihat di atas.
Perbaikan penting:
1. Perkecil lockup cover jadi tinggi sekitar 120 px dan naikkan judul ke sekitar 96 px, supaya satu fokus. Pakai strip pink bawah sebagai bidang berisi (angka halaman, atau potong penuh), atau hilangkan. Ganti pink kotak judul ke #E0203F (sudah ada di palet logo, cream di atasnya 4,22:1) atau ganti huruf judul jadi gelap #11131A.
2. Untuk 6 slide, tentukan slot visual datar (segitiga, grid piksel, panah cahaya sebagai bentuk solid) di slide 2-4, supaya tiga slide poin berturut-turut tidak jadi slab teks yang sama. Tambahkan elemen 3D/game kecil di cover dan penutup agar dunia brand tidak hanya logo.

## Arah 3, Terminal (blok piksel)
Slide 1 (cover): Cocok dengan wordmark piksel; mono dan kisi menyatu dengan logo, dan kursor kuning di "segitiga" punya cerita. Cover terbaca di grid. Masalah: sekitar 25% bawah kosong (y 1050-1350), cover berat di atas. Wordmark "late30_studio" di bilah atas diulang dengan lockup besar. Widow "bareng." di baris ketiga paragraf. Bilah judul penuh chrome (tiga kotak warna, enam blok nomor, wordmark) di semua slide.
Slide 5 (banding): Judul 88 px mono tiga baris terlalu rapat dengan kotak di bawahnya (jarak sekitar 40 px). Batang di bawah Rasterization terisi sekitar 58% dan Ray tracing 100%, tanpa skala atau label. Sumber NVIDIA (kalimat di naskah) hanya bilang "lebih berat", tanpa ukuran. Batang yang proporsional terbaca sebagai angka karangan (kira-kira 58% sebanyak itu). Ini masalah berat: fakta/angka tak bersumber, hierarki dan craft dibatasi. Widow "tracing." dan "sekaligus.".
Slide 6 (penutup): Cover dan penutup memakai kotak berbayangan dan lockup, tertata tapi mirror; ada celah kosong di antara paragraf dan garis. Wordmark dan dunia terminal hadir. Paragraf mono 5 baris terbaca tapi lebih lambat daripada sans.
Perbaikan penting:
1. Hapus batang proporsional atau jadikan label sisi ("lebih ringan" / "lebih berat") tanpa panjang berbeda yang menyiratkan angka. Rapikan jarak judul ke kotak (minimal 64 px) dan beri `text-wrap: balance` agar tidak ada widow.
2. Bayangan keras ke maksimal dua slide dari enam, lalu pakai bingkai tanpa bayangan di slide poin. Isi atau kurangi ruang kosong cover dan naikkan label sumber ke 28 px.

## Apakah tiga arah benar-benar beda rasa?
Arah 2 jelas beda (bidang penuh tembus tepi, kapital, tanpa bingkai, datar). Arah 1 dan 3 saudara dekat: sama-sama latar gelap berbintik/berkisi, kotak berbingkai dengan bilah judul, aksen pink dan kuning, bayangan atau kabel. Bedanya di sans vs mono dan kabel vs bayangan. Di kontak.png dua arah itu terbaca sebagai varian dari satu keluarga, bukan dua rasa. Kalau owner ingin tiga pilihan berbeda, arah 3 bisa didorong lebih jauh (misalnya tanpa kotak, hanya baris perintah dan blok piksel) atau digabung ke arah 1.

## Dugaan acuan owner (belum dikonfirmasi owner)
Arah 2 paling dekat: kotak solid merah/pink, huruf tebal kapital, kuning penekanan. Arah 1 dekat dengan tangkapan layar graph Unreal dan aksen kuning. Arah 3 hanya cocok dengan sisi gelap-teknis. Karena dugaan itu belum dikonfirmasi owner, jangan dianggap bukti pilihan.

## Bisa jalan untuk 6 slide, 4+ tipe, motif maksimal 2?
- Arah 1: paling bisa. Node dan kabel cocok menggambar alur (mesh, piksel, jalur cahaya), jadi slide 2-4 punya visual sendiri. Syarat: kabel hanya 2 slide.
- Arah 3: bisa, grid dan blok piksel cocok untuk "piksel" di slide 3, tapi bayangan keras sudah jadi dasar semua kotak, jadi membatasinya ke 2 slide mengubah sistem.
- Arah 2: tipe cover, banding, dan penutup kuat, tetapi tanpa gambar slide 2-4 jadi tiga slab teks mirip. Perlu aturan slot visual dulu.
Dari 3 slide, baru terlihat 3 tipe (cover, banding, penutup). Tipe poin dan fakta/angka belum terlihat, jadi pertanyaan empat_tipe belum bisa dijawab "ya" dengan bukti.

## Perbandingan dan rekomendasi urutan untuk owner
1. Arah 1 (Graph): paling kuat untuk seluruh carousel dan paling spesifik ke dunia 3D/game dev, dengan isi (banding yang jadi "hybrid" lewat kabel) selaras bentuk. Risiko: motif kabel dan placeholder mesh.
2. Arah 2 (Berita): cover paling menarik berhenti-scroll dan paling dekat reels owner. Risiko: slide isi tanpa visual, kontras pink 3,1:1, dan lockup berebut dengan judul. Layak dipilih jika owner ingin rasa reels yang sama dan siap menambah slot visual.
3. Arah 3 (Terminal): konsep cantik dengan wordmark piksel, tapi batang 58% vs 100% adalah masalah fakta yang harus dibuang, dan arah ini paling dekat dengan arah 1 secara rasa.
Ketiganya belum layak lolos; keputusan akhir tetap milik owner. Setelah dipilih, rendah slide 2-4 dan jalankan putaran kritik baru (kritik lama tidak berlaku setelah revisi render).
