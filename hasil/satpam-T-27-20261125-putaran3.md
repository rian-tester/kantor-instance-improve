# Satpam T-27 putaran 3 (late30_studio, tayang 25/11/2026)

Vonis: LOLOS.
Naskah: hasil/naskah-T-27-20261125-v3.json. MD cocok JSON (6 slide dan caption sama, dibaca ulang).
SHA256 JSON v3: 4b420934cb4c3c72a88f60ddf4fd817049f3baf3d3d5199fb0be996db06ca55b
Cek bahasa: python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-27-20261125-v3.json = [] (nol temuan, dijalankan 20/11/2026).
Pembanding: v2 lolos (hasil/satpam-T-27-20261125-putaran2.md, hash 99cf7ffb...).

## Bagian yang berubah
| Bagian | Ya/tidak lolos | Bukti |
|---|---|---|
| Slide 1 judul "Satu perintah, pilih template game Phaser-mu" (6 kata) | Ya | Hook langsung ke inti, menyebut Phaser sehingga orang yang cari game dev berhenti scroll. "Phaser-mu" wajar, terdengar seperti orang bicara, tidak campur lu/Anda. |
| Slide 1 sub "Template itu rangka game siap pakai. Gak mau pasang apa-apa? Ada Sandbox-nya juga." | Ya | Template dijelaskan; dua janji cover jelas: (1) satu perintah lalu pilih template, (2) jalur tanpa pasang. |
| Slide 4 isi "Setelah itu alatnya mengunduh dan mengatur paket Phaser yang tepat." | Ya | README (WebFetch 20/11/2026): "answer some questions and the app will download and configure the right package for you". Terbukti. Tidak mengulang judul. |
| Slide 5 isi "...dua bahasa pemrograman: JavaScript dan TypeScript." | Ya | README: "most templates are available in both JavaScript and TypeScript". "Kebanyakan" setia ke "most". Terbukti. |

## Janji cover terbayar
- Janji 1 (satu perintah, pilih template): slide 3 perintah `npm create @phaserjs/game@latest`, slide 5 "Kamu pilih template resmi atau game demo". README: "interactive selection of official project templates and demo games". Terbayar.
- Janji 2 (tanpa pasang): slide 6 "Belum mau pasang apa-apa? Coba Phaser Sandbox." README: Sandbox online editor, jalan di browser desktop. Terbayar, hasil baru, bukan ulangan. Batas akun gratis ada di caption.

## Penilaian istilah TypeScript tanpa penjelasan
Cukup. Slide 5 memakai "dua bahasa pemrograman: JavaScript dan TypeScript"; orang umum paham bahwa itu dua pilihan bahasa kode, dan inti slide (kamu bisa pilih) tetap tersampaikan tanpa tahu bedanya. Tidak perlu dipaksa menjelaskan. JavaScript sudah dikenalkan di slide 3 ("alat pengunduh kode JavaScript").

## Pagar lain
- Klaim sumber: slide 2 (GitHub: MIT, 40,7 ribu bintang, 2D game framework) lolos di putaran 2, tidak diubah. Slide 3 sampai 6 bersumber README, terbaca ulang hari ini.
- Label sumber: satu baris per slide (slide 2 "GitHub, 20 Nov 2026"; slide 3 sampai 6 "README Phaser, 20 Nov 2026"). Batas/metodologi di caption.
- Penutup wajib persis: "Follow atau repost postingan ini biar yang lain tau juga!" ada di slide 6.
- Suara: kamu/gak konsisten; tidak ada lu/gue/Anda; tidak ada campuran aja/saja.
- Tes baca keras: "Satu perintah, pilih template game Phaser-mu" dan "Alatnya bertanya, kamu menjawab" lancar diucapkan. "mengunduh dan mengatur" sedikit formal, diterima.
- Caption cocok: lisensi MIT dan 40,7 ribu bintang (per 20/11/2026) dinisbahkan ke repo; perintah dan alur ke README; Sandbox butuh akun gratis (terbukti). Tidak memuat harga atau promo.
- Tanpa fakta baru dari Penulis. Tidak ada harga/promo.

## Catatan non-blokir
1. Slide 2 judul "kerangka game" vs isi "Kerangka kerja itu..." masih beda; boleh tetap.
2. Bila Desainer mengubah kalimat, kirim ulang ke Satpam sebelum render.
