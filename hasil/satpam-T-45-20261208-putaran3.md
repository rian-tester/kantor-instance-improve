# Cek Satpam T-45 (autoaja, reels, tayang Sel 8/12/2026), putaran 3

Hasil: **LOLOS**

Berkas
- hasil/naskah-T-45-20261208.md, .json, -vo.txt
- SHA256 hasil/naskah-T-45-20261208.json: d654846ba893e152cc18d018863be899d14c0315cc84844adb1e1a1eed2189b3 (sama dengan putaran 2, JSON tidak berubah)

## Verifikasi dua perbaikan wajib putaran 2
- A (durasi): header md "VO ±90 kata ... target maksimal 45 dtk"; tabel adegan 7 = 41-45 dtk. Cocok dengan hitungan putaran 2 (90 kata). YA.
- B (sumber Edo): header md memuat "Edo = Tokyo zaman dulu (Wikipedia EN Edo, ... 'the former name of Tokyo', dibuka 29/11/2026)"; tabel Sumber md baris 4 (Wikipedia EN Edo, adegan 1, 2); hasil/riset-T-45-echigoya-20261129.md baris 30. Label "pengetahuan umum" sudah hilang. Putaran 2 saya sudah membuka halamannya lewat WebFetch dan kutipannya cocok. YA.

## Alat
- `python3 alat/cek-bahasa.py hasil/naskah-T-45-20261208-vo.txt`: 0 temuan.
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-45-20261208.json`: `[]`.

## Tes baca keras
VO utuh dibacakan: wajar, kecuali adegan 2 "Menurut Perpustakaan Metropolitan Tokyo, tokonya berjualan tunai dengan harga yang dipasang." agak seperti laporan. Penulis sengaja tidak mengubahnya karena "diumumkan" menggeser klaim sumber. Saya terima: itu saran tidak wajib, kalimatnya setia pada sumber ("prices as advertised") dan masih terbaca.

## Catatan kecil (tidak menahan)
- Tabel Sumber md urutan nomor 1, 2, 4, 3 (rapikan kalau sempat).
- JSON slide 1 "sumber" belum memuat kata "via", beda tipis dengan caption.
- Durasi tetap diukur ulang dari VO fal sebelum produksi.

Klaim publik tersisa: semuanya punya sumber terbaca (Perpustakaan Metropolitan Tokyo, Wikipedia Edo, Wikipedia Mitsukoshi). Daftar harga warung kopi berlabel SIMULASI. Tidak ada harga atau produk autoaja. Naskah boleh lanjut ke manajer sosmed, belum disetujui owner.
