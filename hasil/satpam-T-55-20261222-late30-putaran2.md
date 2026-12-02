# Satpam T-55, 22/12/2026 (hari 21), late30_studio, putaran 2 (ringan)

Diperiksa Satpam, 02/12/2026. Aturan: hasil/brief-T-54-satpam.md, diganti hasil/brief-T-55-penggantian.md. Dasar: hasil/satpam-T-55-20261222-late30-putaran1.md (W1–W5).

## Putusan: LOLOS DENGAN CATATAN

W1–W4 terpasang persis sama dengan kalimat Satpam putaran 1. Tidak ada kalimat lain yang berubah. cek-bahasa `[]`. Catatannya cuma satu dan tidak wajib: "denah level-nya" muncul dua kali di G2 (judul dan elemen 2).

## Berkas
| Hal | Nilai |
|---|---|
| Naskah diperiksa | hasil/naskah-T-55-20261222-late30-final.json |
| SHA256 | b3b40dd477737a476a94e79d296635fc929e0b60c387a340f85a4a5c122f9830 |
| Pembanding putaran 1 | hasil/naskah-T-55-20261222-late30-final-putaran1.json, SHA256 f8be469506e47ded4f2325a6a29f617456556bdde1e4544263c1d5ac1fd5d7c3 (dicek ulang, cocok) |
| Lembar sumber | hasil/sumber-T-55-20261222-late30.md (tidak dibuka ulang karena isi klaim tidak berubah; kutipan S1–S3 putaran 1 tetap berlaku) |
| cek-bahasa | `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-55-20261222-late30-final.json` → `[]`, 0 temuan |
| cek-naskah | dijalankan Desainer, lolos (laporan Sari, tidak diulang Satpam) |
| Naskah uji opsional | /tmp/claude-1001/-home-kantor-kantor/240637ea-4a17-58ac-9ce2-5c4bc2e51267/scratchpad/naskah-uji-T-55-20261222-late30-denahnya.json, SHA256 eae9d4b580b7a56d8288397e8d612f70d3b565c35c9c85b1034ebbbb176406c1, cek-bahasa `[]` |

## Cocokkan W1–W4 (ya/tidak + bukti)
| No | Elemen | Kalimat Satpam putaran 1 terpasang persis? | Bukti di naskah |
|---|---|---|---|
| W1a | Slide G1 elemen 2 | Ya | "Ada yang pengin nyiram kebun virtual pelan-pelan, ada juga yang malah ngulang lawan bos game yang sama sampai tumbang." |
| W1b | Caption 1 (sebelum hashtag) | Ya | "Ada hari yang cocoknya buat game santai, ada juga hari yang bikin kamu pengin ngelawan bos game yang susah sampai menang. Game kamu nanti mau nemenin pemain yang lagi capek atau yang lagi pengin ditantang?" Kalimat ulangan 19/12 sudah hilang. Hashtag tetap. |
| W2a | Slide G2 elemen 2 | Ya | "Di Rogue (1980), denah level-nya diacak ulang tiap kali main." |
| W2b | Slide G2 elemen 3 | Ya | "Caranya pakai procedural generation: isi game dibikin otomatis dari aturan dan angka acak." |
| W2c | Label G2 elemen 5 = field `sumber` | Ya | keduanya "Sumber: Wikipedia, Procedural generation, Rogue" (47 karakter, muat satu baris 28 px kata Desainer) |
| W2d | Caption 2 | Tidak diubah, sesuai | sama dengan putaran 1 |
| W3a | Slide G3 penutup | Ya | "Pas rekamannya diputar ulang, ada momen yang tadi gak kamu sadari?" |
| W3b | Caption 3 (sebelum hashtag) | Ya | "Pas playtest, alias minta teman main buat nguji game kamu, catatan bisa ketinggalan detail kecil. Rekaman layar bisa diputar ulang, jadi momen dia muter-muter atau ragu bisa kamu lihat lagi. Pas rekamannya diputar ulang, ada momen yang tadi gak kamu sadari?" |
| W4a | Slide G4 elemen 2 | Ya | "Mike Bithell ngerjain game Thomas Was Alone di luar jam kerja, waktu dia masih kerja jadi desainer game di Bossa Studios." |
| W4b | Caption 4 kalimat 1 | Ya | "Waktu masih jadi desainer game utama di Bossa Studios, Mike Bithell ngerjain Thomas Was Alone di luar jam kerja, dan kantornya ngizinin." |
| W5 | cek-bahasa diulang + SHA256 baru | Ya | `[]`, SHA256 b3b40dd4… |

## Cek ringan sisa
| Cek | Ya/Tidak | Bukti |
|---|---|---|
| Ada kalimat lain berubah selain W1–W4? | Tidak | dibandingkan elemen per elemen dengan berkas putaran 1; judul, penutup G1/G2/G4, label G4, caption 2, kalimat 2 caption 4 sama |
| Klaim baru tanpa sumber? | Tidak | G2 tetap Rogue (1980) + procedural generation (S1, S2); G4 Bossa Studios + di luar jam kerja (S3, "lead game designer at Bossa Studios", "on Bithell's off-hours with Bossa's blessing") |
| "desainer game utama" = "lead game designer" | Ya | terjemahan wajar, tidak melebihkan |
| Register kamu/gak/udah, tanpa campur | Ya | "gak" G2, G3; tidak ada tidak/saja/sudah/Anda/lu |
| Tes baca keras | Ya | semua kalimat W1–W4 terdengar lisan. Sisa: "denah level-nya" dua kali di G2 (lihat catatan) |
| Isi + penutup sekitar 20–30 kata | Ya | G2 31 kata (30 kalau pakai "denahnya") |
| G3 slide dan caption sama-sama ditutup "Pas rekamannya diputar ulang, …" | Diterima | memang usulan Satpam putaran 1; caption menutup dengan pertanyaan yang sama dengan gambar, seperti G2 dan G4 |

## Catatan (tidak wajib)
C1. Kritikus: "denah level-nya" terulang di judul G2 ("Main ulang, denah level-nya ganti lagi?") dan elemen 2. Setuju diganti, karena judul sudah menyebut denah level sehingga "denahnya" jelas rujukannya.
- Slide G2 elemen 2, ganti
  "Di Rogue (1980), denah level-nya diacak ulang tiap kali main."
  jadi
  "Di Rogue (1980), denahnya diacak ulang tiap kali main."
- Caption: tidak berubah (caption 2 pakai "denah dungeon (ruang bawah tanah)", tidak terulang).
- Fakta tidak berubah, jadi sumber tidak perlu dibuka ulang. Naskah uji dengan perubahan ini: cek-bahasa `[]`.
- Kalau dipasang: jalankan ulang cek-bahasa dan cek-naskah, catat SHA256 baru. Tidak perlu putaran 3 Satpam asalkan cuma kalimat ini yang berubah.

C2. Catatan putaran 1 tetap berlaku: jangan tag @mikebithell sebelum akun resmi diriset dan owner setuju; G1 dan G3 tanpa label sumber; ilustrasi G2 denah grid dungeon, bukan bukit atau gelombang; komposisi mitos G4 beda dari 18/12 dan 20/12.
