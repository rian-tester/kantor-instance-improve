// Ambil foto/gambar/video berlisensi terbuka dari sumber yang aman, tanpa curl dan tanpa yt-dlp.
//   node alat/ambil-gambar.mjs cari <kata kunci> [--sumber commons|openverse|arsip] [--video]
//   node alat/ambil-gambar.mjs ambil <url> [--nama <nama-berkas>]
//   node alat/ambil-gambar.mjs cek
// Hasil masuk ke masuk/media/ dan dicatat di masuk/media/SUMBER.md lengkap dengan lisensi, pembuat, dan baris kredit siap pakai.
// Aturan keras: hanya https, hanya host di daftar izin (di bawah, ditambah setelan/unduh.json "host_tambahan"), redirect diperiksa ulang,
// hanya tipe gambar atau video, ada batas ukuran. Tidak ada kunci API dan tidak ada cookies.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tujuan = path.join(akar, 'masuk', 'media');
const UA = 'KantorAI-media/1.0 (tool kantor; pengambilan gambar berlisensi terbuka)';

const HOST_DASAR = [
  'upload.wikimedia.org', 'commons.wikimedia.org', 'api.openverse.org', 'archive.org', 'ia800000.us.archive.org',
  'live.staticflickr.com', 'farm66.staticflickr.com', 'images.pexels.com', 'cdn.pixabay.com', 'images.unsplash.com',
  'raw.githubusercontent.com', 'user-images.githubusercontent.com', 'github.com', 'objects.githubusercontent.com',
];
const SUFIKS_DASAR = ['.wikipedia.org', '.wikimedia.org', '.archive.org', '.staticflickr.com'];

function hostTambahan() {
  try {
    const j = JSON.parse(fs.readFileSync(path.join(akar, 'setelan', 'unduh.json'), 'utf8'));
    return Array.isArray(j.host_tambahan) ? j.host_tambahan.filter((h) => /^[a-z0-9.-]+$/i.test(h)) : [];
  } catch { return []; }
}
const HOST_OK = new Set([...HOST_DASAR, ...hostTambahan()]);
const hostBoleh = (h) => HOST_OK.has(h) || SUFIKS_DASAR.some((s) => h.endsWith(s));

const BATAS = { gambar: 40 * 1024 * 1024, video: 300 * 1024 * 1024 };
const TIPE_GAMBAR = /^image\/(jpeg|png|webp|gif|tiff|svg\+xml)$/i;
const TIPE_VIDEO = /^(video\/(mp4|webm|ogg)|application\/ogg)$/i;

const tolak = (m) => { console.error(m); process.exit(1); };
const [, , perintah, ...sisa] = process.argv;
const bendera = (n) => sisa.includes(n);
const nilai = (n) => { const i = sisa.indexOf(n); return i >= 0 ? sisa[i + 1] : null; };
const posisi = sisa.filter((a, i) => !a.startsWith('--') && !(i > 0 && ['--sumber', '--nama'].includes(sisa[i - 1])));

async function ambilJson(url) {
  const u = new URL(url);
  if (!hostBoleh(u.hostname)) tolak(`Host ${u.hostname} tidak ada di daftar izin.`);
  const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' }, signal: AbortSignal.timeout(30000) });
  if (!r.ok) tolak(`${u.hostname} membalas ${r.status}.`);
  return r.json();
}

const teks = (html) => String(html || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, ' ').trim();

// Peringatan lisensi dalam bahasa kantor.
function catatLisensi(lisensi) {
  const l = String(lisensi || '').toLowerCase();
  if (!l) return 'LISENSI TIDAK DIKETAHUI: jangan dipakai di konten terbit, hanya referensi.';
  if (/\bcc0\b|public domain|pdm/.test(l)) return 'Bebas dipakai; kredit tetap sopan.';
  if (/sa\b|-sa|share/.test(l)) return 'CC BY-SA: wajib kredit, dan hasil turunan (termasuk desain yang memakainya) wajib ikut lisensi yang sama.';
  if (/\bnc\b|-nc|nonc/.test(l)) return 'NonCommercial: JANGAN dipakai untuk konten bisnis.';
  if (/\bnd\b|-nd/.test(l)) return 'NoDerivatives: jangan diubah (duotone, crop berat, dll).';
  if (/cc by|by\b/.test(l)) return 'CC BY: wajib kredit pembuat dan lisensi di layar atau keterangan.';
  return 'Baca syarat lisensinya dulu sebelum dipakai.';
}

