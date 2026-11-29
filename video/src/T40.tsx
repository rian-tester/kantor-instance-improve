import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, HALF, J, Kw, Lockup, M, Node, Rise, SceneWrap, clamp, inout, pr, sp} from './T19';

/*
 * T-40 REELS late30_studio: mekanik game "coyote time", 9:16, 30 fps, sistem desain "Graph" (sama T-19/T-36/T-37).
 * KLIP (dimute, dipotong ffmpeg ke video/public/t40/ dari klip Celeste @74R45, hanya 0-14 dtk level malam):
 *   c1 = 1,0-5,4 dtk crop 960x720 (hook) | c4 = 6,0-13,4 crop 1024x576 (adegan 4) | bg4 = 6,0-13,4 crop potret buram
 *   c8 = 9,0-14,0 crop 960x720 (penutup) | bg8 = 9,0-14,0 crop potret buram.
 * Klip HANYA b-roll "Contoh gameplay Celeste", TIDAK diklaim memperlihatkan coyote time. Diagram = ilustrasi buatan sendiri.
 * Waktu adegan dari kata audio (mulai kalimat - 6 frame). Tidak ada angka frame/detik di layar.
 * FRAME HERO: 40 (hook), B[1]+100 (diagram lompat), B[3]+150 (kutipan), B[5]+150 (timer jalan), B[6]+185 (prompt).
 */
type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[]; naskah?: string; layar: string[][]};

const KREDIT = 'Klip: @74R45 (YouTube), game Celeste';
const MULAI_DTK = [0, 3.98, 9.6, 14.92, 20.84, 25.22, 31.28, 37.72];
const B = MULAI_DTK.map((s, i) => (i === 0 ? 0 : Math.round(s * 30) - 6));

const V: React.FC<{src: string; w: number; h: number; style?: React.CSSProperties}> = ({src, w, h, style}) => (
  <OffthreadVideo src={staticFile(src)} muted style={{width: w, height: h, objectFit: 'cover', display: 'block', ...style}} />
);

const Lb: React.FC<{t: number; d: number; y: number; warna?: string; size?: number; children: React.ReactNode}> = ({t, d, y, warna = C.krem, size = 28, children}) => (
  <Rise t={t} d={d} dy={16} o0={0} style={{position: 'absolute', left: 72, top: y, width: 868, fontFamily: M, fontWeight: 700, fontSize: size, lineHeight: `${Math.round(size * 1.36)}px`, color: warna}}>{children}</Rise>
);

const Kred: React.FC<{t: number; d: number; y: number; o0?: number}> = ({t, d, y, o0 = 0}) => (
  <Rise t={t} d={d} dy={16} o0={o0} style={{position: 'absolute', left: 72, top: y, width: 868, fontFamily: M, fontWeight: 700, fontSize: 28, lineHeight: '38px', color: C.krem}}>
    <span style={{color: C.kuning}}>Klip:</span>{KREDIT.slice(5)}
  </Rise>
);

const Cap2: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 72, right: 150, bottom: 215, padding: '12px 22px', background: 'rgba(17,19,26,0.9)', border: `3px solid ${C.garis}`, borderRadius: 16, color: C.krem, fontFamily: J, fontWeight: 600, fontSize: 34, lineHeight: '44px', opacity: pr(f, 0, 5)}}>{text}</div>;
};

