# Cek Satpam T-45 (autoaja, reels, tayang Sel 8/12/2026), putaran 2

Hasil: **BELUM LOLOS** (tinggal 2 perbaikan kecil; 5 dari 6 perbaikan putaran 1 sudah beres).

Berkas diperiksa
- hasil/naskah-T-45-20261208.md (v2), .json (SHA256 d654846ba893e152cc18d018863be899d14c0315cc84844adb1e1a1eed2189b3), -vo.txt
- `python3 alat/cek-bahasa.py hasil/naskah-T-45-20261208-vo.txt` : 0 temuan.
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-45-20261208.json` : `[]` (0 temuan). Exit bersih. Tes baca keras tetap dinilai di bawah.

## Verifikasi sumber (dibuka ulang 29/11/2026 lewat WebFetch)
- Perpustakaan Metropolitan Tokyo (d=5682): terbuka. Kutipan: "the antecedent of the modern Mitsukoshi department stores" dan "cash only, prices as advertised". Jadi "cikal bakal toko serba ada (department store) Mitsukoshi" dan "tunai + harga yang diumumkan/dipasang" didukung langsung. YA.
- Halaman yang sama TIDAK menyebut Edo = Tokyo. Lihat perbaikan B.
- Wikipedia EN Edo (https://en.wikipedia.org/wiki/Edo): terbuka. "Edo is the former name of Tokyo", "Historical name of Tokyo until 1868". Sumber ini mendukung klaim, tapi belum tercatat di riset maupun tabel Sumber naskah.

## Status 6 perbaikan putaran 1
1. Hook (cek 4): BERES. VO adegan 1 "Capek jawab 'Berapa, Kak?' terus? Toko kain di Edo, Tokyo zaman dulu, punya caranya." Teks slide 1 "Capek jawab 'Berapa, Kak?' terus?" = 5 kata, menjanjikan jawaban untuk masalah penjual; dibayar adegan 4-6. Kalimat "Pembeli gak perlu tanya" sudah hilang. YA.
2. Klaim hasil adegan 6: BERES. "Harganya kelihatan duluan, jadi pembeli bisa lihat sendiri sebelum bertanya." Md, VO, dan json slide 6 sama. Tidak lagi mengklaim berkurangnya pertanyaan. YA.
3. Kalimat adegan 3: BERES. "Di warungmu, 'Berapa, Kak?' mungkin sering muncul. Jawab satu-satu itu capek." Tanpa "Dan", tanpa menuduh, berlabel SIMULASI. YA.
4. Penjelasan Edo dan toko serba ada: SEBAGIAN.
   - "toko serba ada Mitsukoshi": BERES, didukung kutipan "department stores" dari halaman Library. Catatan: tabel Sumber baris 2 mengaitkannya ke Wikipedia Mitsukoshi; lebih kuat mengutip halaman Library (baris 1) untuk frasa ini.
   - "Edo = Tokyo zaman dulu": BELUM. Md header menyebutnya "pengetahuan umum", tidak ada di riset T-45 maupun tabel Sumber. Aturan: fakta publik harus punya sumber terbaca. Lihat perbaikan B.
5. Kredit gambar: BERES. Kredit netral "Katsushika Hokusai, domain publik, via Wikimedia Commons" ada di caption (md dan json). Frase "sketsa" dan "Guide to Famous Spots" sudah tidak dipakai di teks publik. Kredit di frame hook dipindah ke pojok kecil (md adegan 1). Butir "belum terverifikasi" mengakui jenis karya belum dipastikan; itu jujur dan cukup, karena kredit tidak menyebut jenis. Catatan kecil: json slide 1 "sumber" tidak memuat kata "via" (beda tipis dengan caption); samakan.
6. Label SIMULASI dan header durasi:
   - SIMULASI: BERES. Adegan 3, 4, 5 (papan harga), dan 6 berlabel. YA.
   - Header durasi: BELUM. Lihat perbaikan A.

## Perbaikan wajib (Penulis yang merevisi)
A. Header durasi vs tabel (durasi).
   - Header md: "VO ±96 kata ... target maksimal 45 dtk". Tabel: adegan 7 berakhir di 46 dtk. Hitungan saya dari -vo.txt: 90 kata (bukan 96), jadi ±37-40 dtk bicara + jeda, kira-kira 43-46 dtk.
   - Sebelum: "VO ±96 kata; ... target maksimal 45 dtk" (header) dan "42-46" (tabel adegan 7).
   - Sesudah: tulis "VO ±90 kata, target ±45 dtk" dan ubah adegan 7 jadi "42-45", atau tulis target "maks 46". Ukur ulang dari VO fal sebelum produksi.
B. Sumber "Edo = Tokyo zaman dulu" (cek 2).
   - Tambah baris di tabel Sumber md: "Wikipedia EN, Edo | https://en.wikipedia.org/wiki/Edo | 29/11/2026 | 'Edo is the former name of Tokyo' | adegan 1, 2". Tambahkan juga ke hasil/riset-T-45-echigoya-20261129.md (aturan: fakta hanya sah dari riset). Hapus label "pengetahuan umum" di header md.

## Saran (tidak wajib)
- Adegan 2 VO "Menurut Perpustakaan Metropolitan Tokyo, tokonya berjualan tunai dengan harga yang dipasang." Sumber aslinya "prices as advertised"; "dipasang" boleh, tapi kalau mau lebih setia: "harganya diumumkan". Kalimatnya masih terdengar seperti laporan; versi lebih lisan: "Kata Perpustakaan Metropolitan Tokyo, tokonya bayar tunai dan harganya diumumkan."
- Adegan 6 banding: tambah label sisi "Tanpa daftar harga" vs "Dengan daftar harga".

## Tes baca keras
Dibacakan ke teman: kalimat adegan 1, 3-7 terdengar wajar. Kalimat yang masih agak kaku: "Menurut Perpustakaan Metropolitan Tokyo, tokonya berjualan tunai dengan harga yang dipasang." (laporan, 11 kata, panjang untuk satu napas; usul di atas). "Namanya Echigoya, cikal bakal toko serba ada Mitsukoshi." sekarang jelas karena Edo dan toko serba ada sudah dijelaskan. Hook VO 14 kata (±5 dtk), wajar karena teks layar hook 5 kata yang menahan scroll.

## Uji cover dan payoff
- Janji cover: "Capek jawab 'Berapa, Kak?' terus? / Toko kain di Edo punya caranya." Pemilik usaha berhenti scroll; tahu akan dapat cara.
- Payoff adegan 4-6: daftar harga 5 barang, tempel di kertas/story/bio, harga terlihat sebelum bertanya. Melunasi janji dan memberi hasil baru. YA.

## Gaya (brief)
Konsisten gak/aja/tau/kamu ("warungmu", "terlarismu"), tanpa Anda/kalian/lu. Tanpa harga produk autoaja; harga warung kopi berlabel SIMULASI. Ajakan penutup "Follow atau repost ..." kalimat wajib standar-reels.

Setelah A dan B dibereskan, jalankan lagi cek-bahasa.py; kalau tetap 0 temuan, naskah bisa lolos tanpa putaran penuh. Saya tidak menulis ulang apa pun dan tidak menambah fakta ke naskah; sumber Wikipedia Edo hanya saya baca untuk memastikan klaim itu benar.
