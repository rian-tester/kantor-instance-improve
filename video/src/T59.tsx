import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, HALF, Lockup, Node, Rise, clamp, inout, pr, sp} from './T19';
import beku from '../../hasil/naskah-T-59-20261211-v2.json';

/*
 * T-59 REELS late30_studio: kesulitan tersembunyi RE4 (2005) + Crash + "versi kamu". 9:16, 30 fps.
 * ID komposisi: ReelsT59. Export: VideoT59. Props: video/naskah-T-59.json.
 * DURASI: ceil(voDurasi * 30 + 30) = ceil(43,4 * 30 + 30) = 1332 frame (44,4 dtk, batas 46).
 *
 * KONSEP: satu dunia Graph late30 selebar 5 panel (x 0, 1080, 2160, 3240, 4320) yang disambung kabel kuning.
 *   Panel 0 = klip RE4 asli (adegan 1). Panel 1 = meter NILAI yang SAMA untuk adegan 2-4 (tidak di-pan, kamera
 *   cuma naik/dorong dan teks berganti, karena naskah minta "meter yang sama"). Panel 2 = lorong batu Crash (5).
 *   Panel 3 = graph "versi kamu" (6). Panel 4 = rumus + terminal (7). Pindah panel = kamera pan sepanjang kabel
 *   (20 frame) dengan zoom-out sesaat; 1->2 zoom-out paling dalam = "kamera tarik keluar dari klip".
 *   Adegan 8: kamera zoom out sampai seluruh graph (panel 1-4) tampil kecil di atas, lalu ajakan dan bidang krem naik.
 * WARNA/HURUF: palet brand/late30-logo.md (#11131A, #F5F2EA, #FF3B5C, #FFC93C, node #1A1D27, garis #3A4054,
 *   redup #B9B6AD). Huruf PERSIS brand/sistem-desain-late30.md: Liberation Sans (judul/isi) dan DejaVu Sans Mono
 *   (label/sumber/terminal), font sistem lokal (/usr/share/fonts/truetype), tanpa unduh. Reels late30 sebelumnya
 *   memakai Jakarta/JetBrains Mono; di sini sengaja ikut berkas brand.
 * TEKS LAYAR: dari props `layar` (salinan persis hasil/naskah-T-59-20261211-v2.json). Kalau props beda dari berkas beku,
 *   muncul pita merah PERINGATAN di layar. Yang diputuskan di sini cuma gaya: kata kuning, pemenggalan otomatis,
 *   "->" di adegan 6 digambar sebagai kabel panah (kata tidak berubah).
 * KLIP: video/public/T59/re4-trailer-switch.mp4 (trailer Nintendo Portugal, RE4 2005 port Switch), hanya detik 5,8-9,4
 *   (cut asli 5,67 dan 7,41; detik 0-5,67 = PEGI dan logo Switch, detik ±12 ke atas ada teks trailer). Tanpa suara,
 *   diperlambat agar 3,6 dtk sumber mengisi ±5,6 dtk adegan 1. Crop: sumber x 100..±1020 dari 1280, jadi ikon Switch
 *   (x ±1124-1213, y ±45-133) terpotong; meter NILAI juga menutup pojok kanan atas. Klip tidak dipakai di adegan lain.
 * HOOK (frame 0): judul 3 baris + klip Leon close-up langsung jalan, tanpa logo. Baris "+ cara bikin versimu" masuk frame 12.
 * PAYOFF: prompt siap ketik (adegan 7) + graph utuh tersambung (adegan 8).
 * FRAME HERO (dengan waktu default): 40 (hook), B[2]+120 = 397 (meter naik ke 7, siluet membesar),
 *   B[6]+120 = 1180 (rumus 9/10/11,5 + prompt hampir penuh). Cek juga B[4]+44 = 682 (mati pertama, batu) dan 1300 (penutup).
 * Batas adegan (frame) = mulai kata pertama adegan (kata.json) x 30 - 6: [0,149,283,523,638,842,1060,1208].
 */

type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Klip = {src: string; mulai: number; akhir: number; x0?: number; zoom?: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[] | string; naskah?: string; layar?: string[][]; mulaiAdegan?: number[]; klip?: Klip};

const SANS = '"Liberation Sans", Arial, sans-serif';
const MONO = '"DejaVu Sans Mono", monospace';
const lin = (n: number) => n;
const LAYAR_BEKU: string[][] = (beku as unknown as {layar: string[][]}).layar;
const MULAI_DEF = [0, 5.18, 9.64, 17.64, 21.46, 28.28, 35.54, 40.46];
const KLIP_DEF: Klip = {src: 'T59/re4-trailer-switch.mp4', mulai: 5.8, akhir: 9.4, x0: 100, zoom: 1.1};
const W = 1080;
const LBL_Y = 1256;

// ---------- teks ----------
const Judul: React.FC<{t: number; text: string; kw?: string[]; size?: number; y?: number; d?: number; o0?: number; warna?: string}> = ({t, text, kw = [], size = 64, y = 196, d = 0, o0 = 0, warna = C.krem}) => {
  const sk = new Set(kw.map((k) => k.toUpperCase()));
  return <Rise t={t} d={d} dy={26} o0={o0} style={{position: 'absolute', left: 72, top: y, width: 860, fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: `${Math.round(size * 1.12)}px`, color: warna, textWrap: 'balance' as any}}>
    {text.split(' ').map((x, j) => <span key={j} style={{color: sk.has(x.replace(/[,.:!?]/g, '').toUpperCase()) ? C.kuning : warna}}>{x}{' '}</span>)}
  </Rise>;
};