const Jendela: React.FC<{w: number; h: number; children: React.ReactNode}> = ({w, h, children}) => (
  <div style={{width: w, height: h, background: C.gelap, border: `3px solid ${C.garis}`, borderRadius: 24, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}}>
    <div style={{height: 52, background: C.node, borderBottom: `3px solid ${C.garis}`, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 22}}>
      {[C.pink, C.kuning, C.krem].map((c, i) => <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}
    </div>
    <div style={{padding: '22px 30px', fontFamily: M, fontWeight: 700, color: C.krem, whiteSpace: 'nowrap'}}>{children}</div>
  </div>
);

const ketik = (t: number, a: number, b: number, s: string) => s.slice(0, Math.floor(interpolate(t, [a, b], [0, s.length], clamp)));

// ---------- simulasi diagram (buatan sendiri) ----------
type Cfg = {x0: number; walkT: number; speed: number; edge: number; rightX: number; keyT: number | null; window: number; hover?: number; jv?: number; endX: number};
type Sim = {x: number; y: number; grounded: boolean; walking: boolean; timer: number; keyOn: boolean; keyOk: boolean | null; trail: {x: number; y: number}[]};

const sim = (c: Cfg, t: number): Sim => {
  let x = c.x0;
  let y = 0;
  let vy = 0;
  let g = true;
  let cross: number | null = null;
  let jumped = false;
  let landed = false;
  let keyOk: boolean | null = null;
  let walking = false;
  const trail: {x: number; y: number}[] = [];
  const n = Math.max(0, Math.floor(t));
  for (let f = 1; f <= n; f++) {
    walking = false;
    if (g) {
      if (f >= c.walkT && x < c.endX) { x += c.speed; walking = true; }
      if (x > c.edge && x < c.rightX) { g = false; cross = f; vy = 0; }
    }
    if (c.keyT !== null && f === c.keyT) {
      const ok = g || (cross !== null && !landed && f - cross <= c.window);
      keyOk = ok;
      if (ok) { vy = -(c.jv ?? 17); g = false; jumped = true; }
    }
    if (!g) {
      const hovering = !!c.hover && cross !== null && !jumped && f - cross < c.hover;
      if (hovering) { vy = 0; x += c.speed * 0.8; } else { vy += 0.9; y += vy; x += jumped ? c.speed : 1.2; }
      if (x >= c.rightX && y >= 0 && vy > 0) { y = 0; vy = 0; g = true; landed = true; }
      else if (f % 4 === 0) trail.push({x, y});
    }
  }
  let timer = 1;
  if (!g && cross !== null) timer = jumped ? 0 : c.window > 0 ? Math.max(0, 1 - (n - cross) / c.window) : 0;
  return {x, y, grounded: g, walking, timer, keyOn: c.keyT !== null && n >= c.keyT && n < c.keyT + 10, keyOk, trail};
};

const SPR = ['..PPPP..', '.PPPPPP.', '.PKKKKP.', '.KEKKEK.', '..KKKK..', '.BBBBBB.', 'KBBBBBBK', '.BBBBBB.'];
const WARNA: Record<string, string> = {P: C.pink, K: C.krem, E: C.gelap, B: C.kuning, D: C.krem};
const BINTANG = [[60, 120], [180, 70], [300, 150], [420, 60], [520, 130], [640, 80], [760, 140], [820, 60], [110, 210], [700, 220]];

const Diag: React.FC<{w: number; h: number; gy: number; c: Cfg; s: Sim; t: number; showTimer?: boolean; showBtn?: boolean; timerOv?: number | null; tag?: string; barW?: number}> = ({w, h, gy, c, s, t, showTimer = true, showBtn = true, timerOv = null, tag, barW = 400}) => {
  const tm = timerOv ?? s.timer;
  const bob = s.grounded && !s.walking ? Math.sin(t / 5) * 2 : 0;
  const kaki = Math.floor(s.x / 14) % 2 === 0 ? ['..D..D..', '..D..D..'] : ['.D....D.', '.D....D.'];
  const ada = gy + s.y < h + 80;
  const lit = showBtn && s.keyOn;
  return <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block'}}>
    {BINTANG.map(([bx, by], i) => <circle key={i} cx={bx * (w / 868)} cy={by * (gy / 300)} r={3} fill={C.garis} />)}
    <rect x={0} y={gy} width={c.edge} height={h - gy} fill="#252A3A" />
    <rect x={0} y={gy} width={c.edge} height={10} fill={C.krem} />
    {c.rightX < w && <><rect x={c.rightX} y={gy} width={w - c.rightX} height={h - gy} fill="#252A3A" /><rect x={c.rightX} y={gy} width={w - c.rightX} height={10} fill={C.krem} /></>}
    <line x1={c.edge} x2={c.edge} y1={gy - 130} y2={gy} stroke={C.pink} strokeWidth={4} strokeDasharray="10 8" />
    {s.trail.map((p, i) => <circle key={i} cx={p.x} cy={gy + p.y - 30} r={5} fill={C.kuning} opacity={0.5} />)}
    {ada && <g transform={`translate(${s.x - 24}, ${gy + s.y - 60 + bob})`}>
      {SPR.map((r, ri) => r.split('').map((ch, ci) => ch === '.' ? null : <rect key={`${ri}-${ci}`} x={ci * 6} y={ri * 6} width={6} height={6} fill={WARNA[ch]} />))}
      {kaki.map((r, ri) => r.split('').map((ch, ci) => ch === '.' ? null : <rect key={`k${ri}-${ci}`} x={ci * 6} y={48 + ri * 6} width={6} height={6} fill={C.krem} />))}
    </g>}
    {showTimer && <g>
      <circle cx={38} cy={40} r={14} fill="none" stroke={C.krem} strokeWidth={4} />
      <path d="M38 31 V40 L45 44" fill="none" stroke={C.krem} strokeWidth={4} strokeLinecap="round" />
      <rect x={66} y={26} width={barW} height={28} rx={14} fill={C.garis} />
      <rect x={66} y={26} width={Math.max(0, barW * tm)} height={28} rx={14} fill={C.kuning} />
    </g>}
    {showBtn && <g>
      <rect x={w - 206} y={14} width={182} height={64} rx={16} fill={lit ? (s.keyOk === false ? C.merah : C.kuning) : 'transparent'} stroke={lit ? (s.keyOk === false ? C.merah : C.kuning) : C.garis} strokeWidth={4} />
      <text x={w - 115} y={57} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={32} fill={lit ? (s.keyOk === false ? C.krem : C.gelap) : C.redup}>LOMPAT</text>
    </g>}
    {tag && <text x={24} y={h - 30} fontFamily={M} fontWeight={700} fontSize={30} fill={C.krem}>{tag}</text>}
  </svg>;
};

// ---------- konfigurasi diagram ----------
const CFG2: Cfg = {x0: 150, walkT: 8, speed: 5, edge: 380, rightX: 560, keyT: 66, window: 16, endX: 790};
const CFG3: Cfg = {x0: 60, walkT: 23, speed: 4.5, edge: 400, rightX: 9999, keyT: null, window: 40, hover: 40, endX: 9999};
const CFG5A: Cfg = {x0: 60, walkT: 7, speed: 5, edge: 300, rightX: 480, keyT: 66, window: 0, endX: 800};
const CFG5B: Cfg = {x0: 60, walkT: 7, speed: 5, edge: 300, rightX: 480, keyT: 66, window: 20, endX: 800};
const CFG6: Cfg = {x0: 465, walkT: 118, speed: 5, edge: 560, rightX: 9999, keyT: null, window: 36, endX: 9999};
const CFG7A: Cfg = {x0: 360, walkT: 1, speed: 5, edge: 480, rightX: 640, keyT: 32, window: 20, endX: 800};
const CFG7B: Cfg = {x0: 360, walkT: 1, speed: 5, edge: 480, rightX: 640, keyT: 51, window: 16, endX: 800};
const RUN7: {dari: number; c: Cfg}[] = [{dari: 0, c: CFG7A}, {dari: 45, c: CFG7B}, {dari: 115, c: CFG7A}];

// ---------- adegan ----------
const S1: React.FC<{t: number; L: string[]}> = ({t}) => (
  <AbsoluteFill>
    {['KAMU LOMPAT SESUDAH', 'LEWAT TEPI, DAN GAME', 'MEMBIARKANNYA'].map((b, i) => (
      <Rise key={i} t={t} d={i * 4} dy={30} o0={1} style={{position: 'absolute', left: 72, top: 215 + i * 72, fontFamily: J, fontWeight: 800, fontSize: 62, lineHeight: '70px', color: C.krem, whiteSpace: 'nowrap'}}>{i === 1 ? <>LEWAT <Kw>TEPI</Kw>, DAN GAME</> : b}</Rise>
    ))}
    <Rise t={t} d={10} dy={16} o0={1} style={{position: 'absolute', left: 72, top: 455, fontFamily: M, fontWeight: 700, fontSize: 36, color: C.kuning}}>Contoh gameplay Celeste</Rise>
    <div style={{position: 'absolute', left: 0, top: 530, width: 1080, height: 816, borderTop: `6px solid ${C.pink}`, borderBottom: `6px solid ${C.pink}`, overflow: 'hidden', background: '#000', transform: `scale(${0.97 + 0.03 * sp(t, 0)})`}}>
      <V src="t40/c1.mp4" w={1080} h={804} />
    </div>
    <Kred t={t} d={6} y={1372} o0={1} />
  </AbsoluteFill>
);

const S2: React.FC<{t: number; L: string[]}> = ({t}) => {
  const s = sim(CFG2, t);
  return <AbsoluteFill>
    <Rise t={t} d={4} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 112, lineHeight: '120px', color: C.krem, whiteSpace: 'nowrap'}}>COYOTE <Kw>TIME</Kw></Rise>
    <div style={{position: 'absolute', left: 72, top: 380, opacity: pr(t, 2, 12), transform: `translateY(${(1 - sp(t, 0)) * 140}px)`}}>
      <Node x={0} y={0} w={868} h={860} head={C.pink} style={{position: 'relative'}}>
        <Diag w={862} h={802} gy={570} c={CFG2} s={s} t={t} />
      </Node>
    </div>
    <Lb t={t} d={6} y={1270}>Ilustrasi, bukan rekaman Celeste</Lb>
    <Lb t={t} d={10} y={1310} warna={C.kuning}>Sumber: Kottke.org, 9 Jan 2025</Lb>
    <Rise t={t} d={124} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 1380, width: 868}}>
      <div style={{padding: '18px 28px', background: C.node, border: `3px solid ${C.garis}`, borderRadius: 22, fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '58px', color: C.krem}}><Kw>tepi pijakan</Kw> = tepi platform</div>
    </Rise>
  </AbsoluteFill>;
};

