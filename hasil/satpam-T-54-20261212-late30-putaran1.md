# Satpam T-54-20261212 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis.
Naskah: hasil/naskah-T-54-20261212-late30-final.json
SHA256: c085b18112534ecd5ea187a898fd06344f923c632f87608b53133860bf713dd5
Lembar sumber: hasil/sumber-T-54-20261212-late30.md

## Putusan: BELUM LOLOS
Ada satu kata di gambar 2 yang gak didukung sumber ("sering"), dan lembar sumber perlu diperbarui. Selebihnya beres.

## Hasil cek-bahasa
`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261212-late30-final.json` keluar `[]` (0 temuan).

## Cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Ya | `[]` |
| 2 | Struktur | Ya | `teks[0]` wordmark. Label sumber ada di elemen terakhir dan sama persis dengan field `sumber`: G1 "Sumber: Unity Manual, Prefabs", G2 "Sumber: Wikipedia, Game jam". G3 dan G4 `sumber` kosong. Caption 4 baris urut prefab, game jam, pivot, mitos gambar. Tiap caption 3 kalimat dengan 4 sampai 5 hashtag. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | G1 "Ubah satu pintu, semua pintu ikut berubah?" (7). G2 "Bikin game dari nol dalam dua hari?" (7). G3 "Karakter melayang atau tenggelam di lantai?" (6). G4 "“Gak bisa gambar, gak bisa bikin game”" (7). |
| 4 | Penutup spesifik | Ya | G1 "Objek apa yang cocok kamu jadiin prefab?" G2 "Kamu berani ikut yang 48 jam?" G3 "Cek pivot karakter kamu sekarang, ada di kaki atau di perut?" G4 "Kalau semua karakter di game kamu harus kubus, game apa yang bakal kamu bikin?" |
| 5 | Sumber dibuka ulang (WebFetch 1/12/2026) | Sebagian | G1 kebukti. G2: durasi dan definisi kebukti, tapi "sering pakai tema" gak didukung (lihat wajib 1). |
| 6 | Gambar tanpa sumber bebas angka, statistik, sebab-akibat pasti, klaim algoritma | Ya | G3 berisi definisi istilah dan saran (lihat keraguan 1). G4 pendapat. |
| 7 | Tanpa harga, promo, "terbaik", bajakan. Register | Ya | "gak", "kamu", "jadiin" konsisten. Gak ada saja/tidak/sudah/Anda/lu. |
| 8 | Pilihan PERTANYAAN | Tidak berlaku | Gak ada gambar pertanyaan. |
| 9 | Gak mengulang topik | Ya, dengan catatan | Mitos G4 ("harus bisa gambar") bentuknya mirip mitos 2/12 ("wajib jago coding") dan 10/12 ("PC mahal"): tiga mitos soal syarat awal. Keahliannya beda, jadi gak kembar. Cuma catatan variasi buat Sari. |
| 10 | Tes baca keras | Ya | Kedengarannya kayak ngomong. "Taruh pivot karakter di telapak kaki" nadanya perintah. Lihat saran. |

## Sumber (dibuka ulang Satpam, 1/12/2026)
- S1 https://docs.unity3d.com/Manual/Prefabs.html dialihkan (302) ke https://docs.unity.com/en-us/engine/current/manual/working-with-gameobjects/prefabs, dan URL akhirnya yang dibuka. Judulnya "Prefabs". Ketemu: "store a GameObject complete with all its components, property values, and child GameObjects as a reusable asset. The prefab asset acts as a template from which you can create new prefab instances in the Scene." Halaman ini juga mendaftar "Overriding prefab instance data — Override components, data, and GameObjects on prefab instances."
- S1b https://docs.unity.com/en-us/engine/6000.6/manual/working-with-gameobjects/prefabs/editing-in-prefab-mode, judulnya "Edit prefab assets". Ketemu: "Changes that you make in prefab editing mode affect all instances of that prefab." Ini mendukung "Cetakannya diedit, semua salinannya ikut berubah". Batasnya, bagian yang di-override gak ikut berubah. Ini sudah dicatat di lembar sumber dan cukup di sana.
- S2 https://en.wikipedia.org/wiki/Game_jam. Ketemu:
  - "A game jam is an event where participants try to make a game, usually a video game, from scratch."
  - "Event duration varies widely, commonly lasting 24, 48, or 72 hours, 1-2 weeks, or a full month."
  - "A game jam may be centered on a theme, which all games developed within the jam must adhere to."
  - "The theme is usually announced shortly before the event begins"
  Durasi "dari 24 jam sampai sebulan" dan "dua hari" (48 jam) didukung. Sumbernya bilang "may be centered on a theme", yaitu bisa punya tema. Gak ada kalimat yang bilang game jam sering pakai tema.

## Keraguan Penulis
- (1) G3 "Pivot itu titik acuan objek waktu digeser dan diputar": ini definisi umum yang aman dan boleh tanpa label. Kalimat ini fungsinya jelasin istilah (aturan 4), sama dengan "Blockout itu...", "Engine itu...", dan "Mekanik itu..." di tanggal lain. Gak ada angka atau sebab-akibat pasti. Satpam juga coba cari pendukung di Unity Manual (positioning-game-objects), tapi halaman itu cuma bilang "Pivot positions the Gizmo at the actual pivot point of the GameObject, as defined by the Transform component." Jadi jangan tambah label sumber, dan jangan tambah klaim menu atau fitur engine tertentu.
- (2) Caption 2 "tema yang baru diumumkan menjelang mulai": ketemu di Wikipedia Game jam, "The theme is usually announced shortly before the event begins". Bagian ini boleh tetap ada, tapi kutipannya wajib dicatat di lembar sumber (wajib 2). Masalahnya ada di kata "sering" (wajib 1).
- (5) Label di gambar analogi prefab: faktanya didukung S1 dan S1b. Soal kiasan "cetakan kue", logikanya pincang tepat di poin yang dijanjikan judul. Kue yang sudah dicetak gak berubah walau cetakannya diubah, sedangkan prefab justru ikut berubah. Kiasan ini gak sampai menyesatkan, karena kalimat berikutnya bilang terang "Cetakannya diedit, semua salinannya ikut berubah". Tapi Kritikus mungkin akan menangkapnya. Lihat saran.

## Perbaikan WAJIB
1. G2 "acara bikin game dari nol yang sering pakai tema" dan caption 2 "sering pakai tema yang baru diumumkan menjelang mulai". Kata "sering" gak didukung sumber, yang bilang "may be centered on a theme". Ganti dengan "bisa punya tema" atau yang setara. Caption boleh tetap menyebut tema biasanya diumumkan menjelang mulai.
2. Lembar sumber S2: ganti catatan "dari ringkasan WebFetch ..., bukan kutipan verbatim" dengan kutipan "The theme is usually announced shortly before the event begins" dan "A game jam may be centered on a theme".

## Saran (gak wajib)
- G1: biar kiasan gak pincang, kasih tahu bedanya dengan kue beneran, mis. "Bedanya, di sini kalau cetakannya diedit, semua salinan ikut berubah." Tetap dalam batas kata, tanpa fakta baru.
- G3: "Taruh pivot karakter di telapak kaki" bisa diganti "Coba taruh..." supaya nadanya mengajak (aturan 6).
