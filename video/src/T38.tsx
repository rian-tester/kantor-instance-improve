import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/fonts';
// @ts-ignore: maskot diimpor langsung dari masuk/autoaja-aset (sama seperti T28/T34), dibundel oleh Remotion
import maskot from '../../masuk/autoaja-aset/mascot_original_V2-removebg-preview.png';

/*
 * T-38 REELS autoaja.agency: Warren Buffett, lingkaran gak harus besar, yang penting kenal batasnya (9:16, 1080x1920, 30 fps, tayang 2/12/2026).
 * KONSEP: satu dunia "meja kerja" navy (sama dengan T34). Tujuh stasiun tersusun vertikal, disambung kabel emas putus-putus,
 * kamera pan antar stasiun tanpa fade. Metafora tunggal: LINGKARAN dengan GARIS BATAS yang bisa bergeser lewat uji kecil.
 *   S1 potret Buffett duotone/halftone di bingkai kertas (HANYA di sini) + lingkaran digambar di wajah, garis menebal di kata "batasnya"
 *   S2 kartu kutipan surat 1996, dua potongan (titik koma) diketik per kata, "boundaries" disorot, terjemahan muncul
 *   S3 dua lingkaran (besar/kecil) sama-sama punya garis batas, tiga label masuk, kartu tren berhenti di garis batas
 *   S4 checklist PAHAM (tercentang satu per satu) dan BELUM (slot kosong, kartu tren ditarik ke sana)
 *   S5 SIMULASI warung: bar laba Rp3 juta, bar taruhan Rp5 juta, potongan rugi 60% meluncur menutup bar laba, lalu bar uji kecil Rp500 ribu
 *   S6 garis batas lingkaran bergeser keluar, kartu tren lulus uji pindah masuk ke PAHAM, catatan hasil uji diketik
 *   S7 kamera mundur, maskot + wordmark + ajakan. Tanpa foto Buffett.
 * WARNA: navy #14155E, emas #E8A33D (aksen), navy2, putih, redup. Kertas krem untuk bingkai/kartu. Koral #FF7A66 HANYA untuk bagian rugi di S5.
 * HURUF: Jakarta (judul/isi), JetBrains Mono (angka/chip), Kalam (tulisan tangan). Semua lokal OFL.
 * FOTO: video/public/t38/buffett.jpg, 818x1090 potret, domain publik (U.S. ITA, Wikimedia Commons). Ditampilkan 520x693 (turun skala, tanpa miring/distorsi).
 * HOOK (f0): kalimat hook penuh + potret + label "Tafsiran untuk UMKM, surat ini tentang saham", tanpa logo.
 * FRAME HERO: ~75 (hook + lingkaran di wajah), ~310 (kutipan lengkap + boundaries), ~1290 (semua hasil simulasi), ~1360 (garis batas bergeser + catatan). Opsi ~640 (checklist).
 * Awal adegan (V) = mulai kalimat VO * 30 - 6 (S1 dari 0). Pan kamera (P) sedikit di luar V supaya hasil simulasi tertahan >=3 dtk.
 * Hanya useCurrentFrame/interpolate/spring, tanpa CSS animation, tanpa fal video.
 * Teks naskah beku: semua kalimat tampil diambil dari props `layar` dan `caption`, tidak ditulis ulang di sini. Yang tidak dari naskah:
 * ikon/gambar tanpa kata (kartu tren = panah naik, slot BELUM kosong dengan coretan), angka bar (skala), dan potongan kata kutipan S2 (dipecah dari layar).
 */
loadFont({family: 'JBMono38', url: staticFile('font/jetbrains-mono-700-latin.woff2'), weight: '700'});
loadFont({family: 'Kalam38', url: staticFile('font/kalam-700-latin.woff2'), weight: '700'});

const A = {navy: '#14155E', emas: '#E8A33D', navy2: '#2B2C8C', putih: '#FFFFFF', redup: '#C9CBEF', kartu: '#1B1C74', kertas: '#F4EBD9', koral: '#FF7A66'};
const J = 'Jakarta, sans-serif';
const M = 'JBMono38, "DejaVu Sans Mono", monospace';
const K = 'Kalam38, cursive';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const inout = Easing.bezier(0.7, 0, 0.2, 1);
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const lin = (n: number) => n;
const pr = (t: number, a: number, b: number, e: (n: number) => number = ease) => interpolate(t, [a, b], [0, 1], {...clamp, easing: e});
const sp = (t: number, d = 0, damping = 14) => spring({frame: Math.max(0, t - d), fps: 30, config: {damping, stiffness: 140, mass: 0.8}});
const lerp = (a: number, b: number, p: number) => (a === b ? a : a + (b - a) * p);
const pecah = (s: string, sep: string): [string, string] => {
  const i = s.lastIndexOf(sep);
  return i < 0 ? [s, ''] : [s.slice(0, i), s.slice(i + sep.length)];
};

// ---------- waktu (frame) ----------
// V = awal judul/adegan (mulai kalimat VO * 30 - 6). P = kamera mulai pan keluar dari stasiun sebelumnya. AR = kamera tiba.
const V = [0, 197, 346, 489, 693, 1316, 1394];
const P = [0, 185, 334, 490, 681, 1300, 1392];
const AR = P.map((p, i) => (i === 0 ? 0 : p + 20));
const GAP = 1500;
const ANCHOR = 960;
const NS = 7;

