# Cek ulang Satpam T-12-20261113 (late30_studio, Alien: Isolation)

Verdict: BELUM LOLOS, tinggal 1 tambalan kecil (klausa "alien cuma dapat arah umum" di caption) + 1 saran ritme (judul S6). Selain itu semua alasan lama beres.

Naskah: hasil/naskah-T-12-20261113-final.json
SHA256: 108a5f1c17bd891c7d6cd619b3d31f6e982084514522d87f4b53acd21ada71ac
cek-bahasa.py --json: [] (saya jalankan ulang, kosong).
Catatan: ATURAN.md, SKILL anti-slop dan pasangan tidak saya baca ulang penuh putaran ini; cek mengacu ke daftar cek tugas, brief, dan verdict lama.

## Verifikasi sumber (WebFetch, 2026-11-12)
WebFetch mengembalikan ringkasan model kecil, bukan teks mentah. Kutipan cocok:
- "It's important to recognise there are two systems that control the alien." (cocok)
- "The director always knows not only the location of the xenomorph is, but where the player is as well." (cocok)
- "While the director always knows where the player is, the creature has to earn its kill." (cocok)
- "It never tells the alien exactly where you are, but advises it to head towards your general" (tetap terpotong di 125 karakter; kata terakhir tak terbaca)
- Ringkasan alat: direktur berkala menyuruh alien bergerak ke sekitar umum pemain, perburuan sendiri ditangani behavior tree alien. Jadi arah ringkasan konsisten dengan "arah umum", tapi itu parafrase alat, bukan teks.

## 5 alasan sebelumnya
1. Janji cover vs payoff: BERES. S1 "Geser: siapa yang tahu posisimu, dan apa yang bisa kamu lakuin." S3 melunasi "siapa" (direktur); S6 "gak lama kelihatan, gak berisik, ingat alien bisa lupa" melunasi "apa yang bisa kamu lakuin", hasil baru, terikat S4/S5, dilemahkan "bisa coba".
2. "Dari situ kamu punya celah": BERES, diganti tindakan konkret.
3. "dilarang tahu"/"dirahasiakan"/mutlak: BERES di slide. S1 "gak tahu posisi pastimu", S3 "gak tahu titik pastinya". Cover sebut Alien: Isolation. Hook S1 = 8 kata (Alien, di, Alien:, Isolation, gak, tahu, posisi, pastimu), lolos batas.
4. S4 setia + "sinyalnya" dijelaskan: BERES ("tanda keberadaanmu buat dia", "area pandangnya"). Suara keras: cocok dengan "Loud sounds are very much the players enemy".
5. Istilah laporan/terjemahan ("deteksi", "meluruh", "tempo"): BERES. S5 "makin lama makin memudar... bisa lupa" cocok dengan decay/forget; "tempo" dibuang. Caption: hashtag #GameAI, ajakan nyambung ("masih seram?").
Sisa: klaim "arah umum" di caption (lihat bawah).

## Pertanyaan khusus
- Caption "alien cuma dapat arah umum": belum aman. Kalimat sumber terpotong tepat sebelum kata kunci; pembacaan saya hanya ringkasan alat. Aturan: belum terverifikasi = tidak diloloskan. Dibuang saja, tanpa kehilangan: S3 sudah memuat "gak memberi tahu titik pastinya" (terverifikasi). Kalau Sari mau mempertahankan, harus buka teks halaman utuh (bukan lewat alat ringkas) dan catat kutipan lengkap.
- "Alien harus mencari sendiri" (S4): aman, rangkuman dari "the creature has to earn its kill". Dengan catatan sumber sendiri bilang direktur mengarahkan alien ke sekitar pemain; makanya jangan ditulis seolah alien buta total. Naskah sudah menjaga ini lewat "titik pastinya".
- "dikendalikan dua sistem" (S2): cocok dengan "two systems that control the alien". "Satu sistem mengatur perilaku alien" dan "sistem terpisah bernama direktur" wajar; nama sistem pertama tidak disebut, jadi tidak ada klaim nama. Aman.
- Judul S6 vs S4: terlalu kembar. "Alien harus mencari sendiri" (S4) vs "Alien harus mencarimu sendiri" (S6): satu kata beda, ritme berulang, dan S6 mengulang isi alih-alih membuka payoff. Saran S6 judul: "Yang bisa kamu lakuin" (menggemakan janji cover). Alternatif: "Jadi, apa yang bisa kamu coba?"
- Payoff S6: cukup dan aman. Tiga tindakan masing-masing terikat S4 (kelihatan lama, suara keras) dan S5 (lupa). Dilemahkan "bisa coba", bukan klaim strategi pasti. Ajakan "Kalau alien tahu posisi pastimu, menurutmu game ini masih seram? Kenapa?" spesifik ke isi. Catatan kecil: "ingat alien bisa lupa" kurang konkret sebagai tindakan; opsional "kasih waktu supaya dia lupa". Tidak wajib.

## Perbaikan tertarget (kalimat siap pakai, Penulis yang menerapkan)
Caption:
"Di Alien: Isolation, alien-nya gak dikasih tahu titik pastimu. Yang tahu semuanya direktur, sistem terpisah, jadi alien harus mencari sendiri. Kalau dia tahu posisi pastimu, menurutmu game ini masih seram?"
S6 judul: "Yang bisa kamu lakuin"
Setelah revisi: jalankan ulang cek-bahasa.py, hitung ulang SHA256, kembali ke Satpam (cek cepat, harusnya lolos).

## Tidak bisa diverifikasi
1. Kata lanjutan setelah "head towards your general" (area/vicinity?), jadi "arah umum" tak boleh dipublikasikan.
2. Teks halaman penuh: hanya ringkasan WebFetch yang terbaca. Nama sistem pertama (behavior tree menurut ringkasan alat) tidak dipakai di naskah.
3. Satu sumber saja (Game Developer, 20 Mei 2020, Thompson); batas ini sudah dicatat di lembar sumber naskah.
4. Tes baca keras: saya baca per slide, terdengar wajar. Satu catatan: S6 judul vs S4 (lihat atas).