async function cariCommons(kata, video) {
  const jenis = video ? 'filetype:video' : 'filetype:bitmap';
  const url = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=8'
    + `&gsrsearch=${encodeURIComponent(`${kata} ${jenis}`)}&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=1280`;
  const j = await ambilJson(url);
  const hasil = Object.values(j.query?.pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
  return hasil.map((p) => {
    const ii = p.imageinfo?.[0]; const m = ii?.extmetadata || {};
    if (!ii) return null;
    return {
      sumber: 'commons', judul: p.title.replace(/^File:/, ''), url: ii.url, pratinjau: ii.thumburl || ii.url,
      lebar: ii.width, tinggi: ii.height, mime: ii.mime, lisensi: m.LicenseShortName?.value || '',
      pembuat: teks(m.Artist?.value), halaman: ii.descriptionurl,
    };
  }).filter(Boolean);
}

async function cariOpenverse(kata) {
  const j = await ambilJson(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(kata)}&license_type=commercial&page_size=8`);
  return (j.results || []).map((x) => ({
    sumber: 'openverse', judul: x.title || '(tanpa judul)', url: x.url, pratinjau: x.thumbnail || x.url, lebar: x.width, tinggi: x.height,
    mime: '', lisensi: `${x.license || ''} ${x.license_version || ''}`.trim().toUpperCase().replace(/^/, x.license ? 'CC ' : ''),
    pembuat: x.creator || '', halaman: x.foreign_landing_url, catatanHost: new URL(x.url).hostname,
  }));
}

async function cariArsip(kata, video) {
  const tipe = video ? 'movies' : 'image';
  const j = await ambilJson(`https://archive.org/advancedsearch.php?q=${encodeURIComponent(`${kata} AND mediatype:${tipe}`)}&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=licenseurl&rows=8&output=json`);
  return (j.response?.docs || []).map((d) => ({
    sumber: 'arsip', judul: d.title, url: `https://archive.org/details/${d.identifier}`, pratinjau: '', lebar: '', tinggi: '', mime: '',
    lisensi: d.licenseurl || '', pembuat: '', halaman: `https://archive.org/details/${d.identifier}`, catatan: 'halaman item; buka dan pilih berkas, lalu `ambil <url berkas>`',
  }));
}

function tulisSumber(r) {
  fs.mkdirSync(tujuan, { recursive: true });
  const baris = `- ${new Date().toISOString().slice(0, 10)} | ${r.berkas} | ${r.judul || ''} | pembuat: ${r.pembuat || 'tidak tercatat'} | lisensi: ${r.lisensi || 'tidak diketahui'} | ${r.halaman || r.url} | ${catatLisensi(r.lisensi)}\n`;
  fs.appendFileSync(path.join(tujuan, 'SUMBER.md'), baris);
  return `Kredit: ${r.judul ? `"${r.judul}"` : 'Foto'}${r.pembuat ? `, ${r.pembuat}` : ''}${r.lisensi ? `, ${r.lisensi}` : ''}, via ${new URL(r.halaman || r.url).hostname}`;
}

async function unduh(url, namaPilihan, meta = {}) {
  let u; try { u = new URL(url); } catch { tolak('URL tidak valid.'); }
  if (u.protocol !== 'https:') tolak('Hanya https yang diizinkan.');
  let cur = u;
  let r;
  for (let i = 0; i < 4; i++) {
    if (!hostBoleh(cur.hostname)) tolak(`Host ${cur.hostname} tidak ada di daftar izin. Minta owner menambahkannya di setelan/unduh.json ("host_tambahan") atau kirim berkasnya lewat chat atau Drive.`);
    r = await fetch(cur, { headers: { 'User-Agent': UA }, redirect: 'manual', signal: AbortSignal.timeout(120000) });
    if (r.status >= 300 && r.status < 400 && r.headers.get('location')) { cur = new URL(r.headers.get('location'), cur); continue; }
    break;
  }
  if (!r.ok) tolak(`${cur.hostname} membalas ${r.status}.`);
  const tipe = (r.headers.get('content-type') || '').split(';')[0].trim();
  const adalahVideo = TIPE_VIDEO.test(tipe);
  if (!TIPE_GAMBAR.test(tipe) && !adalahVideo) tolak(`Tipe berkas ${tipe || 'tidak diketahui'} tidak diizinkan (hanya gambar dan video).`);
  const batas = adalahVideo ? BATAS.video : BATAS.gambar;
  const panjang = Number(r.headers.get('content-length') || 0);
  if (panjang > batas) tolak(`Berkas ${Math.round(panjang / 1048576)} MB melebihi batas ${batas / 1048576} MB.`);
  const buf = Buffer.from(await r.arrayBuffer());
  if (buf.length > batas) tolak('Berkas melebihi batas ukuran.');
  const ekstDariTipe = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif', 'image/tiff': '.tif', 'image/svg+xml': '.svg', 'video/mp4': '.mp4', 'video/webm': '.webm', 'video/ogg': '.ogv', 'application/ogg': '.ogv' };
  const dasar = (namaPilihan || decodeURIComponent(path.basename(cur.pathname)) || 'media').replace(/[^\w.\- ]+/g, '_').replace(/\s+/g, '-').slice(0, 80);
  const ekst = path.extname(dasar) || ekstDariTipe[tipe.toLowerCase()] || '';
  let berkas = path.extname(dasar) ? dasar : dasar + ekst;
  fs.mkdirSync(tujuan, { recursive: true });
  let n = 1; while (fs.existsSync(path.join(tujuan, berkas))) berkas = `${path.basename(dasar, path.extname(dasar))}-${n++}${ekst}`;
  fs.writeFileSync(path.join(tujuan, berkas), buf);
  const kredit = tulisSumber({ ...meta, berkas, url: cur.href });
  console.log(`Selesai: masuk/media/${berkas} (${(buf.length / 1024).toFixed(0)} KB, ${tipe})`);
  console.log(catatLisensi(meta.lisensi));
  console.log(kredit);
}

if (perintah === 'cek') {
  console.log(`Host yang diizinkan: ${[...HOST_OK].join(', ')} dan akhiran ${SUFIKS_DASAR.join(', ')}`);
  console.log(`Batas: gambar ${BATAS.gambar / 1048576} MB, video ${BATAS.video / 1048576} MB. Tujuan: masuk/media/`);
  process.exit(0);
}

if (perintah === 'cari') {
  const kata = posisi.join(' ').trim();
  if (!kata) tolak('Pakai: node alat/ambil-gambar.mjs cari <kata kunci> [--sumber commons|openverse|arsip] [--video]');
  const sumber = nilai('--sumber') || 'commons';
  const hasil = sumber === 'openverse' ? await cariOpenverse(kata)
    : sumber === 'arsip' ? await cariArsip(kata, bendera('--video'))
    : sumber === 'commons' ? await cariCommons(kata, bendera('--video')) : tolak('Sumber: commons | openverse | arsip');
  if (!hasil.length) { console.log('Tidak ada hasil. Coba kata kunci lain (bahasa Inggris sering lebih banyak) atau sumber lain.'); process.exit(0); }
  hasil.forEach((h, i) => {
    console.log(`${i + 1}. ${h.judul}\n   ${h.lebar && h.tinggi ? `${h.lebar}x${h.tinggi}  ` : ''}lisensi: ${h.lisensi || '?'}  pembuat: ${h.pembuat || '?'}\n   url: ${h.url}\n   halaman: ${h.halaman}${h.catatan ? `\n   catatan: ${h.catatan}` : ''}\n   ${catatLisensi(h.lisensi)}`);
  });
  process.exit(0);
}

if (perintah === 'ambil') {
  const url = posisi[0];
  if (!url) tolak('Pakai: node alat/ambil-gambar.mjs ambil <url> [--nama <nama-berkas>]');
  // Isi lisensi otomatis bila URL berasal dari Wikimedia Commons.
  let meta = {};
  try {
    const u = new URL(url);
    if (u.hostname === 'upload.wikimedia.org') {
      const nama = decodeURIComponent(u.pathname.split('/').pop());
      const j = await ambilJson(`https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=${encodeURIComponent(`File:${nama}`)}&prop=imageinfo&iiprop=extmetadata|url`);
      const p = Object.values(j.query?.pages || {})[0]; const ii = p?.imageinfo?.[0]; const m = ii?.extmetadata || {};
      if (ii) meta = { judul: nama, lisensi: m.LicenseShortName?.value || '', pembuat: teks(m.Artist?.value), halaman: ii.descriptionurl };
    }
  } catch { /* lanjut tanpa metadata */ }
  await unduh(url, nilai('--nama'), meta);
  process.exit(0);
}

tolak('Perintah: cari <kata kunci> [--sumber commons|openverse|arsip] [--video] | ambil <url> [--nama <berkas>] | cek');