type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[]; layar: string[][]};

// ---------- kamera ----------
type KF = [number, number, number, number];
const ZOOM: [number, number][] = [[1.0, 1.05], [1.0, 1.04], [1.0, 1.03], [1.0, 1.04], [1.0, 1.04], [1.0, 1.05], [1.12, 0.9]];
const buatKs = (END: number): KF[] => {
  const ks: KF[] = [];
  for (let i = 0; i < NS; i++) {
    const s0 = AR[i];
    const e = i === NS - 1 ? END : P[i + 1];
    ks.push([s0, i * GAP + 400, ZOOM[i][0], i === 0 ? 0 : 1]);
    ks.push([e, i * GAP + 400, ZOOM[i][1], 0]);
  }
  return ks;
};
const kamera = (frame: number, END: number) => {
  const ks = buatKs(END);
  let i = 0;
  while (i < ks.length - 2 && frame >= ks[i + 1][0]) i++;
  const a = ks[i];
  const b = ks[i + 1];
  const p0 = Math.min(1, Math.max(0, (frame - a[0]) / (b[0] - a[0])));
  const p = b[3] ? inout(p0) : p0;
  return {y: lerp(a[1], b[1], p), s: lerp(a[2], b[2], p)};
};

// ---------- komponen kecil ----------
const Tafsir: React.FC<{text: string; top: number; o?: number}> = ({text, top, o = 1}) => (
  <div style={{position: 'absolute', left: 100, top, height: 52, padding: '0 22px', boxSizing: 'border-box', border: `3px solid ${A.redup}`, borderRadius: 14, background: 'rgba(20,21,94,0.85)', fontFamily: J, fontWeight: 700, fontSize: 28, lineHeight: '46px', color: A.redup, whiteSpace: 'nowrap', opacity: o}}>{text}</div>
);
const Tren: React.FC<{w: number; h: number; warna?: string}> = ({w, h, warna = A.emas}) => (
  <svg width={w} height={h} viewBox="0 0 100 60"><polyline points="6,50 32,30 50,42 88,12" fill="none" stroke={warna} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /><polygon points="96,4 70,10 90,32" fill={warna} /></svg>
);
const Cek: React.FC<{p: number; size?: number; warna?: string}> = ({p, size = 90, warna = A.emas}) => (
  <svg width={size} height={size} viewBox="0 0 90 90"><path d="M22 48 L38 64 L72 22" fill="none" stroke={warna} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={90} strokeDashoffset={90 * (1 - p)} /></svg>
);

// ---------- S1: potret Buffett (duotone + halftone, tanpa distorsi) + lingkaran di wajah ----------
const Foto: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const L = layar[0];
  const z = 1 + 0.06 * pr(t, 0, 200, lin);
  const bob = Math.sin(t / 14) * 5;
  const draw = pr(t, 40, 80, inout);
  const r = interpolate(t, [0, 92, 112, 118, 142, 150, 176], [150, 150, 205, 205, 130, 130, 155], {...clamp, easing: inout});
  const sw = interpolate(t, [0, 150, 176], [8, 8, 24], clamp);
  const th = pr(t, 150, 170);
  const nama = pr(t, 16, 30);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <div style={{position: 'absolute', left: 100, top: bob, width: 568, height: 741, background: A.kertas, padding: 24, boxSizing: 'border-box', boxShadow: '0 22px 0 rgba(0,0,0,0.28)'}}>
      <div style={{position: 'relative', width: 520, height: 693, overflow: 'hidden', isolation: 'isolate', background: A.navy}}>
        <Img src={staticFile('t38/buffett.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 520, height: 693, objectFit: 'cover', filter: 'grayscale(1) contrast(1.12)', transform: `scale(${z})`, transformOrigin: '50% 38%'}} />
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, background: A.emas, mixBlendMode: 'multiply'}} />
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, background: A.navy, mixBlendMode: 'lighten'}} />
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, backgroundImage: 'radial-gradient(rgba(20,21,94,0.6) 2.2px, transparent 2.7px)', backgroundSize: '9px 9px', backgroundPosition: `${t * 0.3}px 0px`, mixBlendMode: 'multiply', opacity: 0.45}} />
      </div>
      <svg width={520} height={693} style={{position: 'absolute', left: 24, top: 24}}>
        <circle cx={268} cy={285} r={r} fill="none" stroke={A.navy} strokeOpacity={0.6} strokeWidth={sw + 10} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} transform="rotate(-90 268 285)" />
        <circle cx={268} cy={285} r={r} fill="none" stroke={A.putih} strokeOpacity={1 - th} strokeWidth={sw} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} transform="rotate(-90 268 285)" />
        <circle cx={268} cy={285} r={r} fill="none" stroke={A.emas} strokeOpacity={th} strokeWidth={sw} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} transform="rotate(-90 268 285)" />
      </svg>
    </div>
    <div style={{position: 'absolute', left: 100, top: 690 + bob, width: 620, height: 72, boxSizing: 'border-box', background: A.navy, border: `4px solid ${A.emas}`, borderRadius: 18, padding: '0 22px', fontFamily: J, fontWeight: 800, fontSize: 28, lineHeight: '64px', color: A.putih, whiteSpace: 'nowrap', opacity: nama, transform: `translateY(${(1 - nama) * 20}px)`}}>{L[1]}</div>
    <div style={{position: 'absolute', left: 100, top: 802, height: 56, padding: '0 22px', boxSizing: 'border-box', background: A.kartu, border: `3px solid ${A.emas}`, borderRadius: 14, fontFamily: J, fontWeight: 700, fontSize: 28, lineHeight: '50px', color: A.emas, whiteSpace: 'nowrap'}}>{L[2]}</div>
    <div style={{position: 'absolute', left: 100, top: 870, width: 620, fontFamily: J, fontWeight: 600, fontSize: 28, lineHeight: '34px', color: A.putih}}>{L[3]}</div>
  </div>;
};

