# Satpam T-54-20261213 late30, putaran 1

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Naskah tidak diubah Satpam.
Naskah: hasil/naskah-T-54-20261213-late30-final.json
SHA256: aaf697dbaabae93ee83d0a5db71ccb052a5228ab2b18cb8bd902a094d13b8484
Lembar sumber: hasil/sumber-T-54-20261213-late30.md
Dibaca: hasil/brief-T-54-satpam.md, hasil/brief-T-54-penulis.md, kitab-bahasa/ATURAN.md, kitab-bahasa/pasangan.md, .claude/skills/anti-slop-indo/SKILL.md, brand/selera-late30.md, contoh hasil/satpam-T-52-20261202-putaran3.md dan putaran4.md.

## Putusan: BELUM LOLOS
Sebabnya: cek-bahasa keluar 1 temuan (exit 1). Ada juga 1 kalimat checklist yang gak jelas maksudnya dan 1 sumber pendukung hook yang belum dicatat. Semua sumber yang tercatat kebuka dan mendukung klaim. Kalimat yang kena gak sampai setengah, jadi cukup ditambal.

## cek-bahasa
`python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261213-late30-final.json` → exit 1, 1 temuan:
- aturan 7, «hal ini», caption baris 1: "Cek empat hal ini sebelum tutup laptop, terutama catatan buat besok."

## Tabel cek

| No | Cek | Ya/Tidak | Bukti |
|---|---|---|---|
| 1 | cek-bahasa 0 temuan | Tidak | Lihat di atas. |
| 2 | Struktur (teks[0] wordmark, label sumber terakhir, field `sumber` sama persis, caption 4 baris urut) | Ya | Gambar 2: teks[4] = sumber = "Sumber: Wikipedia, Indie game". Gambar 3: teks[4] = sumber = "Sumber: Unity Manual, Rigidbody". Gambar 1 dan 4 sumber "". Caption 4 baris, urutan sama dengan gambar, hashtag 5/4/5/4. |
| 3 | Judul maks 8 kata, bukan instruksi polos | Ya | "Besok buka scene, lupa lagi ngapain?" (6), "Game indie favoritmu tahun ini apa?" (6), "Kubusmu gak jatuh waktu di-Play?" (5), "Progres sebulan rasanya gak ada apa-apanya?" (6). Semuanya masalah atau pertanyaan. |
| 4 | Penutup spesifik | Ya | G1 "Mana yang paling sering kamu lewatin?", G2 "Sebut judulnya, plus satu hal yang bikin kamu betah main.", G3 "Coba pasang Rigidbody di satu kubus, tekan Play, lalu lihat kubusnya jatuh atau gak.", G4 "Minggu ini, bagian game mana yang mau kamu rekam duluan?" Semuanya cuma masuk akal buat gambar masing-masing. |
| 5 | Sumber dibuka ulang & mendukung | Ya, dengan catatan | S1 dan S2 kebuka dan cocok (lihat bagian Sumber). Hook G3 bersandar pada halaman lain yang belum dicatat (wajib 3). |
| 6 | Gambar tanpa sumber bebas angka/klaim pasti | Ya | G1 checklist saran. G4: "Pas dijejerin, perubahan kecil jadi kelihatan." Ini pengamatan lunak, bukan angka atau klaim algoritma. |
| 7 | Tanpa harga/promo/terbaik/bajakan | Ya | Tidak ada. |
| 8 | Register kamu/gak/udah | Ya | grep: cuma "gak", "udah", "kamu/-mu". Tidak ada saja/tidak/sudah/Anda/lu/nggak. |
| 9 | Pilihan PERTANYAAN elemen bersih | Tidak berlaku | G2 pertanyaan terbuka tanpa pilihan. |
| 10 | Tidak kembar dengan 2/12 atau 14–16/12 | Ya | Checklist scene, indie game, Rigidbody, GIF progres: tidak ada di 2/12 (polygon, Cube.027, visual scripting, Unity vs Unreal) atau 14–16/12. |
| 11 | Tes baca keras | Tidak, 1 kalimat | "Satukan lampu dan kamera cadangan" (wajib 2). |

## Sumber (dibuka Satpam dengan WebFetch, 1/12/2026)
- S1 https://en.wikipedia.org/wiki/Indie_game. Ketemu: "is a video game created by individuals or smaller development teams" dan "typically without the financial and technical support of a large game publisher". Halaman juga bilang "there is no exact, widely accepted definition of what constitutes an "indie game"". Naskah pakai "biasanya", jadi masih jujur. Didukung.
- S2 https://docs.unity.com/en-us/engine/current/manual/physics-section/physics-overview/rigidbody/class-rigidbody (alihan docs.unity3d.com). Ketemu: "A Rigidbody provides a physics-based way to control the movement and position of a GameObject." dan Use Gravity: "...applies a force to move the GameObject in the direction of simulated gravity (by default, down the y axis). Use Gravity is enabled by default." Didukung.
- Tambahan dari Satpam (keraguan 4): https://docs.unity.com/en-us/engine/current/manual/physics-section/physics-overview/rigidbody/rigidbodies-overview (alihan dari https://docs.unity3d.com/Manual/RigidbodiesOverview.html). Ketemu: "To simulate physics-based behavior such as movement, gravity, collision, and joints, you need to configure items in your scene as rigid bodies." Kalimat ini yang mendukung judul "Kubusmu gak jatuh waktu di-Play?": tanpa Rigidbody, objek gak ikut gravitasi. Judul diterima, asal halaman ini masuk lembar sumber (wajib 3). Batasnya: kubus ber-Rigidbody juga gak jatuh kalau Is Kinematic nyala atau Use Gravity dimatikan. Cukup ditulis di lembar sumber.
- Keraguan 5 ("Play"): https://docs.unity.com/en-us/engine/current/manual/unity-editor/editor-windows-views-reference/game-view: "Select **Play** to switch the Editor to Play mode." dan "Use Play mode to run your project and test how it works as it would in a built application." "Play" itu nama tombol di antarmuka, bukan klaim fakta, jadi gak perlu label. Boleh dicatat di lembar sumber (opsional).

## Perbaikan WAJIB
1. Caption baris 1: "Cek empat hal ini sebelum tutup laptop, terutama catatan buat besok." Kena «hal ini» (ATURAN 7). Arah: sebut langsung, mis. "Sebelum tutup laptop, cek empat langkah di gambar, terutama catatan buat besok." Abis itu jalankan cek-bahasa lagi.
2. Gambar 1, item checklist: "Satukan lampu dan kamera cadangan". Kalau dibacain ke teman, dia bakal nanya "disatuin ke mana?" atau "maksudnya dihapus?". Tulis tindakannya jelas, mis. dikumpulin di satu grup/collection atau dihapus kalau dobel. Penulis yang pilih maksud aslinya.
3. Lembar sumber: tambah URL rigidbodies-overview di atas, berikut kutipan "you need to configure items in your scene as rigid bodies" dan batas Is Kinematic/Use Gravity. Label slide tetap "Sumber: Unity Manual, Rigidbody", gak perlu diubah.

## Catatan (opsional)
- Caption baris 3: "Kubus pertamamu tadi jatuh ke mana?" Pertanyaannya agak janggal karena kubus jatuhnya ke bawah. Usul: "Kubusmu tadi jatuh atau gak?" atau "Abis itu, kamu mau coba fisika apa lagi?"
- Panjang G3: isi 17 + penutup 14 = 31 kata. Masih "sekitar 30", diterima.