// "a = b" dengan a kuning
const Gloss: React.FC<{t: number; d: number; y: number; text: string; size?: number}> = ({t, d, y, text, size = 34}) => {
  const i = text.indexOf(' = ');
  return <Rise t={t} d={d} dy={14} o0={0} style={{position: 'absolute', left: 72, top: y, width: 860, fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: `${Math.round(size * 1.3)}px`, color: C.krem}}>
    {i < 0 ? text : <><span style={{color: C.kuning}}>{text.slice(0, i)}</span>{text.slice(i)}</>}
  </Rise>;
};

// label sumber: kalimat pertama krem, sisanya (Ilustrasi ...) kuning supaya pasti terbaca
const Lbl: React.FC<{t: number; d?: number; text: string; y?: number}> = ({t, d = 6, text, y = LBL_Y}) => {
  const i = text.indexOf('. ');
  const a = i < 0 ? text : text.slice(0, i + 1);
  const b = i < 0 ? '' : text.slice(i + 2);
  return <Rise t={t} d={d} dy={10} o0={0} style={{position: 'absolute', left: 72, top: y, width: 860, fontFamily: MONO, fontWeight: 700, fontSize: 28, lineHeight: '37px', color: C.krem}}>
    {a}{b ? <>{' '}<span style={{color: C.kuning}}>{b}</span></> : null}
  </Rise>;
};

const Cap: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 72, right: 150, bottom: 330, padding: '10px 22px', background: 'rgba(17,19,26,0.92)', border: `3px solid ${C.garis}`, borderRadius: 16, color: C.krem, fontFamily: SANS, fontWeight: 400, fontSize: 32, lineHeight: '42px', opacity: pr(f, 0, 5)}}>{text}</div>;
};

const Panah: React.FC<{naik: boolean; warna: string; s?: number}> = ({naik, warna, s = 34}) => (
  <svg width={s} height={s} viewBox="0 0 40 40" style={{flex: 'none'}}>
    <path d={naik ? 'M20 4 L36 22 H26 V36 H14 V22 H4 Z' : 'M20 36 L36 18 H26 V4 H14 V18 H4 Z'} fill={warna} />
  </svg>
);

// ---------- panel 0: klip RE4 (adegan 1) ----------
const Panel0: React.FC<{f: number; L: string[][]; k: Klip; rate: number}> = ({f, L, k, rate}) => {
  const t = f;
  const S = L[0];
  const zoom = (k.zoom ?? 1.1) + 0.05 * pr(t, 0, 170, lin);
  const s = (662 / 720) * zoom;
  const x0 = k.x0 ?? 100;
  const per = 2 * (933 + 723);
  const kel = pr(t, 4, 70, inout);
  const qi = S[2].lastIndexOf('?');
  const pre = qi < 0 ? S[2] : S[2].slice(0, qi);
  const gulir = t >= 104;
  const angka = ((Math.floor((t - 104) / 2) % 10) + 10) % 10 + 1;
  return <>
    <Judul t={t} text={S[0]} kw={['DIAM-DIAM']} size={70} y={196} o0={1} />
    <Rise t={t} d={12} dy={16} o0={0} style={{position: 'absolute', left: 72, top: 452, width: 860, fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: '48px', color: C.kuning}}>{S[1]}</Rise>
    <Node x={72} y={520} w={930} h={720} head={C.pink}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 930, height: 662, overflow: 'hidden', background: '#000'}}>
        <OffthreadVideo src={staticFile(k.src)} muted playbackRate={rate} trimBefore={Math.round(k.mulai * 30)} style={{position: 'absolute', left: -x0 * s, top: -(720 * s - 662) / 2, width: 1280 * s, height: 720 * s, maxWidth: 'none'}} />
      </div>
    </Node>
    <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={73.5} y={521.5} width={933} height={723} rx={24} fill="none" stroke={C.kuning} strokeWidth={6} strokeDasharray={`${per * 0.16} ${per}`} strokeDashoffset={-kel * per * 1.1} opacity={kel < 1 ? 1 : 0} />
    </svg>
    {/* meter NILAI di pojok kanan atas klip (sekaligus menutup area ikon Switch) */}
    <Rise t={t} d={4} dy={-20} o0={0} style={{position: 'absolute', left: 516, top: 588, width: 424, boxSizing: 'border-box', padding: '10px 16px', background: 'rgba(17,19,26,0.94)', border: `3px solid ${C.kuning}`, borderRadius: 14, fontFamily: MONO, fontWeight: 700, fontSize: 28, lineHeight: '36px', color: C.krem, whiteSpace: 'nowrap'}}>
      {pre}<span style={{display: 'inline-block', minWidth: 34, textAlign: 'center', color: C.kuning, opacity: gulir ? 1 : 0.45 + 0.55 * Math.abs(Math.sin(t / 6)), filter: gulir ? 'blur(0.6px)' : 'none'}}>{gulir ? angka : '?'}</span>
    </Rise>
    <Lbl t={t} d={10} text={S[3]} />
    <Rise t={t} d={14} dy={10} o0={0} style={{position: 'absolute', left: 72, top: LBL_Y + 80, width: 860, fontFamily: MONO, fontWeight: 700, fontSize: 28, lineHeight: '37px', color: C.redup}}>{S[4]}</Rise>
  </>;
};