// ---------- S2: kartu kutipan surat 1996, diketik per kata ----------
const Kutipan: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const L = layar[1];
  const w1 = L[1].split(' ').filter(Boolean);
  const w2 = L[2].split(' ').filter(Boolean);
  const all = [...w1.map((w) => ({w, b: 0})), ...w2.map((w) => ({w, b: 1}))];
  const masuk = pr(t, 0, 14);
  const mulaiKata = (k: number) => 10 + k * 6;
  const terakhir = all.reduce((acc, _, k) => (t >= mulaiKata(k) ? k : acc), -1);
  const mengetik = t < mulaiKata(all.length - 1) + 12;
  const sorot = pr(t, 98, 114);
  const iT = L[3].indexOf(': ');
  const lblT = iT > 0 ? L[3].slice(0, iT + 1) : '';
  const isiT = iT > 0 ? L[3].slice(iT + 2) : L[3];
  return <div style={{position: 'absolute', left: 100, top: 20, width: 800}}>
    <div style={{boxSizing: 'border-box', padding: '34px 44px 26px 44px', background: A.kertas, borderRadius: 28, boxShadow: '0 20px 0 rgba(0,0,0,0.28)', opacity: masuk, transform: `translateY(${(1 - masuk) * 50}px)`}}>
      <div style={{fontFamily: J, fontWeight: 800, fontSize: 130, lineHeight: '100px', height: 56, color: A.emas}}>“</div>
      {[0, 1].map((b) => <div key={b} style={{fontFamily: J, fontWeight: 800, fontSize: 52, lineHeight: '68px', color: A.navy, marginTop: b ? 14 : 0}}>
        {all.map((o, k) => {
          if (o.b !== b) return null;
          const a = mulaiKata(k);
          const op = pr(t, a, a + 4);
          const adaKursor = mengetik && k === terakhir && Math.floor(t / 5) % 2 === 0;
          const hi = o.w.includes('boundaries');
          return <span key={k} style={{position: 'relative', display: 'inline-block', marginRight: 14, opacity: op, transform: `translateY(${(1 - op) * 14}px)`}}>
            {hi ? <span style={{position: 'absolute', left: -8, right: -8, top: 12, bottom: 6, background: A.emas, borderRadius: 10, transformOrigin: '0 50%', transform: `scaleX(${sorot})`}} /> : null}
            <span style={{position: 'relative'}}>{o.w}</span>
            <span style={{position: 'absolute', right: -10, top: 10, width: 6, height: 54, background: A.emas, opacity: adaKursor ? 1 : 0}} />
          </span>;
        })}
      </div>)}
      <div style={{marginTop: 20, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '42px', color: A.navy2, opacity: pr(t, 106, 120)}}>
        {lblT ? <span style={{color: '#6A6BB5'}}>{lblT} </span> : null}{isiT}
      </div>
      <div style={{marginTop: 14, fontFamily: J, fontWeight: 600, fontSize: 28, lineHeight: '36px', color: '#6A6BB5', opacity: pr(t, 14, 26)}}>{L[5]}</div>
    </div>
    <div style={{marginTop: 34, padding: '14px 26px', boxSizing: 'border-box', border: `3px solid ${A.emas}`, borderRadius: 16, background: A.kartu, fontFamily: J, fontWeight: 700, fontSize: 30, lineHeight: '38px', color: A.emas, opacity: pr(t, 116, 130), transform: `translateY(${(1 - pr(t, 116, 130)) * 24}px)`}}>{L[4]}</div>
  </div>;
};

