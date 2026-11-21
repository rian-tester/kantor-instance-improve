// Pembungkus yt-dlp buat Sari: satu perintah per langkah, tanpa python -c.
//   node alat/media.mjs cek
//   node alat/media.mjs info <url>
//   node alat/media.mjs unduh <url> [--audio] [--teks] [--tanpa-video]
// Hasil masuk ke masuk/media/ dan dicatat di masuk/media/SUMBER.md. Cookies GAK dipakai (kalau YouTube minta login, lapor owner).
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const bin = path.join(akar, 'bin', 'yt-dlp');
const tujuan = path.join(akar, 'masuk', 'media');
const dasar = ['--no-playlist', '--js-runtimes', 'node', '--no-cookies'];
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
  if (/Sign in to confirm|not a bot/i.test(t)) tolak('YouTube minta login (anggap bot, IP server diblok). Cookies gak dipakai tanpa izin owner. Lapor ke owner: unduh manual, atau izinkan cookies.');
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