// ---------- panel 1: meter NILAI (adegan 2, 3, 4) ----------
const meterY = (f: number, B: number[]) => interpolate(pr(f - B[2], 0, 14, inout), [0, 1], [520, 470]);
const nilai = (f: number, B: number[]) => {
  const t2 = f - B[1];
  const t3 = f - B[2];
  return 1 + 3 * pr(t2, 76, 112, inout) - pr(t3, 22, 30, inout) - pr(t3, 40, 48, inout) + [0, 1, 2, 3, 4].reduce((a, k) => a + pr(t3, 82 + 7 * k, 88 + 7 * k, inout), 0);
};
const CW = 80;
const CG = 8;
const cellX = (i: number) => 29 + i * (CW + CG);

const Siluet: React.FC<{e: number}> = ({e}) => (
  <svg width={160} height={140} viewBox="0 0 160 140" style={{position: 'absolute', left: 24, top: 92}}>
    <g transform={`translate(80 140) scale(${e})`}>
      <path d="M-30 0 L-22 -84 Q0 -102 22 -84 L30 0 Z" fill={C.pink} />
      <path d="M-22 -80 L-48 -36 M22 -80 L48 -36" stroke={C.pink} strokeWidth={12} strokeLinecap="round" />
      <circle cx={0} cy={-114} r={20} fill={C.pink} />
      <circle cx={-7} cy={-116} r={3.5} fill={C.gelap} /><circle cx={7} cy={-116} r={3.5} fill={C.gelap} />
    </g>
  </svg>
);

