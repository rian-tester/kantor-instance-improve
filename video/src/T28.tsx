import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/fonts';
// @ts-ignore: aset maskot diimpor langsung dari masuk/autoaja-aset (tanpa cp), dibundel oleh Remotion
import maskot from '../../masuk/autoaja-aset/mascot_original_V2-removebg-preview.png';

/*
 * T-28 REELS autoaja.agency: markup vs margin + cara hitung harga (9:16, 1080x1920, 30 fps).
 * KONSEP: satu dunia "meja hitung" navy. Tujuh stasiun (kalkulator, bar persen, dua pecahan, kalkulator ke-2, dua jalur,
 * nota, penutup) tersusun vertikal, disambung kabel emas putus-putus. Kamera pan/zoom antar stasiun, tanpa fade.
 * Adegan 1-2 satu stasiun (kalkulator + tangan stilisasi, lalu struk keluar dari layar kalkulator).
 * REKAMAN OWNER TIDAK ADA: kalkulator dan tangan adalah animasi buatan Remotion (cadangan di konsep), bukan rekaman nyata.
 * WARNA: navy #14155E, emas #E8A33D (aksen tunggal), navy2, putih, redup. HURUF: Jakarta, JetBrains Mono, Kalam (nota, OFL lokal).
 * ANGKA: semua dihitung dari rumus di bagian "rumus" (bukan diketik). Teks layar = props layar.
 * HOOK (f0): judul penuh + kalkulator, jari mengetik 100.000 x 1,3.
 * PAYOFF: adegan 3 (bar 30% ke 23%), adegan 5 (ketik 100.000 / 0,7 = 142.857), adegan 6 (dua jalur).
 * FRAME HERO: ~90 (hook), ~400 (bar), ~1000 (hasil 142.857), ~1250 (jalur benar vs salah).
 * Batas adegan (frame) = mulai kalimat*30 - 6.
 */
loadFont({family: 'JBMono28', url: staticFile('font/jetbrains-mono-700-latin.woff2'), weight: '700'});
loadFont({family: 'Kalam28', url: staticFile('font/kalam-700-latin.woff2'), weight: '700'});

const A = {navy: '#14155E', emas: '#E8A33D', navy2: '#2B2C8C', putih: '#FFFFFF', redup: '#C9CBEF', kartu: '#1B1C74'};
const J = 'Jakarta, sans-serif';
const M = 'JBMono28, "DejaVu Sans Mono", monospace';
const K = 'Kalam28, cursive';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const inout = Easing.bezier(0.7, 0, 0.2, 1);
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const pr = (t: number, a: number, b: number, e: (n: number) => number = ease) => interpolate(t, [a, b], [0, 1], {...clamp, easing: e});
const sp = (t: number, d = 0, damping = 14) => spring({frame: Math.max(0, t - d), fps: 30, config: {damping, stiffness: 140, mass: 0.8}});
const lerp = (a: number, b: number, p: number) => (a === b ? a : a + (b - a) * p);

// ---------- rumus (bukan diketik) ----------
const MODAL = 100_000;
const NAIK = 0.3;
const JUAL = Math.round(MODAL * (1 + NAIK));
const UNTUNG = JUAL - MODAL;
const MARGIN = (UNTUNG / JUAL) * 100; // 23,08
const TARGET = 0.3;
const FAKTOR = 1 - TARGET; // 0,7
const HARGA_M = MODAL / FAKTOR; // 142.857
const POT = 0.2;
const BERSIH = JUAL;
const BENAR = BERSIH / (1 - POT); // 162.500
const SALAH = BERSIH * (1 + POT); // 156.000
const BERSIH_SALAH = SALAH * (1 - POT); // 124.800
const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const koma = (n: number) => n.toFixed(1).replace('.', ',');
const pct = (n: number) => `${Math.round(n)}%`;

// ---------- waktu ----------
const B = [0, 145, 313, 464, 715, 1029, 1374, 1555];
const GAP = 1300; // jarak antar stasiun
const Y = (i: number, l: number) => i * GAP + l;
const TOP = [555, 555, 555, 555, 555, 360, 440, 555];
type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[]; layar: string[][]};

// ---------- kamera: [frame, x, y, zoom, topJendela, ease] ----------
type KF = [number, number, number, number, number, number];
const kamera = (frame: number, END: number) => {
  const Ks: KF[] = [
    [0, 540, Y(0, 395), 1.3, 440, 0], [139, 540, Y(0, 395), 1.36, 440, 0], [160, 540, Y(0, 355), 1.42, 440, 1], [295, 540, Y(0, 355), 1.48, 440, 0],
    [313, 540, Y(1, 477), 1.0, 460, 1], [446, 540, Y(1, 477), 1.03, 460, 0], [464, 540, Y(2, 400), 1.0, 460, 1],
    [590, 540, Y(2, 400), 1.0, 460, 0], [612, 540, Y(2, 430), 1.0, 460, 1], [697, 540, Y(2, 430), 1.04, 460, 0],
    [715, 540, Y(3, 505), 1.05, 460, 1], [930, 540, Y(3, 505), 1.05, 460, 0], [950, 540, Y(3, 490), 0.9, 460, 1], [1011, 540, Y(3, 490), 0.92, 460, 0],
    [1029, 275, Y(4, 430), 1.3, 360, 1], [1219, 275, Y(4, 430), 1.34, 360, 0], [1241, 805, Y(4, 430), 1.34, 360, 1],
    [1319, 805, Y(4, 430), 1.3, 360, 0], [1347, 540, Y(4, 430), 1.0, 360, 1], [1356, 540, Y(4, 430), 1.0, 360, 0],
    [1374, 540, Y(5, 440), 1.08, 440, 1], [1537, 540, Y(5, 440), 1.12, 440, 0], [1555, 540, Y(6, 477), 1.0, 560, 1], [END, 540, Y(6, 477), 1.07, 560, 0],
  ];
  let i = 0;
  while (i < Ks.length - 2 && frame >= Ks[i + 1][0]) i++;
  const a = Ks[i];
  const b = Ks[i + 1];
  const p0 = Math.min(1, Math.max(0, (frame - a[0]) / (b[0] - a[0])));
  const p = b[5] ? inout(p0) : p0;
  return {x: lerp(a[1], b[1], p), y: lerp(a[2], b[2], p), s: lerp(a[3], b[3], p), top: lerp(a[4], b[4], p)};
};
const WB = 1510; // batas bawah jendela dunia