// ---------- S3: dua lingkaran, label masuk, kartu tren berhenti di garis batas ----------
const Lingkaran: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const L = layar[2];
  const dBig = pr(t, 0, 26, inout);
  const dSmall = pr(t, 8, 34, inout);
  const slide = pr(t, 108, 134, inout);
  const tb = t - 134;
  const bump = t > 134 ? 14 * Math.exp(-tb / 6) * Math.sin(tb * 1.2) : 0;
  const flash = t >= 134 ? Math.max(0, 1 - tb / 20) : 0;
  const ang = ((t - 26) * 4 * Math.PI) / 180;
  const chips = [{tx: L[1], d: 62, y: 175}, {tx: L[2], d: 80, y: 255}, {tx: L[3], d: 98, y: 335}];
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <svg width={500} height={500} style={{position: 'absolute', left: 100, top: 30}}>
      <circle cx={250} cy={250} r={244} fill={A.navy2} fillOpacity={0.28 * dBig} />
      <circle cx={250} cy={250} r={244} fill="none" stroke={A.emas} strokeWidth={10 + 8 * flash} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - dBig} transform="rotate(-90 250 250)" />
    </svg>
    <svg width={220} height={220} style={{position: 'absolute', left: 640, top: 60}}>
      <circle cx={110} cy={110} r={104} fill={A.navy2} fillOpacity={0.28 * dSmall} />
      <circle cx={110} cy={110} r={104} fill="none" stroke={A.redup} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - dSmall} transform="rotate(-90 110 110)" />
    </svg>
    {t >= 26 ? <div style={{position: 'absolute', left: 350 + 244 * Math.cos(ang) - 11, top: 280 + 244 * Math.sin(ang) - 11, width: 22, height: 22, borderRadius: 11, background: A.putih, border: `4px solid ${A.emas}`, boxSizing: 'border-box', opacity: pr(t, 26, 36)}} /> : null}
    {chips.map((c, k) => {
      const p = sp(t, c.d, 12);
      return <div key={k} style={{position: 'absolute', left: 190, top: c.y, width: 320, minHeight: 60, boxSizing: 'border-box', padding: '10px 14px', background: A.kertas, borderRadius: 16, fontFamily: J, fontWeight: 800, fontSize: 30, lineHeight: '36px', color: A.navy, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, p * 1.5), transform: `scale(${0.7 + 0.3 * p})`}}>{c.tx}</div>;
    })}
    <div style={{position: 'absolute', left: lerp(790, 575, slide) + bump, top: 340, width: 170, height: 120, boxSizing: 'border-box', borderRadius: 20, border: `4px dashed ${A.emas}`, background: A.kartu, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: pr(t, 100, 112)}}><Tren w={110} h={66} /></div>
    <Tafsir text={L[4]} top={780} o={pr(t, 20, 34)} />
  </div>;
};

// ---------- S4: checklist PAHAM / BELUM ----------
const Squiggle: React.FC<{p: number; x: number; y: number}> = ({p, x, y}) => (
  <svg width={300} height={50} viewBox="0 0 300 50" style={{position: 'absolute', left: x, top: y}}><path d="M10 28 C 40 4, 60 50, 90 26 S 140 8, 170 28 S 230 46, 290 20" fill="none" stroke={A.redup} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} /></svg>
);
const Daftar: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const paham = [layar[2][1], layar[2][2], layar[2][3]];
  const H = layar[3];
  const rowY = (k: number) => 100 + k * 124;
  const glow = pr(t, 113, 125);
  const pull = pr(t, 128, 158, inout);
  const cx = 625;
  const cy = lerp(480, 100, pull);
  const kartuOp = pr(t, 100, 112);
  const kur = t >= 122 && t < 168 ? 1 : 0;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <div style={{position: 'absolute', left: 100, top: 0, width: 380, height: 64, boxSizing: 'border-box', borderRadius: 16, background: A.emas, fontFamily: M, fontWeight: 700, fontSize: 38, lineHeight: '64px', textAlign: 'center', color: A.navy, opacity: pr(t, 6, 20), transform: `translateY(${(1 - pr(t, 6, 20)) * 24}px)`}}>{H[1]}</div>
    <div style={{position: 'absolute', left: 520, top: 0, width: 380, height: 64, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${A.redup}`, fontFamily: M, fontWeight: 700, fontSize: 38, lineHeight: '58px', textAlign: 'center', color: A.redup, opacity: pr(t, 60, 72), transform: `translateY(${(1 - pr(t, 60, 72)) * 24}px)`}}>{H[2]}</div>
    {paham.map((tx, k) => {
      const o = pr(t, 32 + k * 18, 46 + k * 18);
      const c = pr(t, 46 + k * 18, 58 + k * 18);
      return <div key={k} style={{position: 'absolute', left: 100, top: rowY(k), width: 380, height: 104, boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${glow > 0.5 ? A.emas : A.redup}`, background: glow > 0.5 ? 'rgba(232,163,61,0.18)' : A.kartu, opacity: o, transform: `translateX(${(1 - o) * -50}px)`}}>
        <div style={{position: 'absolute', left: 16, top: 0, width: 250, height: 104, display: 'flex', alignItems: 'center', fontFamily: J, fontWeight: 800, fontSize: 30, lineHeight: '34px', color: A.putih}}>{tx}</div>
        <div style={{position: 'absolute', right: 10, top: 6}}><Cek p={c} size={80} /></div>
      </div>;
    })}
    {[0, 1, 2].map((k) => <div key={k} style={{position: 'absolute', left: 520, top: rowY(k), width: 380, height: 104, boxSizing: 'border-box', borderRadius: 18, border: `3px dashed ${A.redup}`, background: 'rgba(27,28,116,0.5)', opacity: pr(t, 70 + k * 12, 84 + k * 12)}} />)}
    <Squiggle p={pr(t, 160, 178, lin)} x={560} y={rowY(1) + 27} />
    <Squiggle p={pr(t, 178, 196, lin)} x={560} y={rowY(2) + 27} />
    <div style={{position: 'absolute', left: cx, top: cy, width: 170, height: 104, boxSizing: 'border-box', borderRadius: 18, border: `4px dashed ${A.emas}`, background: A.kartu, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: kartuOp, transform: `scale(${1 + 0.06 * Math.sin(pull * Math.PI)})`}}><Tren w={100} h={60} /></div>
    <div style={{position: 'absolute', left: cx + 85 - 34, top: cy + 52 - 34, width: 68, height: 68, borderRadius: 34, border: `6px solid ${A.emas}`, boxSizing: 'border-box', background: 'rgba(232,163,61,0.25)', opacity: kur}} />
    <div style={{position: 'absolute', left: 100, top: 610, padding: '12px 30px', boxSizing: 'border-box', background: A.emas, borderRadius: 18, fontFamily: J, fontWeight: 800, fontSize: 34, lineHeight: '44px', color: A.navy, whiteSpace: 'nowrap', opacity: pr(t, 113, 127), transform: `translateY(${(1 - pr(t, 113, 127)) * 24}px)`}}>{H[3]}</div>
    <Tafsir text={H[4]} top={712} o={pr(t, 20, 34)} />
  </div>;
};

