# Pemeriksa video T-60 (late30_studio, reels SummerEngine/summer, tayang Min 13/12/2026), putaran 1

Tanggal cek: 04/12/2026. Pemeriksa video terpisah dari Sutradara dan Sari. Aku gak mengubah karya. Temuan ini dikembalikan ke Sutradara lewat Sari.

## Verdict: BELUM LOLOS

Ada satu masalah berat (B1): hasil payoff, yaitu "kristal di sekitar karakter", gak terlihat di frame mana pun yang aku periksa, termasuk still hero f464. Aspek payoff dapat skor 2. Aspek lain umumnya rapi. S1, S2, dan S3 terpenuhi berdasarkan bukti frame dan kode.

## Yang diperiksa
- Video: `hasil/video-T-60-20261213.mp4` (43,09 dtk, 1080x1920, 30 fps). Videonya gak aku putar. Bukti diambil dari frame dan data alat.
- Frame per detik: `masuk/video-study/t60-out/` (`study.json`, `sheet.jpg`). Yang dibuka satu-satu: f_001, f_005, f_006, f_009, f_011, f_012, f_013, f_015, f_016, f_017, f_018, f_020, f_021, f_025, f_030, f_036, f_038, f_043. Frame lain cuma dilihat dari lembar kontak (24 gambar sampel).
- Still Sari: `hasil/still-T60-f100.png`, `-f375.png`, `-f464.png`, `-f520.png`.
- Klip sumber pembanding: `masuk/video-study/t60-rec3/f_050.jpg`, `f_051.jpg`, dan `t60-rec2/f_003.jpg`.
- Naskah beku `hasil/naskah-T-60-20261213-v3.md`, props `video/naskah-T-60.json` (mulaiAdegan, klip, layar), catatan `hasil/sutradara-T-60-20261213.md`, komposisi `video/src/T60.tsx` (KlipBox, Wrap, AngkaNaik, S3), dan `HALF = 7` di `video/src/T19.tsx`. Juga Satpam `hasil/satpam-T-60-20261213-putaran3.md` dan standar `brand/standar-reels.md`.
- Data alat dari Sari: -13,87 LUFS, -3,9 dBTP, cek-hasil wajar. `study.json` mendeteksi potongan di 36,47 dan 36,53 dtk.
- Gak ada `brand/aturan-*.md` dan gak ada rubrik pemeriksa di `.claude/agents/`, jadi acuannya `brand/standar-reels.md`.

## Skor per aspek (1-5)
| Aspek | Skor | Alasan |
|---|---|---|
| Cerita | 4 | Urutannya runtut: hook demo, isi repo, langkah terminal, lanjutan demo, galeri, Claude Code, syarat, biaya, lalu penutup. Label kejujuran tampil di tempatnya: "Ini video demo dari situs, bukan rekaman tim late30" (f_016), "Hasilmu bisa beda dari demo ini", dan "Game ini bukan buatan tim late30, dan bukan bukti hasil satu prompt" (f_020). |
| Hook | 4 | Di frame 0 (f_001) judul 4 baris sudah tampil penuh tanpa logo/intro, klip sudah jalan, dan "Create" sedang diketik di strip zoom. Isinya konkret. Minusnya, detik pertama padat: judul, kartu klip, strip, 3 baris teks, kredit, dan caption. |
| Ritme | 3 | Hal baru umumnya muncul tiap 1-2 dtk. Tapi adegan 3 cuma 2,3 dtk, dan perintah lengkapnya hanya tampil sekitar 1 dtk (T2). Hasil payoff justru jatuh di jendela pan keluar (B1). Founderstar sekitar 2,6 dtk hampir statis (T7). Ada slot kosong di adegan 8 (T5). |
| Transisi | 4 | Pan horizontal dalam satu dunia Graph, dengan titik progres konsisten. S3 terpenuhi (detail di bawah). Transisi 8 ke 9 terbaca sebagai potongan oleh alat (T8). |
| Kebaca HP | 3 | Teks terkecil 28 px (Kredit/Sumber di kode). Caption berakhir di bottom 230 px, kartu teks berhenti di x ≤940. Masalahnya: perintah npx yang lengkap sangat singkat di layar (T2), dan teks panel klip di payoff terpotong di tepi kanan kartu (T6). |
| Payoff | 2 | Semburan kristal (f375) dan sorotan "Done." (f464) memang terlihat. Tapi "barisan kristal di sekitar karakter", yang dijanjikan judul adegan 4 dan jadi frame hero, gak tampil di frame yang diperiksa (B1). |
| Fakta | 4 | Teks yang aku cek di frame sama dengan `layar`: syarat, 660 MB, 2 GB, +3,7 GB, Node 22+, "Paket Pro $20/bulan, top-up mulai $5", dan "Langganan Claude-mu dibayar terpisah ke Anthropic". Dua perintah README juga persis. Minusnya, angka berjalan sempat menampilkan nilai antara yang salah (T3), dan judul adegan 4 gak didukung visual (B1). |
| Audio | belum dinilai | Lihat bagian "Tidak bisa dinilai". Loudness dari data alat sudah wajar. |