const Panel1: React.FC<{f: number; B: number[]; L: string[][]}> = ({f, B, L}) => {
  const t2 = f - B[1];
  const t3 = f - B[2];
  const t4 = f - B[3];
  const [S2, S3, S4] = [L[1], L[2], L[3]];
  const v = nilai(f, B);
  const markOn = pr(t2, 70, 78);
  const MY = meterY(f, B);
  const s2 = 1 - pr(t3, -HALF, 0);
  const s3 = 1 - pr(t4, -HALF, 0);
  const redup4 = 1 - 0.7 * pr(t4, -HALF, 6);
  const dim = pr(t4, 40, 52);
  const band = pr(t3, 0, 10);
  const e = 0.7 + 0.06 * Math.max(0, v - 2);
  const dorong = 1 + 0.04 * pr(t4, 0, 115, lin);
  const st = pr(t4, 36, 42, inout);
  const rot = -5 + (t4 > 42 ? 1.6 * Math.sin((t4 - 42) / 2) * Math.exp(-(t4 - 42) / 8) : 0);
  const nIdx = S2[1].lastIndexOf(' ');
  const yb = S3[3].indexOf(':');
  const pita = (x: string) => {
    const i = x.lastIndexOf(' ');
    return <>{x.slice(0, i + 1)}<span style={{color: C.kuning}}>{x.slice(i + 1)}</span></>;
  };
  return <>
    {/* adegan 2 */}
    <div style={{opacity: s2}}>
      <Judul t={t2} text={S2[0]} kw={['1-10']} size={60} y={196} />
      <Gloss t={t2} d={18} y={364} text={S2[2]} />
      <Rise t={t2} d={72} dy={20} o0={0} style={{position: 'absolute', left: 72, top: 856, padding: '8px 26px', background: C.node, border: `3px solid ${C.kuning}`, borderRadius: 40, fontFamily: SANS, fontWeight: 700, fontSize: 48, lineHeight: '58px', color: C.krem}}>{S2[1].slice(0, nIdx + 1)}<span style={{color: C.kuning}}>{S2[1].slice(nIdx + 1)}</span></Rise>
      <Rise t={t2} d={14} dy={40} o0={0}>
        <Node x={72} y={960} w={930} h={270} head={C.pink}>
          <svg width={930} height={212} style={{position: 'absolute', left: 0, top: 0}}>
            <path d="M355 106 C410 36 520 36 575 106 C520 176 410 176 355 106 Z" fill="none" stroke={C.krem} strokeWidth={8} />
            <circle cx={465 + 16 * Math.sin(t2 / 9)} cy={106} r={26} fill={C.kuning} />
            <line x1={385} y1={186} x2={545} y2={26} stroke={C.pink} strokeWidth={14} strokeLinecap="round" strokeDasharray={230} strokeDashoffset={230 * (1 - pr(t2, 30, 44))} />
          </svg>
        </Node>
      </Rise>
      <Lbl t={t2} d={10} text={S2[3]} />
    </div>
    {/* adegan 3 */}
    <div style={{opacity: s3}}>
      <Judul t={t3} text={S3[0]} kw={['2', 'SAMPAI', '7']} size={64} y={196} />
      <Rise t={t3} d={10} dy={14} o0={0} style={{position: 'absolute', left: 72, top: 296, fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: '46px', color: C.krem}}>{pita(S3[1])}</Rise>
      <Rise t={t3} d={68} dy={14} o0={0} style={{position: 'absolute', left: 72, top: 346, fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: '46px', color: C.krem}}>{pita(S3[2])}</Rise>
    </div>
    <div style={{opacity: redup4}}>
      {[{d: 10, y: 792, x: S3[4], w: C.pink, naik: false, aktif: t3 >= 10 && t3 < 72}, {d: 70, y: 862, x: S3[5], w: C.kuning, naik: true, aktif: t3 >= 72}].map((c, i) => (
        <Rise key={i} t={t3} d={c.d} dy={20} o0={0} style={{position: 'absolute', left: 72, top: c.y, display: 'flex', alignItems: 'center', gap: 14, padding: '6px 22px 6px 14px', background: C.node, border: `3px solid ${c.aktif ? c.w : C.garis}`, borderRadius: 40, fontFamily: MONO, fontWeight: 700, fontSize: 30, lineHeight: '42px', color: c.aktif ? C.krem : C.redup}}>
          <Panah naik={c.naik} warna={c.aktif ? c.w : C.garis} />{c.x}
        </Rise>
      ))}
      <Rise t={t3} d={6} dy={40} o0={0}>
        <Node x={72} y={940} w={930} h={296} head={C.pink}>
          <Rise t={t3} d={132} dy={10} o0={0} style={{position: 'absolute', left: 30, top: 8, width: 850, fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: '40px', color: C.krem}}>
            <span style={{color: C.kuning}}>{S3[3].slice(0, yb)}</span>{S3[3].slice(yb)}
          </Rise>
          <Siluet e={e} />
          {[0.95, 1, 0.9].map((m, i) => (
            <div key={i} style={{position: 'absolute', left: 220, top: 112 + i * 38, width: 650, height: 24, borderRadius: 12, background: C.garis, overflow: 'hidden'}}>
              <div style={{width: 650 * Math.min(1, (v / 10) * m), height: 24, background: i === 0 ? C.kuning : C.pink}} />
            </div>
          ))}
        </Node>
      </Rise>
    </div>
    <div style={{opacity: s3}}><Lbl t={t3} d={8} text={S3[6]} /></div>
    {/* adegan 4 */}
    <Judul t={t4} text={S4[0]} kw={['GAK', 'PERNAH']} size={60} y={196} />
    <Lbl t={t4} d={8} text={S4[2]} />
    <div style={{position: 'absolute', left: 72, top: LBL_Y + 40, height: 5, width: 360 * pr(t4, 92, 104), background: C.kuning}} />
    {/* meter yang sama (2-4) + cap */}
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920, transform: `scale(${dorong})`, transformOrigin: `540px ${MY + 150}px`}}>
      <Rise t={t2} d={-8} dy={40} o0={0} style={{filter: `brightness(${1 - 0.45 * dim})`}}>
        <Node x={72} y={MY} w={930} h={300} head={C.pink}>
          <svg width={36} height={30} style={{position: 'absolute', left: cellX(v - 1) + CW / 2 - 18, top: 14, opacity: markOn}}><polygon points="0,0 36,0 18,28" fill={C.kuning} /></svg>
          {Array.from({length: 10}).map((_, i) => {
            const lit = pr(t2, 24 + 3 * i, 30 + 3 * i);
            const aktif = markOn > 0.5 && Math.abs(v - (i + 1)) < 0.5;
            return <div key={i} style={{position: 'absolute', left: cellX(i), top: 56, width: CW, height: 130, boxSizing: 'border-box', borderRadius: 14, background: aktif ? C.kuning : lit > 0.5 ? '#262B3A' : C.node, border: `3px solid ${aktif ? C.kuning : C.garis}`, fontFamily: SANS, fontWeight: 700, fontSize: 50, lineHeight: '124px', textAlign: 'center', color: aktif ? C.gelap : C.krem, opacity: 0.25 + 0.75 * lit, transform: `scale(${aktif ? 1.06 : 1})`}}>{i + 1}</div>;
          })}
          <div style={{position: 'absolute', left: cellX(1) - 7, top: 49, width: 6 * (CW + CG) - CG + 14, height: 144, boxSizing: 'border-box', border: `4px dashed ${C.kuning}`, borderRadius: 18, opacity: band * s3}} />
        </Node>
      </Rise>
      <div style={{position: 'absolute', left: 140, top: MY + 66, width: 800, opacity: pr(t4, 36, 39), transform: `rotate(${rot}deg) scale(${2.2 - 1.2 * st})`, transformOrigin: '50% 50%'}}>
        <div style={{border: `8px solid ${C.pink}`, borderRadius: 18, background: 'rgba(17,19,26,0.93)', padding: '12px 24px', fontFamily: SANS, fontWeight: 700, fontSize: 52, lineHeight: '62px', color: C.pink, textAlign: 'center'}}>{S4[1]}</div>
      </div>
    </div>
  </>;
};

// ---------- panel 2: lorong batu (adegan 5) ----------
const RUNS = [{s: 8, v: 7.2}, {s: 50, v: 6.2}, {s: 108, v: 5.6}];
const TAU = (v: number) => 110 / (v - 4);
const MATI_T = RUNS.map((r) => r.s + TAU(r.v));

