// Render SVG ke PNG + kontak.png. Jalankan: node render.mjs
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '/home/kantor/kantor/carousel/node_modules/playwright/index.mjs';
const dir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const b = await chromium.launch();
const pg = await b.newPage({ deviceScaleFactor: 1 });
const svgs = fs.readdirSync(dir).filter(f => f.endsWith('.svg'));
for (const f of svgs) {
  const isAv = f.startsWith('avatar');
  const [w, h] = isAv ? [1024, 1024] : [1635, 420];
  await pg.setViewportSize({ width: w, height: h });
  const bg = f.includes('terang') ? '#F5F2EA' : '#11131A';
  const inline = fs.readFileSync(path.join(dir, f), 'utf8').replace(/width="\d+" height="\d+"/, `width="${w}" height="${h}"`);
  await pg.setContent(`<body style="margin:0;background:transparent">${inline}</body>`);
  await pg.waitForTimeout(100);
  await pg.screenshot({ path: path.join(dir, f.replace('.svg', '.png')), omitBackground: !isAv, clip: { x: 0, y: 0, width: w, height: h } });
}
const row = v => `<section><h2>Varian ${v}</h2><div class="r">
<div class="p g"><img class="besar" src="lockup-${v}-gelap.svg"></div>
<div class="p t"><img class="besar" src="lockup-${v}-terang.svg"></div></div>
<div class="r av"><div><img class="b" src="avatar-${v}-gelap.svg"><img class="k" src="avatar-${v}-gelap.svg"></div>
<div><img class="b" src="avatar-${v}-terang.svg"><img class="k" src="avatar-${v}-terang.svg"></div><span>avatar 220 / 110 px, bulat seperti IG</span></div></section>`;
const html = `<!doctype html><meta charset="utf-8"><style>
body{margin:0;padding:28px;background:#777;font:14px system-ui,sans-serif;color:#fff;width:1160px}
h2{margin:18px 0 8px}.r{display:flex;gap:20px;align-items:center;margin-bottom:12px}
.p{width:540px;height:230px;display:flex;align-items:center;justify-content:center;border-radius:8px}
.g{background:#11131A}.t{background:#F5F2EA}.besar{width:460px}
.av div{display:flex;align-items:flex-end;gap:14px}.av img{border-radius:50%}.b{width:220px;height:220px}.k{width:110px;height:110px}
</style>${row('A')}${row('B')}`;
fs.writeFileSync(path.join(dir, 'kontak.html'), html);
await pg.setViewportSize({ width: 1216, height: 1100 });
await pg.goto('file://' + path.join(dir, 'kontak.html'));
await pg.waitForTimeout(200);
await pg.screenshot({ path: path.join(dir, 'kontak.png'), fullPage: true });
await b.close();