## Cek khusus dari Sari
1. **Hook ≤1 dtk, konkret, tanpa intro:** ya. f_001 dan still f100 jadi buktinya.
2. **Payoff rec3 jujur sebagai demo situs, dengan kredit dan label:** sebagian. Kredit "Cuplikan dari situs summerengine.com. Game milik pembuatnya." terbaca penuh di adegan 1 (f_001, f_005), adegan 4 (f375, f_015, f_016, f464), dan adegan 5 (f_017, f_018, f_020, f_021, f520). Label "Ini video demo dari situs, bukan rekaman tim late30" ada di adegan 4. Prompt diketik dan "Done." tampil. Kristal di sekitar karakter gak terlihat (B1).
3. **S1, panel MADE BY gak tampil:** ya. Di f_017, f_018, dan f520 kolom kanan berhenti di tombol "Build your founder". Di sumber (rec2 f_003, tampilan 960 px) panel MADE BY mulai di x ±656, setara ±875 di 1280. Kode mengunci batas lewat `BATAS_REC2 = 840` dan clamp `kanan` di KlipBox, termasuk saat zoom. Frame antara saat pan gak aku lihat, tapi clamp berlaku di semua frame.
4. **S2, baris "Trusted by people from" gak tampil:** ya. Potongan rec3 4,0-5,2 ditandai `pakai: false` dan gak dipakai komponen. Crop hook dan payoff berhenti di y 560, padahal baris logo di sumber ada di y ±695 (rec3 f_051, 520/532 x 708). Baris itu juga gak terlihat di frame adegan 1 dan 4.
5. **S3, transisi 3 ke 4 tanpa kabel/panah/kamera:** ya. Di `Wrap`, terminal memudar dan mengecil di frame lokal dur-14 sampai dur-7 (global ±367-374). Kartu demo baru muncul setelah itu (o = pr(f, HALF, 2*HALF)), jadi gak ada frame yang memperlihatkan keduanya. f_013 (t=12) menunjukkan kisi kosong. Di f375 terminal sudah hilang dan kartu demo masuk di posisi mirip kartu hook. Kabel di adegan 3 cuma menghubungkan kartu README ke terminal (f_012) dan gak mengarah ke klip.
6. **Perintah diketik per karakter persis, syarat dan biaya terbaca:** ya untuk isi. Hasil akhir di layar: `npx -y summer-engine@latest dev` (diketik, f_012 di tengah ketikan), `/plugin install summer --marketplace summerengine/summer`, dan `/summer:start` (f_025). Node 22 tampil di adegan 3 dan 7. 660 MB / 2 GB / +3,7 GB, Paket Pro, dan Anthropic terlihat di f_030 dan f_036. Durasi tampil perintah npx kurang (T2).
7. **Kontinuitas, ritme, ukuran teks, ruang aman:** sebagian. Lihat T2, T5, T6, T7, T8. Frame beku: tahan klip hook ±0,57 dtk sesuai kode, dan cek-hasil wajar.
8. **Penutup follow/repost dan simpan:** ya. f_038 menampilkan "SIMPAN VIDEO INI BUAT NANTI" dengan ikon simpan. f_043 menampilkan "FOLLOW ATAU REPOST POSTINGAN INI BIAR YANG LAIN TAU JUGA!", ikon follow/repost, lockup late30, `late30_studio`, dan baris repo.
9. **Loudness:** -13,87 LUFS dan -3,9 dBTP menurut data alat. Masih sesuai target ±-14 LUFS dan peak ≤-1,5 dBTP. Gak aku ukur ulang.