const Panel2: React.FC<{f: number; B: number[]; L: string[][]}> = ({f, B, L}) => {
  const t = f - B[4];
  const S = L[4];
  let run = 0;
  RUNS.forEach((r, i) => { if (t >= r.s) run = i; });
  const R = RUNS[run];
  const dt = Math.max(0, Math.min(TAU(R.v), t - R.s));
  const boxX = 360 + 4 * dt;
  const bx = 180 + R.v * dt;
  const mati = MATI_T.filter((m) => t >= m).length;
  const sejak = t - MATI_T[run];
  const kena = sejak >= 0;
  const vEff = 7.2 - 1.0 * pr(t, 44, 54) - 0.6 * pr(t, 102, 112) - 0.4 * pr(t, 180, 190);
  const len = 40 + (160 * (vEff - 4)) / 3.2;
  const boxOp = run === 0 ? 1 : pr(t - R.s, 0, 5);
  const sq = kena ? 1 - 0.45 * pr(sejak, 0, 4) : 1;
  const rotB = ((R.v * dt) / 70) * 57.3;
  const kata = S[1].split(' ');
  const muncul = pr(t, 60, 186, lin) * kata.length;
  const ci = S[2].indexOf(':');
  const nums = S[2].slice(ci + 1).trim().split(', ');
  return <>
    <Judul t={t} text={S[0]} kw={['CRASH', 'BANDICOOT']} size={60} y={196} />
    <Rise t={t} d={56} dy={10} o0={0} style={{position: 'absolute', left: 72, top: 352, width: 860, fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: '44px', color: C.krem}}>
      {kata.map((x, i) => <span key={i} style={{opacity: 0.15 + 0.85 * Math.max(0, Math.min(1, muncul - i)), color: i < 3 ? C.kuning : C.krem}}>{x}{' '}</span>)}
    </Rise>
    <Rise t={t} d={8} dy={40} o0={0}>
      <Node x={72} y={520} w={930} h={646} head={C.pink}>
        <svg width={930} height={588} viewBox="0 0 930 588" style={{position: 'absolute', left: 0, top: 0}}>
          <rect width={930} height={588} fill="#0C0E14" />
          {Array.from({length: 7}).map((_, r) => Array.from({length: 8}).map((__, c) => (
            <rect key={`${r}-${c}`} x={(r % 2 ? -60 : 0) + c * 130 + 4} y={70 + r * 58} width={122} height={50} rx={6} fill="#141824" stroke="#1F2433" strokeWidth={3} />
          )))}
          <rect y={0} width={930} height={64} fill="#171B26" />
          <rect y={482} width={930} height={106} fill="#171B26" />
          <line x1={0} x2={930} y1={482} y2={482} stroke={C.garis} strokeWidth={4} />
          {/* panah kecepatan batu */}
          <g opacity={0.95}>
            <line x1={bx - 20} x2={bx - 20 + len} y1={290} y2={290} stroke={C.kuning} strokeWidth={10} strokeLinecap="round" />
            <polygon points={`${bx - 20 + len},274 ${bx - 20 + len + 26},290 ${bx - 20 + len},306`} fill={C.kuning} />
          </g>
          {/* batu */}
          <g transform={`translate(${bx} 412) rotate(${rotB})`}>
            <circle r={70} fill="#5A6072" stroke="#2C3244" strokeWidth={5} />
            <path d="M-40 -30 L-8 -6 L-20 30 M10 -50 L18 -14 L48 4 M-50 20 L-30 40" stroke="#2C3244" strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
          {/* karakter kotak (buatan sendiri) */}
          <g transform={`translate(${boxX + 35} 482) scale(${1 + (1 - sq) * 0.5} ${sq})`} opacity={boxOp}>
            <rect x={-35} y={-70} width={70} height={70} rx={10} fill={kena ? C.pink : C.krem} stroke={C.gelap} strokeWidth={4} />
            <circle cx={-12} cy={-44} r={6} fill={C.gelap} /><circle cx={14} cy={-44} r={6} fill={C.gelap} />
          </g>
          {kena && sejak < 14 && <circle cx={boxX + 35} cy={447} r={40 + 60 * pr(sejak, 0, 14)} fill="none" stroke={C.pink} strokeWidth={6} opacity={1 - pr(sejak, 0, 14)} />}
        </svg>
        <div style={{position: 'absolute', left: 24, top: 14, padding: '6px 16px', background: 'rgba(17,19,26,0.9)', borderRadius: 12, fontFamily: MONO, fontWeight: 700, fontSize: 40, lineHeight: '50px', color: C.krem, whiteSpace: 'nowrap'}}>
          {S[2].slice(0, ci + 1)}{' '}
          {nums.map((n, i) => <React.Fragment key={i}>
            <span style={{display: 'inline-block', color: i < mati ? C.kuning : C.redup, opacity: i < mati ? 1 : 0.4, transform: `scale(${i < mati ? 1 + 0.5 * (1 - pr(t, MATI_T[i], MATI_T[i] + 8)) : 1})`}}>{n}</span>
            {i < nums.length - 1 ? <span style={{color: C.redup}}>, </span> : null}
          </React.Fragment>)}
        </div>
      </Node>
    </Rise>
    <Lbl t={t} d={10} text={S[3]} />
  </>;
};