// ---------- S5: SIMULASI warung, bar naik dan potongan rugi menutup bar laba ----------
const Hasil: React.FC<{text: string; size: number; o: number; top: number}> = ({text, size, o, top}) => {
  const m = text.match(/^(.*?)(Rp\d+ (?:juta|ribu))$/);
  const dr = 1 - o;
  return <div style={{position: 'absolute', left: 100, top, width: 800, fontFamily: J, fontWeight: 800, fontSize: size, lineHeight: `${Math.round(size * 1.3)}px`, color: A.putih, whiteSpace: 'nowrap', opacity: o, transform: `translateX(${dr * -40}px)`}}>
    {m ? <>{m[1]}<span style={{color: A.koral}}>{m[2]}</span></> : text}
  </div>;
};
const Sim: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const L = layar[4];
  const [l1, v1] = pecah(L[1], ': ');
  const [l4, v4] = pecah(L[4], ': ');
  const [l6, v6] = pecah(L[6], ' = ');
  const chip = L[0].split(' ')[0];
  const WB = 420;
  const W5 = 700;
  const WU = 70;
  const ent = pr(t, 0, 14);
  const gLaba = pr(t, 68, 150, inout);
  const g5 = pr(t, 190, 228, inout);
  const total5 = W5 * g5;
  const wKiri = Math.min(280, total5);
  const wKanan = Math.max(0, total5 - 280);
  const seg = pr(t, 250, 268);
  const move = pr(t, 288, 314, inout);
  const gU = pr(t, 396, 430, inout);
  const lossU = pr(t, 487, 505);
  const lossU2 = pr(t, 540, 556);
  const pulse = 0.5 + 0.5 * Math.sin(t / 5);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <div style={{position: 'absolute', left: 84, top: 28, width: 832, height: 700, boxSizing: 'border-box', border: `4px dashed ${A.emas}`, borderRadius: 28, opacity: ent}} />
    <div style={{position: 'absolute', left: 110, top: 0, height: 56, padding: '0 22px', boxSizing: 'border-box', background: A.emas, borderRadius: 14, fontFamily: M, fontWeight: 700, fontSize: 34, lineHeight: '56px', color: A.navy, opacity: ent}}>{chip}</div>
    <svg width={110} height={80} viewBox="0 0 110 80" style={{position: 'absolute', left: 750, top: -8, opacity: pr(t, 8, 30)}}>
      <polygon points="6,34 104,34 92,6 18,6" fill={A.emas} stroke={A.putih} strokeWidth={3} />
      <line x1={40} y1={6} x2={36} y2={34} stroke={A.navy} strokeWidth={4} /><line x1={70} y1={6} x2={74} y2={34} stroke={A.navy} strokeWidth={4} />
      <rect x={16} y={38} width={78} height={34} rx={4} fill={A.kertas} /><rect x={46} y={48} width={18} height={24} fill={A.navy2} />
    </svg>

    <div style={{position: 'absolute', left: 100, top: 82, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '40px', color: A.redup, whiteSpace: 'nowrap', opacity: pr(t, 60, 72)}}>{l1}</div>
    <div style={{position: 'absolute', left: 100, top: 128, width: WB * gLaba, height: 44, borderRadius: 10, background: A.emas}} />
    <div style={{position: 'absolute', left: 100 + WB + 18, top: 128, fontFamily: J, fontWeight: 800, fontSize: 32, lineHeight: '44px', color: A.putih, whiteSpace: 'nowrap', opacity: pr(t, 130, 142), transform: `translateX(${(1 - pr(t, 130, 142)) * -20}px)`}}>{v1}</div>

    <div style={{position: 'absolute', left: 100, top: 192, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '40px', color: A.redup, whiteSpace: 'nowrap', opacity: pr(t, 183, 195)}}>{L[2]}</div>
    <div style={{position: 'absolute', left: 100, top: 238, width: wKiri, height: 44, borderRadius: '10px 0 0 10px', background: A.redup}} />
    {wKanan > 0 ? <div style={{position: 'absolute', left: 380, top: 238, width: wKanan, height: 44, transform: `translate(${-280 * move}px, ${-110 * move}px)`, zIndex: 2}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', borderRadius: '0 10px 10px 0', background: A.redup}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', borderRadius: '0 10px 10px 0', background: A.koral, opacity: seg, boxShadow: `0 0 ${Math.round(10 + 12 * pulse * seg)}px ${A.koral}`}} />
    </div> : null}
    <Hasil text={L[3]} size={38} o={pr(t, 304, 316)} top={306} />

    <div style={{position: 'absolute', left: 100, top: 382, width: 800 * pr(t, 322, 350, lin), height: 4, background: A.redup, opacity: 0.5, borderRadius: 2}} />

    <div style={{position: 'absolute', left: 100, top: 400, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '40px', color: A.redup, whiteSpace: 'nowrap', opacity: pr(t, 358, 370)}}>{l4}</div>
    <div style={{position: 'absolute', left: 100, top: 446, width: WB, height: 44, boxSizing: 'border-box', border: `3px dashed ${A.redup}`, borderRadius: 10, opacity: 0.6 * pr(t, 362, 378)}} />
    <div style={{position: 'absolute', left: 100, top: 446, width: WU * gU, height: 44, borderRadius: 10, background: A.emas}} />
    <div style={{position: 'absolute', left: 100 + WU * 0.4, top: 446, width: WU * 0.6 * gU, height: 44, borderRadius: '0 10px 10px 0', background: A.koral, opacity: lossU}} />
    <div style={{position: 'absolute', left: 100 + WB + 18, top: 446, fontFamily: J, fontWeight: 800, fontSize: 32, lineHeight: '44px', color: A.putih, whiteSpace: 'nowrap', opacity: pr(t, 440, 452), transform: `translateX(${(1 - pr(t, 440, 452)) * -20}px)`}}>{v4}</div>

    <Hasil text={L[5]} size={38} o={pr(t, 522, 534)} top={514} />

    <div style={{position: 'absolute', left: 100, top: 584, width: 800, height: 124, boxSizing: 'border-box', border: `4px solid ${A.koral}`, borderRadius: 18, background: 'rgba(255,122,102,0.12)', opacity: pr(t, 534, 546), transform: `translateY(${(1 - pr(t, 534, 546)) * 24}px)`}}>
      <div style={{position: 'absolute', left: 22, top: 10, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '40px', color: A.putih, whiteSpace: 'nowrap'}}>{l6}</div>
      <div style={{position: 'absolute', left: 22, top: 60, width: WU, height: 36, borderRadius: 8, background: A.emas}} />
      <div style={{position: 'absolute', left: 22, top: 60, width: WU * lossU2, height: 36, borderRadius: 8, background: A.koral}} />
      <div style={{position: 'absolute', left: 22 + WU + 20, top: 48, fontFamily: M, fontWeight: 700, fontSize: 52, lineHeight: '60px', color: A.koral, whiteSpace: 'nowrap'}}>{'= ' + v6}</div>
    </div>
  </div>;
};