const S3: React.FC<{t: number; L: string[]}> = ({t}) => {
  const s = sim(CFG3, t);
  const zoom = 1 + 0.03 * pr(t, 0, 160, (n) => n);
  return <AbsoluteFill>
    <Rise t={t} d={4} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 64, lineHeight: '74px', color: C.krem, whiteSpace: 'nowrap'}}>Konon dinamai dari</Rise>
    <Rise t={t} d={10} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 289, fontFamily: J, fontWeight: 800, fontSize: 64, lineHeight: '74px', color: C.krem, whiteSpace: 'nowrap'}}>Wile E. <Kw>Coyote</Kw></Rise>
    <div style={{position: 'absolute', left: 72, top: 400, opacity: pr(t, 2, 12), transform: `translateY(${(1 - sp(t, 0)) * 140}px)`}}>
      <Node x={0} y={0} w={868} h={860} head={C.pink} style={{position: 'relative'}}>
        <div style={{width: 862, height: 802, overflow: 'hidden'}}>
          <div style={{transform: `scale(${zoom})`, transformOrigin: '50% 70%'}}>
            <Diag w={862} h={802} gy={560} c={CFG3} s={s} t={t} showBtn={false} />
          </div>
        </div>
      </Node>
    </div>
    <Lb t={t} d={8} y={1290}>Ilustrasi, bukan rekaman Celeste</Lb>
    <Lb t={t} d={12} y={1330} warna={C.kuning}>Sumber: Kottke.org, BlizzardWatch</Lb>
  </AbsoluteFill>;
};