## Temuan

### Berat
**B1. Hasil payoff "kristal di sekitar karakter" gak tampil. Frame hero f464 gak membuktikan judul adegan 4.**
- Lokasi: adegan 4, frame 374-490. Judul layar: "LANJUTAN DEMO TADI: KRISTALNYA MUNCUL DI SEKITAR KARAKTER".
- Bukti: f_015 (t=14) dan f_016 (t=15) cuma memperlihatkan lingkaran cahaya cyan dan arena. Still f464 juga begitu, padahal catatan Sutradara menyebutnya hero "kristal + Done.". Di sumber, rec3 f_050 (t=49) belum ada kristal, sedangkan f_051 (t=50) sudah ada barisan kristal hijau di sekitar karakter. Klip payoff mulai 46,6 dtk di frame 374, jadi sumber 50,0 dtk jatuh di sekitar frame 476. Itu persis saat pan keluar ke adegan 5 dimulai (frame 476-490, B[4]+HALF dikurangi 2*HALF). Paling lama kristalnya terlihat sekitar 0,5 dtk saat bingkai sedang bergeser. Ini perkiraan dari sampel 1 fps dan perlu dikonfirmasi dengan still.
- Dampak: janji hook ("kristal muncul di game") cuma terbayar oleh semburan di awal adegan 4 (f375), yang juga sudah muncul di hook (f_005). Hasil baru yang dijanjikan judul adegan 4 gak sempat dilihat penonton. Standar reels poin 2 (payoff membuktikan janji) jadi belum terpenuhi.
- Perbaikan (Sutradara, tanpa mengubah teks/VO):
  1. Geser jendela payoff ke kanan, misalnya rec3 47,4-51,4 dtk. Sumber berdurasi 52,6 dtk, tapi cek dulu bahwa 51-52 dtk gak memuat prompt atau baris logo baru. Dengan begitu kristal tampil sekitar 1,5 dtk sebelum pan. Kalau semburan awal jadi terpotong, tetap boleh karena semburan sudah tampil di hook.
  2. Atau tahan frame ber-kristal (sumber ≥50,2) maksimal 0,6 dtk sebelum pan, sambil kamera maju ke kristal (Freeze ≤1 dtk).
  3. Arahkan anchor zoom ke barisan kristal di sekitar karakter, jangan cuma ke (700, 330).
  4. Render still ulang di frame tempat sumber ≥50,2 dtk dan pastikan kristal serta "Done." sama-sama terlihat. Jadikan frame itu hero, gantikan f464.

### Sedang
**T2. Perintah npx yang lengkap cuma tampil sekitar 1 dtk.**
- Lokasi: adegan 3. Ketikan berjalan di t lokal 10-40, sekitar frame global 308-338. Terminal memudar mulai ±367. Di f_012 (t=11) baru terketik "npx -y summer-engine@latest d", dan f_013 (t=12) sudah kosong.
- Dampak: di HP, perintah utama video hampir gak sempat dibaca. Adegan ini juga memuat 5 elemen teks dalam 2,3 dtk.
- Perbaikan: percepat ketikan menjadi t lokal 4-24 supaya perintah lengkap tampil sekitar 1,5 dtk, dan tunda pemudaran sampai batas dip. Perintahnya juga sudah ada di caption, jadi itu cadangan, tapi layar tetap harus terbaca. Jangan memperpanjang adegan dengan mengubah VO.

**T3. Angka berjalan menampilkan nilai antara yang salah.**
- Lokasi: adegan 7. Lembar kontak baris 3 kolom 4 memperlihatkan "perlu tambahan sekitar 2,4 GB" (target 3,7). AngkaNaik juga menghitung 660 dan 2 dari 0.
- Dampak: kalau penonton menjeda video, angka ruang disknya salah. Naskah cuma meminta 660 MB dan 2 GB yang berjalan naik, sedangkan 3,7 ikut berjalan karena keputusan Sutradara.
- Perbaikan: buang animasi naik untuk 3,7 GB (tampilkan langsung). Untuk 660 dan 2, selesaikan hitungannya ≤0,4 dtk sejak kartu masuk, atau ganti dengan sorotan angka tanpa nilai antara.

