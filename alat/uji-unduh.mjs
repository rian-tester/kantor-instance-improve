// Uji jalur unduh dari mesin ini (jalankan DI VPS, karena yang diuji adalah IP-nya). Cuma baca, tidak menyimpan media.
//   node alat/uji-unduh.mjs            semua uji
//   node alat/uji-unduh.mjs <url-youtube>   ikut uji satu video pilihan (default: video publik pendek)
// Hasil: tabel LOLOS/GAGAL + saran. Aman dijalankan agen; jangan diulang berkali-kali (rate limit).
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const bin = path.join(akar, 'bin', 'yt-dlp');
let cfg = {}; try { cfg = JSON.parse(fs.readFileSync(path.join(akar, 'setelan', 'unduh.json'), 'utf8')); } catch { /* kosong */ }
const proxy = process.env.MEDIA_PROXY || cfg.proxy || '';
const cookies = path.join(akar, '.rahasia', 'youtube-cookies.txt');
const urlYT = process.argv[2] || 'https://www.youtube.com/watch?v=jNQXAC9IVRw'; // "Me at the zoo", video pertama YouTube
const hasil = [];
const catat = (nama, ok, ket) => { hasil.push({ nama, ok, ket }); console.log(`${ok ? 'LOLOS' : 'GAGAL'}  ${nama}${ket ? '  → ' + ket : ''}`); };

async function http(url, ket) {
  try {
    const r = await fetch(url, { headers: { 'User-Agent': 'KantorAI-media/1.0 (uji)' }, signal: AbortSignal.timeout(20000) });
    catat(ket, r.ok, `status ${r.status}`);
  } catch (e) { catat(ket, false, String(e.cause?.code || e.message)); }
}

try {
  const ip = await (await fetch('https://api.ipify.org?format=json', { signal: AbortSignal.timeout(15000) })).json();
  console.log(`IP keluar mesin ini: ${ip.ip}`);
} catch { console.log('IP keluar: gak bisa dicek'); }

await http('https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=File:Example.jpg', 'Wikimedia Commons (API)');
await http('https://upload.wikimedia.org/wikipedia/commons/a/a9/Example.jpg', 'Wikimedia upload (gambar)');
await http('https://api.openverse.org/v1/images/?q=batik&page_size=1', 'Openverse (cari gambar)');
await http('https://archive.org/advancedsearch.php?q=batik&rows=1&output=json', 'Internet Archive');
await http('https://raw.githubusercontent.com/github/gitignore/main/README.md', 'GitHub raw');

if (!fs.existsSync(bin)) {
  catat('yt-dlp terpasang', false, 'bin/yt-dlp gak ada');
} else {
  const v = spawnSync(bin, ['--version'], { encoding: 'utf8' });
  catat('yt-dlp terpasang', v.status === 0, v.stdout.trim());
  const coba = (judul, ekstra) => {
    const r = spawnSync(bin, ['--no-playlist', '--js-runtimes', 'node', '--skip-download', '--print', '%(title)s | %(duration)s detik', ...ekstra, urlYT], { encoding: 'utf8', timeout: 90000 });
    const t = `${r.stderr}`;
    if (r.status === 0) catat(judul, true, r.stdout.trim());
    else catat(judul, false, /not a bot|Sign in/i.test(t) ? 'YouTube nganggap IP ini bot' : (t.split('\n').find((l) => /ERROR/.test(l)) || t).slice(0, 160));
  };
  coba('YouTube info, tanpa proxy dan tanpa cookies', ['--no-cookies']);
  if (/^(socks5h?|https?):\/\/[\w.:@-]+$/.test(proxy)) coba(`YouTube info lewat proxy ${proxy}`, ['--no-cookies', '--proxy', proxy]);
  else console.log('(proxy belum diatur: setelan/unduh.json {"proxy": "socks5://127.0.0.1:1080"})');
  if (cfg.pakai_cookies === true && fs.existsSync(cookies)) coba('YouTube info dengan cookies owner', ['--cookies', cookies]);
  else console.log('(cookies gak dipakai: butuh .rahasia/youtube-cookies.txt dan "pakai_cookies": true di setelan/unduh.json)');
}

const yt = hasil.filter((h) => h.nama.startsWith('YouTube'));
console.log('\nRingkasan:');
console.log(hasil.every((h) => h.ok) ? 'Semua jalur lolos.' : `${hasil.filter((h) => !h.ok).length} uji gagal.`);
if (yt.length && !yt.some((h) => h.ok)) console.log('Semua jalur YouTube gagal: IP server ini diblok. Pakai terowongan PC rumah (proxy), atau cari sumber lain, atau owner unduh manual.');
