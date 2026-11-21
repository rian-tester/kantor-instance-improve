// Pembuat SVG logo late30 v2. Tanpa font, tanpa URL luar. Jalankan: node gen.mjs
import fs from 'node:fs';
import path from 'node:path';
const out = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

const P = {
  gelap: { bg: '#11131A', top: '#FFC93C', kiri: '#FF3B5C', kanan: '#C42445', angka: '#11131A', late: '#F5F2EA', tiga: '#FFC93C' },
  terang: { bg: '#F5F2EA', top: '#E8A800', kiri: '#E0203F', kanan: '#9E1A33', angka: '#F5F2EA', late: '#11131A', tiga: '#E0203F' },
};

// angka "30" pada kotak 100x100 (garis tebal 11, ujung rata)
function angka(warna, s = 13) {
  const h = s / 2;
  const w = 38, H = 72, y = 14, x3 = 6, x0 = 56;
  const tiga = `M${x3 + h} ${y + h}H${x3 + w - h}V${y + H - h}H${x3 + h}M${x3 + 10} ${y + H / 2}H${x3 + w - h}`;
  const nol = `M${x0 + h} ${y + h}H${x0 + w - h}V${y + H - h}H${x0 + h}Z`;
  return `<g fill="none" stroke="${warna}" stroke-width="${s}" stroke-linejoin="miter" stroke-linecap="butt"><path d="${tiga}"/><path d="${nol}"/></g>`;
}

// variant 'A' = angka di sisi kiri, 'B' = angka di sisi atas
function kubus(c, v) {
  const A = angka(c.angka);
  const top = `<g transform="translate(0 -25) scale(.88) translate(0 25)"><polygon fill="${c.top}" points="0,-50 43.3,-25 0,0 -43.3,-25"/>${v === 'B' ? `<g transform="matrix(.433 -.25 .433 .25 -43.3 -25)">${A}</g>` : ''}</g>`;
  const kiri = `<g transform="translate(-21.65 12.5) scale(.88) translate(21.65 -12.5)"><polygon fill="${c.kiri}" points="-43.3,-25 0,0 0,50 -43.3,25"/>${v === 'A' ? `<g transform="matrix(.433 .25 0 .5 -43.3 -25)">${A}</g>` : ''}</g>`;
  const kanan = `<g transform="translate(21.65 12.5) scale(.88) translate(-21.65 -12.5)"><polygon fill="${c.kanan}" points="43.3,-25 43.3,25 0,50 0,0"/></g>`;
  return top + kiri + kanan;
}

// huruf wordmark, tinggi 100, garis 18
function kata(c) {
  const g = (col, x, d) => `<path stroke="${col}" transform="translate(${x} 0)" d="${d}"/>`;
  return `<g fill="none" stroke-width="18" stroke-linejoin="miter" stroke-linecap="butt">`
    + g(c.late, 0, 'M9 0V100')                                   // l
    + g(c.late, 32, 'M9 39H45V91H9V65H45')                        // a: dua lantai (bowl kiri-bawah), sempit
    + g(c.late, 106, 'M21 0V91H50M0 39H44')                       // t
    + g(c.late, 170, 'M9 65H51V39H9V91H51')                       // e: ada palang tengah, bawah terbuka
    + g(c.tiga, 256, 'M6 9H45V91H6M18 50H45')                     // 3
    + g(c.tiga, 324,'M9 9H45V91H9Z')                             // 0
    + `</g>`;
}

const svg = (vb, w, h, label, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}" role="img" aria-label="${label}">${inner}</svg>\n`;

for (const v of ['A', 'B']) {
  for (const t of ['gelap', 'terang']) {
    const c = P[t];
    fs.writeFileSync(path.join(out, `lockup-${v}-${t}.svg`),
      svg('0 0 545 140', 545, 140, 'late30 studio',
        `<g transform="translate(63.5 70)">${kubus(c, v)}</g><g transform="translate(147 20)">${kata(c)}</g>`));
    fs.writeFileSync(path.join(out, `avatar-${v}-${t}.svg`),
      svg('0 0 512 512', 512, 512, 'late30 studio',
        `<rect width="512" height="512" fill="${c.bg}"/><g transform="translate(256 256) scale(4.2)">${kubus(c, v)}</g>`));
  }
}
