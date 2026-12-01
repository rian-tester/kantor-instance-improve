// Kantor: render berkas HTML jadi PDF pakai Chromium yang udah ada di mesin (cache Playwright). Gak manggil AI, gak install paket.
// Pakai: node alat/html-ke-pdf.mjs <berkas.html> <berkas.pdf>
// Contoh: node alat/html-ke-pdf.mjs hasil/pdf-T-44-game-creator-cara-jalanin-20261130.html hasil/pdf-T-44-game-creator-cara-jalanin-20261130.pdf
// Ukuran kertas & margin ikut @page di CSS HTML-nya (mis. @page{size:A4;margin:18mm}).
// Jaringan diputus waktu render: font & gambar harus ada di folder kantor. Output harus di dalam folder kantor.
// Gak menimpa PDF yang udah ada (versi baru = nama baru, mis. -v2.pdf). Gak mengubah berkas HTML sumber.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const K = process.env.KANTOR || process.cwd();
const PAKAI = 'Pakai: node alat/html-ke-pdf.mjs <berkas.html> <berkas.pdf>';

// Cari Chromium: CHROME_PATH (kalau diisi), lalu headless shell dan Chromium dari cache Playwright (versi terbaru dulu).
export function cariChrome(akar = path.join(os.homedir(), '.cache', 'ms-playwright')) {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  let folder = [];
  try { folder = fs.readdirSync(akar); } catch { return null; }
  const kandidat = [
    ['chromium_headless_shell-', 'chrome-headless-shell-linux64/chrome-headless-shell'],
    ['chromium-', 'chrome-linux64/chrome'],
  ];
  for (const [awalan, bin] of kandidat) {
    const versi = folder.filter((x) => x.startsWith(awalan)).sort((a, b) => Number(b.split('-').pop()) - Number(a.split('-').pop()));
    for (const v of versi) {
      const f = path.join(akar, v, bin);
      if (fs.existsSync(f)) return f;
    }
  }
  return null;
}

// Ukuran halaman dari /MediaBox pertama di PDF (titik → mm).
export function ukuranMm(buf) {
  const m = buf.toString('latin1').match(/\/MediaBox\s*\[\s*([-\d.\s]+)\]/);
  if (!m) return null;
  const [x1, y1, x2, y2] = m[1].trim().split(/\s+/).map(Number);
  if ([x1, y1, x2, y2].some((n) => Number.isNaN(n))) return null;
  return { lebar: Math.round(((x2 - x1) * 25.4) / 72), tinggi: Math.round(((y2 - y1) * 25.4) / 72) };
}

function gagal(pesan) {
  console.error(pesan);
  process.exit(1);
}

function main() {
  const [masuk, keluar] = process.argv.slice(2);
  if (!masuk || !keluar) gagal(PAKAI);

  const sumber = path.resolve(K, masuk);
  const tujuan = path.resolve(K, keluar);
  const akarAbs = `${path.resolve(K)}${path.sep}`;
  if (!sumber.startsWith(akarAbs) || !tujuan.startsWith(akarAbs)) gagal('Berkas harus di dalam folder kantor.');
  if (!/\.html?$/i.test(sumber)) gagal('Sumbernya harus .html.');
  if (!/\.pdf$/i.test(tujuan)) gagal('Tujuannya harus .pdf.');
  if (!fs.existsSync(sumber) || !fs.statSync(sumber).isFile()) gagal(`Berkas HTML gak ada: ${masuk}`);
  if (fs.existsSync(tujuan)) gagal(`PDF udah ada: ${keluar}. Pakai nama baru (mis. -v2.pdf) biar versi lama gak ketimpa.`);

  const chrome = cariChrome();
  if (!chrome) gagal('Chromium buat render PDF gak ketemu di ~/.cache/ms-playwright. Cek lagi pemasangannya (jangan install ulang tanpa izin owner).');

  fs.mkdirSync(path.dirname(tujuan), { recursive: true });
  const profil = fs.mkdtempSync(path.join(os.tmpdir(), 'kantor-pdf-'));
  const args = [
    '--headless',
    '--no-sandbox',
    '--disable-gpu',
    '--disable-dev-shm-usage',
    '--no-first-run',
    '--no-pdf-header-footer',
    '--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE localhost',
    `--user-data-dir=${profil}`,
    `--print-to-pdf=${tujuan}`,
    pathToFileURL(sumber).href,
  ];

  execFile(chrome, args, { timeout: 120000, killSignal: 'SIGKILL' }, (err, _keluaran, galatKeluaran) => {
    fs.rmSync(profil, { recursive: true, force: true });
    const jadi = fs.existsSync(tujuan) && fs.statSync(tujuan).size > 0;
    const buf = jadi ? fs.readFileSync(tujuan) : null;
    if (!buf || buf.subarray(0, 5).toString('latin1') !== '%PDF-') {
      const rincian = String(galatKeluaran || (err && err.message) || '').trim().slice(0, 300);
      gagal(`Render PDF gagal, berkas gak kebentuk.${rincian ? ` Keterangan Chromium: ${rincian}` : ''}`);
    }
    const halaman = (buf.toString('latin1').match(/\/Type\s*\/Page(?![a-zA-Z])/g) || []).length;
    const ukuran = ukuranMm(buf);
    const kertas = ukuran ? `${ukuran.lebar}×${ukuran.tinggi} mm` : 'ukuran gak kebaca';
    console.log(`PDF jadi: ${keluar} (${halaman} halaman, ${kertas}, ${Math.round(buf.length / 1024)} KB)`);
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) main();
