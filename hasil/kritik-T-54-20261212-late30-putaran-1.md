# Kritik T-54 late30 12/12/2026, putaran 1

Kritikus, sesi terpisah dari Desainer. Cakupan: diam. Render: hasil/carousel-T-54-20261212-late30/ (qc.json 331a01fc).
Aku buka semua: slide-01..04, hp-01..04, strip-01..04, kontak, grid. Pembanding seri: kontak 03, 04, 05, 10, 11/12.

## Putusan: BELUM LOLOS
Satu masalah berat (desain): gambar 1 dan 3 punya layout kembar, jadi ritme 3. Naskah tidak menahan tayang.

## Skor
| Aspek | Skor | Alasan singkat |
|---|---|---|
| hierarki | 4 | Satu judul 96 per gambar. Angka gambar 2 terikat ke "dua hari" lewat pita siang-malam. Catatan: penutup merah di gambar 4 lebih berat dari "Gak juga." |
| kebaca_hp | 4 | Di HP semua teks terbaca tanpa zoom. Di kontak keempat judul terbaca. Kontras tinggi. |
| ritme | 3 | Gambar 1 dan 3 punya kerangka yang sama: gelap, judul 3 baris dengan baris akhir kuning, pita ilustrasi, isi 3 baris, lalu penutup. Yang beda cuma kaki. Kerangka ini juga kerangka bawaan seri. |
| konsistensi | 4 | Token, margin, skala, dan suara stabil. Catatan: penutup gambar 3 regular, sedangkan gambar lain tebal. Jarak isi ke penutup sekitar 30 px di gambar 2 dan 3. |
| orisinal | 4 | Pintu salinan, pipeline game jam di atas pita siang-malam, dan gizmo pivot cocok dengan isinya. Gambar 4 (lompat platformer) paling generik dan mengulang seri. |
| brand | 4 | Wordmark dan lockup ada di semua gambar. Dunia 3D (kubus kawat, gizmo, dunia kubus) ada di tiap gambar. Palet benar. |
| gerak | 1 | Strip identik, gerak false di keempatnya. |
| craft | 4 | Teks render sama dengan naskah b53e1003. Fakta cocok S1/S1b/S2. Bahasa wajar. Ada catatan kecil soal jarak dan logika tokoh kiri gambar 3. |

Pertanyaan wajib: semua ya (lihat JSON).

## Masalah berat
**Gambar 3 (DESAIN, ke Desainer):** layoutnya kembar dengan gambar 1. Posisinya sama: judul y 160-450, pita ilustrasi 936 px di y 500-830, isi y 870-1000, penutup, lalu kaki.
Perbaikan: biarkan gambar 1. Di gambar 3, teks pindah ke atas (judul 96 dari y 140, isi 32, penutup Bold 40 krem). Adegan lantai dibuat full-bleed di bawah: x 0-1080, y sekitar 760-1350, lantai berkisi sampai tepi kanvas, tiga tokoh sekitar 1,3x, garis lantai di y sekitar 1120. Lockup 300 masuk ke pelat lantai gelap kiri bawah (bottom 72).
Alternatif: panel viewport #1A1D27 di kanan (x 540-1008, tinggi sekitar 520), lalu judul dan isi di kolom kiri.
Kata naskah tetap. Setelah itu jalankan ulang render dan cek-naskah.

Gambar 1, 2, 4: tidak ada masalah berat. Naskah: tidak ada masalah berat.

## Masalah tidak berat
- G3 (desain): penutup jadi Bold 40/52 krem, jarak dari isi 48 px.
- G2 (desain): jarak isi ke penutup 30 px, naikkan jadi 48 px.
- G4 (desain): "Gak juga." jadi chip kuning #FFC93C berkontur gelap 3 px dengan teks #11131A Bold 40. Merah #C41835 cukup untuk penutup.
- G4 (desain/seri): busur lompat mengulang 11/12 gambar 1. Opsional: ganti dengan barisan karakter kubus/kapsul/bola ala layar pilih karakter.
- G4 (naskah/seri, ke Sari): format mitos kutipan + "Gak ..." sudah muncul di 5/12, 10/12, dan 12/12. Usul: maksimal satu mitos per minggu per akun.
- G2 (naskah, putaran berikut saja): "dari nol" diulang di judul dan isi, dan "tema" belum dijelaskan di gambar.
- G3 (desain, opsional): tokoh melayang juga diberi pivot di perut. Pindahkan pivotnya ke bawah telapak supaya logika tiga tokoh terbaca.
