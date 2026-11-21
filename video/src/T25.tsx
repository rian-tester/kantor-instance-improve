import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/fonts';

/*
 * T-25 REELS autoaja.agency: KUR, bunga efektif vs flat (9:16, 1080x1920, 30 fps).
 * KONSEP: satu dunia = "meja kalkulator" navy. Kalkulator dua kolom (Efektif | Flat) hidup di tengah dunia; kutipan pasal
 * dan gelembung pertanyaan ada di slot di atasnya, disambung kabel emas. Kamera (focus x/y + zoom) menyusuri dunia:
 * pan ke atas ke kutipan, turun ke kolom, zoom ke Efektif, geser ke Flat, zoom keluar, naik ke gelembung, mundur ke penutup
 * dan kembali ke posisi adegan 1 (loop). Tidak ada fade antaradegan; hanya kamera. Jendela dunia dipotong 585..1610 px
 * supaya teks judul (atas) dan caption VO (bawah) tidak ditabrak.
 * WARNA (sistem-desain-autoaja): navy #14155E, emas #E8A33D (aksen tunggal), navy2 #2B2C8C, putih, redup #C9CBEF.
 *   Efektif = emas, Flat = putih/redup. Tanpa merah, tanpa maskot palsu. HURUF: Jakarta (lokal OFL), JetBrains Mono (chip angka).
 * ANGKA: dihitung dari rumus di kode (anuitas i=3%/12, n=12; flat = P x 3% x 1 tahun). Tidak ada angka total yang diketik.
 * HOOK (frame 0): judul penuh + kalkulator terlihat; Rp10.000.000, 12 bulan, 3% diketik per karakter.
 * PAYOFF: adegan 5-6, angka berjalan 0 ke sekitar Rp163 ribu dan 0 ke Rp300 ribu (label pembanding selalu menempel).
 * FRAME HERO: ~ 150 (hook, kalkulator terisi), ~ 830 (Efektif sekitar Rp163 ribu), ~ 1190 (Flat Rp300 ribu + bukan biaya KUR).
 * Waktu adegan dari kata.json (detik): kalimat mulai 0,14 / 6,34 / 11,96 / 18,7 / 22,22 / 29,38 / 42,14 / 49,1 (batas = mulai - 6 frame).
 */
loadFont({family: 'JBMono25', url: staticFile('font/jetbrains-mono-700-latin.woff2'), weight: '700'});

const A = {navy: '#14155E', emas: '#E8A33D', navy2: '#2B2C8C', putih: '#FFFFFF', redup: '#C9CBEF', kartu: '#1B1C74'};
const J = 'Jakarta, sans-serif';
const M = 'JBMono25, "DejaVu Sans Mono", monospace';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const inout = Easing.bezier(0.7, 0, 0.2, 1);
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const pr = (t: number, a: number, b: number, e: (n: number) => number = ease) => interpolate(t, [a, b], [0, 1], {...clamp, easing: e});
const sp = (t: number, d = 0, damping = 14) => spring({frame: Math.max(0, t - d), fps: 30, config: {damping, stiffness: 140, mass: 0.8}});
const lerp = (a: number, b: number, p: number) => a + (a === b ? 0 : (b - a) * p);

// ---------- rumus (bukan diketik) ----------
const P = 10_000_000;
const BUNGA = 0.03;
const N = 12;
const I = BUNGA / 12;
const CICILAN = (P * I) / (1 - Math.pow(1 + I, -N));
const JADWAL = (() => {
  let saldo = P;
  return Array.from({length: N}, () => {
    const bunga = saldo * I;
    const pokok = CICILAN - bunga;
    const baris = {saldo, bunga, pokok};
    saldo -= pokok;
    return baris;
  });
})();
const TOTAL_EFEKTIF = JADWAL.reduce((a, r) => a + r.bunga, 0);
const FLAT_BULAN = (P * BUNGA * 1) / N; // flat = P x 3% x 1 tahun, dibagi 12 bulan
const TOTAL_FLAT = P * BUNGA * 1;
const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const ribu = (n: number) => `Rp${Math.round(n / 1000)} ribu`;
const PCT = `${Math.round(BUNGA * 10000) / 100}%`;
const IN1 = `Rp${fmt(P)}`;
const IN2 = `${N} bulan`;
const IN3 = PCT;