// ---------- panel 3: versi kamu (adegan 6) ----------
const FIRES = [{row: 0, t: 108}, {row: 1, t: 158}, {row: 1, t: 184}];
const ROW_Y = [800, 920];
const Panel3: React.FC<{f: number; B: number[]; L: string[][]}> = ({f, B, L}) => {
  const t = f - B[5];
  const S = L[5];
  const R = 4 - pr(t, 116, 122) + pr(t, 168, 174) + pr(t, 194, 200);
  const Rn = Math.round(R);
  const ganti = [116, 168, 194].reduce((a, x) => (t >= x ? x : a), -999);
  const pop = 1 + 0.18 * (1 - pr(t, ganti, ganti + 10)) + 0.1 * (1 - pr(t, 84, 96)) * pr(t, 80, 84);
  const rules = [S[3], S[4]].map((x) => x.split(' -> '));
  const bi = S[5].indexOf(':');
  return <>
    <Judul t={t} text={S[0]} kw={['VERSI', 'KAMU']} size={72} y={196} />
    <Gloss t={t} d={30} y={372} text={S[1]} />
    <Rise t={t} d={10} dy={40} o0={0}>
      <Node x={72} y={470} w={930} h={296} head={C.pink}>
        <div style={{position: 'absolute', left: 30, top: 6, width: 170, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 180, lineHeight: '220px', color: C.kuning, transform: `scale(${pop})`}}>{Rn}</div>
        <div style={{position: 'absolute', left: 230, top: 40, width: 640, fontFamily: MONO, fontWeight: 700, fontSize: 32, lineHeight: '44px', color: C.krem}}>{S[2]}</div>
      </Node>
    </Rise>
    <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      {ROW_Y.map((y, r) => {
        const cy = y + 48;
        const on = pr(t, r === 0 ? 100 : 150, r === 0 ? 112 : 162);
        return <g key={r} opacity={on}>
          <line x1={578} x2={626} y1={cy} y2={cy} stroke={C.garis} strokeWidth={8} />
          <polygon points={`624,${cy - 14} 640,${cy} 624,${cy + 14}`} fill={C.garis} />
          <path d={`M936 ${cy} H968 V772`} fill="none" stroke={C.garis} strokeWidth={8} />
          <path d={`M936 ${cy} H968 V772`} fill="none" stroke={C.kuning} strokeWidth={8} strokeDasharray="10 8" strokeDashoffset={-t * 2} opacity={0.6} />
        </g>;
      })}
      {FIRES.map((fi, i) => {
        const p = pr(t, fi.t, fi.t + 14, lin);
        if (p <= 0 || p >= 1) return null;
        const cy = ROW_Y[fi.row] + 48;
        const [x, y] = p < 0.35 ? [578 + (640 - 578) * (p / 0.35), cy] : [968, cy + (772 - cy) * ((p - 0.35) / 0.65)];
        return <circle key={i} cx={x} cy={y} r={16} fill={C.kuning} />;
      })}
    </svg>
    {rules.map(([ev, hasil], r) => {
      const glow = FIRES.filter((x) => x.row === r).reduce((a, x) => Math.max(a, pr(t, x.t, x.t + 3) * (1 - pr(t, x.t + 16, x.t + 24))), 0);
      const warna = r === 0 ? C.pink : C.kuning;
      return <Rise key={r} t={t} d={r === 0 ? 96 : 146} dy={30} o0={0}>
        <div style={{position: 'absolute', left: 72, top: ROW_Y[r], width: 506, height: 96, boxSizing: 'border-box', background: C.node, border: `3px solid ${glow > 0.3 ? warna : C.garis}`, borderRadius: 20, padding: '0 22px', fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: '90px', color: C.krem, whiteSpace: 'nowrap', boxShadow: glow > 0.3 ? `0 0 34px ${r === 0 ? 'rgba(255,59,92,0.45)' : 'rgba(255,201,60,0.45)'}` : 'none'}}>{ev}</div>
        <div style={{position: 'absolute', left: 640, top: ROW_Y[r], width: 296, height: 96, boxSizing: 'border-box', background: C.node, border: `3px solid ${glow > 0.3 ? C.kuning : C.garis}`, borderRadius: 20, fontFamily: MONO, fontWeight: 700, fontSize: 40, lineHeight: '90px', color: C.kuning, textAlign: 'center', whiteSpace: 'nowrap'}}>{hasil}</div>
      </Rise>;
    })}
    <Rise t={t} d={70} dy={20} o0={0} style={{position: 'absolute', left: 72, top: 1040, fontFamily: MONO, fontWeight: 700, fontSize: 34, lineHeight: '44px', color: C.krem}}>
      <span style={{color: C.kuning}}>{S[5].slice(0, bi + 1)}</span>{S[5].slice(bi + 1)}
    </Rise>
    {[2, 3, 4, 5, 6, 7].map((n, i) => {
      const aktif = n === Rn && t >= 52;
      return <Rise key={n} t={t} d={74 + i * 2} dy={20} o0={0} style={{position: 'absolute', left: 72 + i * 144, top: 1100, width: 132, height: 104, boxSizing: 'border-box', borderRadius: 16, background: aktif ? C.kuning : C.node, border: `3px solid ${aktif ? C.kuning : C.garis}`, fontFamily: SANS, fontWeight: 700, fontSize: 52, lineHeight: '98px', textAlign: 'center', color: aktif ? C.gelap : C.krem}}>{n}</Rise>;
    })}
    <Lbl t={t} d={10} text={S[6]} />
  </>;
};