// ---------- S6: garis batas bergeser lewat uji kecil ----------
const Geser: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const L = layar[5];
  const items = [layar[2][1], layar[2][2], layar[2][3]];
  const chip = layar[4][0].split(' ')[0];
  const cek = pr(t, 30, 46);
  const shift = pr(t, 42, 76, inout);
  const mv = pr(t, 56, 84, inout);
  const cx = lerp(330, 370, shift);
  const cy = lerp(320, 330, shift);
  const rr = lerp(200, 270, shift);
  const note = L[1];
  const n = Math.min(note.length, Math.floor(pr(t, 58, 102, lin) * note.length));
  const ent = pr(t, 0, 14);
  const kartuX = lerp(610, 400, mv);
  const kartuY = lerp(270, 425, mv);
  const glow = 10 + 10 * (0.5 + 0.5 * Math.sin(t / 5)) * shift;
  const ys = [205, 262, 319];
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <div style={{position: 'absolute', left: 100, top: 0, height: 50, padding: '0 20px', boxSizing: 'border-box', background: A.emas, borderRadius: 12, fontFamily: M, fontWeight: 700, fontSize: 30, lineHeight: '50px', color: A.navy, opacity: ent}}>{chip}</div>
    <svg width={700} height={700} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: ent}}>
      <circle cx={cx} cy={cy} r={rr} fill={A.navy2} fillOpacity={0.28} stroke={A.emas} strokeWidth={10} style={{filter: `drop-shadow(0 0 ${Math.round(glow)}px ${A.emas})`}} />
    </svg>
    {items.map((tx, k) => <div key={k} style={{position: 'absolute', left: 200, top: ys[k], width: 260, minHeight: 52, boxSizing: 'border-box', padding: '8px 12px', background: A.kertas, borderRadius: 14, fontFamily: J, fontWeight: 800, fontSize: 26, lineHeight: '30px', color: A.navy, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ent}}>{tx}</div>)}
    <div style={{position: 'absolute', left: kartuX, top: kartuY, width: 130, height: 96, boxSizing: 'border-box', borderRadius: 18, border: `4px ${cek > 0.5 ? 'solid' : 'dashed'} ${A.emas}`, background: A.kartu, opacity: ent}}>
      <div style={{position: 'absolute', left: 0, top: 6, width: 130, display: 'flex', justifyContent: 'center'}}><Tren w={74} h={44} /></div>
      <div style={{position: 'absolute', left: 30, top: 66, width: 70 * cek, height: 12, borderRadius: 6, background: A.emas}} />
      <div style={{position: 'absolute', right: -22, top: -26, opacity: cek, transform: `scale(${0.6 + 0.4 * cek})`}}><svg width={56} height={56} viewBox="0 0 90 90"><circle cx={45} cy={45} r={42} fill={A.navy} stroke={A.emas} strokeWidth={6} /><path d="M22 48 L38 64 L70 24" fill="none" stroke={A.emas} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></svg></div>
    </div>
    <div style={{position: 'absolute', left: 100, top: 650, width: 760, minHeight: 130, boxSizing: 'border-box', padding: '18px 30px', background: A.kertas, borderRadius: 22, boxShadow: '0 16px 0 rgba(0,0,0,0.28)', opacity: pr(t, 50, 62), transform: `translateY(${(1 - pr(t, 50, 62)) * 30}px)`}}>
      <div style={{fontFamily: K, fontWeight: 700, fontSize: 38, lineHeight: '52px', color: A.navy}}>{note.slice(0, n)}<span style={{opacity: 0}}>{note.slice(n)}</span></div>
    </div>
    <Tafsir text={L[2]} top={846} o={pr(t, 14, 28)} />
  </div>;
};

