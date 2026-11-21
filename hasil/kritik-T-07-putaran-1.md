# Kritik T-07 putaran 1 (late30_studio, arah 1 Graph, cakupan penuh)

Hasil: BELUM LOLOS. JSON: hasil/kritik-T-07-putaran-1.json (terikat hash render di qc.json).

## Yang dibuka
Semua 20 gambar: slide-01..06, hp-01..06, strip-01..06, kontak, grid. Juga index.html, naskah final, sistem desain, selera, acuan, kritik arah, satpam-T-07-ulang-2, kitab bahasa. Tidak bisa dijalankan oleh saya: cek-bahasa dan cek-kritik (tidak ada alat perintah di sesi Kritikus). Sari yang menjalankan.

## Skor
| Aspek | Skor | Inti alasan |
|---|---|---|
| hierarki | 4 | Judul 96 px jadi jangkar semua slide; lockup cover dan gambar slide 3 sedikit menyaingi |
| kebaca_hp | 4 | Terbaca tanpa zoom; isi 12 px dan sumber 10-11 px di HP, slide 5 paling padat |
| ritme | 3 | Enam tipe, penutup membayar janji; cover seperti mockup UI, tidak menghentikan scroll |
| konsistensi | 4 | Token, margin, sumber 28 px, node sama tinggi, suara kamu stabil |
| orisinal | 3 | Segitiga di slide 1, 2, 3 (tiga slide); ilustrasi slide 2 dan 4 generik; semua placeholder |
| brand | 3 | Lockup di cover dan penutup, tapi dunia graph/3D tidak ada di penutup; motif tiga slide |
| gerak | 1 | 0/6 slide, strip enam frame identik |
| craft | 3 | Bahasa slide 5 dan 3 terasa terjemahan; mesh gelap hilang; janda di slide 6 |

## Perbaikan kritik arah sebelumnya (sudah masuk)
- Kabel/pin hanya slide 1 dan 5: masuk.
- Label sumber 28 px satu baris: masuk (slide 2-6).
- Dua node slide 5 sama tinggi (360 px), jawaban satu chip kuning "lebih berat": masuk.
- Kepala node memakai pin bulat, bukan dua kotak hitam: masuk.
- Tidak ada angka/batang karangan: masuk.
- Teks PNG sama dengan naskah final, tidak ada kata berubah.

## Pertanyaan wajib yang gagal
- dunia_brand: penutup (slide 6) hanya bidang krem + lockup, tanpa dunia graph/3D.
- cover_stop_scroll: cover terbaca seperti dashboard UI; tidak ada gambar 3D/cahaya yang dijanjikan "Lalu cahayanya?".
- motif_maks_dua: segitiga di slide 1 (kawat), 2 (mesh), 3 (putus-putus di blok piksel). Node+kabel (1, 5) dan lockup (1, 6) lolos.
- bahasa_alami: slide 5 "Kerja hitungnya tetap berat, tapi kurang berat dari ray tracing." dan slide 3 "Warna piksel juga diubah menurut cahaya yang mengenainya." Satpam menilai wajar; saya tidak.
Lain-lain ya (logo, tanpa footer, cover_grid, cover_janji, fakta bersumber, jangkar, payoff, empat tipe, suara, angka/banding jelas, teks sesuai naskah, sumber satu baris, post brand).

## Poin yang diminta khusus
- Ruang kosong sekitar 130 px di bawah cover: layak dipakai untuk hero cover yang lebih besar. Di slide 3 dan 6 (120-135 px) wajar sebagai napas sebelum sumber; bukan masalah.
- Slide 3 (41 kata) dan 5 (53 kata): terbaca di HP tapi padat; yang bermasalah bahasa, bukan jumlah kata. Untuk Penulis/Satpam, bukan Desainer.
- Dunia 3D di penutup memang tidak ada; ini bukan catatan kecil, ini gagal pertanyaan dunia_brand.
- Rasa acuan owner (dugaan): gelap-teknis, kuning, pink dan node cocok; tidak ada tangkapan editor Unreal dan tidak ada kerapatan/kotak solid ala reels; hasil lebih bersih dan aman.

## Perbaikan terpenting (urutan)
1. Desainer: cover. Ganti segitiga kawat di node kanan dengan hero objek 3D bershading + titik cahaya kuning (lebih besar, isi ruang bawah). Ini juga melepas motif segitiga dari slide 1 sehingga hanya slide 2 dan 3.
2. Desainer: penutup. Taruh objek yang sama dari cover (kini dengan bayangan/pantulan) di samping lockup, tanpa kabel.
3. Penulis/Satpam: tulis ulang kalimat slide 5 dan slide 3 yang kaku, tanpa mengubah fakta; Satpam cek ulang ke sumber dan cek-bahasa.
4. Desainer: terangkan mesh slide 2 bagian gelap, perbaiki janda "per detik." slide 6, perbesar diagram slide 4.
5. Sari: tanyakan izin tangkapan editor Unreal milik owner; gerak tetap 1 sampai ada gerak.
