# Satpam T-59 (reels late30, tayang Jum 11/12/2026): cek caption saja (tag)

Tanggal cek: 04/12/2026. Pemeriksa: Satpam naskah. Lingkup: field `caption` di rencana posting. Video, VO, dan teks layar tidak dinilai ulang.
Dasar: syarat C1 di hasil/satpam-T-59-20261211-putaran2.md.

## Verdict: LOLOS DENGAN CATATAN

Caption boleh dijadwalkan apa adanya. Tidak ada temuan berat. Catatan di bawah tidak menghalangi tayang.

## Berkas yang dinilai (SHA256)
- sosmed/terbit/20261211-late30-re4-kesulitan-tersembunyi-reels.json: 694b3dc199f4c5df5818c4bb3e8d8f6d12179e6db36bd3801e8cbbd0598e6fd3
- hasil/naskah-T-59-20261211-v2-final.json (naskah beku, tidak diubah): c68b332c01d2d09f39e10f895476637cb197b1e7563ac93796a709a17b5b032d (sama dengan putaran 2)
- hasil/naskah-T-59-20261211-v2.md (naskah beku, tidak diubah): 8404d7f74923792e3b8609792099265b07be5cdb865163d0684f75bd9a321cd8 (sama dengan putaran 2)
- Salinan uji: /tmp/claude-1001/-home-kantor-kantor/dcf5c7c4-fb02-50d5-9bdb-ad857ae22774/scratchpad/naskah-T-59-caption-tag.json: f92c570e1aba688a2f91a50214af76ce09e80a27a3b0ca5e69744e6419b2e82d (slide disalin apa adanya dari final.json, hanya `caption` diganti dengan caption rencana)

## Selisih dengan versi A naskah beku
Dibandingkan kata per kata: semua kalimat sama persis, kecuali kalimat terakhir.
- Versi A: "Klip: Nintendo Portugal (YouTube). Resident Evil 4: Capcom."
- Rencana: "Klip: Nintendo Portugal (YouTube). Resident Evil 4: Capcom (@capcomusa). Crash Bandicoot: Naughty Dog."
Hashtag sama persis.

## Hasil alat
| Perintah | Hasil |
|---|---|
| `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-59-20261211-v2-final.json` (pembanding) | `[]` |
| `python3 alat/cek-bahasa.py --json --naskah <salinan uji di atas>` | `[]`, nol temuan, exit 0 |

## Cek klaim (ya/tidak + bukti)
| Klaim di caption | Cocok naskah beku? | Sumber | Mendukung? |
|---|---|---|---|
| RE4 (2005) menilai cara main, skala 1-10, musuh menyesuaikan | Ya, sama dengan versi A | Wikipedia "Dynamic game difficulty balancing" (mengutip buku Future Press 2005), riset bagian 2: "grades the player's performance on a number scale from 1 to 10", "adjusts both enemy behavior/attacks used and enemy damage/resistance" | Ya. Sudah dibuka ulang Satpam putaran 2 (04/12/2026). Batas sumber jujur: "bukunya belum kami baca langsung". |
| Capcom gak pernah mengonfirmasi, menurut Engadget (2015) | Ya | Engadget 3 Jun 2015: "they've never confirmed the feature's existence" | Ya |
| Jason Rubin, salah satu pembuat Crash, soal batu diperlambat | Ya | Blog Andy Gavin part 6, bagian "Jason says:": "if you died a lot when running from the boulder, we could just slow the boulder down a little each time" | Ya. Dibuka ulang lewat WebFetch hari ini. |
| **Kredit baru: "Crash Bandicoot: Naughty Dog"** | Ya, sudah ada di layar adegan 8 dan lembar sumber naskah beku | **Tidak ada di riset** (hasil/riset-T-59-...md tidak menyebut Naughty Dog). Satpam buka sendiri blog Andy Gavin part 6 (WebFetch 04/12/2026): di bagian Jason Rubin ada judul selebaran "Naughty Dog, creator and developer of Crash Bandicoot"; di bagian Andy: "Naughty Dog was willing to forgo the light of day to bring out a sequel to Crash Bandicoot". | Ya, didukung sumber developer langsung yang sama. Tidak perlu dibuang. Lihat catatan 1. |
| **Kredit baru: "Resident Evil 4: Capcom (@capcomusa)"** | Ya untuk "Capcom" | Capcom pembuat RE4, sudah ada di versi A. Tag @capcomusa = pilihan owner 04/12. | Atribusi ya. Centang biru dan status aktif akun belum terverifikasi (Satpam juga tidak bisa membuka Instagram). Lihat catatan 2. |