const KUTIP = 'Coyote time. You can still jump for a short time after leaving a ledge.';
const S4: React.FC<{t: number; L: string[]}> = ({t}) => {
  const caret = Math.floor(t / 8) % 2 === 0;
  const tp = ketik(t, 70, 130, KUTIP);
  const selesai = t >= 135;
  return <AbsoluteFill>
    <Rise t={t} d={6} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 215, width: 868, fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '56px', color: C.krem}}><Kw>Maddy Thorson</Kw>, pengembang Celeste, tweet 13 Maret 2020</Rise>
    <div style={{position: 'absolute', left: 72, top: 370, opacity: pr(t, 14, 24), transform: `translateY(${(1 - sp(t, 14)) * 140}px)`}}>
      <Node x={0} y={0} w={868} h={560} head={C.pink} style={{position: 'relative'}}>
        <div style={{width: 862, height: 502, overflow: 'hidden', background: '#000'}}>
          <V src="t40/c4.mp4" w={862} h={502} />
        </div>
      </Node>
    </div>
    <Lb t={t} d={24} y={948} warna={C.kuning} size={36}>Contoh gameplay Celeste</Lb>
    <Rise t={t} d={58} dy={40} o0={0} style={{position: 'absolute', left: 72, top: 1020, width: 868}}>
      <div style={{boxSizing: 'border-box', minHeight: 200, padding: '20px 30px', background: C.node, border: `3px solid ${C.kuning}`, borderRadius: 22, fontFamily: J, fontWeight: 700, fontSize: 40, lineHeight: '54px', color: C.krem}}>
        &quot;{tp}{!selesai && t >= 58 && caret ? <span style={{color: C.kuning}}>_</span> : ''}{tp.length === KUTIP.length ? '"' : ''}
      </div>
    </Rise>
    <Rise t={t} d={135} dy={20} o0={0} style={{position: 'absolute', left: 72, top: 1240, width: 868, fontFamily: J, fontWeight: 600, fontSize: 34, lineHeight: '44px', color: C.krem}}>&quot;I don&apos;t think we invented any of these.&quot;</Rise>
    <Lb t={t} d={60} y={1312}><span style={{color: C.kuning}}>Dikutip</span> BlizzardWatch.</Lb>
    <Kred t={t} d={8} y={1352} />
  </AbsoluteFill>;
};