// ---------- S7: penutup ----------
const Bintang: React.FC<{x: number; y: number; s: number; t: number; d: number}> = ({x, y, s, t, d}) => {
  const o = 0.5 + 0.5 * Math.sin((t + d) / 6);
  return <svg width={s} height={s} viewBox="0 0 100 100" style={{position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${0.7 + 0.3 * o})`}}><path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill={A.emas} /></svg>;
};
const Meja: React.FC<{x: number; y: number; t: number; d: number; children: React.ReactNode}> = ({x, y, t, d, children}) => {
  const o = pr(t, d, d + 14) * 0.7;
  return <div style={{position: 'absolute', left: x, top: y, width: 130, height: 110, borderRadius: 20, border: `3px solid ${A.redup}`, background: A.kartu, opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>;
};
const Penutup: React.FC<{t: number}> = ({t}) => {
  const p = sp(t, 4, 11);
  const bob = Math.sin(t / 8) * 12;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <Meja x={110} y={20} t={t} d={0}><svg width={80} height={80}><circle cx={40} cy={40} r={32} fill="none" stroke={A.emas} strokeWidth={7} /></svg></Meja>
    <Meja x={760} y={20} t={t} d={6}><svg width={80} height={80}><circle cx={40} cy={40} r={14} fill="none" stroke={A.redup} strokeWidth={6} /></svg></Meja>
    <Meja x={110} y={640} t={t} d={12}><Tren w={80} h={48} /></Meja>
    <Meja x={760} y={640} t={t} d={18}><Cek p={1} size={80} /></Meja>
    <div style={{position: 'absolute', left: 340, top: 700, width: 400, height: 40, borderRadius: '50%', background: 'rgba(0,0,0,0.25)', transform: `scale(${1 - bob / 120})`}} />
    <Img src={maskot} style={{position: 'absolute', left: 210, top: 40 + bob, width: 660, height: 660, transform: `scale(${0.6 + 0.4 * p}) rotate(${(1 - p) * -12}deg)`, opacity: Math.min(1, p * 1.6)}} />
    <Bintang x={150} y={200} s={70} t={t} d={0} />
    <Bintang x={820} y={180} s={80} t={t} d={20} />
    <Bintang x={840} y={500} s={56} t={t} d={40} />
    <Bintang x={140} y={520} s={60} t={t} d={60} />
  </div>;
};

// ---------- judul overlay (teks layar dari props) ----------
type Ln = {j: number; size: number; d?: number; redup?: boolean; kunci?: string[]};
const CFG: Ln[][] = [
  [{j: 0, size: 68, kunci: ['batasnya']}],
  [{j: 0, size: 56, kunci: ['1996']}],
  [{j: 0, size: 56, kunci: ['benar-benar kamu paham']}],
  [{j: 0, size: 56, kunci: ['paham', 'belum']}],
  [{j: 0, size: 60, kunci: ['SIMULASI']}, {j: 7, size: 32, d: 8, redup: true}],
  [{j: 0, size: 64, kunci: ['geser']}],
];
const Kunci: React.FC<{text: string; kunci?: string[]}> = ({text, kunci}) => {
  if (!kunci || !kunci.length) return <>{text}</>;
  const re = new RegExp(`(${kunci.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return <>{text.split(re).map((s, i) => (kunci.includes(s) ? <span key={i} style={{color: A.emas}}>{s}</span> : <React.Fragment key={i}>{s}</React.Fragment>))}</>;
};
const Judul: React.FC<{frame: number; i: number; layar: string[][]}> = ({frame, i, layar}) => {
  const t = frame - V[i];
  const end = i < NS - 1 ? Math.min(V[i + 1], P[i + 1]) : 99999;
  if (frame < V[i] - 2 || frame >= end) return null;
  const keluar = i < NS - 1 ? pr(frame, end - 7, end - 1, Easing.in(Easing.quad)) : 0;
  if (i === NS - 1) {
    const merek = layar[6][0];
    const ajakan = layar[6][1];
    const kM = merek.indexOf('aja');
    const p1 = pr(t, 0, 10);
    const p2 = pr(t, 8, 20);
    return <>
      <div style={{position: 'absolute', left: 72, width: 868, top: 165, fontFamily: J, fontWeight: 800, fontSize: 64, lineHeight: '72px', color: A.putih, opacity: p1, transform: `translateY(${(1 - p1) * 30}px)`}}>{merek.slice(0, kM)}<span style={{color: A.emas}}>aja</span>{merek.slice(kM + 3)}</div>
      <div style={{position: 'absolute', left: 72, width: 868, top: 260, padding: '24px 32px', boxSizing: 'border-box', background: A.emas, borderRadius: 24, fontFamily: J, fontWeight: 800, fontSize: 56, lineHeight: '66px', color: A.navy, opacity: p2, transform: `translateY(${(1 - p2) * 40}px) scale(${1 + 0.012 * Math.sin(t / 6)})`}}>{ajakan}</div>
    </>;
  }
  return <div style={{position: 'absolute', left: 72, width: 868, top: 165, opacity: 1 - keluar, transform: `translateY(${-keluar * 46}px)`}}>
    {CFG[i].map((ln, n) => {
      const d = ln.d ?? 0;
      const p = i === 0 && n === 0 ? 1 : pr(t, d, d + 9);
      const teks = layar[i][ln.j];
      const st: React.CSSProperties = {fontFamily: J, fontWeight: 800, fontSize: ln.size, lineHeight: `${Math.round(ln.size * 1.2)}px`, color: ln.redup ? A.redup : A.putih};
      return <div key={n} style={{marginTop: n ? 12 : 0, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}><div style={st}><Kunci text={teks} kunci={ln.kunci} /></div></div>;
    })}
  </div>;
};

const Cap: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 72, right: 150, bottom: 215, padding: '12px 22px', background: 'rgba(20,21,94,0.92)', border: `3px solid ${A.navy2}`, borderRadius: 16, color: A.putih, fontFamily: J, fontWeight: 600, fontSize: 34, lineHeight: '44px', opacity: pr(f, 0, 4)}}>{text}</div>;
};

// ---------- komponen utama ----------
export const VideoT38: React.FC<Props> = ({vo, voVolume = 1, caption, layar}) => {
  const frame = useCurrentFrame();
  const {durationInFrames: END} = useVideoConfig();
  const cam = kamera(frame, END);
  const cap = Array.isArray(caption) ? caption : [];
  const ada = (i: number) => (i === 0 ? true : frame >= P[i] - 8) && (i < NS - 1 ? frame < AR[i + 1] + 8 : true);
  const st = (i: number, node: React.ReactNode) => ada(i) ? <div key={i} style={{position: 'absolute', left: 0, top: i * GAP, width: 1080, height: 900}}>{node}</div> : null;
  return <AbsoluteFill style={{background: A.navy, fontFamily: J, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(201,203,239,0.07) 2px, transparent 2px), linear-gradient(90deg, rgba(201,203,239,0.07) 2px, transparent 2px)', backgroundSize: '72px 72px', backgroundPosition: `${-frame * 0.4}px ${-cam.y * 0.5 + frame * 0.2}px`}} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: NS * GAP + 1000, transformOrigin: '0 0', transform: `translate(540px, ${ANCHOR}px) scale(${cam.s}) translate(-540px, ${-cam.y}px)`}}>
      {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{position: 'absolute', left: 536, top: i * GAP + 920, width: 8, height: GAP - 940, backgroundImage: `repeating-linear-gradient(to bottom, ${A.emas} 0px, ${A.emas} 14px, transparent 14px, transparent 28px)`, backgroundPosition: `0 ${frame * 2}px`, opacity: interpolate(Math.min(((cam.y - 400) % GAP + GAP) % GAP, GAP - (((cam.y - 400) % GAP + GAP) % GAP)), [20, 200], [0.1, 0.8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />)}
      {st(0, <Foto t={frame - V[0]} layar={layar} />)}
      {st(1, <Kutipan t={frame - V[1]} layar={layar} />)}
      {st(2, <Lingkaran t={frame - V[2]} layar={layar} />)}
      {st(3, <Daftar t={frame - V[3]} layar={layar} />)}
      {st(4, <Sim t={frame - V[4]} layar={layar} />)}
      {st(5, <Geser t={frame - V[5]} layar={layar} />)}
      {st(6, <Penutup t={frame - V[6]} />)}
    </div>
    {Array.from({length: NS}).map((_, i) => <Judul key={i} frame={frame} i={i} layar={layar} />)}
    {cap.map((c, i) => {
      const a = Math.floor(c.mulai * 30);
      const z = cap[i + 1] ? Math.floor(cap[i + 1].mulai * 30) : Math.ceil(c.akhir * 30) + 6;
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, z - a)} layout="none"><Cap text={c.kalimat} /></Sequence>;
    })}
    {vo ? <Audio src={staticFile(vo)} volume={voVolume} /> : null}
  </AbsoluteFill>;
};