// ---------- panel 4: rumus + prompt (adegan 7) ----------
const ISI = [{rank: '2', dmg: 9}, {rank: '4', dmg: 10}, {rank: '7', dmg: 11.5}];
const BAR = (d: number) => (400 * d) / 12;
const Panel4: React.FC<{f: number; B: number[]; L: string[][]}> = ({f, B, L}) => {
  const t = f - B[6];
  const S = L[6];
  const ri = S[0].indexOf('rank');
  const token = t >= 8 && t < 22 ? ISI[0].rank : t >= 22 && t < 36 ? ISI[1].rank : t >= 36 && t < 54 ? ISI[2].rank : 'rank';
  const ganti = token !== 'rank';
  const P = S[5];
  const n = Math.floor(interpolate(t, [4, 80], [0, P.length], clamp));
  const caret = Math.floor(t / 8) % 2 === 0;
  const tipis = pr(t, 76, 86);
  return <>
    <Rise t={t} d={0} dy={40} o0={0}>
      <Node x={72} y={196} w={930} h={400} head={C.pink}>
        <div style={{position: 'absolute', left: 30, top: 22, fontFamily: MONO, fontWeight: 700, fontSize: 38, lineHeight: '52px', color: C.krem, whiteSpace: 'nowrap'}}>
          {S[0].slice(0, ri)}<span style={{color: ganti ? C.gelap : C.kuning, background: ganti ? C.kuning : 'transparent', borderRadius: 8, padding: ganti ? '0 8px' : 0}}>{token}</span>{S[0].slice(ri + 4)}
        </div>
        {ISI.map((r, i) => {
          const d = 10 + 14 * i;
          return <Rise key={i} t={t} d={d} dy={14} o0={0} style={{position: 'absolute', left: 0, top: 100 + i * 72, width: 930, height: 60}}>
            <div style={{position: 'absolute', left: 30, top: 0, fontFamily: MONO, fontWeight: 700, fontSize: 32, lineHeight: '56px', color: C.krem, whiteSpace: 'nowrap'}}>{S[1 + i]}</div>
            <div style={{position: 'absolute', left: 440, top: 14, width: BAR(r.dmg) * pr(t, d, d + 10), height: 28, borderRadius: 14, background: C.pink}} />
          </Rise>;
        })}
        <div style={{position: 'absolute', left: 440 + BAR(9), top: 96, width: BAR(11.5) - BAR(9), height: 216, background: 'rgba(255,201,60,0.22)', borderLeft: `4px dashed ${C.kuning}`, borderRight: `4px dashed ${C.kuning}`, opacity: tipis}} />
      </Node>
    </Rise>
    <Gloss t={t} d={30} y={618} text={S[4]} size={36} />
    <Rise t={t} d={6} dy={60} o0={0} style={{position: 'absolute', left: 72, top: 690, width: 930, height: 520, boxSizing: 'content-box', background: C.gelap, border: `3px solid ${C.garis}`, borderRadius: 24, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}}>
      <div style={{height: 52, background: C.node, borderBottom: `3px solid ${C.garis}`, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 22}}>
        {[C.pink, C.kuning, C.krem].map((c, i) => <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}
      </div>
      <div style={{padding: '24px 30px', width: 860, fontFamily: MONO, fontWeight: 700, fontSize: 30, lineHeight: '42px', color: C.krem, whiteSpace: 'pre-wrap', overflowWrap: 'break-word'}}>
        <span style={{color: C.pink}}>{'> '}</span>{P.slice(0, n)}{caret ? <span style={{color: C.kuning}}>_</span> : null}
      </div>
    </Rise>
    <Lbl t={t} d={10} text={S[6]} />
  </>;
};

// ---------- adegan 8: penutup (lapisan layar, di atas graph yang sudah mengecil) ----------
const Penutup: React.FC<{t: number; S: string[]}> = ({t, S}) => {
  const kilat = (t % 90) / 90;
  return <AbsoluteFill>
    <Judul t={t} d={22} y={520} size={56} text={S[1]} warna={C.kuning} />
    <Judul t={t} d={12} y={600} size={52} text={S[2]} kw={['FOLLOW', 'REPOST']} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 830, height: 400, background: C.krem, transform: `translateY(${(1 - sp(t, 26, 20)) * 520}px)`}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: W * pr(t, 30, 54), background: C.kuning}} />
      <div style={{position: 'absolute', left: 120, top: 50, overflow: 'hidden', transform: `scale(${0.9 + 0.1 * sp(t, 34)})`, opacity: pr(t, 32, 42)}}>
        <div style={{position: 'absolute', left: -200 + kilat * 1200, top: 0, width: 90, height: 260, background: 'rgba(255,201,60,0.45)', transform: 'skewX(-20deg)'}} />
        <Lockup w={620} />
      </div>
      <Rise t={t} d={44} o0={0} style={{position: 'absolute', left: 120, top: 270, display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{width: 30, height: 30, background: C.kuning, border: `4px solid ${C.gelap}`}} />
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 48, color: C.gelap}}>{S[0]}</div>
      </Rise>
    </div>
    <Rise t={t} d={48} dy={10} o0={0} style={{position: 'absolute', left: 72, top: 1250, width: 860, fontFamily: MONO, fontWeight: 700, fontSize: 28, lineHeight: '37px', color: C.redup}}>{S[3]}</Rise>
  </AbsoluteFill>;
};

