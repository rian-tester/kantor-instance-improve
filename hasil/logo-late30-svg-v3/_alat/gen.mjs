// Pembuat SVG logo late30 v3. Tanpa font, tanpa URL luar. Jalankan: node gen.mjs
import fs from 'node:fs';
import path from 'node:path';
const out = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

const P = {
  gelap: { bg: '#11131A', top: '#FFC93C', kiri: '#FF3B5C', kanan: '#FF3B5C', angka: '#11131A', late: '#F5F2EA', tiga: '#FFC93C' },
  terang: { bg: '#F5F2EA', top: '#B87A00', kiri: '#E0203F', kanan: '#E0203F', angka: '#F5F2EA', late: '#11131A', tiga: '#E0203F' },
};

// kontras WCAG
const lum = h => { const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
const kontras = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return ((x + .05) / (y + .05)).toFixed(2); };
if (process.argv[2] === 'kontras') {
  for (const t of ['gelap', 'terang']) {
    const c = P[t];
    console.log(t, 'top/bg', kontras(c.top, c.bg), 'kiri/bg', kontras(c.kiri, c.bg), 'angka/kiri', kontras(c.angka, c.kiri), 'late/bg', kontras(c.late, c.bg), 'tiga/bg', kontras(c.tiga, c.bg));
  }
  console.log('terang lama top E8A800/bg', kontras('#E8A800', '#F5F2EA'));
  process.exit(0);
}

// angka "30" pada kotak 100x100: "3" bahu chamfer tanpa tiga lengan sama panjang,
// "0" oktagon tertutup tanpa stik tengah. Garis tebal 15.
// satu angka per sisi: "3" di sisi kiri, "0" di sisi kanan (kubus = monogram 30)
function angka(warna, d) {
  return `<path fill="none" stroke="${warna}" stroke-width="17" stroke-linejoin="miter" stroke-linecap="butt" d="${d}"/>`;
}
const TIGA = 'M22 17H64L80 33V67L64 83H22M46 50H80';
const NOL = 'M36 17H64L80 33V67L64 83H36L20 67V33Z';

// kubus radius 50. Ciri khas: sisi kanan setengah dirender (segitiga bawah terisi,
// segitiga atas hanya kerangka kawat). id unik untuk clipPath.
function kubus(c, denganAngka, id, tebalKawat = 3.4, celah = 2.4) {
  const L = '-43.3,-25 0,0 0,50 -43.3,25', T = '0,-50 43.3,-25 0,0 -43.3,-25', R = '43.3,-25 43.3,25 0,50 0,0';
  let s = `<defs><clipPath id="${id}"><polygon points="${R}"/></clipPath></defs>`;
  // sisi atas setengah dirender: segitiga depan terisi, segitiga belakang hanya kerangka kawat
  s += `<clipPath id="${id}t"><polygon points="${T}"/></clipPath>`;
  s += `<g clip-path="url(#${id}t)"><polygon fill="${c.top}" points="-43.3,-25 43.3,-25 0,0"/>`
    + `<polygon fill="none" stroke="${c.top}" stroke-width="${tebalKawat * 2}" stroke-linejoin="miter" points="${T}"/>`
    + `<path d="M-43.3 -25L43.3 -25" stroke="${c.top}" stroke-width="${tebalKawat}"/></g>`;
  s += `<polygon fill="${c.kiri}" points="${L}"/><polygon fill="${c.kanan}" points="${R}"/>`;
  if (denganAngka) {
    s += `<g transform="matrix(.433 .25 0 .5 -43.3 -25)">${angka(c.angka, TIGA)}</g>`;
    s += `<g transform="matrix(.433 -.25 0 .5 0 0)">${angka(c.angka, NOL)}</g>`;
  }
  s += `<g stroke="${c.bg}" stroke-width="${celah}" fill="none"><path d="M-43.3 -25L0 0L43.3 -25M0 0V50"/></g>`;
  return s;
}

// huruf wordmark, tinggi 100, garis 18
function kata(c) {
  const g = (col, x, d) => `<path stroke="${col}" transform="translate(${x} 0)" d="${d}"/>`;
  return `<g fill="none" stroke-width="18" stroke-linejoin="miter" stroke-linecap="butt">`
    + g(c.late, 0, 'M9 0V100')
    + g(c.late, 32, 'M9 39H45V91H9V65H45')
    + g(c.late, 106, 'M21 0V91H50M0 39H44')
    + g(c.late, 170, 'M9 65H51V39H9V91H51')
    + g(c.tiga, 256, 'M6 9H33L45 21V38L33 50L45 62V79L33 91H6M20 50H33')
    + g(c.tiga, 324, 'M21 9H33L45 21V79L33 91H21L9 79V21Z')
    + `</g>`;
}

const svg = (vb, w, h, label, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}" role="img" aria-label="${label}">${inner}</svg>\n`;

for (const t of ['gelap', 'terang']) {
  const c = P[t];
  // lockup: kubus tanpa angka, lebih besar (tinggi 130 dari 150)
  fs.writeFileSync(path.join(out, `lockup-${t}.svg`),
    svg('0 0 560 150', 560, 150, 'late30 studio',
      `<g transform="translate(75 75) scale(1.3)">${kubus(c, false, 'r', 2.8, 2)}</g><g transform="translate(168 25)">${kata(c)}</g>`));
  fs.writeFileSync(path.join(out, `avatar-${t}.svg`),
    svg('0 0 512 512', 512, 512, 'late30 studio',
      `<rect width="512" height="512" fill="${c.bg}"/><g transform="translate(256 256) scale(4.6)">${kubus(c, true, 'r')}</g>`));
}
