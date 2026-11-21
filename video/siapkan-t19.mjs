// T-19: ubah GIF repo video-to-game (MIT, (c) 2026 Lovis Odin) jadi MP4 tanpa audio memakai ffmpeg bawaan Remotion.
// Jalankan dari folder kantor: node video/siapkan-t19.mjs
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {binerRemotion} from './qc-ffmpeg.mjs';

const proyek = path.dirname(fileURLToPath(import.meta.url));
const kantor = path.dirname(proyek);
const alat = binerRemotion(proyek);
if (!alat) throw new Error('ffmpeg bawaan Remotion tidak ditemukan');
const keluar = path.join(proyek, 'public/t19');
fs.mkdirSync(keluar, {recursive: true});
for (const nama of ['hero', 'skyfarer-poster', 'storm-surfer-poster', 'paper-dragon-poster']) {
  const masuk = path.join(kantor, 'masuk/video-to-game', `${nama}.gif`);
  const tujuan = path.join(keluar, `${nama}.mp4`);
  // lebar/tinggi harus genap untuk h264 yuv420p
  const r = spawnSync(alat.bin, ['-hide_banner', '-y', '-i', masuk, '-an', '-movflags', '+faststart', '-pix_fmt', 'yuv420p', '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', '-c:v', 'libx264', '-crf', '18', '-r', '15', tujuan], {env: alat.env, encoding: 'utf8'});
  console.log(nama, r.status, r.status === 0 ? 'ok' : (r.stderr || '').slice(-400));
}