const S5: React.FC<{t: number; L: string[]}> = ({t}) => {
  const a = sim(CFG5A, t);
  const b = sim(CFG5B, t);
  const lane = (y: number, d: number, c: Cfg, s: Sim, tag: string, timer: boolean) => (
    <div style={{position: 'absolute', left: 72, top: y, width: 868, height: 360, background: C.node, border: `3px solid ${C.garis}`, borderRadius: 24, overflow: 'hidden', opacity: pr(t, d, d + 10), transform: `translateY(${(1 - sp(t, d)) * 120}px)`}}>
      <Diag w={862} h={354} gy={250} c={c} s={s} t={t} showTimer={timer} tag={tag} barW={340} />
    </div>
  );
  return <AbsoluteFill>
    <Rise t={t} d={0} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 104, lineHeight: '112px', color: C.kuning, whiteSpace: 'nowrap'}}>RUANG SALAH</Rise>
    {lane(360, 4, CFG5A, a, 'tanpa coyote time', false)}
    {lane(750, 10, CFG5B, b, 'dengan coyote time', true)}
    <Rise t={t} d={58} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 1140, width: 868, fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '58px', color: C.krem}}><Kw>Tombol telat</Kw> sedikit, lompatan tetap jadi</Rise>
    <Lb t={t} d={8} y={1290}>Ilustrasi, bukan rekaman Celeste</Lb>
    <Lb t={t} d={12} y={1330} warna={C.kuning}>Game Developer, 19 Mar 2018 (Jennifer Scheurle)</Lb>
  </AbsoluteFill>;
};

