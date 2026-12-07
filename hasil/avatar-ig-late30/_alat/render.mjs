// Render avatar IG lingkaran (transparan di luar lingkaran) ke PNG 1080. Jalankan: node hasil/avatar-ig-late30/_alat/render.mjs
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '/home/kantor/kantor/carousel/node_modules/playwright/index.mjs';
const dir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const S = 1080;
const b = await chromium.launch();
const pg = await b.newPage({ deviceScaleFactor: 1 });
await pg.setViewportSize({ width: S, height: S });
const svg = fs.readFileSync(path.join(dir, 'avatar-ig-gelap-lingkaran.svg'), 'utf8').replace(/width="\d+" height="\d+"/, `width="${S}" height="${S}"`);
await pg.setContent(`<body style="margin:0;background:transparent">${svg}</body>`);
await pg.screenshot({ path: path.join(dir, 'avatar-ig-gelap-lingkaran.png'), clip: { x: 0, y: 0, width: S, height: S }, omitBackground: true });
await b.close();
