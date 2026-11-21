# Satpam T-26 v2 (reels late30_studio, tayang 23/11/2026), putaran 1

Verdik: BELUM LOLOS (1 klaim tanpa sumber, 2 perbaikan wajib kecil).

Berkas dicek:
- hasil/naskah-T-26-20261123-v2.json, SHA256 acb692c0d7e80fde6788f45faef565582f4c0d916d554c0018837fbfd011e0f7
- hasil/naskah-T-26-20261123-v2-vo.txt, SHA256 533c493407610f789fe4c262bb66a3039d83fe32598fa1995e29f4f536495cd7
(hash ini versi yang diperiksa, bukan stempel lolos; hitung ulang setelah revisi)

## 1. Fakta (README dibuka ulang via WebFetch, jsdelivr, 20/11/2026)
| Klaim naskah | Hasil |
|---|---|
| `claude mcp add blender uvx mcp-for-blender` dan `uvx mcp-for-blender install-addon` | COCOK, persis |
| Blender 3.0+, Python 3.10+, uv | COCOK |
| Edit > Preferences > Add-ons, "Interface: MCP for Blender" | COCOK (Quickstart) |
| Tab "MCP for Blender" (N), tombol Start MCP Server | COCOK |
| Meshy butuh paket berbayar | COCOK ("Your own API key needs a paid Meshy plan") |
| Socket tanpa autentikasi/enkripsi, bisa jalankan Python | COCOK |
| blender-mcp kini mcp-for-blender | COCOK (paket PyPI pindah) |
| MIT | COCOK (GitHub API spdx MIT) |
| 35,1 ribu bintang | COCOK: GitHub API hari ini 35069, dibulatkan 35,1 ribu. VO "tiga puluh lima ribu lebih" benar |
| Demo ditaut di README | COCOK (baris "Give a reference image... Watch") |
| **Caption: "ada juga versi resmi dari Blender Lab"** | **GAGAL.** README tidak menyebut Blender Lab; README justru bilang "third-party integration and not made by Blender". Riset T26 dan naskah v1 juga tidak memuat frasa itu. Naskah sendiri menulis "detail tidak diklaim" tapi caption tetap mengklaim. Tanpa sumber = belum terbukti. |

Perbaikan 1 (wajib): hapus kalimat "Ini proyek komunitas, ada juga versi resmi dari Blender Lab." Pengganti yang bersumber: "Ini integrasi pihak ketiga, bukan buatan Blender." (README: "This is a third-party integration and not made by Blender.")
Kalau Penulis tetap mau sebut Blender Lab, lampirkan URL + kutipan + tanggal akses; saya akan buka dan cocokkan.

## 2. Standar reels
- Tabel Kebutuhan aset: ADA, 7 kolom lengkap, semua adegan tercakup, cadangan ada. YA.
- Hook adegan 1: "AI bisa bikin scene tiga D lewat ketikan." 7 kata, 1 kalimat konkret, tanpa intro. YA.
- Payoff bergerak nyata: adegan 6 pakai video demo asli Siddharth Ahuja, kredit "Demo: Siddharth Ahuja" tampil di layar; janji hook dibayar. YA. Catatan: izin owner 20/11 hanya saya terima dari pesan Sari, tidak ada berkas izin tertulis; pastikan tercatat di task.
- Klaim kecepatan/"tampilan terbaru": tidak ada di VO, layar, caption. YA. (Catatan teknis sudah mengingatkan Claude 3.7 dan Blender 4.3.2.)
- Kredit MIT di adegan 8: plakat "github.com/ahujasid/blender-mcp, MIT, (c) 2025 Siddharth Ahuja". YA.
- Interaktif (ketikan, centang, angka berjalan): YA.

Perbaikan 2 (wajib, kecil): adegan 6 layar menulis "Can you create a low poly cabin..." sambil catatan teknis bilang itu "yang terlihat di video (terpotong)". Analisis demo mencatat video hanya menampilkan "low poly cab...". Tulis persis yang terlihat ("Can you create a low poly cab...") atau Sutradara konfirmasi dari frame bahwa kata "cabin" utuh tampil. Jangan menambah teks yang tidak ada di video.

Catatan non-blok: demo memakai UI lama panel "Blender MCP" (port 9876) sedangkan adegan 5 menampilkan UI baru "MCP for Blender". Sudah ada peringatan versi di catatan teknis; kalau muat, tambah label kecil adegan 6 "demo versi lebih lama" agar jujur ke penonton yang membandingkan.

## 3. Bahasa
- `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-26-20261123-v2.json`: keluaran `[]`, exit 0, nol temuan. LULUS.
- Baca keras VO: terdengar seperti orang bicara, tidak ada kalimat >18 kata (terpanjang 13: "Di demo dari pembuat repo, Claude dikasih gambar referensi dan prompt, perintah tertulis."). Istilah (terminal, add-on, prompt, API key, MCP) dijelaskan sekali. Register konsisten gak/aja-gaya santai, tanpa campuran kamu/lu.
- Satu kalimat janggal: "Inti pakainya tanpa API key, kunci akses layanan." Kata "Inti pakainya" kaku/ambigu. Usul: "Fitur intinya jalan tanpa API key, kunci akses layanan." (layar tetap "INTI TANPA API KEY".)
- Kalimat adegan 6 "kabin muncul bertahap, lalu diminta revisi" kurang jelas siapa yang minta; usul: "lalu penggunanya minta revisi lewat chat."
- Durasi VO: sekitar 102 kata, kira-kira 38-42 detik dengan ritme TTS Indonesia. Di dalam target 38-44; tidak ada indikasi >46. Ukur ulang dari audio jadi.
- Sinkron JSON vs md: slide 2 JSON "blender-mcp, repo GitHub berlisensi MIT" vs md "blender-mcp, MIT. 35,1 ribu bintang"; JSON adegan 4 tanpa label "untuk Claude Code / untuk add-on Blender". Samakan. Juga hapus kalimat stale "Belum dijalankan cek-bahasa" di baris 3 naskah md.

## 4. Caption
- Jujur soal Meshy berbayar, socket tanpa autentikasi, tanggal bintang, kredit demo dan lisensi: BAIK. Tidak ada janji untung.
- Satu-satunya masalah: kalimat Blender Lab (lihat perbaikan 1).
- Saran kecil: "Meshy butuh paket berbayar" lebih tepat "API key Meshy butuh paket berbayar" (kata README).

## Ringkasan perbaikan
1. Hapus/ganti klaim Blender Lab di caption (json "caption" dan md).
2. Samakan teks layar adegan 6 dengan yang benar-benar terlihat di video.
3. Ganti "Inti pakainya" di VO adegan 7 (opsional tapi disarankan; ubah di vo.txt, json, md bersamaan, lalu jalankan ulang cek-bahasa).
4. Sinkronkan JSON dengan md, hapus catatan "belum dijalankan cek-bahasa".
Setelah revisi kirim balik; saya cek ulang hash dan cek-bahasa.