// ---------- kalkulator ----------
const KEYS = [['7', '8', '9', '÷'], ['4', '5', '6', '×'], ['1', '2', '3', '−'], ['0', ',', '=', '+']];
const KX = 210;
const keyC = (k: string, oy: number) => {
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (KEYS[r][c] === k) return {x: KX + c * 170 + 75, y: oy + 206 + r * 126 + 55};
  return {x: 540, y: oy + 500};
};
type Tek = {t: number; key: string; disp: string};
const buatSkrip = (angka: number, op: string, faktor: string, t0: number, step: number): Tek[] => {
  const out: Tek[] = [];
  const dg = String(angka);
  let n = 0;
  for (let i = 0; i < dg.length; i++) out.push({t: t0 + step * n++, key: dg[i], disp: fmt(Number(dg.slice(0, i + 1)))});
  out.push({t: t0 + step * n++, key: op, disp: `${fmt(angka)} ${op}`});
  for (let j = 0; j < faktor.length; j++) out.push({t: t0 + step * n++, key: faktor[j], disp: `${fmt(angka)} ${op} ${faktor.slice(0, j + 1)}`});
  return out;
};
const evalSkrip = (s: Tek[], t: number, oy: number) => {
  let idx = -1;
  for (let i = 0; i < s.length; i++) if (s[i].t <= t) idx = i;
  const dari = idx >= 0 ? keyC(s[idx].key, oy) : {x: 900, y: oy + 900};
  const nxt = s[idx + 1];
  let fx = dari.x;
  let fy = dari.y;
  if (nxt) {
    const ke = keyC(nxt.key, oy);
    const a = idx >= 0 ? Math.max(s[idx].t + 3, nxt.t - 8) : nxt.t - 26;
    const p = pr(t, a, nxt.t - 1, inout);
    fx = lerp(dari.x, ke.x, p);
    fy = lerp(dari.y, ke.y, p);
  } else if (idx >= 0) {
    const p = pr(t, s[idx].t + 10, s[idx].t + 34, inout);
    fx = dari.x + 160 * p;
    fy = dari.y + 640 * p;
  }
  const d = idx >= 0 ? pr(t - s[idx].t, 0, 3) * (1 - pr(t - s[idx].t, 3, 9)) : 0;
  const bob = nxt && idx >= 0 && t > s[idx].t + 9 && t < nxt.t - 8 ? Math.sin(t / 4) * 4 : 0;
  return {disp: idx >= 0 ? s[idx].disp : '', key: idx >= 0 && t - s[idx].t < 8 ? s[idx].key : '', fx, fy: fy + bob + d * 14};
};

const Jari: React.FC<{x: number; y: number}> = ({x, y}) => (
  <div style={{position: 'absolute', left: x - 38, top: y - 12, width: 76, height: 560, transform: 'rotate(-14deg)', transformOrigin: '38px 12px', borderRadius: '38px 38px 24px 24px', background: 'linear-gradient(90deg,#F1F2FD,#C9CBEF)', border: `4px solid ${A.navy2}`, boxSizing: 'border-box'}}>
    <div style={{position: 'absolute', left: 14, top: 10, width: 44, height: 36, borderRadius: '20px 20px 8px 8px', background: 'rgba(255,255,255,0.85)', border: `2px solid ${A.redup}`, boxSizing: 'border-box'}} />
    <div style={{position: 'absolute', left: 10, top: 150, width: 52, height: 3, background: A.redup}} />
    <div style={{position: 'absolute', left: 10, top: 176, width: 52, height: 3, background: A.redup}} />
  </div>
);

