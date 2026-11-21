// Render avatar v5 ke PNG + kontak.png. Jalankan: node render.mjs
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '/home/kantor/kantor/carousel/node_modules/playwright/index.mjs';
const dir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const b = await chromium.launch();
const pg = await b.newPage({ deviceScaleFactor: 1 });
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.svg'))) {
  await pg.setViewportSize({ width: 1024, height: 1024 });
  const inline = fs.readFileSync(path.join(dir, f), 'utf8').replace(/width="\d+" height="\d+"/, 'width="1024" height="1024"');
  await pg.setContent(`<body style="margin:0">${inline}</body>`);
  await pg.screenshot({ path: path.join(dir, f.replace('.svg', '.png')), clip: { x: 0, y: 0, width: 1024, height: 1024 } });
}
const V4 = '../logo-late30-svg-v4/';
const row = (pre, t) => `<div class="a"><img style="width:220px;height:220px" src="${pre}${t}.svg"><img style="width:110px;height:110px" src="${pre}${t}.svg"><img style="width:48px;height:48px" src="${pre}${t}.svg"></div>`;
const html = `<!doctype html><meta charset="utf-8"><style>
body{margin:0;padding:28px;background:#777;font:14px system-ui,sans-serif;color:#fff;width:1160px}
.r{display:flex;gap:30px;align-items:center;margin-bottom:16px}.a{display:flex;align-items:flex-end;gap:14px}.a img{border-radius:50%}
.p{width:230px;height:90px;display:flex;align-items:center;justify-content:center;border-radius:8px}.g{background:#11131A}.t{background:#F5F2EA}
</style>
<div class="r"><span style="width:90px">v5 utama</span>${row('avatar-', 'gelap')}${row('avatar-', 'terang')}</div>
<div class="r"><span style="width:90px">v5 kecil (&le;64)</span>${row('avatar-kecil-', 'gelap')}${row('avatar-kecil-', 'terang')}</div>
<div class="r"><span style="width:90px">v4 (lama)</span>${row(V4 + 'avatar-', 'gelap')}${row(V4 + 'avatar-', 'terang')}</div>
<div class="r"><span style="width:90px">lockup v4</span><div class="p g" style="width:460px;height:140px"><img style="width:400px" src="${V4}lockup-gelap.svg"></div><div class="p t" style="width:460px;height:140px"><img style="width:400px" src="${V4}lockup-terang.svg"></div></div>`;
fs.writeFileSync(path.join(dir, 'kontak.html'), html);
await pg.setViewportSize({ width: 1216, height: 700 });
await pg.goto('file://' + path.join(dir, 'kontak.html'));
await pg.waitForTimeout(300);
await pg.screenshot({ path: path.join(dir, 'kontak.png'), fullPage: true });
await b.close();
