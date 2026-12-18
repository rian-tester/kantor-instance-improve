---
kode: T-09
judul: Laporan pemakaian harian (token, alat, agen, jatah)
divisi: keuangan
pegang: laras
status: jalan
update: 2026-12-17
---
## Tujuan
Tiap malam jam 23.55 WIB Laras bikin laporan statistik pemakaian Claude kantor hari itu, simpan lokal + di folder Hasil Drive kantor, kirim notif ke owner. Task tetap, tidak ditutup. Ikutin `sop/laporan-pemakaian.md`.

## Aturan
- Sumber angka: `catatan/statistik-pemakaian.jsonl` (dibikin `node statistik/ukur.mjs`, cron 23.50, tanpa AI). Jangan ngitung ulang atau ngarang. Gak ada baris hari ini = tulis "statistik belum ada".
- Putaran Laras cuma sekali sehari (cron 23.55), batas 2 putaran. Setelah laporan jadi dan terkirim, selesai: gak ada pekerjaan lain malam itu.
- Drive: cuma folder `Hasil` di folder kantor, tanpa subfolder, tanpa `drive.mjs kirim`. Gagal: laporan lokal tetap jadi.
- Kantor pakai jatah langganan: laporan bicara token & persen jatah, bukan rupiah.

## Udah
- 09/11 task dibikin Builder atas permintaan owner. Pengukur `statistik/ukur.mjs` dibikin & dites (8 Nov dan 9 Nov): agen 8 Nov Desainer 18, Kritikus 18, Penulis 16, Pemeriksa 15, Kurator 1. Riwayat awal disimpan di `catatan/statistik-pemakaian.jsonl`.

- 09/11 laporan pertama jadi: `hasil/laporan-pemakaian-2026-11-09.md`. Drive belum: folder `Hasil` gak ketemu di bawah folder kantor (pencarian kosong), gak dibikin otomatis di putaran detak. Bagian "per akun" belum diisi dari T-08.

- 12/11 laporan 12/11 jadi: `hasil/laporan-pemakaian-2026-11-12.md` (keluar 268.621, naik ±2,1x dari 11/11 yang tertahan jatah). Notif ditahan sampai 07.00. Drive belum disimpan (folder `Hasil` belum ketemu, gak dibikin di putaran detak). Persen jatah belum terbaca di log.

- 14/11 Builder bikin laporan susulan 10/11 & 11/11 (Laras gagal/ngalah karena jatah mingguan 100%, reset 13/11 06.00 WIB), "per akun" diisi dari T-08. Folder `Hasil` sekarang ada di KANTOR-AI (id 1nBrywStUx40HCsIncGY3kuG64Gry9HhO, dibuat 14/11 02.01). Owner minta tunggu, lagi beresin sama Laras: laporan belum disimpan ke Drive.

- 15/11 laporan 15/11 jadi lokal: `hasil/laporan-pemakaian-2026-11-15.md` (keluar 213.370, turun ±10% dari 14/11). Drive belum disimpan (nunggu owner). Laporan 13/11 & 14/11 belum ada. Notif ditahan, gak dikirim (jam 22.00–07.00).

- 16/11 laporan 16/11 jadi lokal: `hasil/laporan-pemakaian-2026-11-16.md` (keluar 176.573, turun ±17% dari 15/11; mingguan 96%). Drive belum disimpan (nunggu owner). Notif ditahan (jam 22.00–07.00).

- 17/11 owner minta laporan khusus pemakaian Claude buat produksi T-18: `hasil/laporan-T-18-pemakaian-claude-2026-11-17.md` (agen ±122.400 token keluar, total hari ±185.100 sementara). Tanpa nominal rupiah, kantor pakai jatah langganan.

- 17/11 owner minta T-18 dan T-19 dipisah: T-18 final (agen 10 panggilan, 75 pesan, ±122.400 token keluar), T-19 PENDING sampai task selesai. Obrolan/detak gak bisa dipisah per task.

