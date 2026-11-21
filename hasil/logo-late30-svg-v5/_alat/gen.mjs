// Pembuat avatar late30 v5 (hanya avatar; lockup tetap v4). Tanpa font, tanpa URL luar. Jalankan: node gen.mjs
import fs from 'node:fs';
import path from 'node:path';
const out = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const GELAP = '#11131A';
const P = {
  gelap: { bg: GELAP, top: '#FFC93C', kontur: GELAP, sisi: '#FF3B5C', angka: GELAP },
  terang: { bg: '#F5F2EA', top: '#FFC93C', kontur: GELAP, sisi: '#E0203F', angka: '#F5F2EA' },
};

// Ruang glyph 0..100 tinggi. "3": bentuk wordmark (bahu bersudut, palang tengah). "0": oktagon simetris
// (empat sudut terpotong sama besar). Pada sisi kubus yang miring, potongan sudut diberi kompensasi
// shear supaya keempat sudut tetap terbaca terpotong (tanpa kompensasi, sudut kanan atas jadi siku = "D").
const TIGA = [[[4, 8], [36, 8], [46, 20], [46, 32], [36, 50], [46, 60], [46, 72], [36, 92], [4, 92]], [[19, 50], [36, 50]]];

// shear sisi kiri: y turun 25 per 43.3 ke kanan? sisi kiri: y = -25 + 25u + 50v (turun ke kanan); kanan: naik ke kanan.
// Kompensasi: sudut yang tertarik jadi landai dibuat lebih curam (potongan vertikal lebih besar).
function nol(kiri) {
  // potongan horizontal 13; potongan vertikal: sudut yang "dilandaikan" shear diberi 24, yang "dicuramkan" 13
  const cx = 13, naik = 30, turun = 12;
  const x0 = 4, x1 = 46, y0 = 8, y1 = 92;
  // di sisi kanan garis naik ke kanan: sudut kanan-atas landai (butuh potongan besar), kiri-bawah juga
  // di sisi kiri garis turun ke kanan: sudut kiri-atas dan kanan-bawah landai
  const a = turun, b = naik, c = turun, d = naik; // hanya sisi kanan (garis naik ke kanan)
  return [[[x0 + cx, y0], [x1 - cx, y0], [x1, y0 + b], [x1, y1 - c], [x1 - cx, y1], [x0 + cx, y1], [x0, y1 - d], [x0, y0 + a]]];
}

function petaSisi(kiri, U0, U1, V0, V1) {
  return ([x, y]) => {
    const u = U0 + (x - 4) / 42 * (U1 - U0), v = V0 + (y - 8) / 84 * (V1 - V0);
    return kiri ? [-43.3 + 43.3 * u, -25 + 25 * u + 50 * v] : [43.3 * u, -25 * u + 50 * v];
  };
}
const dStr = (pts, f, z) => pts.map(l => l.map((p, i) => { const [x, y] = f(p); return (i ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2); }).join('') + (z ? 'Z' : '')).join('');

// kubus radius 50. opsi: tebal angka, tebal kawat, simpul (0 = tanpa), glyph area
function kubus(c, o) {
  const L = '-43.3,-25 0,0 0,50 -43.3,25', R = '43.3,-25 43.3,25 0,50 0,0';
  let s = `<polygon fill="${c.sisi}" points="${L}"/><polygon fill="${c.sisi}" points="${R}"/>`;
  const ang = (pts, kiri, z) => `<path fill="none" stroke="${c.angka}" stroke-width="${o.tebal}" stroke-linejoin="miter" stroke-miterlimit="3" stroke-linecap="butt" d="${dStr(pts, petaSisi(kiri, o.U0, o.U1, o.V0, o.V1), z)}"/>`;
  s += ang(TIGA, true, false) + ang(nol(false), false, true);
  s += `<path stroke="${c.bg}" stroke-width="2" fill="none" d="M-43.3 -25L0 0L43.3 -25M0 0V50"/>`;
  const W = [[0, -44], [30, -27], [0, -10], [-30, -27]];
  const poly = W.map(p => p.join(',')).join(' ');
  s += `<polygon points="${poly}" fill="none" stroke="${c.kontur}" stroke-width="${o.kawat + 3}" stroke-linejoin="bevel"/>`;
  s += `<polygon points="${poly}" fill="none" stroke="${c.top}" stroke-width="${o.kawat}" stroke-linejoin="bevel"/>`;
  if (o.simpul) for (const [x, y] of W) s += `<rect x="${x - o.simpul / 2}" y="${y - o.simpul / 2}" width="${o.simpul}" height="${o.simpul}" fill="${c.top}" stroke="${c.kontur}" stroke-width="1.6"/>`;
  return s;
}

const svg = (vb, label, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="512" height="512" role="img" aria-label="${label}">${inner}</svg>\n`;
const BESAR = { tebal: 8, kawat: 3.6, simpul: 7, U0: .2, U1: .8, V0: .14, V1: .86 };
const KECIL = { tebal: 9.5, kawat: 3.2, simpul: 0, U0: .21, U1: .8, V0: .14, V1: .86 };

for (const t of ['gelap', 'terang']) {
  const c = P[t];
  fs.writeFileSync(path.join(out, `avatar-${t}.svg`), svg('0 0 512 512', 'late30 studio', `<rect width="512" height="512" fill="${c.bg}"/><g transform="translate(256 262) scale(4.5)">${kubus(c, BESAR)}</g>`));
  fs.writeFileSync(path.join(out, `avatar-kecil-${t}.svg`), svg('0 0 512 512', 'late30 studio', `<rect width="512" height="512" fill="${c.bg}"/><g transform="translate(256 262) scale(5)">${kubus(c, KECIL)}</g>`));
}