## Cek kredit dan tag (tidak menyiratkan dukungan Capcom?)
Ya, aman. Pola "Resident Evil 4: Capcom (@capcomusa)" ada di baris kredit, sejajar dengan "Klip: Nintendo Portugal (YouTube)". Isinya pemilik game, bukan "bareng", "dukungan", "kolaborasi", atau "terima kasih". Tag tidak muncul di kalimat klaim. Isi caption juga bilang Capcom tidak pernah mengonfirmasi, jadi pembaca tidak akan mengira ini konten resmi Capcom. Jason Rubin dan Crash tidak ditag, sesuai keputusan. Nama Rubin tetap disebut tanpa tag, jadi tidak ada handle yang ditebak.

## Bahasa dan tes baca keras
- Kalimat baru dibacakan: "Klip: Nintendo Portugal (YouTube). Resident Evil 4: Capcom (@capcomusa). Crash Bandicoot: Naughty Dog." Ini baris kredit, bukan kalimat ngobrol, dan wajar untuk kredit di caption. Tidak ada istilah tanpa penjelasan, tidak ada terjemahan kaku.
- Register sisa caption tetap: "kamu", "gak", "buat". Tidak ada "tidak", "saja", "lu", "Anda". Tidak ada pola anti-slop (pembuka pasaran, titik koma, "hal ini").
- Tidak ada fakta baru di luar naskah beku. Harga/promo: tidak ada.

## Hashtag
5 tagar: #gamedev #late30studio #residentevil4 #gamedesign #indiegame. Sama dengan naskah beku, relevan dengan isi, tanpa tagar umum yang tidak nyambung. Ya, lolos. Tidak wajib menambah #crashbandicoot (Crash cuma pembanding).

## Temuan

### Berat
Tidak ada.

### Catatan (ringan, tidak menghalangi jadwal)
1. **Sumber kredit Naughty Dog belum tercatat di riset.** Klaimnya benar dan didukung blog Andy Gavin part 6 (kutipan di tabel atas), tapi riset dan lembar sumber naskah belum menuliskannya. Perbaikan persis, kalau berkas riset/naskah disentuh lagi: tambahkan di lembar sumber "Crash Bandicoot: Naughty Dog. Sumber: All Things Andy Gavin, part 6 (7 Feb 2011), 'Naughty Dog, creator and developer of Crash Bandicoot', dibaca 04/12/2026." Caption tidak perlu diubah.
2. **@capcomusa belum terverifikasi resmi/aktif.** Ini pilihan owner, jadi tetap dipakai. Sebelum klik jadwal, Sari atau owner buka profil @capcomusa di aplikasi IG dan pastikan ada centang dan unggahan baru. Kalau ternyata bukan akun resmi, ganti kalimat terakhir jadi versi A ("Resident Evil 4: Capcom.") tanpa cek ulang Satpam, karena versi A sudah lolos putaran 2.
3. **Opsional, penegas tidak berafiliasi.** Lembar sumber naskah sudah punya "late30 tidak berafiliasi dengan pemegang hak cipta", tapi caption belum. Tanpa ini caption tetap aman (lihat bagian kredit). Kalau owner mau lebih tegas, tambahkan di akhir kalimat kredit: "late30 gak berafiliasi dengan Capcom atau Naughty Dog." Tambahan ini mengubah caption, jadi jalankan ulang cek-bahasa.
4. **Sinkron arsip.** `caption` di hasil/naskah-T-59-20261211-v2-final.json masih versi A, sedangkan rencana posting memakai versi tag. Ini bukan masalah tayang (video tidak berubah). Catat di task T-59 bahwa caption tayang = versi rencana posting yang dicek di lembar ini (SHA256 di atas), supaya tidak dikira naskah beku berubah.

## Ringkasan cek
| Cek | Hasil | Bukti |
|---|---|---|
| 1. Pola anti-slop | Ya, bersih | Tes baca keras, cek-bahasa `[]` |
| 2. Klaim bersumber | Ya | Tabel cek klaim; Naughty Dog dibuka sendiri (catatan 1) |
| 3. Gaya brand late30 | Ya | Register kamu/gak, tanpa campuran |
| Kredit/tag tidak menyiratkan dukungan | Ya | Bagian cek kredit |
| Hashtag | Ya | 5 tagar relevan |
| cek-bahasa --naskah | Lolos, `[]` | Salinan uji di scratchpad |

Lanjut ke Sari dengan catatan "lolos dengan catatan". Catatan 2 dicek sebelum klik jadwal. Catatan 1, 3, dan 4 opsional.