- 17/11 owner minta T-19 dihitung terpisah (T-19 belum beres, angka sementara): hasil/laporan-T-19-pemakaian-claude-2026-11-17.md (agen 7 panggilan, 92 pesan, ±145.000 token keluar; fal est. US$0,107).

- 17/11 T-19 beres (owner setujuin). Laporan final T-18 dan T-19 (biaya USD, proses, alat, API eksternal) disimpan lokal dan ke Drive folder Hasil: T-18 https://docs.google.com/document/d/1r3UyyQLwPFyUdx2tboOrCGBat76UORuc-DJu8TAjZeI/edit , T-19 https://docs.google.com/document/d/1o2t_hpwn1GKYnjq-tDUwcgOEEzXQaicLyPmFyFQ3c0E/edit . Estimasi: T-18 US$2,67–3,38; T-19 US$6,92–9,52 + fal US$0,107.

- 21/11 Laras nyusul laporan yang bolong: 13/11, 14/11, 17/11 (harian resmi), dan 20/11 (angka dari statistik-pemakaian.jsonl). 20/11 naik ±20% dari 17/11 (keluar 1.141.912), fal est. US$0,44, mingguan 98%. 20/11 udah di Drive folder Hasil: https://docs.google.com/document/d/1ZtQ-jeRSEXtZ3P3nSP02ZL1fnh1XW4RpJTxWEUD_F1Y/edit . 13/14/17 baru lokal. Statistik 18/11 & 19/11 gak ada.

- 21/11 putaran 23.55: laporan 21/11 jadi lokal (keluar 119.742, turun ±90% dari 20/11). Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).

- 22/11 putaran 23.55: laporan 22/11 jadi lokal (keluar 54.412, turun ±56% dari 21/11). Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).

- 23/11 putaran 23.55: laporan 23/11 jadi lokal (keluar 18.514, turun ±66% dari 22/11). Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).

- 27/11 putaran 23.55: laporan 27/11 jadi lokal (keluar 120.765, naik ±6,5x dari 23/11 yang sepi). Statistik 24–26/11 gak ada. Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).

- 30/11 putaran 23.55: laporan 28/11 & 29/11 (susulan) dan 30/11 jadi lokal (keluar 1.297.874 / 572.914 / 1.504.919). Statistik 24–26/11 gak ada. Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).

- 01/12 putaran 23.55: laporan 01/12 jadi lokal (keluar 5.767.353, naik ±3,8x dari 30/11; agen 5,2 jt, Desainer+Kritikus terbesar). Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).

- 02/12 putaran 23.55: laporan 02/12 jadi lokal (keluar 1.248.034, turun ±78% dari 01/12). Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).

- 03/12 putaran 23.55: laporan 03/12 jadi lokal (keluar 23.042, turun ±98% dari 02/12; gak ada agen). Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).

- 04/12 putaran 23.55: laporan 04/12 jadi lokal (keluar 962.511, naik ±42x dari 03/12 yang sepi; agen 766.541, Sutradara+Penulis terbesar). Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).

- 05/12 putaran 23.55: laporan 05/12 jadi lokal (keluar 67.090, turun ±93% dari 04/12; agen cuma Pemeriksa video). Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).

- 07/12 putaran 23.55: laporan 06/12 (susulan, keluar 59.944, turun ±11%) dan 07/12 (keluar 6.405 sementara, detak belum kehitung) jadi lokal. Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).

- 08/12 putaran 23.55: laporan 08/12 jadi lokal (keluar 502.404, naik ±50x dari 07/12 yang sepi; agen 401.798, Sutradara 188.172 terbesar). 07/12 diukur ulang: keluar 10.081. Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).

- 10/12 putaran 23.55: laporan 09/12 (keluar 22.387 → ukur ulang 24.939) dan 10/12 jadi lokal (keluar 23.286, turun ±7% dari 09/12; gak ada agen). Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).

- 11/12 putaran 23.55: laporan 11/12 jadi lokal (keluar 22.079, turun ±16% dari 10/12 yang diukur ulang 26.217; gak ada agen). Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).
- 12/12 putaran 23.55: laporan 12/12 jadi lokal (keluar 23.181, turun ±9% dari 11/12 yang diukur ulang 25.393; gak ada agen). Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).

