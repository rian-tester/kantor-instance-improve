// Pembungkus yt-dlp buat Sari: satu perintah per langkah, tanpa python -c.
//   node alat/media.mjs cek
//   node alat/media.mjs info <url>
//   node alat/media.mjs unduh <url> [--audio] [--teks] [--tanpa-video]
// Hasil masuk ke masuk/media/ dan dicatat di masuk/media/SUMBER.md.
// YouTube sering nolak IP server (dianggap bot). Dua jalan keluar yang diputuskan owner lewat setelan/unduh.json:
//   {"proxy": "socks5://127.0.0.1:1080"}   lewat terowongan dari PC rumah owner (lihat Panduan Unduh Video, IP rumah gak diblok)
//   {"pakai_cookies": true}                 cookies akun owner sendiri di .rahasia/youtube-cookies.txt (owner yang menaruh; gak pernah dicetak)
// Tanpa keduanya, perilaku lama: gak ada proxy, gak ada cookies.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const bin = path.join(akar, 'bin', 'yt-dlp');
const tujuan = path.join(akar, 'masuk', 'media');
const baca = () => { try { return JSON.parse(fs.readFileSync(path.join(akar, 'setelan', 'unduh.json'), 'utf8')); } catch { return {}; } };
const cfg = baca();
const proxy = process.env.MEDIA_PROXY || cfg.proxy || '';
const berkasCookies = path.join(akar, '.rahasia', 'youtube-cookies.txt');
const pakaiCookies = cfg.pakai_cookies === true && fs.existsSync(berkasCookies);
const dasar = ['--no-playlist', '--js-runtimes', 'node', ...(pakaiCookies ? ['--cookies', berkasCookies] : ['--no-cookies']),
  ...(/^(socks5h?|https?):\/\/[\w.:@-]+$/.test(proxy) ? ['--proxy', proxy] : [])];
const [, , perintah, url, ...opsi] = process.argv;

const jalan = (args, opts = {}) => spawnSync(bin, [...dasar, ...args], { encoding: 'utf8', maxBuffer: 1 << 26, ...opts });
const tolak = (m) => { console.error(m); process.exit(1); };
const urlSah = (u) => /^https?:\/\/[^\s'"`$;|&<>]+$/.test(u || '');

if (!fs.existsSync(bin)) tolak('yt-dlp belum terpasang (bin/yt-dlp gak ada). Lapor ke Builder.');

if (perintah === 'cek') {
  const r = spawnSync(bin, ['--version'], { encoding: 'utf8' });
  console.log(`yt-dlp ${r.stdout.trim()}`);
  const f = spawnSync('ffmpeg', ['-version'], { encoding: 'utf8' });
  console.log(f.status === 0 ? f.stdout.split('\n')[0] : 'ffmpeg: GAK ADA');
  process.exit(0);
}

if (!urlSah(url)) tolak('Pakai: node alat/media.mjs info|unduh <url http(s)>');

function galat(r) {
  const t = `${r.stderr}`;
  if (/Sign in to confirm|not a bot/i.test(t)) tolak('YouTube nganggap server ini bot (IP server diblok). Jangan coba ulang. Pilihannya ada di skill media-downloader: terowongan PC rumah (proxy), cookies izin owner, cari sumber lain (node alat/ambil-gambar.mjs cari), atau owner unduh manual lalu kirim lewat Drive.');
  if (/Connection refused|Unable to connect to proxy|proxy/i.test(t) && dasar.includes('--proxy')) tolak('Proxy ' + proxy + ' gak nyambung. Terowongan dari PC owner mungkin belum nyala. Lapor ke owner, jangan coba tanpa proxy.');
  tolak(t.split('\n').filter((l) => /ERROR/.test(l)).join('\n') || t.slice(-400));
}

if (perintah === 'info') {
  const r = jalan(['--skip-download', '--print', '%(title)s\n%(uploader)s\n%(duration)s detik\nlisensi: %(license)s\nunggah: %(upload_date)s', url]);
  if (r.status !== 0) galat(r);
  console.log(r.stdout.trim());
  process.exit(0);
}

if (perintah === 'unduh') {
  fs.mkdirSync(tujuan, { recursive: true });
  const info = jalan(['--skip-download', '--print', '%(id)s\t%(title)s\t%(uploader)s\t%(license)s', url]);
  if (info.status !== 0) galat(info);
  const [id, judul, pengunggah, lisensi] = info.stdout.trim().split('\t');
  const args = ['-o', path.join(tujuan, '%(id)s.%(ext)s'), '--no-overwrites'];
  if (opsi.includes('--audio')) args.push('-x', '--audio-format', 'mp3');
  else if (opsi.includes('--tanpa-video')) args.push('--skip-download');
  else args.push('-f', 'bv*[height<=720]+ba/b[height<=720]/b', '--merge-output-format', 'mp4');
  if (opsi.includes('--teks') || opsi.includes('--tanpa-video')) args.push('--write-auto-subs', '--write-subs', '--sub-langs', 'en.*,id.*', '--sub-format', 'vtt');
  const r = jalan([...args, url], { stdio: ['ignore', 'inherit', 'inherit'] });
  if (r.status !== 0) tolak('Unduh gagal.');
  fs.appendFileSync(path.join(tujuan, 'SUMBER.md'), `- ${new Date().toISOString().slice(0, 10)} | ${id} | ${judul} | ${pengunggah} | lisensi: ${lisensi} | ${url} | cuma riset, belum boleh jadi cuplikan konten\n`);
  console.log(`Selesai. Berkas ${id}.* ada di masuk/media/`);
  process.exit(0);
}

tolak('Perintah: cek | info <url> | unduh <url> [--audio] [--teks] [--tanpa-video]');