// ---------- waktu ----------
const B = [0, 184, 353, 555, 661, 875, 1258, 1467];
const HP = 200; // tinggi maks batang pokok
const HB = 110; // tinggi maks batang bunga (25.000 = penuh)
const COLW = 424;
const COLH = 760; // tinggi kartu kolom (diperbesar dari 720 supaya label Flat dua baris utuh dengan margin)
const SZ = [66, 62, 58, 72, 62, 50, 56, 66];
const KUNCI: string[][] = [['3%', 'dua kali lipat'], ['3% efektif per tahun'], ['sisa pokok', 'pokok awal'], ['simulasi'], ['Rp163 ribu'], ['Rp300 ribu', 'bukan biaya KUR'], ['efektif atau flat'], []];

type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[]; layar: string[][]};

// ---------- kamera ----------
type KF = [number, number, number, number, number];
const kamera = (frame: number, END: number) => {
  const K: KF[] = [
    [0, 540, 1170, 0.97, 0], [175, 540, 1200, 1.03, 0], [193, 540, 320, 1.0, 1], [344, 540, 285, 1.04, 0],
    [362, 540, 1250, 1.0, 1], [546, 540, 1290, 1.0, 0], [564, 540, 1000, 1.0, 1], [652, 540, 1030, 1.06, 0],
    [670, 324, 1300, 1.3, 1], [866, 324, 1290, 1.34, 0], [884, 756, 1290, 1.3, 1], [1010, 756, 1280, 1.36, 0],
    [1070, 540, 1250, 0.98, 1], [1140, 540, 1240, 1.0, 0], [1180, 756, 1470, 1.4, 1], [1249, 756, 1490, 1.45, 0],
    [1267, 540, 330, 1.04, 1], [1458, 540, 300, 1.08, 0], [1476, 540, 1182, 0.82, 1], [END - 40, 540, 1180, 0.86, 0], [END, 540, 1170, 0.97, 1],
  ];
  let i = 0;
  while (i < K.length - 2 && frame >= K[i + 1][0]) i++;
  const a = K[i];
  const b = K[i + 1];
  const p0 = Math.min(1, Math.max(0, (frame - a[0]) / (b[0] - a[0])));
  const p = b[4] ? inout(p0) : p0;
  return {x: lerp(a[1], b[1], p), y: lerp(a[2], b[2], p), s: lerp(a[3], b[3], p)};
};

// ---------- potongan kecil ----------
const Tulis: React.FC<{segs: [string, number][]; n: number; hl: number; ink: string; hlc: string}> = ({segs, n, hl, ink, hlc}) => {
  let sisa = n;
  return <>{segs.map(([s, k], i) => {
    const a = s.slice(0, Math.max(0, sisa));
    const b = s.slice(a.length);
    sisa -= s.length;
    const st: React.CSSProperties = k ? {color: hlc, backgroundImage: `linear-gradient(${hlc},${hlc})`, backgroundRepeat: 'no-repeat', backgroundPosition: '0 100%', backgroundSize: `${hl * 100}% 0.12em`} : {color: ink};
    return <span key={i} style={st}>{a}<span style={{opacity: 0}}>{b}</span></span>;
  })}</>;
};