// ---------- komposisi ----------
export const VideoT59: React.FC<Props> = ({vo, voVolume = 1, caption, layar, mulaiAdegan, klip}) => {
  const f = useCurrentFrame();
  const L = layar ?? LAYAR_BEKU;
  const beda = JSON.stringify(L) !== JSON.stringify(LAYAR_BEKU);
  const M = mulaiAdegan && mulaiAdegan.length === 8 ? mulaiAdegan : MULAI_DEF;
  const B = M.map((s, i) => (i === 0 ? 0 : Math.round(s * 30) - 6));
  const k: Klip = {...KLIP_DEF, ...(klip ?? {})};
  const durKlip = B[1] + HALF + 12;
  const rate = Math.min(1, Math.max(0.5, (k.akhir - k.mulai) / (durKlip / 30)));
  const cap = Array.isArray(caption) ? caption : [];

  // kamera dunia: pan antar panel + zoom-out sesaat; adegan 8 zoom out ke graph utuh
  const pan = (b: number) => pr(f, b - HALF - 3, b + HALF + 3, inout);
  const PAN = [1, 4, 5, 6];
  const camX = PAN.reduce((a, i) => a + 1080 * pan(B[i]), 0);
  const dip = PAN.reduce((a, i) => a + (i === 1 ? 0.28 : 0.1) * Math.sin(Math.PI * pan(B[i])), 0);
  const zN = 1 - dip;
  const po = pr(f, B[7] - HALF, B[7] + 20, inout);
  const ZO = 0.16;
  const z = Math.exp(Math.log(zN) * (1 - po) + Math.log(ZO) * po);
  const FwX = (camX + 540) * (1 - po) + 3240 * po;
  const FsX = 540 * (1 - po) + (72 + 2160 * ZO) * po;
  const FsY = 960 * (1 - po) + (190 + 960 * ZO) * po;
  const Tx = FsX - FwX * z;
  const Ty = FsY - 960 * z;
  const tampil = (i: number) => {
    const kiri = Tx + z * i * 1080;
    return kiri + z * 1080 > -20 && kiri < W + 20;
  };
  const MY = meterY(f, B);
  const kabel: [number, number, number, number][] = [
    [1008, 883, 1152, MY + 150],
    [2088, MY + 150, 2232, 843],
    [3168, 843, 3312, 618],
    [4248, 618, 4392, 396],
  ];
  const drift = f * 0.15;
  const aktif = B.reduce((a, b, i) => (f >= b ? i : a), 0);

  return <AbsoluteFill style={{background: C.gelap, fontFamily: SANS, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(circle, #2C3244 3px, transparent 3.5px)', backgroundSize: `${54 * Math.max(z, 0.45)}px ${54 * Math.max(z, 0.45)}px`, backgroundPosition: `${Tx * 0.5 - drift}px ${Ty * 0.5 + drift * 0.3}px`}} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 5400, height: 1920, transformOrigin: '0 0', transform: `translate(${Tx}px, ${Ty}px) scale(${z})`}}>
      <svg width={5400} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {kabel.map(([x1, y1, x2, y2], i) => {
          const d = `M${x1} ${y1} C${x1 + 70} ${y1}, ${x2 - 70} ${y2}, ${x2} ${y2}`;
          return <g key={i}>
            <path d={d} fill="none" stroke={C.garis} strokeWidth={10} />
            <path d={d} fill="none" stroke={C.kuning} strokeWidth={10} strokeDasharray="12 10" strokeDashoffset={-f * 2} />
          </g>;
        })}
      </svg>
      {f < durKlip && tampil(0) && <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920}}>
        <Sequence from={0} durationInFrames={durKlip} layout="none"><Panel0 f={f} L={L} k={k} rate={rate} /></Sequence>
      </div>}
      {tampil(1) && <div style={{position: 'absolute', left: 1080, top: 0, width: W, height: 1920}}><Panel1 f={f} B={B} L={L} /></div>}
      {tampil(2) && <div style={{position: 'absolute', left: 2160, top: 0, width: W, height: 1920}}><Panel2 f={f} B={B} L={L} /></div>}
      {tampil(3) && <div style={{position: 'absolute', left: 3240, top: 0, width: W, height: 1920}}><Panel3 f={f} B={B} L={L} /></div>}
      {tampil(4) && <div style={{position: 'absolute', left: 4320, top: 0, width: W, height: 1920}}><Panel4 f={f} B={B} L={L} /></div>}
    </div>
    {f >= B[7] - HALF && <Penutup t={f - B[7]} S={L[7]} />}
    <div style={{position: 'absolute', left: 72, top: 150, display: 'flex', alignItems: 'center', opacity: 1 - pr(f, B[7] - 8, B[7])}}>
      {B.map((_, i) => <React.Fragment key={i}>
        <div style={{width: i === aktif ? 22 : 14, height: i === aktif ? 22 : 14, borderRadius: 12, background: i === aktif ? C.kuning : C.garis}} />
        {i < 7 && <div style={{width: 28, height: 4, background: i < aktif ? C.kuning : C.garis}} />}
      </React.Fragment>)}
    </div>
    {cap.map((c, i) => {
      const dari = Math.floor(c.mulai * 30);
      const berikut = i + 1 < cap.length ? Math.floor(cap[i + 1].mulai * 30) : 99999;
      const ke = Math.min(Math.ceil(c.akhir * 30) + 4, berikut - 2);
      return <Sequence key={i} from={dari} durationInFrames={Math.max(1, ke - dari)} layout="none"><Cap text={c.kalimat} /></Sequence>;
    })}
    {beda && <div style={{position: 'absolute', left: 0, right: 0, top: 40, padding: '12px 30px', background: '#E0203F', color: C.krem, fontFamily: MONO, fontWeight: 700, fontSize: 30}}>PERINGATAN: teks layar props beda dari naskah beku v2. Jangan tayang.</div>}
    {vo && <Audio src={staticFile(vo)} volume={voVolume} />}
  </AbsoluteFill>;
};