### Ringan
**T5. Slot kartu Claude kosong ±1,4 dtk di adegan 8.** Lembar kontak baris 4 kolom 1 memperlihatkan celah antara kartu kuota dan struk. Ini sudah dicatat Sutradara sebagai potensi masalah 9. Perbaikan: jangan sediakan slot kosong. Geser struk ke atas, lalu sisipkan kartu Claude saat VO "Langganan" dengan dorongan halus. Urutan susunan tetap ikut naskah.

**T6. Teks panel klip di payoff terpotong di tepi kanan kartu.** Di f464 dan f_016 terbaca "Create a magical forest cle:" dan "Adding OmniLight3D (Cyan, Energy". Area x 940-1000 juga tertutup tombol IG. Ini konten klip, bukan teks kita, tapi kalimat prompt yang terpotong terlihat ceroboh. Perbaikan: saat menggeser anchor untuk B1, pastikan baris YOU tetap utuh atau sengaja di luar bingkai.

**T7. Founderstar hampir statis selama ±2,6 dtk.** Di f_017 dan f_018 yang bergerak cuma kursor. Game yang "mulai jalan di halaman" (sumber t=2-3) baru tiba di ujung potongan. Perbaikan, opsional: kurangi bagian Founderstar sekitar 0,5 dtk dan beri tambahan itu ke arena, atau mulai rec2 di 0,4 dtk. Tetap patuhi crop ≤840 dan jangan sampai kartu "Maya Zhang" mendominasi.

**T8. Transisi 8 ke 9 terdeteksi sebagai potongan (36,47 dan 36,53 dtk di `study.json`).** Gerak "naik" 1920 px dalam 14 frame bisa terlihat seperti cut keras. Benchmark T-19 menargetkan nol cut keras. Perbaikan: cek still frame 1090-1100. Kalau memang terasa seperti cut, perlambat jadi ±20 frame.

**T9. Ekor penutup ±1,5 dtk setelah VO selesai (41,54 sampai 43,09).** f_042 dan f_043 di lembar kontak tampak nyaris sama. Cek-hasil menyatakan wajar, tapi zoom-out graf yang dijanjikan catatan Sutradara gak terlihat jelas di sampel. Perbaikan: pastikan ada gerak sampai frame terakhir, atau pendekkan ekornya ke ±0,8 dtk.

## Tidak bisa dinilai (belum diperiksa, bukan skor 4)
- **Audio:** belum didengar siapa pun. Pelafalan belum dicek: cek-suara 0,968, "Claude" terbaca "cloud", dan "slash" gak terbaca. Kalau "slash summer start" memang gak terucap, langkah adegan 6 bisa salah dipahami. Owner atau Sari perlu mendengar sebelum lolos. Sinkron VO dengan teks layar dan kata kuning juga belum dicek.
- **Gerak antar frame:** kehalusan pan, dip 3 ke 4 frame per frame (frame 367-381), frame dobel dari rec3 25 fps dan rec1 50 fps, kedipan bingkai "Done.", ritme ketikan. Semua ini cuma disimpulkan dari kode dan sampel 1 fps.
- **Frame di antara sampel:** S1 saat pan masuk/keluar Founderstar (frame 477-483 dan 555-563) cuma dijamin oleh clamp kode, belum dilihat. Hal yang sama berlaku untuk tahan klip hook di frame 126-157.
- **Ketajaman di HP sungguhan:** upscale strip hook ±3,4x terlihat lembut tapi terbaca di f100. Belum dicek di layar HP.

## Langkah berikut
1. Sutradara: perbaiki B1 (wajib), lalu T2 dan T3. T5-T9 opsional tapi disarankan.
2. Sari: render ulang, lalu buat still di frame hero payoff yang baru, frame 330-372 (terminal), frame 1090-1100, dan frame 1285. Buat ulang frame per detik dan jalankan cek-hasil.
3. Owner atau Sari: dengarkan VO (Claude/cloud, slash).
4. Pemeriksa video putaran 2.
