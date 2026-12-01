# Satpam T-54-20261212 late30, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Cek singkat bagian yang berubah.
Naskah: hasil/naskah-T-54-20261212-late30-final.json
SHA256: b53e10037ab0935c263157b9e9dac54d65fd86a10e6b5f63cb3015b7570773c7
(putaran 1: c085b18112534ecd5ea187a898fd06344f923c632f87608b53133860bf713dd5)
Lembar sumber: hasil/sumber-T-54-20261212-late30.md (kutipannya sama dengan yang dibaca Satpam di putaran 1, jadi gak dibuka ulang)

## Putusan: LOLOS

## Hasil cek-bahasa
`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261212-late30-final.json` keluar `[]` (0 temuan).

## Perbaikan wajib putaran 1

| No | Perbaikan | Beres? | Bukti |
|---|---|---|---|
| 1 | "sering pakai tema" gak didukung sumber | Ya | G2: "Itu namanya game jam, acara bikin game dari nol yang bisa punya tema." Caption 2: "Game jam itu acara bikin game dari nol, dan bisa punya tema yang biasanya baru diumumkan menjelang mulai." Sesuai "may be centered on a theme" dan "The theme is usually announced shortly before the event begins". |
| 2 | Lembar sumber S2 pakai kutipan verbatim | Ya | S2 sekarang memuat "A game jam may be centered on a theme, which all games developed within the jam must adhere to." dan "The theme is usually announced shortly before the event begins". Dua-duanya sama dengan yang dibaca Satpam di putaran 1. |

## Cek khusus G1: kiasan "Prefab di Unity itu mirip master slide di PowerPoint"

| Pertanyaan | Jawaban | Bukti |
|---|---|---|
| Jujur terhadap Unity Manual? | Ya | Inti kiasannya: satu induk dipakai banyak tempat, induk diedit, semua yang pakai ikut berubah. Ini sesuai S1 "The prefab asset acts as a template from which you can create new prefab instances" dan S1b "Changes that you make in prefab editing mode affect all instances of that prefab." Kiasan ini gak pincang seperti "cetakan kue" di putaran 1, karena master slide memang mengubah semua slide yang memakainya. Pengecualian override cukup di lembar sumber, sama dengan putaran 1. |
| Bisa dimengerti tanpa tahu "master slide"? | Ya | Kiasannya cuma bonus. Dua kalimat berikutnya menjelaskan cara kerjanya dengan terang: "Satu objek disimpan jadi prefab, lalu dipakai berkali-kali di scene. Prefab-nya diedit, semua salinannya ikut berubah." Orang yang gak kenal master slide tetap paham prefab. Orang yang kenal PowerPoint (penonton late30 banyak yang kerja kantoran) dapat gambaran cepat. |
| Wajib diganti/dijelaskan? | Tidak | Lihat dua baris di atas. |

Catatan istilah: di PowerPoint versi Inggris namanya "Slide Master", di versi Indonesia dan obrolan sehari-hari sering disebut "master slide". Dua-duanya dikenali, jadi gak perlu diubah.

## Cek bagian yang berubah

| Cek | Ya/Tidak | Bukti |
|---|---|---|
| Caption 1 didukung sumber | Ya | "objek tersimpan yang bisa dipakai berkali-kali" sesuai "reusable asset". "Edit prefab-nya di prefab mode, semua salinannya ikut berubah" sesuai S1b. |
| G1 panjang | Ya | Isi plus penutup sekitar 30 kata. |
| Saran putaran 1 yang diambil | Ya | G3 "Coba taruh pivot karakter di telapak kaki, biar gampang diletakkan pas di lantai." |
| Caption 3 tanpa klaim pasti | Ya | "Kalau pivot karakter ada di telapak kaki, naruh karakter pas di lantai jadi lebih gampang." Ini saran praktis tanpa angka. |
| Register | Ya | "gak", "kamu", "jadiin", "naruh" konsisten. Gak ada saja/tidak/sudah/Anda/lu. |

## Tes baca keras (kalimat yang berubah)
- "Prefab di Unity itu mirip master slide di PowerPoint." Kedengaran kayak orang ngejelasin ke teman. Lolos.
- "Prefab-nya diedit, semua salinannya ikut berubah." Lolos.
- G2: "Itu namanya game jam, acara bikin game dari nol yang bisa punya tema." Lolos.
- Caption 2: "...dan bisa punya tema yang biasanya baru diumumkan menjelang mulai." Lolos.
- G3: "Coba taruh pivot karakter di telapak kaki, biar gampang diletakkan pas di lantai." Lolos. Kata "diletakkan" agak baku di sebelah "taruh", tapi gak janggal.

## Perbaikan WAJIB
Gak ada.

## Saran (gak wajib)
- Kalau Kritikus atau Sari mau kiasannya bisa berdiri sendiri buat yang gak kenal PowerPoint, versi yang tetap lolos (tanpa fakta baru): "Prefab di Unity itu mirip master slide di PowerPoint: induknya diubah, semua yang pakai ikut berubah." Kalimat berikutnya lalu bisa dipangkas supaya panjangnya gak nambah.