const S6: React.FC<{t: number; L: string[]}> = ({t}) => {
  const s = sim(CFG6, t);
  const isi = t < 137 ? pr(t, 66, 100) : null;
  const tampilBar = pr(t, 40, 50);
  const aktif1 = t >= 62 && t < 122;
  const aktif2 = t >= 122;
  const kartu = (d: number, y: number, on: boolean, isiKartu: React.ReactNode) => (
    <Rise t={t} d={d} dy={40} o0={0} style={{position: 'absolute', left: 72, top: y, width: 868}}>
      <div style={{boxSizing: 'border-box', minHeight: 100, padding: '16px 28px', background: C.node, border: `3px solid ${on ? C.kuning : C.garis}`, borderRadius: 22, fontFamily: J, fontWeight: 800, fontSize: 44, lineHeight: '56px', color: C.krem}}>{isiKartu}</div>
    </Rise>
  );
  return <AbsoluteFill>
    <Rise t={t} d={4} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 104, lineHeight: '112px', color: C.kuning, whiteSpace: 'nowrap'}}>VERSI KAMU</Rise>
    <Lb t={t} d={10} y={345} warna={C.kuning} size={34}>Saran late30, bukan data</Lb>
    <div style={{position: 'absolute', left: 72, top: 410, opacity: pr(t, 6, 16), transform: `translateY(${(1 - sp(t, 6)) * 140}px)`}}>
      <Node x={0} y={0} w={868} h={700} head={C.pink} style={{position: 'relative'}}>
        <Diag w={862} h={642} gy={470} c={CFG6} s={s} t={t} showBtn={false} showTimer={tampilBar > 0.3} timerOv={isi ?? s.timer} barW={420} />
      </Node>
    </div>
    <Lb t={t} d={8} y={1128}>Ilustrasi, bukan rekaman Celeste</Lb>
    <Rise t={t} d={40} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 1178, width: 868, fontFamily: J, fontWeight: 800, fontSize: 40, lineHeight: '50px', color: C.krem}}><Kw>timer</Kw> = penghitung waktu</Rise>
    {kartu(60, 1256, aktif1, <>Di tanah: <Kw>timer diisi ulang</Kw></>)}
    {kartu(118, 1376, aktif2, <>Lepas dari tanah: <Kw>timer jalan</Kw></>)}
  </AbsoluteFill>;
};

const PROMPT = 'Tambahkan coyote time ke lompat pemain.';
const S7: React.FC<{t: number; L: string[]}> = ({t}) => {
  const caret = Math.floor(t / 8) % 2 === 0;
  const run = [...RUN7].reverse().find((r) => t >= r.dari) ?? RUN7[0];
  const s = sim(run.c, t - run.dari);
  const terima = run.c.keyT !== null && s.keyOn && s.keyOk === true;
  return <AbsoluteFill>
    <Rise t={t} d={4} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 215, width: 868, fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '56px', color: terima ? C.kuning : C.krem}}>Lompat diterima selama <Kw>timer &gt; 0</Kw></Rise>
    <div style={{position: 'absolute', left: 72, top: 340, opacity: pr(t, 2, 12), transform: `translateY(${(1 - sp(t, 0)) * 140}px)`}}>
      <Node x={0} y={0} w={868} h={640} head={C.pink} style={{position: 'relative'}}>
        <Diag w={862} h={582} gy={430} c={run.c} s={s} t={t - run.dari} barW={400} />
      </Node>
    </div>
    <Lb t={t} d={6} y={998}>Ilustrasi, bukan rekaman Celeste</Lb>
    <Rise t={t} d={20} dy={20} o0={0} style={{position: 'absolute', left: 72, top: 1046, width: 868, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '42px', color: C.krem}}><span style={{color: C.kuning}}>Saran late30:</span> mulai dari timer singkat, lalu uji rasanya</Rise>
    <div style={{position: 'absolute', left: 72, top: 1150, opacity: pr(t, 30, 40), transform: `translateY(${(1 - sp(t, 30)) * 120}px)`}}>
      <Jendela w={868} h={190}>
        <div style={{height: 70, display: 'flex', alignItems: 'center', fontSize: 32}}>
          <span style={{color: C.pink}}>&gt;&nbsp;</span>{ketik(t, 122, 185, PROMPT)}{t < 190 && caret ? <span style={{color: C.kuning}}>_</span> : ''}
        </div>
      </Jendela>
    </div>
  </AbsoluteFill>;
};