const Kunci: React.FC<{text: string; kunci: string[]}> = ({text, kunci}) => {
  if (!kunci.length) return <>{text}</>;
  const re = new RegExp(`(${kunci.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return <>{text.split(re).map((s, i) => (kunci.includes(s) ? <span key={i} style={{color: A.emas}}>{s}</span> : <React.Fragment key={i}>{s}</React.Fragment>))}</>;
};

const Judul: React.FC<{frame: number; i: number; layar: string[][]}> = ({frame, i, layar}) => {
  const t = frame - B[i];
  if (t < -2 || (i < 7 && frame > B[i + 1])) return null;
  const teks = layar[i]?.[0] ?? '';
  const keluar = i < 7 ? pr(frame, B[i + 1] - 7, B[i + 1] - 1, Easing.in(Easing.quad)) : 0;
  const kalimat = teks.split(/(?<=\.) (?=[A-Z])/);
  const base: React.CSSProperties = {position: 'absolute', left: 72, width: 868, fontFamily: J, fontWeight: 800, fontSize: SZ[i], lineHeight: `${Math.round(SZ[i] * 1.2)}px`, color: A.putih, opacity: 1 - keluar, transform: `translateY(${-keluar * 46}px)`};
  const rise = (d: number) => (i === 0 ? {p: 1} : {p: pr(t, d, d + 9)});
  if (i === 7) {
    const [merek, ajakan] = [layar[7][0], layar[7][1]];
    const kM = merek.indexOf('aja');
    const p1 = pr(t, 0, 10);
    const p2 = pr(t, 8, 20);
    return <>
      <div style={{...base, top: 180, opacity: p1, transform: `translateY(${(1 - p1) * 30}px)`, fontSize: 60, lineHeight: '70px'}}>{merek.slice(0, kM)}<span style={{color: A.emas}}>aja</span>{merek.slice(kM + 3)}</div>
      <div style={{position: 'absolute', left: 72, width: 868, top: 275, padding: '26px 32px', boxSizing: 'border-box', background: A.emas, borderRadius: 24, fontFamily: J, fontWeight: 800, fontSize: 58, lineHeight: '68px', color: A.navy, opacity: p2, transform: `translateY(${(1 - p2) * 40}px) scale(${1 + 0.012 * Math.sin(t / 6)})`}}>{ajakan}</div>
    </>;
  }
  return <>
    <div style={{...base, top: 180}}>
      {kalimat.map((k, n) => {
        const r = rise(n * 6);
        return <div key={n} style={{opacity: r.p, transform: `translateY(${(1 - r.p) * 34}px)`, marginTop: n ? 12 : 0}}><Kunci text={k} kunci={KUNCI[i]} /></div>;
      })}
    </div>
    {i === 1 && layar[1][1] ? <div style={{position: 'absolute', left: 72, width: 868, top: 470, fontFamily: M, fontWeight: 700, fontSize: 30, lineHeight: '40px', color: A.redup, opacity: pr(t, 40, 52) * (1 - keluar)}}>{layar[1][1]}</div> : null}
  </>;
};

const Bank: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 100 100"><polygon points="50,10 92,36 8,36" fill="none" stroke={A.emas} strokeWidth={6} strokeLinejoin="round" />{[20, 40, 60, 80].map((x) => <rect key={x} x={x - 5} y={44} width={10} height={32} fill={A.emas} />)}<rect x={8} y={82} width={84} height={8} fill={A.emas} /></svg>
);
const Toko: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 100 100"><path d="M8 38 L18 12 H82 L92 38 Z" fill="none" stroke={A.emas} strokeWidth={6} strokeLinejoin="round" /><path d="M8 38 q10 14 21 0 q10 14 21 0 q10 14 21 0 q10 14 21 0" fill="none" stroke={A.emas} strokeWidth={6} /><rect x={16} y={52} width={68} height={38} fill="none" stroke={A.emas} strokeWidth={6} /><rect x={42} y={64} width={16} height={26} fill={A.emas} /></svg>
);

// ---------- kolom kalkulator ----------
const Kolom: React.FC<{frame: number; kind: 'efektif' | 'flat'; x: number; dim: number; k: number}> = ({frame, kind, x, dim, k}) => {
  const ef = kind === 'efektif';
  const warnaP = ef ? A.emas : A.redup;
  const warnaB = ef ? A.emas : A.putih;
  const tP = ef ? B[2] + 14 : B[2] + 108;
  const stepP = ef ? 5.5 : 5;
  const tB = ef ? B[4] + 14 : B[5] + 14;
  const stepB = ef ? 10 : 9;
  const m = Math.min(N, Math.max(0, (frame - tB) / stepB));
  const mf = Math.floor(m);
  const cum = ef ? JADWAL.slice(0, mf).reduce((a, r) => a + r.bunga, 0) + (mf < N ? (m - mf) * JADWAL[mf].bunga : 0) : FLAT_BULAN * m;
  const total = cum * k;
  const eFrac = TOTAL_EFEKTIF / TOTAL_FLAT;
  const aktifP = pr(frame, tP - 6, tP + 10);
  const bump = ef ? sp(frame, B[4] + 134, 10) : sp(frame, B[5] + 128, 10);
  const lamaBump = frame > (ef ? B[4] + 134 : B[5] + 128) ? 1 + 0.07 * Math.sin(Math.min(1, (frame - (ef ? B[4] + 134 : B[5] + 128)) / 14) * Math.PI) : 1;
  const selisih = !ef ? pr(frame, B[5] + 220, B[5] + 252) : 0;
  const hantu = !ef ? pr(frame, B[5] + 170, B[5] + 196) * (1 - pr(frame, B[5] + 262, B[5] + 280)) : 0;
  const pulseLabel = !ef ? pr(frame, B[5] + 274, B[5] + 290) * (0.5 + 0.5 * Math.sin((frame - B[5]) / 4)) : 0;
  const mulaiTotal = m > 0;
  return <div style={{position: 'absolute', left: x, top: 220, width: COLW, height: COLH, background: 'rgba(20,21,94,0.85)', border: `3px solid ${ef ? A.emas : A.redup}`, borderRadius: 22, opacity: dim, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 20, top: 8, fontFamily: J, fontWeight: 800, fontSize: 44, color: ef ? A.emas : A.putih, lineHeight: '56px'}}>{ef ? 'EFEKTIF' : 'FLAT'}</div>
    <div style={{position: 'absolute', left: 20, top: 70, fontFamily: J, fontWeight: 700, fontSize: 30, color: A.redup, opacity: 0.45 + 0.55 * aktifP}}>{ef ? 'SISA POKOK' : 'POKOK AWAL'}</div>
    {JADWAL.map((r, n) => {
      const g = pr(frame, B[1] + 92 + n * 4, B[1] + 98 + n * 4);
      const h = HP * (ef ? r.saldo / P : P / P) * pr(frame, tP + n * stepP, tP + n * stepP + 8) * k;
      const bx = 24 + n * 32;
      return <React.Fragment key={n}>
        <div style={{position: 'absolute', left: bx, top: 320 - HP, width: 24, height: HP, border: `2px dashed ${A.redup}`, opacity: 0.28 * g, boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: bx, top: 320 - h, width: 24, height: h, background: warnaP, borderRadius: '4px 4px 0 0'}} />
      </React.Fragment>;
    })}
    {ef ? <svg width={COLW} height={340} style={{position: 'absolute', left: 0, top: 0}}><line x1={36} y1={320 - HP} x2={36 + 11 * 32} y2={320 - HP * JADWAL[N - 1].saldo / P} stroke={A.putih} strokeWidth={4} strokeDasharray="10 8" opacity={pr(frame, B[2] + 84, B[2] + 108) * (1 - pr(frame, B[2] + 170, B[2] + 190))} strokeDashoffset={-frame} /></svg> : null}
    <div style={{position: 'absolute', left: 20, top: 335, fontFamily: J, fontWeight: 700, fontSize: 30, color: A.redup}}>BUNGA TIAP BULAN</div>
    {JADWAL.map((r, n) => {
      const g = pr(frame, B[1] + 92 + n * 4, B[1] + 98 + n * 4);
      const bunga = ef ? r.bunga : FLAT_BULAN;
      const h = HB * (bunga / FLAT_BULAN) * pr(frame, tB + n * stepB, tB + n * stepB + 9) * k;
      const bx = 24 + n * 32;
      const hh = HB * (JADWAL[n].bunga / FLAT_BULAN);
      return <React.Fragment key={n}>
        <div style={{position: 'absolute', left: bx, top: 495 - HB, width: 24, height: HB, border: `2px dashed ${A.redup}`, opacity: 0.28 * g, boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: bx, top: 495 - h, width: 24, height: h, background: warnaB, borderRadius: '4px 4px 0 0'}} />
        {!ef ? <div style={{position: 'absolute', left: bx, top: 495 - hh, width: 24, height: hh, border: `3px dashed ${A.emas}`, boxSizing: 'border-box', opacity: hantu}} /> : null}
      </React.Fragment>;
    })}
    {/* blok bawah dinaikkan (T-25 perbaikan label): 'sekitar/flat mentah' 500, angka 530, bar 606, label 630 */}
    <div style={{position: 'absolute', left: 20, top: 500, fontFamily: J, fontWeight: 700, fontSize: 30, color: A.redup, opacity: ef ? pr(frame, B[4] + 134, B[4] + 146) : pr(frame, B[5] + 6, B[5] + 16)}}>{ef ? 'sekitar' : 'flat mentah'}</div>
    <div style={{position: 'absolute', left: 20, top: 530, fontFamily: J, fontWeight: 800, fontSize: 62, lineHeight: '70px', color: ef ? A.emas : A.putih, transform: `scale(${(1 + 0.1 * (1 - bump)) * lamaBump})`, transformOrigin: 'left center', whiteSpace: 'nowrap'}}>{mulaiTotal && k > 0.5 ? ribu(total) : '?'}</div>
    <div style={{position: 'absolute', left: 24, top: 606, width: COLW - 48, height: 12, background: 'rgba(201,203,239,0.22)', borderRadius: 6}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 12, width: (COLW - 48) * (total / TOTAL_FLAT), background: warnaB, borderRadius: 6}} />
      {!ef ? <div style={{position: 'absolute', left: (COLW - 48) * eFrac, top: -4, height: 20, width: (COLW - 48) * (1 - eFrac) * selisih, background: A.emas, borderRadius: 4}} /> : null}
    </div>
    {!ef ? <div style={{position: 'absolute', left: 20, top: 630, width: COLW - 40, boxSizing: 'border-box', padding: '4px 8px', fontFamily: J, fontWeight: 700, fontSize: 30, lineHeight: '34px', color: A.putih, border: `2px solid ${A.emas}`, borderRadius: 10, background: `rgba(232,163,61,${0.08 + 0.3 * pulseLabel})`, opacity: pr(frame, B[5] + 6, B[5] + 16), textWrap: 'balance' as any}}>pembanding cara hitung, bukan biaya KUR</div> : null}
  </div>;
};

// ---------- komponen utama ----------
export const VideoT25: React.FC<Props> = ({vo, voVolume = 1, caption, layar}) => {
  const frame = useCurrentFrame();
  const {durationInFrames: END} = useVideoConfig();
  const cam = kamera(frame, END);
  const rs = pr(frame, END - 34, END - 6, inout);
  const k = 1 - rs;
  const cap = Array.isArray(caption) ? caption : [];

  // input diketik per karakter
  const n1 = Math.floor(interpolate(frame, [4, 40], [0, IN1.length], clamp) * k);
  const n2 = Math.floor(interpolate(frame, [44, 66], [0, IN2.length], clamp) * k);
  const n3 = Math.floor(interpolate(frame, [70, 82], [0, IN3.length], clamp) * k);
  const flash = (a: number) => pr(frame, B[3] + a, B[3] + a + 4) * (1 - pr(frame, B[3] + a + 8, B[3] + a + 14));
  const chip = (txt: string, n: number, w: number, fl: number) => <div style={{width: w, height: 64, boxSizing: 'border-box', padding: '0 14px', border: `2px solid ${A.redup}`, borderRadius: 12, fontFamily: M, fontWeight: 700, fontSize: 36, lineHeight: '60px', color: fl > 0.3 ? A.navy : A.putih, background: fl > 0.3 ? A.emas : 'rgba(20,21,94,0.8)', whiteSpace: 'nowrap'}}>{txt.slice(0, n)}{n < txt.length && Math.floor(frame / 6) % 2 === 0 ? '|' : ''}</div>;

  // cap SIMULASI jatuh di adegan 4
  const ts = frame - (B[3] + 20);
  const stamp = ts < 0 ? 0 : sp(ts, 0, 12);
  const stampY = (1 - stamp) * -420;
  const shock = pr(ts, 8, 30);
  const getar = ts > 8 && ts < 24 ? Math.sin(ts * 2.2) * (24 - ts) * 0.5 : 0;
  const stampOp = ts < 0 ? 0 : 1 - rs;

  // slot atas
  const lihatKutipan = frame > B[1] - 12 && frame < B[2] + 12;
  const tq = frame - B[1];
  const quote: [string, number][] = [['“Suku Bunga/Marjin KUR super mikro dikenakan sebesar ', 0], ['3% (tiga persen) efektif per tahun', 1], ['”', 0]];
  const qLen = quote.reduce((a, [s]) => a + s.length, 0);
  const qn = Math.floor(interpolate(tq, [14, 100], [0, qLen], clamp));
  const lihatBubble = frame > B[6] - 12;
  const tb = frame - B[6];
  const tanya = layar[6]?.[0]?.split(': ')[1] ?? '';
  const Tanya = tanya.charAt(0).toUpperCase() + tanya.slice(1);
  const bn = Math.floor(interpolate(tb, [96, 176], [0, Tanya.length], clamp));
  const tanyaSeg: [string, number][] = [[Tanya.slice(0, Tanya.indexOf('efektif')), 0], ['efektif atau flat', 1], [Tanya.slice(Tanya.indexOf('efektif') + 'efektif atau flat'.length), 0]];

  const dimFlat = 1 - 0.65 * pr(frame, B[4] - 9, B[4] + 9) * (1 - pr(frame, B[5] - 9, B[5] + 9));

  return <AbsoluteFill style={{background: A.navy, fontFamily: J, overflow: 'hidden'}}>
    {/* dunia: kertas hitung, paralaks setengah kecepatan kamera */}
    <AbsoluteFill style={{backgroundImage: `linear-gradient(rgba(201,203,239,0.07) 2px, transparent 2px), linear-gradient(90deg, rgba(201,203,239,0.07) 2px, transparent 2px)`, backgroundSize: '72px 72px', backgroundPosition: `${-cam.x * 0.5 - frame * 0.4}px ${-cam.y * 0.5 + frame * 0.2}px`}} />
    <div style={{position: 'absolute', left: 0, top: 585, width: 1080, height: 1025, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0px, black 40px, black 985px, transparent 1025px)', maskImage: 'linear-gradient(to bottom, transparent 0px, black 40px, black 985px, transparent 1025px)'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 2200, transformOrigin: '0 0', transform: `translate(540px, ${1080 - 585}px) scale(${cam.s}) translate(${-cam.x}px, ${-cam.y}px)`}}>
        {/* kabel emas */}
        <div style={{position: 'absolute', left: 536, top: 540, width: 8, height: 170, backgroundImage: `repeating-linear-gradient(to bottom, ${A.emas} 0px, ${A.emas} 14px, transparent 14px, transparent 28px)`, backgroundPosition: `0 ${frame * 2}px`}} />

        {/* slot: kutipan pasal */}
        {lihatKutipan ? <div style={{position: 'absolute', left: 106, top: 60, width: 868, height: 480, background: A.kartu, border: `3px solid ${A.navy2}`, borderRadius: 28, opacity: pr(tq, 2, 14), boxSizing: 'border-box', padding: '28px 36px'}}>
          <div style={{fontFamily: M, fontWeight: 700, fontSize: 32, color: A.emas}}>KUTIPAN PASAL 30</div>
          <div style={{marginTop: 22, fontFamily: J, fontWeight: 700, fontSize: 54, lineHeight: '68px'}}><Tulis segs={quote} n={qn} hl={pr(tq, 104, 130)} ink={A.putih} hlc={A.emas} /></div>
        </div> : null}

        {/* slot: gelembung pertanyaan */}
        {lihatBubble ? <div style={{position: 'absolute', left: 106, top: 60, width: 868, height: 480, opacity: pr(tb, -4, 10)}}>
          <div style={{position: 'absolute', left: 36, top: 20, transform: `scale(${sp(tb, 20)})`}}><Bank s={96} /></div>
          <div style={{position: 'absolute', left: 150, top: 20, transform: `scale(${sp(tb, 40)})`}}><Toko s={96} /></div>
          <div style={{position: 'absolute', left: 760, top: 8, width: 90, height: 90, borderRadius: 45, background: A.emas, color: A.navy, fontFamily: J, fontWeight: 800, fontSize: 64, lineHeight: '90px', textAlign: 'center', transform: `scale(${sp(tb, 60) * (1 + 0.06 * Math.sin(tb / 5))})`}}>?</div>
          <div style={{position: 'absolute', left: 0, top: 140, width: 868, height: 280, background: A.putih, borderRadius: 32, boxSizing: 'border-box', padding: '30px 40px', transform: `scale(${0.92 + 0.08 * sp(tb, 10)})`, transformOrigin: '30% 100%'}}>
            <div style={{fontFamily: J, fontWeight: 800, fontSize: 60, lineHeight: '76px'}}><Tulis segs={tanyaSeg} n={bn} hl={pr(tb, 150, 180)} ink={A.navy} hlc={A.emas} /></div>
          </div>
          <svg width={120} height={70} style={{position: 'absolute', left: 400, top: 410}}><polygon points="0,0 120,0 60,66" fill={A.putih} /></svg>
        </div> : null}

        {/* kalkulator (tinggi 1004 = 964 + 40, mengikuti kartu kolom yang diperbesar 40) */}
        <div style={{position: 'absolute', left: 106, top: 700 + getar, width: 868, height: 1004, background: 'rgba(43,44,140,0.55)', border: `3px solid ${A.navy2}`, borderRadius: 32, boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 26, top: 22, fontFamily: M, fontWeight: 700, fontSize: 34, color: A.emas}}>KALKULATOR</div>
          <div style={{position: 'absolute', left: 470, top: 8, width: 380, height: 100, opacity: stampOp, transform: `translateY(${stampY}px) scale(${1 + (1 - stamp) * 1.4}) rotate(${-5 - (1 - stamp) * 10}deg)`}}>
            <div style={{position: 'absolute', inset: 0, border: `5px solid ${A.emas}`, borderRadius: 14, background: 'rgba(20,21,94,0.92)', textAlign: 'center'}}>
              <div style={{fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '54px', color: A.emas, letterSpacing: 3}}>SIMULASI</div>
              <div style={{fontFamily: J, fontWeight: 700, fontSize: 30, lineHeight: '34px', color: A.putih}}>bukan angka bank</div>
            </div>
            {ts > 8 && shock < 1 ? <div style={{position: 'absolute', left: 190 - shock * 280, top: 50 - shock * 120, width: shock * 560, height: shock * 240, borderRadius: '50%', border: `4px solid ${A.emas}`, opacity: 1 - shock}} /> : null}
          </div>
          <div style={{position: 'absolute', left: 26, top: 130, display: 'flex', gap: 14}}>
            {chip(IN1, n1, 296, flash(50))}
            {chip(IN2, n2, 218, flash(62))}
            {chip(IN3, n3, 100, flash(74))}
          </div>
          <Kolom frame={frame} kind="efektif" x={6} dim={1} k={k} />
          <Kolom frame={frame} kind="flat" x={6 + COLW + 8} dim={dimFlat} k={k} />
        </div>
      </div>
    </div>

    {Array.from({length: 8}).map((_, i) => <Judul key={i} frame={frame} i={i} layar={layar} />)}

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