- 13/12 putaran 23.55: laporan 13/12 jadi lokal (keluar 23.224, turun ±12% dari 12/12 yang diukur ulang 26.370; gak ada agen). Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).

- 14/12 putaran 23.55: laporan 14/12 jadi lokal (keluar 31.578, naik ±22% dari 13/12 yang diukur ulang 25.972; gak ada agen). Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).

- 15/12 putaran 23.55: laporan 15/12 jadi lokal (keluar 21.055, turun ±40% dari 14/12 yang diukur ulang 34.909; gak ada agen). Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).

- 16/12 putaran 23.55: laporan 16/12 jadi lokal (keluar 21.509, turun ±11% dari 15/12 yang diukur ulang 24.248; gak ada agen). Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).
- 17/12 putaran 23.55: laporan 17/12 jadi lokal (keluar 20.728, turun ±16% dari 16/12 yang diukur ulang 24.534; gak ada agen). Drive belum disimpan; fal & persen jatah belum dicek. Notif ditahan (jam 22.00–07.00).

## Hasil
- hasil/laporan-pemakaian-2026-12-17.md
hasil/laporan-pemakaian-2026-12-16.md
hasil/laporan-pemakaian-2026-12-15.md
hasil/laporan-pemakaian-2026-12-14.md
hasil/laporan-pemakaian-2026-12-13.md
hasil/laporan-pemakaian-2026-12-11.md
hasil/laporan-pemakaian-2026-12-10.md
hasil/laporan-pemakaian-2026-12-09.md
hasil/laporan-pemakaian-2026-12-08.md
hasil/laporan-pemakaian-2026-12-07.md
hasil/laporan-pemakaian-2026-12-06.md
hasil/laporan-pemakaian-2026-12-05.md
hasil/laporan-pemakaian-2026-12-04.md
hasil/laporan-pemakaian-2026-12-03.md
hasil/laporan-pemakaian-2026-12-02.md
hasil/laporan-pemakaian-2026-12-01.md
hasil/laporan-pemakaian-2026-11-30.md
hasil/laporan-pemakaian-2026-11-29.md
hasil/laporan-pemakaian-2026-11-28.md
hasil/laporan-pemakaian-2026-11-27.md
hasil/laporan-pemakaian-2026-11-23.md
hasil/laporan-pemakaian-2026-11-22.md
hasil/laporan-pemakaian-2026-11-21.md
hasil/laporan-pemakaian-2026-11-20.md
hasil/laporan-pemakaian-2026-11-17.md
hasil/laporan-pemakaian-2026-11-14.md
hasil/laporan-pemakaian-2026-11-13.md
hasil/laporan-final-T-18-biaya-claude-2026-11-17.md
hasil/laporan-final-T-19-biaya-claude-fal-2026-11-17.md
hasil/laporan-T-19-pemakaian-claude-2026-11-17.md
hasil/laporan-T-18-pemakaian-claude-2026-11-17.md
hasil/laporan-pemakaian-2026-11-16.md
hasil/laporan-pemakaian-2026-11-15.md
hasil/laporan-pemakaian-2026-11-12.md
hasil/laporan-pemakaian-2026-11-11.md
hasil/laporan-pemakaian-2026-11-10.md
hasil/laporan-pemakaian-2026-11-09.md

## Keputusan kamu

## Berikutnya
- Aturan owner 21/11: kerjaan yang terlewat karena kuota habis diselesaikan hari berikutnya pas kuota ada (lihat SOP bagian 4b). Tiap putaran: cek laporan yang bolong dulu, baru laporan hari itu.
- Masih bolong: simpan laporan 13/11, 14/11, 17/11 ke Drive folder Hasil. 18/11 & 19/11 gak ada statistik.
- Tunggu owner selesai beresin sama Laras, baru simpan laporan 09–11/11 ke folder `Hasil` di Drive (sudah ada).
- Laporan berikutnya: malam 13/11 jam 23.55.
- Pantau 3 hari pertama: angka cocok dengan statistik, Drive masuk ke folder Hasil, notif sampai jam 07.00.