const S8: React.FC<{t: number; L: string[]}> = ({t}) => {
  const baris = [[<Kw key="a">FOLLOW</Kw>, ' ATAU'], [<Kw key="b">REPOST</Kw>, ' POSTINGAN'], ['INI BIAR YANG'], ['LAIN TAU JUGA!']];
  const kilat = (t % 90) / 90;
  const denyut = 1 + 0.05 * Math.sin(t / 5);
  return <AbsoluteFill>
    {baris.map((b, i) => <Rise key={i} t={t} d={6 + i * 5} o0={0} style={{position: 'absolute', left: 72, top: 215 + i * 84, fontFamily: J, fontWeight: 800, fontSize: 74, lineHeight: '82px', color: C.krem, whiteSpace: 'nowrap'}}>{b}</Rise>)}
    <div style={{position: 'absolute', left: 72, top: 590, opacity: pr(t, 14, 24)}}>
      <Node x={0} y={0} w={868} h={330} head={C.pink}>
        <div style={{position: 'relative', width: 862, height: 272, overflow: 'hidden', background: '#000'}}>
          <V src="t40/c8.mp4" w={862} h={646} style={{marginTop: -50}} />
        </div>
      </Node>
    </div>
    <div style={{position: 'absolute', left: 72, top: 940, transform: `scale(${0.7 * sp(t, 24, 16) * denyut})`, transformOrigin: 'top left'}}>
      <svg width={150} height={150}><circle cx={60} cy={44} r={28} fill={C.kuning} /><path d="M8 130 a52 52 0 0 1 104 0 Z" fill={C.kuning} /><rect x={116} y={52} width={10} height={44} fill={C.pink} /><rect x={99} y={69} width={44} height={10} fill={C.pink} /></svg>
    </div>
    <div style={{position: 'absolute', left: 250, top: 945, transform: `scale(${0.7 * sp(t, 32, 16) * denyut})`, transformOrigin: 'top left'}}>
      <svg width={140} height={130} viewBox="0 0 140 130"><path d="M18 70 V48 a16 16 0 0 1 16 -16 H92" fill="none" stroke={C.pink} strokeWidth={12} strokeLinecap="round" /><polygon points="88,10 120,32 88,54" fill={C.pink} /><path d="M122 60 V82 a16 16 0 0 1 -16 16 H48" fill="none" stroke={C.kuning} strokeWidth={12} strokeLinecap="round" /><polygon points="52,76 20,98 52,120" fill={C.kuning} /></svg>
    </div>
    <Lb t={t} d={20} y={1070} warna={C.kuning}>Contoh gameplay Celeste</Lb>
    <Kred t={t} d={22} y={1112} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 1200, bottom: 0, background: C.krem}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: 1080 * pr(t, 4, 30), background: C.kuning}} />
      <div style={{position: 'absolute', left: 120, top: 40, overflow: 'hidden', transform: `scale(${0.9 + 0.1 * sp(t, 18)})`, opacity: pr(t, 16, 26)}}>
        <div style={{position: 'absolute', left: -200 + kilat * 1200, top: 0, width: 90, height: 260, background: 'rgba(255,201,60,0.45)', transform: 'skewX(-20deg)'}} />
        <Lockup w={640} />
      </div>
      <Rise t={t} d={34} o0={0} style={{position: 'absolute', left: 120, top: 220, display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{width: 28, height: 28, background: C.kuning, border: `4px solid ${C.gelap}`}} />
        <div style={{fontFamily: M, fontWeight: 700, fontSize: 48, color: C.gelap}}>late30_studio</div>
      </Rise>
    </div>
  </AbsoluteFill>;
};

