// Pembuat SVG logo late30 v4. Tanpa font, tanpa URL luar. Jalankan: node gen.mjs  (atau: node gen.mjs kontras)
import fs from 'node:fs';
import path from 'node:path';
const out = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const GELAP = '#11131A';

const P = {
  gelap: { bg: GELAP, top: '#FFC93C', kontur: GELAP, sisi: '#FF3B5C', angka: GELAP, late: '#F5F2EA', tiga: '#FFC93C' },
  terang: { bg: '#F5F2EA', top: '#FFC93C', kontur: GELAP, sisi: '#E0203F', angka: '#F5F2EA', late: GELAP, tiga: '#E0203F' },
};

const lum = h => { const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
const kontras = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return ((x + .05) / (y + .05)).toFixed(2); };
if (process.argv[2] === 'kontras') {
  for (const t of ['gelap', 'terang']) {
    const c = P[t];
    console.log(t, '| kuning/bg', kontras(c.top, c.bg), '| kontur/bg', kontras(c.kontur, c.bg), '| kuning/kontur', kontras(c.top, c.kontur),
      '| sisi/bg', kontras(c.sisi, c.bg), '| angka/sisi', kontras(c.angka, c.sisi), '| late/bg', kontras(c.late, c.bg), '| 30/bg', kontras(c.tiga, c.bg));
  }
  process.exit(0);
}

// Bentuk "3" dan "0" SAMA dengan wordmark (garis tengah, koordinat wordmark). Dipakai di wordmark dan di sisi kubus.
const TIGA = { x0: 6, x1: 45, pts: [[[6, 9], [33, 9], [45, 21], [45, 38], [33, 50], [45, 62], [45, 79], [33, 91], [6, 91]], [[20, 50], [33, 50]]] };
const NOL = { x0: 9, x1: 45, pts: [[[21, 9], [33, 9], [45, 21], [45, 79], [33, 91], [21, 91], [9, 79], [9, 21]]], z: 1 };
const dStr = (g, f = ([x, y]) => [x, y]) => g.pts.map(l => l.map((p, i) => { const [x, y] = f(p); return (i ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2); }).join('') + (g.z ? 'Z' : '')).join('');

// glyph -> sisi kubus. sisi kiri: x=-43.3+43.3u, y=-25+25u+50v. sisi kanan: u dari kanan.
// kotak glyph pada sisi: u 0.15..0.85, v 0.09..0.91
const U0 = .2, U1 = .8, V0 = .15, V1 = .85;
function petaSisi(g, kiri) {
  return ([x, y]) => {
    const u = U0 + (x - g.x0) / (g.x1 - g.x0) * (U1 - U0), v = V0 + (y - 9) / 82 * (V1 - V0);
    return kiri ? [-43.3 + 43.3 * u, -25 + 25 * u + 50 * v] : [43.3 * u, -25 * u + 50 * v];
  };
}
const TEBAL_ANGKA = 7.5; // sama untuk "3" dan "0"

// kubus radius 50. Ciri khas: sisi atas = rombus KAWAT PENUH (tanpa isi) dengan empat simpul persegi (mode edit 3D).
function kubus(c, denganAngka) {
  const L = '-43.3,-25 0,0 0,50 -43.3,25', R = '43.3,-25 43.3,25 0,50 0,0';
  let s = `<polygon fill="${c.sisi}" points="${L}"/><polygon fill="${c.sisi}" points="${R}"/>`;
  if (denganAngka) {
    const ang = (g, kiri) => `<path fill="none" stroke="${c.angka}" stroke-width="${TEBAL_ANGKA}" stroke-linejoin="miter" stroke-miterlimit="1.6" stroke-linecap="butt" d="${dStr(g, petaSisi(g, kiri))}"/>`;
    s += ang(TIGA, true) + ang(NOL, false);
  }
  s += `<path stroke="${c.bg}" stroke-width="2.4" fill="none" d="M-43.3 -25L0 0L43.3 -25M0 0V50"/>`;
  // kawat atas (skala .8 dari rombus sisi atas), kontur gelap di bawah kuning
  const W = [[0, -46], [34.64, -26], [0, -6], [-34.64, -26]];
  const poly = W.map(p => p.join(',')).join(' ');
  s += `<polygon points="${poly}" fill="none" stroke="${c.kontur}" stroke-width="10.5" stroke-linejoin="bevel"/>`;
  s += `<polygon points="${poly}" fill="none" stroke="${c.top}" stroke-width="6" stroke-linejoin="bevel"/>`;
  for (const [x, y] of W) s += `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="${c.top}" stroke="${c.kontur}" stroke-width="2"/>`;
  return s;
}

// wordmark "late30", tinggi 100, garis 18; "30" memakai bentuk yang sama dengan avatar
function kata(c) {
  const g = (col, x, d) => `<path stroke="${col}" transform="translate(${x} 0)" d="${d}"/>`;
  return `<g fill="none" stroke-width="18" stroke-linejoin="miter" stroke-linecap="butt">`
    + g(c.late, 0, 'M9 0V100')
    + g(c.late, 32, 'M9 39H45V91H9V65H45')
    + g(c.late, 106, 'M21 0V91H50M0 39H44')
    + g(c.late, 170, 'M9 65H51V39H9V91H51')
    + g(c.tiga, 250, dStr(TIGA))
    + g(c.tiga, 318, dStr(NOL))
    + `</g>`;
}

const svg = (vb, w, h, label, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}" role="img" aria-label="${label}">${inner}</svg>\n`;

for (const t of ['gelap', 'terang']) {
  const c = P[t];
  fs.writeFileSync(path.join(out, `lockup-${t}.svg`),
    svg('0 0 560 150', 560, 150, 'late30 studio',
      `<g transform="translate(75 78) scale(1.2)">${kubus(c, false)}</g><g transform="translate(168 25)">${kata(c)}</g>`));
  fs.writeFileSync(path.join(out, `avatar-${t}.svg`),
    svg('0 0 512 512', 512, 512, 'late30 studio',
      `<rect width="512" height="512" fill="${c.bg}"/><g transform="translate(256 259) scale(4.4)">${kubus(c, true)}</g>`));
}
