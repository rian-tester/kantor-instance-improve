# Satpam T-54-20261203 autoaja, putaran 2

Tanggal cek: 1/12/2026. Satpam sesi terpisah dari Penulis. Cek singkat bagian yang berubah sejak putaran 1.
Naskah: hasil/naskah-T-54-20261203-autoaja-final.json
SHA256: cc7772cbab4d9bdfcdf872aca16dcc0dc5c141c39f2bfaaf9bbd7660f724ce79
Lembar sumber: hasil/sumber-T-54-20261203-autoaja.md (klaim G1 tidak berubah, A1 tidak dibuka ulang; kutipan sudah dicocokkan WebFetch di putaran 1)
cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-54-20261203-autoaja-final.json` keluar `[]` (0 temuan).

## Putusan: LOLOS

## Perbaikan wajib putaran 1

| No | Wajib | Beres? | Kalimat baru |
|---|---|---|---|
| 1 | G2 "Coba cek empat hal ini ada atau belum:" | Ya | "Bio itu teks pendek di bawah nama akun. Coba cek, empat isi ini udah ada di bio kamu belum?" |
| 2 | G2 butir checklist telegram | Ya | "Kamu jualan apa?" / "Tokomu ada di kota mana?" / "Cara pesannya gimana?" / "Jam bukanya kapan?" (satu elemen per butir, isi sama, gak nambah fakta). Caption 2 tetap daftar dalam kalimat ("jualan apa, area mana, cara pesan, dan jam buka"), lolos alat. |
| 3 | G3 "Orang yang mampir melihatnya kayak lihat etalase toko" | Ya | "Feed itu deretan postingan di profilmu. Orang yang mampir kayak lagi lihat etalase toko: barangnya apa, rapi atau berantakan." Penutup: "Coba buka profilmu sekarang. Postingan mana yang pengin kamu taruh paling depan?" |
| 4 | cek-bahasa `[]` + SHA256 baru | Ya | `[]`, SHA256 di atas. |

## Tes baca keras (kalimat yang berubah)
- G2 "Coba cek, empat isi ini udah ada di bio kamu belum?": kedengaran orang ngomong. Ya.
- G2 butir tanya: alami, kayak orang nanya langsung. Ya.
- G3 "Orang yang mampir kayak lagi lihat etalase toko": "mampir" nyambung ke "profilmu" di kalimat sebelumnya. Ya.
- G4 tambahan "misalnya tiap malam sebelum tutup toko": alami, tanpa angka jam, bukan saran jam posting (soal waktu balas komentar). Ya. Catatan ringan: banyak penjual online gak punya toko yang "tutup"; gak wajib diubah.

## Cek ulang singkat
| Cek | Ya/Tidak | Bukti |
|---|---|---|
| Struktur | Ya | G1 teks terakhir = `sumber` = "Sumber: Wikipedia, Social media reach"; G2-G4 `sumber` kosong tanpa label; caption 4 baris urut. |
| Register | Ya | "udah", "aja", "gimana", "kamu". Tidak ada saja/tidak/sudah/Anda/lu. |
| Masalah baru | Tidak ada | |

## Saran (gak wajib, bukan alasan menahan)
- Saran putaran 1 (G1 "setelah melihatnya", variasi "cara pesan", pola judul "...apa, sih?") tidak diambil. Tidak menahan.
