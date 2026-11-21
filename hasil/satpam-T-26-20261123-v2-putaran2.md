# Satpam T-26 v2, putaran 2

Verdik: LOLOS.

Hash diperiksa (cocok dengan yang dilaporkan):
- hasil/naskah-T-26-20261123-v2.json, SHA256 f5f35aa002ecc6623075a51fb366e46ad1cb3ec20f5b5366bfcdfa266b62a68c
- hasil/naskah-T-26-20261123-v2-vo.txt, SHA256 0808564d5baefb2f1856e44ee0242d8a8a8ce9308f0b4694ab7ba35b6c7d2efc

| # | Perbaikan putaran 1 | Bukti | Hasil |
|---|---|---|---|
| 1 | Caption tanpa klaim Blender Lab | md dan json caption: "Ini integrasi pihak ketiga, bukan buatan Blender (README)." Frasa "Blender Lab" tidak ada di caption (hanya di catatan fakta md baris 38 dengan label "detail tidak diklaim", tidak tayang) | YA |
| 2 | Prompt layar adegan 6 persis yang terlihat | Frame demo-ahujasid.mp4 (ffmpeg, detik ke-1,5 dan ke-2,5): chat menampilkan "Can you create a low poly cabin in the woods like this? Use the right material and lighting..." Naskah memakai bagian awalnya, "...like this?", persis dan dipotong di batas kalimat. md dan json sama | YA |
| 3 | VO adegan 7 | vo.txt dan md: "Fitur intinya jalan tanpa API key, kunci akses layanan." | YA |
| 4 | JSON sinkron md | Slide 2/4 (label "untuk Claude Code" dan "untuk add-on Blender"), slide 6, 7, 8, caption: sama dengan md. Catatan "Belum dijalankan cek-bahasa" sudah hilang. Selisih kecil slide 2 ("repo GitHub berlisensi MIT" vs "MIT") tetap setara isinya, tidak menyesatkan | YA |

cek-bahasa: `python3 alat/cek-bahasa.py --json --naskah hasil/naskah-T-26-20261123-v2.json` keluar `[]`, nol temuan.

Kalimat berubah: caption (pihak ketiga) bersumber README yang sudah kubuka di putaran 1; VO adegan 7 terbaca natural saat dibaca keras.

Catatan non-blok (tidak menahan): kalimat adegan 6 "lalu diminta revisi lewat chat" dan label "versi lama" sudah masuk. Ukur durasi dari audio jadi (target 38-44 dtk). Izin owner untuk video demo tetap pastikan tercatat di task.
