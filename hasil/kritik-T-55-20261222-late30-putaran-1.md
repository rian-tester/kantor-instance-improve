# Kritik T-55 22/12/2026 late30_studio, putaran 1

Kritikus (sesi terpisah), 02/12/2026. Render: hasil/carousel-T-55-20261222-late30/ (folder -putaran1/-putaran2 tidak dinilai).
Dibuka: slide-01..04, hp-01..04, strip-01..04, kontak, grid. Pembanding: kontak 17/12-v2, 18/12, 19/12-v2, 20/12, 21/12-v2.
Cakupan: diam (gerak 1, bukan Ale penuh). JSON: hasil/kritik-T-55-20261222-late30-putaran-1.json.

## Putusan: BELUM LOLOS
Penyebabnya proses naskah, bukan visual. Naskah final b3b40dd4 belum lolos Satpam: putaran 1 BELUM LOLOS, dan W5 Satpam meminta putaran 2.
Akibatnya teks_sesuai_naskah = tidak, jadi craft maksimal 3. Visualnya setara lolos cakupan diam.

## Skor
| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Satu judul 96 per gambar. Warna kata G1 menyambung ke panel (kuning = santai, pink = bos). Kata kunci G3 pucat, bantahan mitos G4 cuma di isi |
| kebaca_hp | 4 | hp-01..04 terbaca tanpa zoom, sumber satu baris. Isi monitor G4 dan pintu G3 kecil di HP |
| ritme | 4 | Ada 3 kerangka (standar, denah sebagai wadah, diagonal) dan 4 tipe. Dadu dalam panah lingkar cukup terbaca sebagai "diacak ulang" karena judul tepat di atasnya. G1 kerangka langganan, urutan alas sama dengan 21/12 |
| konsistensi | 4 | Wordmark, skala 96/40/32/28, token dan suara kamu/gak stabil. Dinding G2 dan bulan G4 sedikit keluar margin, tapi itu ilustrasi |
| orisinal | 4 | Denah Rogue sebagai wadah teks dan diagonal siang-malam baru di seri. Panah lingkar 2 (G1, G2), G3 pakai ikon mundur. Persegi merah bentuk umum, bukan aset |
| brand | 4 | Wordmark + lockup di keempatnya, dunia game di semua gambar, tetap dikenali tanpa lockup |
| gerak | 1 | Strip identik, gerak false |
| craft | 3 | Dibatasi kunci teks_sesuai_naskah. Selain itu QC 0, fakta cocok S1-S3, bahasa wajar, setara 4 |

## Masalah berat
1. (Proses/naskah, ke Sari) Naskah final b3b40dd4 belum lolos Satpam. Render cocok kata per kata dengan naskah itu, dan W1-W4 cocok persis dengan kalimat Satpam.
   Perbaikan: Satpam putaran 2 atas b3b40dd4 (cek-naskah html 97c9be42). Kalau LOLOS dan render tidak diubah, panggil Kritikus putaran 2 atas hash render yang sama, tanpa render ulang.

## Masalah tidak berat
- G3 (desain): "tadi bingung?" krem di pink kontrasnya sekitar 3,1:1, lebih pucat dari kata gelap di sebelahnya. Ini resep yang sama dengan 21/12. Usul: pelat gelap #11131A di belakangnya (padding 8 x 16, radius 12), atau garis bawah krem 8 px.
- G4 (desain): bantahan mitos tidak punya penanda. Usul: tebalkan "di luar jam kerja" di isi (krem bold atau kuning), tanpa ubah kata.
- G4 (desain): isi monitor kecil di HP. Opsional: monitor jadi sekitar 340 x 190, pijakan 18 px, karakter merah 30 x 56.
- G3 (desain): pintu kuning ambigu. Opsional: tambah kusen krem 4 px + gagang.
- Seri (desain): G1 pakai kerangka G1 langganan, dan urutan alas sama persis dengan 21/12-v2 (gelap, gelap, pink + pelat kanan atas + kata krem, kuning + #C41835). Untuk 23/12 dan seterusnya, ubah urutan alas dan posisi pelat.
- G2 (naskah, lewat Satpam): "denah level-nya" terulang di judul dan isi. Opsional: "denahnya".
- G1/G2: isi + penutup sekitar 34/31 kata (sedikit lewat sekitar 30). Awan G1 terbaca balok datar; opsional bulatkan sudut atau tambah undakan.