const Kalkulator: React.FC<{t: number; oy: number; script: Tek[]; res: string | null; keyDim?: number; kursor?: boolean; hl?: boolean; glow?: number}> = ({t, oy, script, res, keyDim = 1, kursor = true, hl = false, glow = 0}) => {
  const e = evalSkrip(script, t, oy);
  const adaKursor = kursor && e.disp !== '' && !res && Math.floor(t / 6) % 2 === 0;
  return <>
    <div style={{position: 'absolute', left: 180, top: oy, width: 720, height: 754, background: A.navy2, borderRadius: 40, border: `3px solid ${hl ? A.emas : A.redup}`, boxSizing: 'border-box'}} />
    <div style={{position: 'absolute', left: KX, top: oy + 30, width: 660, height: 150, background: A.navy, border: `3px solid ${A.emas}`, borderRadius: 18, boxShadow: glow ? `0 0 ${Math.round(10 + 26 * glow)}px ${A.emas}` : 'none', boxSizing: 'border-box', padding: '0 24px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-end', fontFamily: M, fontWeight: 700}}>
      {res ? <>
        <div style={{fontSize: 40, lineHeight: '48px', color: A.redup}}>{e.disp}</div>
        <div style={{fontSize: 76, lineHeight: '86px', color: A.emas}}>{res}</div>
      </> : <div style={{fontSize: 64, lineHeight: '80px', color: e.disp ? A.putih : A.redup}}>{e.disp || '0'}{adaKursor ? '|' : ''}</div>}
    </div>
    {KEYS.map((row, r) => row.map((k, c) => {
      const op = '÷×−+='.includes(k);
      const on = e.key === k;
      return <div key={k} style={{position: 'absolute', left: KX + c * 170, top: oy + 206 + r * 126, width: 150, height: 110, boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${A.redup}`, background: on ? A.emas : A.kartu, color: on ? A.navy : op ? A.emas : A.putih, fontFamily: M, fontWeight: 700, fontSize: 54, lineHeight: '106px', textAlign: 'center', opacity: keyDim, transform: on ? 'scale(0.94)' : 'none'}}>{k}</div>;
    }))}
    <Jari x={e.fx} y={e.fy} />
  </>;
};

// ---------- stasiun A: kalkulator + struk (adegan 1-2) ----------
const SKRIP_A: Tek[] = [...buatSkrip(MODAL, '×', koma(1 + NAIK), 8, 9)];
SKRIP_A.push({t: 115, key: '=', disp: SKRIP_A[SKRIP_A.length - 1].disp});
const zigzag = (() => {
  const pts = ['0 0', '100% 0'];
  const n = 24;
  for (let i = n; i >= 0; i--) pts.push(`${(i * 100) / n}% ${i % 2 ? 'calc(100% - 16px)' : '100%'}`);
  return `polygon(${pts.join(',')})`;
})();
const Struk: React.FC<{ts: number}> = ({ts}) => {
  const slide = pr(ts, 0, 16);
  const rows = [
    {a: 'MODAL', v: MODAL, t0: 14, pre: '', gold: false},
    {a: `NAIK ${Math.round(NAIK * 100)}%`, v: UNTUNG, t0: 52, pre: '+', gold: false},
    {a: 'HARGA JUAL', v: JUAL, t0: 94, pre: '', gold: true},
  ];
  const H = 380;
  const sway = ts > 118 ? Math.sin(ts / 6) * 1.2 : 0;
  return <div style={{position: 'absolute', left: 250, top: 214, width: 580, height: H, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 580, height: H, transform: `translateY(${-(1 - slide) * H}px) rotate(${sway}deg)`, background: A.putih, clipPath: zigzag}}>
      {rows.map((r, k) => {
        const o = pr(ts, r.t0, r.t0 + 5);
        const v = r.v * pr(ts, r.t0, r.t0 + 16);
        return <div key={k} style={{position: 'absolute', left: 24, right: 24, top: 30 + k * 92 + (k === 2 ? 14 : 0), height: 68, opacity: o, borderRadius: 10, background: r.gold ? A.emas : 'transparent', fontFamily: M, fontWeight: 700, fontSize: 38, lineHeight: '68px', color: A.navy, padding: '0 14px', display: 'flex', justifyContent: 'space-between', boxSizing: 'border-box', transform: `scale(${r.gold ? 1 + 0.03 * Math.sin(Math.max(0, ts - 110) / 5) : 1})`}}>
          <span>{r.a}</span><span>{r.pre}{fmt(v)}</span>
        </div>;
      })}
      <div style={{position: 'absolute', left: 24, right: 24, top: 30 + 2 * 92 - 8, borderTop: `4px dashed ${A.navy2}`, opacity: pr(ts, 52, 60)}} />
    </div>
  </div>;
};
const StasiunA: React.FC<{t: number}> = ({t}) => {
  const resOn = t >= 116;
  const res = resOn ? fmt(lerp(MODAL, JUAL, pr(t, 116, 134, inout))) : null;
  const dim = 1 - 0.72 * pr(t, 146, 160);
  return <div style={{position: 'absolute', left: 0, top: Y(0, 0), width: 1080, height: 1000}}>
    <Kalkulator t={t} oy={30} script={SKRIP_A} res={res} keyDim={dim} hl={resOn} />
    {t > 144 ? <Struk ts={t - 145} /> : null}
  </div>;
};

// ---------- stasiun B: bar persen (adegan 3) ----------
const StasiunBar: React.FC<{t: number}> = ({t}) => {
  const P0 = NAIK * 100;
  const TX = 110;
  const TW = 860;
  const MAXP = 40;
  const px = (p: number) => TX + (TW * p) / MAXP;
  const v = lerp(P0, MARGIN, pr(t, 55, 98, inout));
  const g = pr(t, 0, 20);
  const expr = `${fmt(UNTUNG)} ÷ ${fmt(JUAL)}`;
  const n = Math.floor(pr(t, 2, 50, (x) => x) * expr.length);
  const delta = Math.round(P0 - MARGIN);
  const st = t - 112;
  const stamp = st < 0 ? 0 : sp(st, 0, 12);
  return <div style={{position: 'absolute', left: 0, top: Y(1, 0), width: 1080, height: 960}}>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 40, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 66, lineHeight: '80px', color: A.putih}}>{expr.slice(0, n)}<span style={{opacity: 0}}>{expr.slice(n)}</span></div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 150, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 250, lineHeight: '270px', color: A.emas, transform: `scale(${1 + 0.05 * Math.sin(Math.max(0, t - 110) / 5) * pr(t, 110, 114)})`}}>{pct(v)}</div>
    <div style={{position: 'absolute', left: px(P0) - 150, top: 470, width: 300, textAlign: 'center', fontFamily: J, fontWeight: 700, fontSize: 36, color: A.putih, opacity: g}}>naik harga {Math.round(P0)}%</div>
    <div style={{position: 'absolute', left: TX, top: 540, width: TW, height: 90, borderRadius: 16, background: 'rgba(201,203,239,0.18)'}} />
    <div style={{position: 'absolute', left: TX, top: 540, width: TW * (v / MAXP) * g, height: 90, borderRadius: 16, background: A.emas}} />
    <div style={{position: 'absolute', left: px(P0) - 2, top: 510, width: 0, height: 150, borderLeft: `4px dashed ${A.emas}`, opacity: g}} />
    {[0, 10, 20, 30, 40].map((p) => <div key={p} style={{position: 'absolute', left: px(p) - 50, top: 650, width: 100, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 34, color: A.putih}}>{p}%</div>)}
    <div style={{position: 'absolute', left: 0, width: 1080, top: 720, textAlign: 'center', fontFamily: J, fontWeight: 800, fontSize: 52, color: A.putih, opacity: pr(t, 92, 106)}}>turun {delta} poin</div>
    <div style={{position: 'absolute', left: 300, top: 830, width: 480, height: 90, border: `5px solid ${A.emas}`, borderRadius: 16, background: A.navy, textAlign: 'center', fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '80px', color: A.emas, letterSpacing: 2, opacity: stamp, transform: `rotate(-3deg) scale(${1 + (1 - stamp) * 0.5})`}}>untung kotor</div>
  </div>;
};

// ---------- stasiun C: dua pecahan (adegan 4) ----------
const Pecahan: React.FC<{t: number; x: number; tag: string; den: number; denLabel: string; ent: number; hi: number; hasil: number}> = ({t, x, tag, den, denLabel, ent, hi, hasil}) => {
  const o = pr(t, ent, ent + 10);
  const num = fmt(UNTUNG * pr(t, ent + 4, ent + 20));
  const val = lerp(0, hasil, pr(t, ent + 30, ent + 62));
  const pop = 1 + 0.08 * Math.sin(pr(t, 205, 225) * Math.PI) + (t > 130 ? 0.03 * Math.sin(t / 5) : 0);
  const sweep = pr(t, 132, 156);
  return <div style={{position: 'absolute', left: x, top: 40, width: 480, opacity: o, transform: `translateY(${(1 - o) * 40}px)`}}>
    <div style={{textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 40, color: A.redup, letterSpacing: 3}}>{tag}</div>
    <div style={{marginTop: 24, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 100, lineHeight: '110px', color: A.putih}}>{num}</div>
    <div style={{margin: '10px auto', width: 400, height: 8, background: A.putih, borderRadius: 4, position: 'relative'}}><div style={{position: 'absolute', left: 0, top: -14, width: 400 * sweep * (1 - pr(t, 160, 170)), height: 6, background: A.emas, borderRadius: 3}} /></div>
    <div style={{position: 'relative', margin: '0 auto', width: 400, height: 120, textAlign: 'center'}}>
      <div style={{position: 'absolute', left: -10, top: 4, width: 420 * hi, height: 112, background: A.emas, borderRadius: 18}} />
      <div style={{position: 'relative', fontFamily: M, fontWeight: 700, fontSize: 92, lineHeight: '120px', color: hi > 0.5 ? A.navy : A.putih}}>{fmt(den)}</div>
    </div>
    <div style={{textAlign: 'center', fontFamily: J, fontWeight: 700, fontSize: 38, color: A.redup, marginTop: 8}}>{denLabel}</div>
    <div style={{marginTop: 70, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 120, lineHeight: '130px', color: A.emas, opacity: pr(t, ent + 28, ent + 38), transform: `scale(${pop})`}}>= {pct(val)}</div>
  </div>;
};
const StasiunPecahan: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const hi = pr(t, 163, 183);
  const flow = pr(t, 190, 205);
  return <div style={{position: 'absolute', left: 0, top: Y(2, 0), width: 1080, height: 860}}>
    <Pecahan t={t} x={30} tag="MARKUP" den={MODAL} denLabel="modal" ent={0} hi={hi} hasil={(UNTUNG / MODAL) * 100} />
    <Pecahan t={t} x={570} tag="MARGIN" den={JUAL} denLabel="harga jual" ent={66} hi={hi} hasil={MARGIN} />
    <svg width={300} height={60} style={{position: 'absolute', left: 390, top: 630, opacity: pr(t, 225, 232)}}><line x1={10} y1={30} x2={10 + 270 * pr(t, 225, 245)} y2={30} stroke={A.emas} strokeWidth={8} strokeLinecap="round" /><polygon points="280,10 296,30 280,50" fill={A.emas} opacity={pr(t, 243, 247)} /></svg>
    <svg width={80} height={80} style={{position: 'absolute', left: 500, top: 150, opacity: hi, transform: `scale(${1 + (t > 185 ? 0.1 * Math.sin(t / 5) : 0)})`}}><line x1={14} y1={26} x2={66} y2={26} stroke={A.emas} strokeWidth={9} strokeLinecap="round" /><line x1={14} y1={54} x2={66} y2={54} stroke={A.emas} strokeWidth={9} strokeLinecap="round" /><line x1={54} y1={8} x2={26} y2={72} stroke={A.emas} strokeWidth={9} strokeLinecap="round" /></svg>
    <svg width={1080} height={120} style={{position: 'absolute', left: 0, top: 440, opacity: flow}}>
      {[270, 810].map((cx) => <line key={cx} x1={cx} y1={0} x2={cx} y2={110} stroke={A.emas} strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={-t * 2} />)}
    </svg>
    <div style={{position: 'absolute', left: 50, width: 940, top: 740, fontFamily: J, fontWeight: 700, fontSize: 36, lineHeight: '44px', color: A.putih, opacity: pr(t, 20, 32)}}>{layar[3][2]}</div>
  </div>;
};

// ---------- stasiun D: kalkulator ke-2 (adegan 5) ----------
const SKRIP_B: Tek[] = [...buatSkrip(MODAL, '÷', koma(FAKTOR), 18, 10)];
SKRIP_B.push({t: 218, key: '=', disp: SKRIP_B[SKRIP_B.length - 1].disp});
const StasiunB: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const note = `1 − ${koma(TARGET)} = ${koma(FAKTOR)}`;
  const nn = Math.floor(pr(t, 130, 190, (x) => x) * note.length);
  const res = t >= 220 ? fmt(lerp(0, HARGA_M, pr(t, 220, 250, inout))) : null;
  const ban = pr(t, 236, 248);
  return <div style={{position: 'absolute', left: 0, top: Y(3, 0), width: 1080, height: 960}}>
    <div style={{position: 'absolute', left: 210, top: 8, width: 660, height: 84, boxSizing: 'border-box', border: `3px solid ${A.emas}`, borderRadius: 16, background: A.navy, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 48, lineHeight: '78px', color: A.putih, opacity: pr(t, 126, 132)}}>{note.slice(0, nn)}<span style={{opacity: 0}}>{note.slice(nn)}</span></div>
    <Kalkulator t={t} oy={104} script={SKRIP_B} res={res} hl={!!res} glow={t > 236 ? 0.5 + 0.5 * Math.sin(t / 4) : 0} />
    <div style={{position: 'absolute', left: 140, width: 800, top: 872, textAlign: 'center', fontFamily: J, fontWeight: 800, fontSize: 40, lineHeight: '52px', color: A.navy, background: A.emas, borderRadius: 16, opacity: ban, transform: `scale(${0.9 + 0.1 * ban})`}}>{layar[4][2]}</div>
    <div style={{position: 'absolute', left: 90, width: 900, top: 940, textAlign: 'center', fontFamily: J, fontWeight: 700, fontSize: 34, lineHeight: '42px', color: A.putih, opacity: pr(t, 250, 262)}}>{layar[4][3]}</div>
  </div>;
};

// ---------- stasiun E: dua jalur (adegan 6) ----------
const Lajur: React.FC<{t: number; benar: boolean; x: number; head: string; t0: number; v?: number}> = ({t, benar, x, head, t0, v = 1}) => {
  const l = (t - t0) * v;
  const op = benar ? '÷' : '+';
  const faktor = benar ? koma(1 - POT) : `${Math.round(POT * 100)}%`;
  const expr = `${fmt(BERSIH)} ${op} ${faktor}`;
  const n = Math.floor(pr(l, 22, 22 + expr.length * 3, (q) => q) * expr.length);
  const total = benar ? BENAR : SALAH;
  const akhir = benar ? BERSIH : BERSIH_SALAH;
  const totalV = total * pr(l, 66, 92, inout);
  const BW = 410;
  const sc = BW / BENAR;
  const grow = pr(l, 92, 116);
  const out = pr(l, 140, 160, inout);
  const hlChunk = pr(l, 124, 140);
  const bersihV = lerp(total, akhir, out);
  const potW = total * POT * sc;
  const kiriW = total * sc * (1 - POT);
  const aktif = pr(l, -10, 4);
  const cek = pr(l, 160, 172);
  const xx = pr(l, 150, 154);
  return <div style={{position: 'absolute', left: x, top: 0, width: 470, height: 740, boxSizing: 'border-box', borderRadius: 28, border: `3px solid ${benar ? A.emas : A.redup}`, background: 'rgba(27,28,116,0.92)', opacity: 0.45 + 0.55 * aktif, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 22, top: 20, width: 426, fontFamily: J, fontWeight: 800, fontSize: 34, lineHeight: '44px', color: A.putih, opacity: pr(l, 0, 10)}}>{head}</div>
    <div style={{position: 'absolute', left: 22, top: 214, width: 426, height: 88, boxSizing: 'border-box', border: `3px solid ${A.emas}`, borderRadius: 14, background: A.navy, padding: '0 16px', fontFamily: M, fontWeight: 700, fontSize: 40, lineHeight: '82px', color: A.putih, opacity: pr(l, 18, 24)}}>{expr.slice(0, n)}{n < expr.length && Math.floor(l / 6) % 2 === 0 ? '|' : ''}</div>
    <div style={{position: 'absolute', left: 22, top: 316, fontFamily: M, fontWeight: 700, fontSize: 60, lineHeight: '70px', color: A.emas, opacity: pr(l, 66, 70)}}>= {fmt(totalV)}</div>
    <div style={{position: 'absolute', left: 22, top: 420, width: BW, height: 56, borderRadius: 10, background: 'rgba(201,203,239,0.15)'}} />
    <div style={{position: 'absolute', left: 22, top: 420, width: kiriW * grow + (1 - out) * potW * grow, height: 56, borderRadius: 10, background: benar ? A.putih : A.redup}} />
    <div style={{position: 'absolute', left: 22 + kiriW * grow, top: 420 + out * 70, width: potW * grow * (1 - 0.1 * out), height: 56, borderRadius: 10, background: A.emas, opacity: (hlChunk * 0.9 + 0.1) * (1 - out) * grow}} />
    <div style={{position: 'absolute', left: 22 + BERSIH * sc - 2, top: 408, height: 80, borderLeft: `4px dashed ${A.emas}`, opacity: grow}} />
    <div style={{position: 'absolute', left: 22, top: 492, fontFamily: J, fontWeight: 700, fontSize: 34, color: A.putih, opacity: hlChunk}}>potongan {Math.round(POT * 100)}%</div>
    <div style={{position: 'absolute', left: 22, top: 548, fontFamily: J, fontWeight: 700, fontSize: 34, color: A.redup, opacity: grow}}>bersih</div>
    <div style={{position: 'absolute', left: 22, top: 584, fontFamily: M, fontWeight: 700, fontSize: 68, lineHeight: '78px', color: benar ? A.emas : A.putih, opacity: grow}}>{fmt(bersihV)}</div>
    {benar ? <svg width={90} height={90} style={{position: 'absolute', left: 340, top: 590, transform: `scale(${1 + (cek >= 1 ? 0.08 * Math.sin(l / 4) : 0)})`}}><circle cx={45} cy={45} r={38} fill="none" stroke={A.emas} strokeWidth={7} opacity={cek} /><path d="M26 47 L40 61 L66 29" fill="none" stroke={A.emas} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={80} strokeDashoffset={80 * (1 - cek)} /></svg> : null}
    {!benar ? <div style={{position: 'absolute', left: 22, top: 676, fontFamily: J, fontWeight: 700, fontSize: 36, color: A.emas, opacity: pr(l, 136, 146), transformOrigin: 'left center', transform: `scale(${1 + (l > 170 ? 0.06 * Math.sin(l / 4) : 0)})`}}>kurang {fmt((BERSIH - BERSIH_SALAH) * pr(l, 140, 170))}</div> : null}
    {!benar ? <svg width={470} height={740} style={{position: 'absolute', left: 0, top: 0, opacity: xx}}>
      <line x1={125} y1={330} x2={125 + 220 * pr(l, 150, 158)} y2={330 + 330 * pr(l, 150, 158)} stroke={A.putih} strokeWidth={16} strokeLinecap="round" opacity={0.9} />
      <line x1={345} y1={330} x2={345 - 220 * pr(l, 158, 166)} y2={330 + 330 * pr(l, 158, 166)} stroke={A.putih} strokeWidth={16} strokeLinecap="round" opacity={0.9} />
    </svg> : null}
  </div>;
};
const StasiunLajur: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => <div style={{position: 'absolute', left: 0, top: Y(4, 0), width: 1080, height: 860}}>
  <Lajur t={t} benar x={40} head={layar[5][1]} t0={0} />
  <Lajur t={t} benar={false} x={570} head={layar[5][2]} t0={198} v={1.4} />
  <div style={{position: 'absolute', left: 72, width: 868, top: 780, fontFamily: J, fontWeight: 700, fontSize: 36, lineHeight: '44px', color: A.putih, opacity: pr(t, 20, 32)}}>{layar[5][3]}</div>
</div>;

// ---------- stasiun F: nota (adegan 7) ----------
const Nota: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const l1 = `Modal: ${'Rp' + fmt(MODAL)}`;
  const l2 = `Harga jual: ${'Rp' + fmt(JUAL)}`;
  const full = layar[6][2];
  const ix = full.indexOf('= ');
  const p1 = full.slice(0, ix + 1);
  const p2 = full.slice(ix + 2);
  const n1 = Math.floor(pr(t, 8, 8 + l1.length * 3, (q) => q) * l1.length);
  const n2 = Math.floor(pr(t, 56, 56 + l2.length * 3, (q) => q) * l2.length);
  const nf = Math.floor(pr(t, 112, 112 + full.length * 2, (q) => q) * full.length);
  const a1 = p1.slice(0, nf);
  const a2 = p2.slice(0, Math.max(0, nf - p1.length - 1));
  const CW = 32.4;
  let px = 90;
  let py = 170;
  if (t < 56) { px = 90 + n1 * 35; py = 170; }
  else if (nf === 0) { px = 90 + n2 * 35; py = 290; }
  else if (nf <= p1.length) { px = 90 + nf * CW; py = 530; }
  else { px = 90 + a2.length * CW; py = 650; }
  const penOut = pr(t, 112 + full.length * 2 + 4, 112 + full.length * 2 + 24, inout);
  const ul = pr(t, 168, 184);
  const ring = pr(t, 184, 204);
  const lines = [170, 290, 410, 530, 650, 770];
  return <div style={{position: 'absolute', left: 0, top: Y(5, 0), width: 1080, height: 900}}>
    <div style={{position: 'absolute', left: 60, top: 20, width: 960, height: 840, background: A.putih, borderRadius: 24}}>
      {lines.map((y) => <div key={y} style={{position: 'absolute', left: 0, right: 0, top: y, height: 3, background: A.redup}} />)}
      <div style={{position: 'absolute', left: 90, top: 0, width: 4, height: 840, background: A.emas, opacity: 0.8}} />
      {[100, 250, 400, 550, 700].map((y) => <div key={y} style={{position: 'absolute', left: 22, top: y, width: 30, height: 30, borderRadius: 15, background: A.navy}} />)}
      <div style={{position: 'absolute', left: 90, top: 94, fontFamily: K, fontWeight: 700, fontSize: 68, lineHeight: '76px', color: A.navy, whiteSpace: 'nowrap'}}>{l1.slice(0, n1)}</div>
      <div style={{position: 'absolute', left: 90, top: 214, fontFamily: K, fontWeight: 700, fontSize: 68, lineHeight: '76px', color: A.navy, whiteSpace: 'nowrap'}}>{l2.slice(0, n2)}</div>
      <div style={{position: 'absolute', left: 90, top: 454, fontFamily: M, fontWeight: 700, fontSize: 54, lineHeight: '76px', color: A.navy, whiteSpace: 'nowrap'}}>{a1}</div>
      <div style={{position: 'absolute', left: 90, top: 574, fontFamily: M, fontWeight: 700, fontSize: 54, lineHeight: '76px', color: A.navy, whiteSpace: 'nowrap'}}>{a2}</div>
      <div style={{position: 'absolute', left: 90, top: 646, width: 15 * CW * ul, height: 10, background: A.emas, borderRadius: 5}} />
      <svg width={260} height={110} style={{position: 'absolute', left: 90 + 18 * CW - 40, top: 566}}><ellipse cx={130} cy={55} rx={118} ry={42} fill="none" stroke={A.emas} strokeWidth={8} strokeDasharray={800} strokeDashoffset={800 * (1 - ring)} /></svg>
    </div>
    <div style={{position: 'absolute', left: 60 + px - 30 + penOut * 500, top: 20 + py - 26 + penOut * 200, transform: 'rotate(38deg)', transformOrigin: '8px 20px'}}>
      <svg width={40} height={300}><polygon points="8,20 32,20 32,280 20,300 8,280" fill={A.emas} stroke={A.navy} strokeWidth={4} /><polygon points="8,20 32,20 20,0" fill={A.navy} /></svg>
    </div>
  </div>;
};

// ---------- stasiun G: penutup (adegan 8) ----------
const Bintang: React.FC<{x: number; y: number; s: number; t: number; d: number}> = ({x, y, s, t, d}) => {
  const o = 0.5 + 0.5 * Math.sin((t + d) / 6);
  return <svg width={s} height={s} viewBox="0 0 100 100" style={{position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${0.7 + 0.3 * o})`}}><path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill={A.emas} /></svg>;
};
const Penutup: React.FC<{t: number}> = ({t}) => {
  const p = sp(t, 4, 11);
  const bob = Math.sin(t / 8) * 12;
  return <div style={{position: 'absolute', left: 0, top: Y(6, 0), width: 1080, height: 955}}>
    <div style={{position: 'absolute', left: 340, top: 790, width: 400, height: 40, borderRadius: '50%', background: 'rgba(0,0,0,0.25)', transform: `scale(${1 - bob / 120})`}} />
    <img src={maskot} style={{position: 'absolute', left: 180, top: 70 + bob, width: 720, height: 720, transform: `scale(${0.6 + 0.4 * p}) rotate(${(1 - p) * -12}deg)`, opacity: Math.min(1, p * 1.6)}} />
    <Bintang x={140} y={190} s={70} t={t} d={0} />
    <Bintang x={880} y={150} s={90} t={t} d={20} />
    <Bintang x={900} y={520} s={56} t={t} d={40} />
    <Bintang x={120} y={560} s={60} t={t} d={60} />
  </div>;
};

// ---------- judul (teks layar persis) ----------
type Ln = {j: number; size?: number; chip?: boolean; d?: number; k?: string[]; redup?: boolean};
const CFG: Ln[][] = [
  [{j: 0, size: 72, k: ['30%', '23%']}],
  [{j: 0, chip: true}, {j: 1, size: 52, d: 6}, {j: 2, size: 52, d: 44, k: ['Rp130.000']}],
  [{j: 0, chip: true}, {j: 1, size: 56, d: 4, k: ['Rp30.000', '23%']}],
  [{j: 0, size: 56, k: ['÷ modal']}, {j: 1, size: 56, d: 66, k: ['÷ harga jual']}],
  [{j: 0, chip: true}, {j: 1, size: 56, d: 4, k: ['÷ 0,7']}],
  [{j: 0, chip: true}],
  [{j: 0, size: 62, k: ['satu produkmu']}, {j: 1, size: 44, d: 10, redup: true}],
];
const Kunci: React.FC<{text: string; kunci?: string[]}> = ({text, kunci}) => {
  if (!kunci || !kunci.length) return <>{text}</>;
  const re = new RegExp(`(${kunci.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return <>{text.split(re).map((s, i) => (kunci.includes(s) ? <span key={i} style={{color: A.emas}}>{s}</span> : <React.Fragment key={i}>{s}</React.Fragment>))}</>;
};
const Judul: React.FC<{frame: number; i: number; layar: string[][]}> = ({frame, i, layar}) => {
  const t = frame - B[i];
  if (t < -2 || (i < 7 && frame > B[i + 1])) return null;
  const keluar = i < 7 ? pr(frame, B[i + 1] - 7, B[i + 1] - 1, Easing.in(Easing.quad)) : 0;
  if (i === 7) {
    const merek = layar[7][0];
    const ajakan = layar[7][1];
    const kM = merek.indexOf('aja');
    const p1 = pr(t, 0, 10);
    const p2 = pr(t, 8, 20);
    return <>
      <div style={{position: 'absolute', left: 72, width: 868, top: 180, fontFamily: J, fontWeight: 800, fontSize: 64, lineHeight: '72px', color: A.putih, opacity: p1, transform: `translateY(${(1 - p1) * 30}px)`}}>{merek.slice(0, kM)}<span style={{color: A.emas}}>aja</span>{merek.slice(kM + 3)}</div>
      <div style={{position: 'absolute', left: 72, width: 868, top: 272, padding: '24px 32px', boxSizing: 'border-box', background: A.emas, borderRadius: 24, fontFamily: J, fontWeight: 800, fontSize: 56, lineHeight: '66px', color: A.navy, opacity: p2, transform: `translateY(${(1 - p2) * 40}px) scale(${1 + 0.012 * Math.sin(t / 6)})`}}>{ajakan}</div>
    </>;
  }
  return <div style={{position: 'absolute', left: 72, width: 868, top: 180, opacity: 1 - keluar, transform: `translateY(${-keluar * 46}px)`}}>
    {CFG[i].map((ln, n) => {
      const d = ln.d ?? 0;
      const p = i === 0 ? 1 : pr(t, d, d + 9);
      const teks = layar[i][ln.j];
      const st: React.CSSProperties = ln.chip
        ? {fontFamily: M, fontWeight: 700, fontSize: i === 5 ? 38 : 34, lineHeight: i === 5 ? '48px' : '44px', color: A.emas}
        : {fontFamily: J, fontWeight: 800, fontSize: ln.size ?? 56, lineHeight: `${Math.round((ln.size ?? 56) * 1.2)}px`, color: ln.redup ? A.redup : A.putih};
      return <div key={n} style={{...st, opacity: p, transform: `translateY(${(1 - p) * 30}px)`, marginTop: n ? 12 : 0}}><Kunci text={teks} kunci={ln.k} /></div>;
    })}
  </div>;
};

// ---------- komponen utama ----------
const RANGE: [number, number][] = [[0, 333], [295, 484], [446, 735], [697, 1049], [1011, 1394], [1356, 1575], [1537, 99999]];
export const VideoT28: React.FC<Props> = ({vo, voVolume = 1, caption, layar}) => {
  const frame = useCurrentFrame();
  const {durationInFrames: END} = useVideoConfig();
  const cam = kamera(frame, END);
  const cap = Array.isArray(caption) ? caption : [];
  const ada = (i: number) => frame >= RANGE[i][0] && frame < RANGE[i][1];
  const wH = WB - cam.top;
  const msk = `linear-gradient(to bottom, transparent 0px, black 36px, black ${wH - 36}px, transparent ${wH}px)`;
  return <AbsoluteFill style={{background: A.navy, fontFamily: J, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(201,203,239,0.07) 2px, transparent 2px), linear-gradient(90deg, rgba(201,203,239,0.07) 2px, transparent 2px)', backgroundSize: '72px 72px', backgroundPosition: `${-cam.x * 0.5 - frame * 0.4}px ${-cam.y * 0.5 + frame * 0.2}px`}} />
    <div style={{position: 'absolute', left: 0, top: cam.top, width: 1080, height: wH, overflow: 'hidden', WebkitMaskImage: msk, maskImage: msk}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 9000, transformOrigin: '0 0', transform: `translate(540px, ${wH / 2}px) scale(${cam.s}) translate(${-cam.x}px, ${-cam.y}px)`}}>
        {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{position: 'absolute', left: 536, top: Y(i, 1040), width: 8, height: GAP - 1040 + 20, backgroundImage: `repeating-linear-gradient(to bottom, ${A.emas} 0px, ${A.emas} 14px, transparent 14px, transparent 28px)`, backgroundPosition: `0 ${frame * 2}px`, opacity: 0.8}} />)}
        {ada(0) ? <StasiunA t={frame} /> : null}
        {ada(1) ? <StasiunBar t={frame - B[2]} /> : null}
        {ada(2) ? <StasiunPecahan t={frame - B[3]} layar={layar} /> : null}
        {ada(3) ? <StasiunB t={frame - B[4]} layar={layar} /> : null}
        {ada(4) ? <StasiunLajur t={frame - B[5]} layar={layar} /> : null}
        {ada(5) ? <Nota t={frame - B[6]} layar={layar} /> : null}
        {ada(6) ? <Penutup t={frame - B[7]} /> : null}
      </div>
    </div>
    {Array.from({length: 8}).map((_, i) => <Judul key={i} frame={frame} i={i === 1 ? 1 : i} layar={layar} />).filter((_, i) => true)}
    {cap.map((c, i) => {
      const a = Math.floor(c.mulai * 30);
      const z = cap[i + 1] ? Math.floor(cap[i + 1].mulai * 30) : Math.ceil(c.akhir * 30) + 6;
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, z - a)} layout="none"><Cap text={c.kalimat} /></Sequence>;
    })}
    {vo ? <Audio src={staticFile(vo)} volume={voVolume} /> : null}
  </AbsoluteFill>;
};

const Cap: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 72, right: 150, bottom: 215, padding: '12px 22px', background: 'rgba(20,21,94,0.92)', border: `3px solid ${A.navy2}`, borderRadius: 16, color: A.putih, fontFamily: J, fontWeight: 600, fontSize: 34, lineHeight: '44px', opacity: pr(f, 0, 4)}}>{text}</div>;
};