const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8];

const BgKlip: React.FC<{frame: number; dari: number; ke: number; src: string}> = ({frame, dari, ke, src}) => {
  const op = pr(frame, dari - HALF, dari + HALF) * (1 - pr(frame, ke - HALF, ke + HALF));
  const from = dari - HALF;
  return <AbsoluteFill style={{opacity: op}}>
    <Sequence from={from} durationInFrames={Math.max(1, ke + HALF - from)} layout="none">
      <AbsoluteFill style={{overflow: 'hidden'}}><V src={src} w={1080} h={1920} style={{filter: 'blur(7px)'}} /></AbsoluteFill>
    </Sequence>
    <AbsoluteFill style={{background: 'rgba(17,19,26,0.72)'}} />
  </AbsoluteFill>;
};

export const VideoT40: React.FC<Props> = ({vo, voVolume = 1, caption, layar}) => {
  const frame = useCurrentFrame();
  const cap = Array.isArray(caption) ? caption : [];
  const camX = B.slice(1, 7).reduce((a, b) => a + pr(frame, b - HALF, b + HALF, inout) * 1080, 0);
  const camY = pr(frame, B[7] - HALF, B[7] + HALF, inout) * 1920;
  const drift = frame * 0.15;
  const aktif = B.reduce((a, b, i) => (frame >= b ? i : a), 0);
  return <AbsoluteFill style={{background: C.gelap, fontFamily: J, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(circle, #2C3244 3px, transparent 3.5px)', backgroundSize: '54px 54px', backgroundPosition: `${-camX * 0.5 - drift}px ${-camY * 0.5 + drift * 0.3}px`}} />
    <BgKlip frame={frame} dari={B[3]} ke={B[4]} src="t40/bg4.mp4" />
    <BgKlip frame={frame} dari={B[7]} ke={99999} src="t40/bg8.mp4" />
    {SCENES.map((S, i) => {
      const from = i === 0 ? 0 : B[i] - HALF;
      const end = i === 7 ? 99999 : B[i + 1] + HALF;
      const dur = end - from;
      return <Sequence key={i} from={from} durationInFrames={dur} layout="none">
        <SceneWrap i={i} dur={dur} from={from}><S t={frame - B[i]} L={layar[i] ?? []} /></SceneWrap>
      </Sequence>;
    })}
    <div style={{position: 'absolute', left: 72, top: 150, display: 'flex', alignItems: 'center', opacity: 1 - pr(frame, B[7] - 4, B[7] + 6)}}>
      {B.map((_, i) => <React.Fragment key={i}>
        <div style={{width: i === aktif ? 22 : 14, height: i === aktif ? 22 : 14, borderRadius: 12, background: i === aktif ? C.kuning : C.garis}} />
        {i < 7 && <div style={{width: 28, height: 4, background: i < aktif ? C.kuning : C.garis}} />}
      </React.Fragment>)}
    </div>
    {cap.map((c, i) => {
      const a = Math.floor(c.mulai * 30);
      const z = Math.ceil(c.akhir * 30);
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, z - a)} layout="none"><Cap2 text={c.kalimat} /></Sequence>;
    })}
    {vo && <Audio src={staticFile(vo)} volume={voVolume} />}
  </AbsoluteFill>;
};
